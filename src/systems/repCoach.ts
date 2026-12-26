import type { GameState } from '../core/state';
import type { RepJob, RepPick, RepSide } from '../data/repFooty';
import { REP_RULES } from '../data/repFooty';
import { repPool } from './repFooty';
import { repTally } from './repHonours';

/** A serving coach must win. After losing the job he must earn it in a later club season. */
export function repJob(state: GameState, season: number): RepJob | undefined {
  const last = state.competitions?.repFooty?.find(s => s?.season === season - 1);
  if (last?.job) {
    if (!last.support || last.games.length !== REP_RULES.weeks.length
      || last.games.some(g => g.status !== 'played' && g.status !== 'cancelled')) return;
    const wins = repTally(last);
    return wins[last.support] > wins[last.support === 'bush' ? 'beach' : 'bush'] ? 'retained' : undefined;
  }
  const club = state.history.find(h => h.season === season - 1);
  return club?.premiership ? 'title' : club?.ladderPosition === 1 ? 'ladder' : undefined;
}

type Selection = { ok: true; picks: RepPick[] } | { ok: false; message: string };

/** Start with the ordinary departure, including any one refusal. The rep coach can replace
 * anyone on his own side. Remaining club calls are promises, not a way to hide more refusals. */
export function coachedTeams(state: GameState, side: RepSide, baseline: RepPick[], selection: readonly string[],
  keep?: string, pool = repPool(state)): Selection {
  const { candidates, limits } = pool;
  const number = baseline.filter(p => p.side === side).length;
  if (!Array.isArray(selection) || selection.length !== number || new Set(selection).size !== number)
    return { ok: false, message: `Choose ${number} different players.` };
  const desired = new Set(selection);
  const chosen = candidates.filter(p => p.side === side && desired.has(p.playerId));
  if (chosen.length !== number || keep && desired.has(keep))
    return { ok: false, message: 'That player can’t travel for this side.' };
  const ours = baseline.filter(p => p.clubId === state.clubId);
  if (ours.some(p => p.side === side && !desired.has(p.playerId)))
    return { ok: false, message: 'Use Keep home on the call first. You can keep one bloke per game.' };
  if (keep && chosen.some(p => p.clubId === state.clubId && !ours.some(q => q.playerId === p.playerId)))
    return { ok: false, message: 'A player from another club must cover a refusal.' };

  // Protect the opposition's size. If we need one of their club places, release their
  // lowest-rated player there and put the highest-ranked legal replacement in his place.
  const room = new Map(limits);
  const take = (p: RepPick) => {
    if (!room.get(p.clubId)) return false;
    room.set(p.clubId, room.get(p.clubId)! - 1);
    return true;
  };
  if (!chosen.every(take)) return { ok: false, message: 'That club would send more than four or have fewer than 13 fit.' };
  const rivals = baseline.filter(p => p.side !== side)
    .sort((a, b) => b.rating - a.rating || (a.playerId < b.playerId ? -1 : 1));
  const other = rivals.filter(take);
  if (other.filter(p => p.clubId === state.clubId).length < rivals.filter(p => p.clubId === state.clubId).length)
    return { ok: false, message: 'Your club has no more places across both teams.' };
  const original = new Set(rivals.map(p => p.playerId));
  for (const p of candidates) {
    if (other.length === rivals.length) break;
    if (p.side !== side && p.clubId !== state.clubId && !original.has(p.playerId) && take(p)) other.push(p);
  }
  if (other.length !== rivals.length) return { ok: false, message: 'The other side needs that club place to field its team.' };
  return { ok: true, picks: [...chosen, ...other].sort((a, b) =>
    a.side === b.side ? b.rating - a.rating || (a.playerId < b.playerId ? -1 : 1) : a.side === 'bush' ? -1 : 1) };
}
