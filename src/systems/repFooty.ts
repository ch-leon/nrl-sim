// The selectors' call (#1926). No writes, career RNG draws or calendar hooks.
import { ON_FIELD } from '../config';
import type { GameState, Player } from '../core/state';
import { supportedCampCalendar } from '../data/playerAssignments';
import { overallRating } from '../data/player';
import { REP_RULES, REP_SIDES, REP_TEAMS, type RepSide } from '../data/repFooty';
import { BENCH } from '../match/league/bench';
import { teamSheetFromSquad } from '../match/league/sheets';
import { fitByKickoff } from './kickoffFitness';
import { autoPick, isFieldable, resolveLineup } from './lineup';
import { playMatchJob, type MatchJob } from './matchJobs';
import { clubReservations, lineupAbsences, reservationCovers } from './playerAvailability';
import { hashString } from './rivals';
import { ownLeague } from './sponsorFixture';

export function repSide(id: string): RepSide {
  const key = id.replace(/^twin:/, '').replace(/^opening:[^:]+:/, '');
  return REP_SIDES[(hashString(`${key}:rep-v${REP_RULES.hashVersion}`) >>> 16) & 1]!;
}

// Season opt-in and demo entitlement belong to the eventual series owner.
function gameNumber(state: GameState): number {
  const c = state.competitions;
  if (state.season < 2 || state.cardWeek || state.roguelite || (state.pack ?? 'au') !== 'au'
    || c?.leagueCareer?.phase !== 'active' || !supportedCampCalendar(c, 'au')) return 0;
  return REP_RULES.weeks.findIndex(week => week === state.week) + 1;
}

export interface RepPick {
  playerId: string;
  clubId: string;
  side: RepSide;
  rating: number;
}

interface Field {
  players: Map<string, Player>;
  candidates: RepPick[];
  limits: Map<string, number>;
}

function ranked(a: RepPick, b: RepPick): number {
  return b.rating - a.rating || (a.playerId < b.playerId ? -1 : a.playerId > b.playerId ? 1 : 0);
}

/** Project the coach's recovery before kick-off. Rivals only heal after Saturday. */
function field(state: GameState): Field {
  const players = new Map<string, Player>();
  const candidates: RepPick[] = [];
  const limits = new Map<string, number>();
  const reserved = new Set(clubReservations(state).filter(r => reservationCovers(r, state.week)).map(r => r.playerId));
  const absent = lineupAbsences(state, reserved);
  for (const clubId of ownLeague(state)?.entrantIds ?? []) {
    const ours = clubId === state.clubId;
    const squad = ours ? state.squad : state.league.clubs.find(c => c.id === clubId)?.squad ?? [];
    const fit = squad.filter(p => ours ? fitByKickoff(p, state, absent) : isFieldable(p));
    const limit = Math.min(REP_RULES.maxAway, fit.length - REP_RULES.minimumLeft);
    if (limit <= 0) continue;
    limits.set(clubId, limit);
    for (const p of fit) {
      players.set(p.id, p.injuredWeeks > 0 ? { ...p, injuredWeeks: 0 } : p);
      candidates.push({ playerId: p.id, clubId, rating: overallRating(p), side: repSide(p.id) });
    }
  }
  return { players, candidates: candidates.sort(ranked), limits };
}

const full = ON_FIELD + BENCH.size;
const count = (picks: RepPick[], side: RepSide) => picks.filter(p => p.side === side).length;

/** Two sides share each club's allowance. Check the supply for each side and the
 * combined supply before dropping a pick. A scarce ninth starter beats a bench place. */
function capacity(pool: RepPick[], limits: Map<string, number>) {
  let bush = 0, beach = 0, total = 0;
  for (const [clubId, limit] of limits) {
    const club = pool.filter(p => p.clubId === clubId);
    bush += Math.min(limit, count(club, 'bush'));
    beach += Math.min(limit, count(club, 'beach'));
    total += Math.min(limit, club.length);
  }
  return { minimum: Math.min(bush, beach, Math.floor(total / 2), ON_FIELD),
    places: Math.min(total, Math.min(full, bush) + Math.min(full, beach)) };
}

function pickSide(pool: RepPick[], players: Map<string, Player>, side: RepSide): RepPick[] {
  const eligible = pool.filter(p => p.side === side);
  const lineup = autoPick(eligible.map(p => players.get(p.playerId)!));
  const named = new Set([...lineup.starters, ...lineup.bench]);
  return eligible.filter(p => named.has(p.playerId));
}

