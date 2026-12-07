import { getState, loadState, type GameState } from '../../core/state';
import { overallRating } from '../../data/player';
import { hasWingFinish, traitLevel, withTrait } from '../../data/traits';
import { drawOffer, playPickCard } from '../../systems/cardWeek';
import { signPlayer } from '../../systems/freeagency';
import { prepareLeagueCareer } from '../../systems/leagueCareerSetup';
import { placeAt, resolveLineup } from '../../systems/lineup';
import { playerMatchSheet } from '../../systems/playerMatchSheet';
import { hashString } from '../../systems/rivals';
import type { SimEvent } from '../core/snapshot';
import { roleSlot, type Edge } from '../league/plays';
import { FULLBACK, KICKER, PROP, ROLES } from '../league/roles';
import type { CardWeekPlay } from '../league/cardWeekPlay';

export interface DraftTrial {
  play: CardWeekPlay['play'];
  pick: 'common' | 'higher-rated' | 'partner-absent';
  edge?: Edge;
}

// These are offer and career seeds, selected before simulating any matches.
// The two choices in each trial come from a single ordinary five-card draw.
const FIXTURES = {
  'cut-out-winger': { career: 47, offer: 212, common: 'halfbackSigning', alternative: 'rare-signing:prop',
    incumbent: 'v1-market-055', partner: 'v1-standout-005', trait: 'finisher' },
  offload: { career: 2, offer: 148, common: 'fullbackSigning', alternative: 'rare-signing:second-row',
    incumbent: undefined, partner: 'v1-captain-mick-barrow', trait: 'offloadKing' },
} as const;

export async function prepareDraftTrial(trial: DraftTrial) {
  const fixture = FIXTURES[trial.play];
  const wing = trial.play === 'cut-out-winger';
  let state = await prepareLeagueCareer({ clubName: 'Pairing trial', seed: fixture.career, cardWeek: true });
  // The comparison holds one pairing trait constant across both legal offers.
  // Give it to the designated player in this QA career before drawing the cards.
  state = { ...state, squad: state.squad.map(p => p.catalogueId === fixture.partner
    ? { ...p, traits: withTrait(p.traits, fixture.trait) } : p) };
  // A normal transfer gives this career an experienced halfback without Playmaker.
  // Both branches inherit his fee, contract and place in the side.
  if (wing) {
    const incumbent = state.freeAgents.find(p => p.catalogueId === fixture.incumbent && p.position === 'halfback');
    if (!incumbent || traitLevel(incumbent.traits, 'playmaker')) throw new Error('Missing trial incumbent');
    loadState(state);
    const signing = signPlayer(state, incumbent.id, { intoLineup: true, toast: false });
    if (!signing.ok) throw new Error(signing.message);
    state = getState();
  }
  const waiting: GameState = { ...state,
    facilities: [{ id: 'office', defId: 'coachsOffice', x: 0, y: 0, level: 1 }],
    playbook: { owned: ['cut-out-winger'] },
    cardWeek: { ...state.cardWeek!, starterLeft: 0, owed: 1, offers: [],
      rng: hashString('card-week-pairings:' + fixture.offer) } };
  const { offer, rng } = drawOffer(waiting);
  if (!offer) throw new Error('No legal Card Week trial offer');
  const common = offer.cards.find(c => c.cardId === fixture.common);
  const alternative = offer.cards.find(c => c.cardId === fixture.alternative);
  if (common?.kind !== 'player' || alternative?.kind !== 'player'
    || Math.round(overallRating(alternative.player)) <= Math.round(overallRating(common.player))
    || (wing ? common.player.stats.footyIQ < 62 : !traitLevel(common.player.traits, 'jets'))) {
    throw new Error('Card Week trial requires two legal, differently rated signings and a qualifying Common');
  }
  const choice = trial.pick === 'higher-rated' ? alternative : common;
  // Report how often this same squad could draw this Common naturally, across
  // predetermined draw streams. Once per report, independent of match seeds.
  let offloadOffers: { draws: number; fullbacks: number; jets: number } | undefined;
  if (!wing && trial.pick === 'common') {
    offloadOffers = { draws: 3000, fullbacks: 0, jets: 0 };
    for (let i = 0; i < offloadOffers.draws; i++) {
      const draw = drawOffer({ ...waiting, cardWeek: { ...waiting.cardWeek!, rng: hashString('card-week-pairings:' + i) } });
      const fb = draw.offer?.cards.find(c => c.cardId === 'fullbackSigning');
      if (fb?.kind === 'player') {
        offloadOffers.fullbacks++;
        if (traitLevel(fb.player.traits, 'jets')) offloadOffers.jets++;
      }
    }
  }
  const result = playPickCard({ ...waiting,
    cardWeek: { ...waiting.cardWeek!, offers: [{ ...offer, grant: waiting.cardWeek!.grants }], rng } }, offer.cards.indexOf(choice));
  if (typeof result === 'string') throw new Error(result);
  if (!result.joined) throw new Error('Card Week trial signing did not join');
  const partner = result.state.squad.find(p => wing
    ? p.position === 'winger' && p.stats.speed >= 52 && p.stats.footyIQ >= 52 && hasWingFinish(p.traits)
    : p.position === 'prop' && traitLevel(p.traits, 'offloadKing'));
  if (!partner) throw new Error('Missing qualifying partner on the trial squad');
  // Remove every possible matching partner before resolving the nine and bench.
  const unavailablePartners = result.state.squad.filter(p => p.id !== result.joined!.id
    && (wing ? hasWingFinish(p.traits) : traitLevel(p.traits, 'offloadKing') > 0));
  const away = new Set(trial.pick === 'partner-absent' ? unavailablePartners.map(p => p.id) : []);
  const partnerSlot = wing ? roleSlot('wing', trial.edge ?? 'left') : PROP;
  let lineup = placeAt(result.state.lineup, { kind: 'starter', slot: partnerSlot }, partner.id);
  const recruitSlot = ROLES.findIndex(role => role.name === result.joined!.position);
  lineup = placeAt(lineup, { kind: 'starter', slot: recruitSlot }, result.joined.id);
  const selected = resolveLineup({ ...lineup, rotation: 'off', plays: wing ? ['cut-out-winger'] : [] }, result.state.squad, away);
  const sheet = playerMatchSheet(result.state, selected, away);
  const roster = sheet.roster!;
  if (wing && trial.pick === 'higher-rated' && traitLevel(roster[KICKER]!.traits, 'playmaker'))
    throw new Error('The alternative must start a halfback without Playmaker');
  if (trial.pick === 'partner-absent' && (wing
    ? roster.some((p, i) => ROLES[i]!.name === 'winger' && hasWingFinish(p.traits))
    : traitLevel(roster[PROP]!.traits, 'offloadKing') > 0)) throw new Error('A partner remained in the control');
  return { sheet, info: { ...(offloadOffers ? { offloadOffers } : {}), careerSeed: fixture.career, drawRng: waiting.cardWeek!.rng,
    card: choice.cardId, name: result.joined.name, overall: Math.round(overallRating(result.joined)),
    partner: partner.name, partnerAvailable: !away.has(partner.id), lineup: roster.map(p => p.name) } };
}

