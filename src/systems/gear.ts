// The club loop's kit bag (Stage 4, docs/specs/club-loop-stage-4.md).
import type { Events } from '../core/events';
import type { CalendarSlot, GameState, Player, WornGear } from '../core/state';
import { gearDef, type GearDef, type GearId, type GearSource } from '../data/gear';
import { clubLoopOn, slotAfter } from './clubLoop';
import { awayPlayerIds } from './playerAvailability';

/** What `grantGear` needs from a career: its season, its calendar and its kit bag. */
export type GearCareer = Pick<GameState, 'season' | 'competitions' | 'clubLoop'>;

export type GrantGearResult<S extends GearCareer> =
  | { state: S; alreadyOwned: false }
  | { state: S; alreadyOwned: true };

/**
 * Put `gearId` in the kit bag, at the slot the career is on, recording `source`.
 * A club owns one of each: if it already owns the item, the career comes back
 * unchanged with `alreadyOwned`, so settling the same result twice hands out
 * nothing twice. Run it inside the change that settles its source, so the item and
 * the result it came from are saved together. The item starts unworn.
 */
export function grantGear<S extends GearCareer>(state: S, gearId: GearId, source: GearSource): GrantGearResult<S> {
  const gear = state.clubLoop.gear;
  if (gear.owned.some(o => o.gearId === gearId)) return { state, alreadyOwned: true };
  const elapsedIntervals = state.competitions?.calendar?.elapsedIntervals ?? 0;
  const owned = [...gear.owned, { gearId, season: state.season, elapsedIntervals, source }];
  return { state: { ...state, clubLoop: { ...state.clubLoop, gear: { ...gear, owned } } }, alreadyOwned: false };
}

export interface WornGearView {
  item: GearDef;
  assignment: WornGear;
  wornIn: boolean;
}

/** The saved assignment and whether a League slot has settled since it went on. */
export function wornGear(state: GameState, playerId: string): WornGearView | null {
  if (!clubLoopOn(state) || !state.squad.some(p => p.id === playerId && !p.junior && !p.departed)) return null;
  const { owned, worn } = state.clubLoop.gear;
  const item = owned.find(o => worn[o.gearId]?.playerId === playerId);
  if (!item) return null;
  const assignment = worn[item.gearId]!;
  return { item: { ...gearDef(item.gearId) }, assignment: { ...assignment }, wornIn: slotAfter(state.clubLoop.lastPaidSlot, assignment) };
}

interface GearMove {
  item: GearDef;
  from: WornGear | null;
  to: WornGear | null;
  /** The slot whose settlement wears this item in. */
  worksAfter: CalendarSlot | null;
}

type Wearer = Pick<Player, 'id' | 'name'>;

export interface GearPreview {
  item: GearDef;
  playerId: string | null;
  player: Wearer | null;
  wearer: Wearer | null;
  current: WornGearView | null;
  moves: GearMove[];
}

export type GearPreviewResult =
  | { ok: true; preview: GearPreview }
  | { ok: false; reason: 'closed' | 'not-owned' | 'player' | 'away'; message: string };

/** A move between two wearers exchanges their items. An unworn item replaces
 * the recipient's old one, which goes back in the bag. Neither move costs anything. */
export function previewGear(state: GameState, gearId: GearId, playerId: string | null): GearPreviewResult {
  const calendar = state.competitions?.calendar;
  if (!clubLoopOn(state) || !calendar) return { ok: false, reason: 'closed', message: 'The kit bag is closed in this career.' };
  const { owned, worn } = state.clubLoop.gear;
  if (!owned.some(o => o.gearId === gearId)) return { ok: false, reason: 'not-owned', message: 'The club does not own that gear.' };
  const player = state.squad.find(p => p.id === playerId && !p.junior && !p.departed);
  if (playerId !== null && !player) return { ok: false, reason: 'player', message: 'Only signed squad players can wear gear.' };
  const assignment = worn[gearId];
  const from = assignment ? { ...assignment } : null;
  const wearer = state.squad.find(p => p.id === from?.playerId);
  const away = awayPlayerIds(state);
  const absent = [wearer, player].find(p => p && away.has(p.id));
  if (absent) return { ok: false, reason: 'away', message: `${absent.name} is away from the club.` };

  const item = { ...gearDef(gearId) };
  const current = player ? wornGear(state, player.id) : null;
  const moves: GearMove[] = [];
  if ((from?.playerId ?? null) !== playerId) {
    const slot = { season: state.season, elapsedIntervals: calendar.elapsedIntervals };
    const worksAfter = {
      season: state.competitions!.leagueCareer!.phase === 'next-season-choice' ? slot.season + 1 : slot.season,
      elapsedIntervals: slot.elapsedIntervals + 1,
    };
    moves.push({ item, from, to: player ? { ...slot, playerId: player.id } : null, worksAfter: player ? worksAfter : null });
    if (current) moves.push({ item: current.item, from: current.assignment,
      to: wearer ? { ...slot, playerId: wearer.id } : null, worksAfter: wearer ? worksAfter : null });
  }
  return { ok: true, preview: { item, playerId,
    player: player ? { id: player.id, name: player.name } : null,
    wearer: wearer ? { id: wearer.id, name: wearer.name } : null, current, moves } };
}

/** Install the moves from the preview just recomputed against this state. */
export function applyGear(state: GameState, preview: GearPreview): GameState {
  const gear = state.clubLoop.gear;
  const worn = { ...gear.worn };
  for (const move of preview.moves) {
    if (move.to) worn[move.item.id] = { ...move.to };
    else delete worn[move.item.id];
  }
  return { ...state, clubLoop: { ...state.clubLoop, gear: { ...gear, worn } } };
}

/** Clear departing squad players' assignments while leaving the club's ownership intact. */
export function returnDepartingGear(state: GameState, leaving: readonly Player[]): { state: GameState; notices: Events['ui:notify'][] } {
  const gear = state.clubLoop.gear;
  if (!leaving.length || !gear.owned.length) return { state, notices: [] };
  const worn = { ...gear.worn };
  const notices: Events['ui:notify'][] = [];
  for (const { gearId } of gear.owned) {
    const player = leaving.find(p => p.id === worn[gearId]?.playerId);
    if (!player) continue;
    delete worn[gearId];
    notices.push({ text: `${gearDef(gearId).name} is back in the kit bag. ${player.name} left it on the peg.`, kind: 'info', quiet: true });
  }
  return { state: notices.length ? { ...state, clubLoop: { ...state.clubLoop, gear: { ...gear, worn } } } : state, notices };
}