/** null calls off the game and releases both sides. Never pick one side first. */
export function selectRepTeams(state: GameState): RepPick[] | null {
  if (!gameNumber(state)) return null;
  const { candidates, players, limits } = field(state);
  const target = capacity(candidates, limits);
  if (target.minimum < ON_FIELD) return null;
  let pool = candidates;
  for (;;) {
    const picks = REP_SIDES.flatMap(side => pickSide(pool, players, side));
    const excess = [...limits].filter(([id, limit]) => picks.filter(p => p.clubId === id).length > limit);
    if (!excess.length) return picks;
    const over = new Set(excess.map(([id]) => id));
    // Drop one at a time. Re-picking can itself resolve another club's excess.
    const drop = picks.filter(p => over.has(p.clubId)).sort(ranked).reverse().find(p => {
      const available = capacity(pool.filter(q => q !== p), limits);
      return available.minimum === ON_FIELD && available.places === target.places;
    });
    if (!drop) throw new Error('No legal rep selection');
    pool = pool.filter(p => p !== drop);
  }
}

/** Recheck the saved call before travel. The one optional refusal belongs to
 * the coach. A withdrawal never reopens the call or brings in a new club pick. */
export function repDeparture(state: GameState, named: RepPick[], keep?: string): RepPick[] | null {
  if (!gameNumber(state)) return null;
  if (keep !== undefined && !named.some(p => p.clubId === state.clubId && p.playerId === keep))
    throw new Error('Invalid rep refusal');
  const { candidates, limits } = field(state);
  const byId = new Map(candidates.map(p => [p.playerId, p]));
  const original = new Set(named.map(p => p.playerId));
  if (original.size !== named.length || named.some(p => repSide(p.playerId) !== p.side))
    throw new Error('Invalid rep call');
  const available = named.filter(p => p.playerId !== keep && byId.get(p.playerId)?.clubId === p.clubId);
  const crowded = new Set([...limits].filter(([id, limit]) =>
    available.filter(p => p.clubId === id).length > limit).map(([id]) => id));

  // Lock unaffected calls. Where an injury has reduced a club's allowance,
  // decide which of its original travellers can still go alongside the other gaps.
  const picks = available.filter(p => !crowded.has(p.clubId));
  for (const p of picks) limits.set(p.clubId, limits.get(p.clubId)! - 1);
  const gaps = named.filter(p => !picks.includes(p));
  const reserves = candidates.filter(p => p.clubId !== state.clubId && !original.has(p.playerId)
    && !crowded.has(p.clubId) && limits.get(p.clubId));

  // When two gaps compete for the last club place, try moving an earlier
  // replacement to another club before giving up a starter.
  const replacements = new Map<RepPick, RepPick>();
  function fill(gap: RepPick, seen: Set<RepPick>): boolean {
    if (seen.has(gap)) return false;
    seen.add(gap);
    const taken = [...replacements.values()];
    const options = reserves.filter(p => p.side === gap.side && p.clubId !== gap.clubId);
    if (available.includes(gap)) options.unshift(gap);
    const free = options.find(p => !taken.includes(p)
      && taken.filter(q => q.clubId === p.clubId).length < limits.get(p.clubId)!);
    if (free) {
      replacements.set(gap, free);
      return true;
    }
    for (const p of options) {
      for (const [other, prior] of [...replacements]) {
        if (prior.clubId !== p.clubId || (taken.includes(p) && prior !== p)) continue;
        if (seen.has(other)) continue;
        replacements.delete(other);
        replacements.set(gap, p);
        if (fill(other, seen)) return true;
        replacements.delete(gap);
        replacements.set(other, prior);
      }
    }
    return false;
  }
  while (gaps.length) {
    const current = [...picks, ...replacements.values()];
    gaps.sort((a, b) => count(current, a.side) - count(current, b.side) || ranked(a, b));
    fill(gaps.shift()!, new Set());
  }
  picks.push(...replacements.values());
  return REP_SIDES.every(side => count(picks, side) >= ON_FIELD) ? picks : null;
}

/** Build a worker-compatible job from final travellers, using only the saved draw seed. */
export function repMatchJob(state: GameState, picks: RepPick[]): MatchJob {
  const game = gameNumber(state);
  const career = state.competitions?.leagueCareer;
  if (!career || !game) throw new Error('No rep match scheduled');
  const { players, limits, candidates } = field(state);
  const byId = new Map(candidates.map(p => [p.playerId, p]));
  for (const p of picks) {
    const eligible = byId.get(p.playerId);
    const left = limits.get(p.clubId);
    if (!eligible || !left || p.clubId !== eligible.clubId || p.side !== eligible.side)
      throw new Error('Invalid rep traveller');
    byId.delete(p.playerId);
    limits.set(p.clubId, left - 1);
  }
  function sheet(side: RepSide) {
    const squad = picks.filter(p => p.side === side).map(p => players.get(p.playerId)!);
    if (squad.length < ON_FIELD || squad.length > full) throw new Error('Invalid rep team');
    const team = REP_TEAMS[side];
    return teamSheetFromSquad(squad, side, team.name, team.colors, resolveLineup(autoPick(squad), squad));
  }
  const seed = hashString(`hotplate:${career.scheduleSeed}:${state.season}:${game}`);
  return { home: sheet('bush'), away: sheet('beach'), opts: { seed, weather: state.weather ?? 'clear', goldenPoint: true } };
}

export function playRepMatch(state: GameState, picks: RepPick[]) {
  return playMatchJob(repMatchJob(state, picks));
}
