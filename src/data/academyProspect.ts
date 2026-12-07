import { STAT_MAX } from '../config';
import type { Player } from '../core/state';
import { overallRating, shownStats } from './player';
import { withTrait, withoutTrait } from './traits';
import { createCeilings } from '../systems/potential';

export const JUNIOR_MIN_AGE = 17;
export const JUNIOR_MAX_AGE = 19;

export function academyStatRange(level: number): readonly [number, number] {
  return [26 + 4 * level, 42 + 5 * level];
}

/** Apply the entry-only Academy terms after the prospect's stats have been chosen. */
export function academyProspect(player: Player, level: number): Player {
  const ceilings = { ...createCeilings(player) };
  for (const key of shownStats(player.position)) {
    ceilings[key] = Math.min(STAT_MAX, ceilings[key]! + 2 * level);
  }
  const traits = withoutTrait(withoutTrait(player.traits, 'youngGun'), 'veteran');
  return {
    ...player, ceilings, traits: level >= 2 ? withTrait(traits, 'youngGun') : traits,
    junior: true, wage: Math.round(overallRating(player) * 8 + 60), contractWeeks: 0,
  };
}