export interface DraftSample {
  seed: number;
  opportunities: number;
  catches: number;
  usefulWingCarries: number;
  matchedOpportunities: number;
  usefulMatchedCarries: number;
  fullbackMetres: number;
  allMetres: number;
  turnovers: number;
  spills: number;
  fallbackCatches: number;
  noRelease: number;
  moment?: string;
}

export function measureDraftPlays(events: readonly SimEvent[], trial: DraftTrial, seed: number): DraftSample {
  const row: DraftSample = { seed, opportunities: 0, catches: 0, usefulWingCarries: 0, matchedOpportunities: 0, usefulMatchedCarries: 0, fullbackMetres: 0,
    allMetres: 0, turnovers: 0, spills: 0, fallbackCatches: 0, noRelease: 0 };
  for (const event of events) {
    const p = event.cardWeekPlay;
    if (event.side !== 'home' || p?.play !== trial.play) continue;
    row.opportunities++;
    if (p.matched) row.matchedOpportunities++;
    if (p.turnover) row.turnovers++;
    if (p.outcome === 'spill') row.spills++;
    if (p.outcome === 'no-release') row.noRelease++;
    if (p.outcome !== 'carry' || !p.receiver || p.metres === undefined) continue;
    row.catches++;
    row.allMetres += p.metres;
    if (p.play === 'cut-out-winger' && ROLES[p.receiver.slot]?.name === 'winger' && p.metres > 0) row.usefulWingCarries++;
    if (p.play === 'offload') {
      if (p.receiver.slot === FULLBACK) row.fullbackMetres += p.metres;
      else row.fallbackCatches++;
    }
    if (p.matched && p.metres > 0) {
      row.usefulMatchedCarries++;
      row.moment ??= event.text;
    }
  }
  return row;
}
