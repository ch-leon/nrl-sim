import type { GameState, SponsorDeal, SponsorResult } from '../core/state';
import { CARD_SPONSOR, cardDefById, type SponsorDealId } from '../data/cards';
import type { CompetitionFixture, CompetitionInstance } from '../data/competition';
import { divisionForClub } from '../data/competitionDivisions';
import { fmtMoney } from '../utils/money';
import { bookPlayerMovement } from './playerCareer';

const matchCount = (n: number): string => `${n} ${n === 1 ? 'match' : 'matches'}`;
const title = (id: SponsorDealId): string => cardDefById(id)!.title;
const active = (instance: CompetitionInstance): boolean => instance.status === 'scheduled' || instance.status === 'active';

function ownsFixture(state: GameState, fixture: CompetitionFixture): boolean {
  return fixture.homeId === state.clubId || fixture.awayId === state.clubId;
}

function scheduledForClub(state: GameState, fixture: CompetitionFixture): boolean {
  return ownsFixture(state, fixture) && fixture.status === 'scheduled' && fixture.slot != null && fixture.slot >= state.week;
}

function ownLeague(state: GameState): CompetitionInstance | undefined {
  const c = state.competitions;
  const membership = c?.world && divisionForClub(c.world, c.instances, state.clubId);
  return membership?.instance.season === state.season ? membership.instance : undefined;
}

function isLeagueMatch(instance: CompetitionInstance, fixture: CompetitionFixture): boolean {
  const kind = instance.definition.stages.find(stage => stage.id === fixture.stageId)?.kind;
  return kind === 'league' || kind === 'knockout';
}

function leagueMatchesLeft(state: GameState): number {
  const league = ownLeague(state);
  if (!league || !active(league)) return 0;
  return league.fixtures.filter(f => scheduledForClub(state, f) && isLeagueMatch(league, f)).length;
}

function enteredCup(state: GameState): CompetitionInstance | undefined {
  const c = state.competitions;
  const offer = c?.openCupEntry?.current;
  if (!c || offer?.season !== state.season || offer.resolution !== 'entered' || offer.withdrawal) return;
  const cup = c.instances.find(i => i.id === offer.instanceId);
  return cup && active(cup) && cup.entrantIds.includes(state.clubId)
    && !cup.fixtures.some(f => ownsFixture(state, f) && f.result?.winnerId && f.result.winnerId !== state.clubId) ? cup : undefined;
}

export function sponsorCondition(id: SponsorDealId): string {
  switch (id) {
    case 'winningRun': return `Win ${CARD_SPONSOR.winningRun.wins} of your next ${CARD_SPONSOR.winningRun.matches} League matches.`;
    case 'cupNight': return 'Win your next played Open Cup tie.';
    case 'youngGuns': return `Start ${CARD_SPONSOR.youngGuns.starters} players aged ${CARD_SPONSOR.youngGuns.maxAge} or under in each of your next ${CARD_SPONSOR.youngGuns.matches} League matches.`;
  }
}

export function sponsorProgressLine(state: Pick<GameState, 'cardWeek'>): string | undefined {
  const deal = state.cardWeek?.sponsorDeal;
  if (!deal) return;
  const left = `${matchCount(deal.matchesLeft)} left`;
  switch (deal.cardId) {
    case 'winningRun': return `${title(deal.cardId)}: ${deal.wins} of ${CARD_SPONSOR.winningRun.wins} wins, ${left}`;
    case 'cupNight': return `${title(deal.cardId)}: Win your next played Open Cup tie`;
    case 'youngGuns': return `${title(deal.cardId)}: ${CARD_SPONSOR.youngGuns.matches - deal.matchesLeft} of ${CARD_SPONSOR.youngGuns.matches} matches with ${CARD_SPONSOR.youngGuns.starters} young starters, ${left}`;
  }
}

export function sponsorResultLine(result: SponsorResult): string {
  return `${title(result.cardId)}: ${result.payout ? `deal met, paid ${fmtMoney(result.payout)}` : 'deal ended unpaid'}`;
}

export function sponsorDealRefusal(state: GameState, id: SponsorDealId): string | null {
  if (state.competitions?.leagueCareer?.phase !== 'active') return 'Confirm your next League season first.';
  if (id === 'cupNight') return enteredCup(state)?.fixtures.some(f => scheduledForClub(state, f))
    ? null : 'Enter the Open Cup and wait for a tie to be scheduled.';
  const { matches } = CARD_SPONSOR[id];
  return leagueMatchesLeft(state) >= matches ? null : `You need ${matches} League matches left this season.`;
}

function endDeal(state: GameState, deal: SponsorDeal, paid: boolean): GameState {
  const { sponsorDeal: _sponsorDeal, ...cardWeek } = state.cardWeek!;
  const payout = paid ? deal.payout : 0;
  const next = paid ? bookPlayerMovement(state, payout, 'sponsor') : state;
  return { ...next, cardWeek: { ...cardWeek, sponsorResult: { cardId: deal.cardId, season: state.season, week: state.week, payout } } };
}

export function expireSponsorDeal(state: GameState): GameState {
  const deal = state.cardWeek?.sponsorDeal;
  return deal ? endDeal(state, deal, false) : state;
}

/** Check after the calendar has drawn any newly earned finals or Cup ties. */
export function expireImpossibleSponsorDeal(state: GameState): GameState {
  const deal = state.cardWeek?.sponsorDeal;
  if (!deal) return state;
  const possible = deal.cardId === 'cupNight' ? !!enteredCup(state)
    : leagueMatchesLeft(state) >= (deal.cardId === 'winningRun' ? CARD_SPONSOR.winningRun.wins - deal.wins : deal.matchesLeft);
  return possible ? state : expireSponsorDeal(state);
}

/** Called only for a newly committed fixture. A walkover can advance a Cup draw without meeting the deal. */
export function settleSponsorFixture(state: GameState, instance: CompetitionInstance,
  fixture: CompetitionFixture, youngStarters = 0): GameState {
  const cw = state.cardWeek;
  const deal = cw?.sponsorDeal;
  const result = fixture.result;
  if (!cw || !deal || deal.season !== instance.season || !ownsFixture(state, fixture) || fixture.status !== 'completed' || !result) return state;
  const played = result.decider !== 'forfeit';
  const won = played && result.winnerId === state.clubId;
  if (deal.cardId === 'cupNight') {
    if (instance.id !== state.competitions?.openCupEntry?.current.instanceId || !played) return state;
    return endDeal(state, deal, won);
  }
  if (instance.id !== ownLeague(state)?.id || !isLeagueMatch(instance, fixture)) return state;
  const matchesLeft = deal.matchesLeft - 1;
  if (deal.cardId === 'youngGuns') {
    if (!played || youngStarters < CARD_SPONSOR.youngGuns.starters) return endDeal(state, deal, false);
    if (matchesLeft === 0) return endDeal(state, deal, true);
    return { ...state, cardWeek: { ...cw, sponsorDeal: { ...deal, matchesLeft } } };
  }
  const wins = deal.wins + Number(won);
  if (wins >= CARD_SPONSOR.winningRun.wins) return endDeal(state, deal, true);
  if (wins + matchesLeft < CARD_SPONSOR.winningRun.wins) return endDeal(state, deal, false);
  return { ...state, cardWeek: { ...cw, sponsorDeal: { ...deal, matchesLeft, wins } } };
}
