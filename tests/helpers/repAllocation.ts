import type { GameState } from '../../src/core/state';
import { REP_SIDES, type RepPick } from '../../src/data/repFooty';
import { repPool } from '../../src/systems/repFooty';

/** Independent maximum-flow check of the selector and replacement search.
 * Count paths from each side through a vacant place, a player and his club.
 * Reserve nine places per side first, then open the remaining bench places. */
export function possibleTravellers(state: GameState, call?: RepPick[], keep?: string): number {
  const pool = repPool(state);
  const graph = new Map<string, Map<string, number>>();
  function edge(from: string, to: string, capacity = 1) {
    if (!graph.has(from)) graph.set(from, new Map());
    if (!graph.has(to)) graph.set(to, new Map());
    graph.get(from)!.set(to, capacity);
    graph.get(to)!.set(from, 0);
  }
  function addOne(node: string, seen: Set<string>): boolean {
    if (node === 'finish') return true;
    if (seen.has(node)) return false;
    seen.add(node);
    const outward = graph.get(node)!;
    for (const [next, left] of outward) {
      if (!left || !addOne(next, seen)) continue;
      outward.set(next, left - 1);
      const back = graph.get(next)!;
      back.set(node, back.get(node)! + 1);
      return true;
    }
    return false;
  }

  const locked: RepPick[] = [];
  const options: RepPick[] = [];
  const named = new Set(call?.map(p => p.playerId));
  for (const [club, places] of pool.limits) {
    const fit = pool.candidates.filter(p => p.clubId === club && p.playerId !== keep);
    const original = fit.filter(p => named.has(p.playerId));
    if (original.length > places) {
      options.push(...original);
      edge('club:' + club, 'finish', places);
    } else {
      locked.push(...original);
      edge('club:' + club, 'finish', places - original.length);
      if (!call || club !== state.clubId) options.push(...fit.filter(p => !named.has(p.playerId)));
    }
  }
  for (const p of options) {
    edge('player:' + p.playerId, 'club:' + p.clubId);
    if (!call) edge(p.side, 'player:' + p.playerId);
  }
  for (const gap of call ?? []) {
    if (locked.some(p => p.playerId === gap.playerId)) continue;
    const slot = 'slot:' + gap.playerId;
    edge(gap.side, slot);
    for (const p of options) {
      // Another original pick may only take his own place. A fresh call
      // can only cover a gap on his own side from a different club.
      if (p.side === gap.side && (named.has(p.playerId) ? p.playerId === gap.playerId : p.clubId !== gap.clubId)) {
        edge(slot, 'player:' + p.playerId);
      }
    }
  }
  for (const size of [9, 13]) {
    for (const side of REP_SIDES) {
      const filled = locked.filter(p => p.side === side).length;
      if (size === 9) edge('start', side, Math.max(0, size - filled));
      else graph.get('start')!.set(side, size - Math.max(9, filled));
    }
    while (addOne('start', new Set())) { /* all complete paths have unit player capacity */ }
    if (size === 9 && REP_SIDES.some(side => graph.get('start')!.get(side))) return 0;
  }
  return locked.length + REP_SIDES.reduce((n, side) => n + graph.get(side)!.get('start')!, 0);
}
