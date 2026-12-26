// QA-only. The same League persona manages all arms. Only the answer changes.
import { getState, type GameState } from '../../core/state';
import { canonicalLeagueJson } from '../../data/leagueCareer';
import { overallRating } from '../../data/player';
import { REP_RULES, REP_SIDES } from '../../data/repFooty';
import { experimentOn, setExperiment } from '../../labs/flags';
import { fitByKickoff } from '../../systems/kickoffFitness';
import { squadStrength } from '../../systems/league';
import { leagueSeasonView } from '../../systems/leagueSeasonView';
import { autoPick, isFieldable } from '../../systems/lineup';
import { lineupAbsences, nonRepReservations, reservationCovers } from '../../systems/playerAvailability';
import { confirmRepCall } from '../../systems/repCommit';
import { currentRepGame, currentRepSeries } from '../../systems/repDuty';
import { repSide } from '../../systems/repFooty';
import { hashString } from '../../systems/rivals';

export const policies = ['off', 'release', 'keep'] as const;
export type RepPolicy = typeof policies[number];

/** A regular QA coach never gets stuck at the selectors. A repeat refusal must earn its place on rating. */
export function answerSelectors(state: GameState, policy: 'release' | 'keep' = 'release') {
  const game = currentRepGame(state);
  if (game?.status !== 'called') return;
  const ours = game.named.filter(p => p.clubId === state.clubId)
    .sort((a, b) => b.rating - a.rating || (a.playerId < b.playerId ? -1 : 1));
  const keep = policy === 'keep' ? ours[0]?.playerId : undefined;
  const answer = confirmRepCall(state, {
    season: state.season, week: state.week, support: currentRepSeries(state)?.support ?? 'bush',
    ...(keep ? { keep } : {}),
  });
  if (!answer.ok) throw Error(answer.message);
}

/** Independent unconstrained draw. Distinguishes a binding limit from a club just happening to send four. */
function supply(state: GameState) {
  const view = leagueSeasonView(state)!;
  const booked = new Set(nonRepReservations(state).filter(a => reservationCovers(a, state.week)).map(a => a.playerId));
  const absent = lineupAbsences(state, booked);
  const clubs = view.instance.entrantIds.map(id => {
    const own = id === state.clubId;
    const squad = own ? state.squad : state.league.clubs.find(c => c.id === id)!.squad!;
    const fit = squad.filter(p => own ? fitByKickoff(p, state, absent) : isFieldable(p))
      .map(p => p.injuredWeeks ? { ...p, injuredWeeks: 0 } : p);
    return { id, own, strength: squadStrength(squad), fit };
  }).sort((a, b) => b.strength - a.strength || a.id.localeCompare(b.id));
  const pool = clubs.flatMap(c => c.fit).sort((a,b) => overallRating(b) - overallRating(a) || (a.id < b.id ? -1 : 1));
  const free = new Set(REP_SIDES.flatMap(side => {
    const team = autoPick(pool.filter(p => repSide(p.id) === side));
    return [...team.starters, ...team.bench];
  }));
  const call = currentRepGame(state);
  const named = call && 'named' in call ? call.named : [];
  return clubs.map(({ id, own, strength, fit }, i) => ({
    id, own, strength, rank: i + 1, fit: fit.length, demand: fit.filter(p => free.has(p.id)).length,
    named: named.filter(p => p.clubId === id).length,
  }));
}

