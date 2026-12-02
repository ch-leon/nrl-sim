// src/systems/gear.ts — the club loop's kit bag (Stage 4, #1006,
// docs/specs/club-loop-stage-4.md). `grantGear` is the only way an item enters a
// career. Wearing (#1007), effects (#1008 to #1010) and the sources that call it
// (#1012 to #1014) come later; nothing calls it yet.
import type { GameState } from '../core/state';
import type { GearId, GearSource } from '../data/gear';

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
 * the result it came from are saved together. Unworn: putting it on is #1007's.
 */
export function grantGear<S extends GearCareer>(state: S, gearId: GearId, source: GearSource): GrantGearResult<S> {
  const gear = state.clubLoop.gear;
  if (gear.owned.some(o => o.gearId === gearId)) return { state, alreadyOwned: true };
  const elapsedIntervals = state.competitions?.calendar?.elapsedIntervals ?? 0;
  const owned = [...gear.owned, { gearId, season: state.season, elapsedIntervals, source }];
  return { state: { ...state, clubLoop: { ...state.clubLoop, gear: { ...gear, owned } } }, alreadyOwned: false };
}
