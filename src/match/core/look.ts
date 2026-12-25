// src/match/core/look.ts — the way a player looks, for the picture only.
// A slow or standing man's heading twitches from tick to tick as he shuffles for
// position, and a picture drawn straight from it flips left and right on the spot.
// The look eases after the heading and ignores a small wobble. Presentation only:
// the sim writes it and never reads it back, so no match changes.
import { TICK_S } from './engine';
import type { Vec } from './vec';

export interface Look extends Vec {
  /** The eased heading, as an angle. */
  eased: number;
  /** The angle he looks along. */
  angle: number;
  /** Where he was last tick: a man set down somewhere new looks his new way at once. */
  from: Vec;
  /** A defender with his eyes on the ball while he shuffles or drops back. */
  watching: boolean;
}

/** Seconds to ease onto a new heading, and the wobble ignored either side of it (radians), standing and at a run. */
const EASE_S = [.5, .05] as const;
const WOBBLE = [.7, .175] as const;
/** m/s from which he turns like a runner. */
const RUN_SPEED = 4;
/** A defender this near and far (m) from the ball watches it, up to this pace (m/s). */
const WATCH_M = [3, 24] as const;
const WATCH_SPEED = 4;
/** He turns his eyes to the ball once his feet point this far off it (cosine), and back once they nearly agree. */
const WATCH_FROM = .55;
const WATCH_UNTIL = .8;
/** Further than anyone runs in a tick (m): he was placed there. */
const PLACED_M = .9;

const turn = (to: number, from: number): number => {
  const d = to - from;
  return d > Math.PI ? d - 2 * Math.PI : d < -Math.PI ? d + 2 * Math.PI : d;
};
const at = (r: readonly [number, number], run: number): number => r[0] + (r[1] - r[0]) * run;

export function makeLook(pos: Vec, heading: Vec): Look {
  const angle = Math.atan2(heading.y, heading.x);
  return { x: heading.x, y: heading.y, eased: angle, angle, from: { x: pos.x, y: pos.y }, watching: false };
}

/**
 * Follow the heading for one tick, or the `ball` for a defender whose feet point away from it.
 * `snap` takes the heading as it is: a man in contact is drawn from the contact itself.
 */
export function stepLook(look: Look, pos: Vec, heading: Vec, speed: number, snap: boolean, ball: Vec | null): void {
  const placed = Math.abs(pos.x - look.from.x) > PLACED_M || Math.abs(pos.y - look.from.y) > PLACED_M;
  look.from.x = pos.x;
  look.from.y = pos.y;
  let to = Math.atan2(heading.y, heading.x);
  if (snap || placed) {
    look.watching = false;
    look.eased = look.angle = to;
    look.x = heading.x;
    look.y = heading.y;
    return;
  }
  const bx = ball ? ball.x - pos.x : 0;
  const by = ball ? ball.y - pos.y : 0;
  const far = Math.hypot(bx, by);
  look.watching = far > WATCH_M[0] && far < WATCH_M[1] && speed < WATCH_SPEED
    && (bx * heading.x + by * heading.y) / far < (look.watching ? WATCH_UNTIL : WATCH_FROM);
  if (look.watching) to = Math.atan2(by, bx);
  const run = Math.min(1, speed / RUN_SPEED);
  look.eased = turn(look.eased + turn(to, look.eased) * (1 - Math.exp(-TICK_S / at(EASE_S, run))), 0);
  const off = turn(look.eased, look.angle);
  const slack = at(WOBBLE, run);
  if (Math.abs(off) <= slack) return;
  look.angle = turn(look.eased - Math.sign(off) * slack, 0);
  look.x = Math.cos(look.angle);
  look.y = Math.sin(look.angle);
}
