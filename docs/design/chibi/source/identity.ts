// A small cast built on the real player identity and kit resolvers, with no career reads.
import { buildKit, type Kit } from '../../src/art/match/kit';
import { appearanceFor, type Appearance } from '../../src/art/prototype/player';
import type { Position } from '../../src/core/state';

export interface Player {
  id: string;
  position: Position;
  label: string;
  look: Appearance;
}

function player(id: string, position: Position, label: string): Player {
  return { id, position, label, look: appearanceFor(id, position) };
}

export const squad = [
  player('demo-792', 'halfback', 'Halfback'),
  player('demo-978', 'prop', 'Prop'),
  player('demo-132', 'winger', 'Winger'),
  player('demo-38', 'hooker', 'Hooker'),
];

export interface Strip {
  name: string;
  kit: Kit;
  /** An authored neutral keyline and pants, local to the study. */
  piping: number;
  shorts: number;
}
const ivory = 0xfff4da;
const pearl = 0xf6f5fd;
const strip = (
  name: string,
  shirt: number,
  trim: number,
  pattern: Kit['pattern'],
  shorts: number,
  piping = pearl,
): Strip => ({ name, kit: buildKit(shirt, trim, pattern), piping, shorts });
export const strips = [
  strip('Harbour', 0x263f73, 0xe43146, 'v', pearl),
  strip('Valley', 0x802747, 0xffbb40, 'hoops', 0x632440, ivory),
  strip('Coast', 0x028975, 0xf24d48, 'hoops', pearl),
  strip('Midnight', 0x2a2942, 0xf46199, 'sleeves', 0x353554, 0x7de4c6),
  strip('Royals', 0x7443b5, 0xf5bc51, 'stripes', 0x492674, ivory),
  strip('Goldfields', 0x1768bb, 0xffc52e, 'v', 0x24509b, ivory),
  strip('Snowline', 0xeeeef7, 0xd62339, 'v', 0xf3f2fb, 0x782843),
  strip('Ranges', 0x8cc94b, 0x204a7f, 'plain', pearl),
];
