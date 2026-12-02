import type { Player } from '../core/state';
import { AU_PACK } from '../content/au';
import { makeRng } from '../utils/rng';
import { generatePlayerAround } from './player';
import { MICK_NAME } from './mickDerby';

/** The collectible has one starting definition. Identity and contracts come from the receiving career. */
export function mickProspect(id: string): Player {
  const player = generatePlayerAround(makeRng(7141), 59, { age: 18, position: 'halfback', names: AU_PACK.names, seasonWeeks: 25 });
  return { ...player, id, name: MICK_NAME };
}