function observation(before: GameState, after: GameState, clubs: ReturnType<typeof supply>) {
  const view = leagueSeasonView(after)!;
  const game = currentRepSeries(after)?.games.find(g => g.week === before.week);
  if (game && game.status !== 'played' && game.status !== 'cancelled') throw Error('Unsettled rep match');
  const played = game?.status === 'played' ? game : undefined;
  const travellers = played?.players ?? [];
  const players = travellers.filter(p => p.clubId === before.clubId);
  const scores = view.fixtures.filter(f => f.instance.id === view.instance.id && f.slot === before.week);
  const byClub = clubs.map(({ id, ...c }) => {
    const away = travellers.filter(p => p.clubId === id).length;
    const f = scores.find(r => r.fixture.homeId === id || r.fixture.awayId === id);
    if (!f || !f.fixture.result) throw Error('Missing a league score on a rep date');
    const won = f.winnerId === id;
    const o = f.fixture.homeId === id ? f.fixture.awayId : f.fixture.homeId;
    return { ...c, away, won, walkover: f.decider === 'forfeit', opposite: travellers.filter(p => p.clubId === o).length };
  });
  const count = (side: 'bush' | 'beach') => travellers.filter(p => p.side === side).length;
  const kept = played?.refusal;
  const stateOf = (s: GameState) => s.squad.find(p => p.id === kept?.playerId)?.morale;
  return {
    season: before.season, week: before.week, clubs: byClub, status: game?.status ?? 'off',
    bush: played?.bush ?? 0, beach: played?.beach ?? 0, bushPlayers: count('bush'), beachPlayers: count('beach'),
    payment: played?.payment ?? 0, refused: kept?.cost ?? 0, ...(kept ? { before: stateOf(before), after: stateOf(after) } : {}),
    injuries: travellers.filter(p => p.injury > 0).length, ownInjuries: players.filter(p => p.injury > 0).length,
    bushRating: travellers.filter(p => p.side === 'bush').reduce((n, p) => n + p.rating, 0),
    beachRating: travellers.filter(p => p.side === 'beach').reduce((n, p) => n + p.rating, 0),
    injuryWeeks: travellers.reduce((n, p) => n + p.injury, 0),
    xp: players.reduce((n, p) => n + (p.xp ?? 0), 0), unused: players.filter(p => !p.played).length,
  };
}
export type RepObservation = ReturnType<typeof observation>;

export function repTrial(policy: RepPolicy, target: 0 | 1 | 2 | 'earned') {
  // The balanced sample wins one or two setup titles. The independent
  // sample plays Local normally and stays at its earned rank for three years.
  const controlled = target !== 'earned';
  let division: 0 | 1 | 2 = controlled ? target : 0;
  const warmup = Math.max(1, division);
  const weeks: RepObservation[] = [];
  let leagueForfeits = 0, leagueFixtures = 0;
  const previous = experimentOn('rep-footy');
  let fingerprint: number | undefined, asLive: number | undefined;
  let inputs: ReturnType<typeof supply> | undefined;
  return {
    controlled, warmup, weeks,
    get division() { return division; },
    get totals() { return { leagueForfeits, leagueFixtures }; },
    get fingerprint() { return fingerprint; },
    get asLive() { return asLive; },
    start() { setExperiment('rep-footy', false); },
    finish() { setExperiment('rep-footy', previous); },
    nextLeague(closed: GameState) {
      if (closed.season === warmup) {
        if (!controlled) {
          const opener = closed.history.find(row => row.season === 1);
          if (!opener) throw Error('Missing first League season');
          division = opener.premiership ? 1 : 0;
        }
        fingerprint = hashString(canonicalLeagueJson(closed));
        // Compare the same seed under both settings without masking any other setup difference.
        asLive = hashString(canonicalLeagueJson({ ...closed, settings: { ...closed.settings, liveRivals: true } }));
        setExperiment('rep-footy', policy !== 'off');
      }
      return closed.competitions!.world!.divisions.find(d => d.rank === Math.min(closed.season, division))!.id;
    },
    before(state: GameState) {
      inputs = undefined;
      if (state.season <= warmup) return;
      if (!!currentRepSeries(state) !== (policy !== 'off')) throw Error('Annual experiment mismatch');
      if (REP_RULES.weeks.some(w => w === state.week)) inputs = supply(state);
      if (policy !== 'off') answerSelectors(state, policy);
    },
    after(before: GameState) {
      if (before.season <= warmup) return;
      if (inputs) weeks.push(observation(before, getState(), inputs));
      const view = leagueSeasonView(getState())!;
      for (const f of view.fixtures) if (f.slot === before.week && f.instance.id === view.instance.id && f.stageKind === 'league' && f.status === 'completed') {
        leagueFixtures++;
        if (f.decider === 'forfeit') leagueForfeits++;
      }
    },
  };
}
