// src/match/core/field.ts — the playing surface in metres (BAK-207 §3.2) and
// the mapping to the engine contract's field coords (fx 0..100 along, fy
// 0..100 across) that the renderer, overlay and MatchEvents already use.
import { clamp, type Vec } from './vec';
import { MATCH_PREVIEW } from '../preview';
import { bootFieldLength } from '../fieldSettings';
import type { Side } from './snapshot';

/** Try-line to try-line. */
export const FIELD_LENGTH = MATCH_PREVIEW?.fieldLength ?? bootFieldLength();
export const MID_X = FIELD_LENGTH / 2;
/**
 * A marked line, in metres from its try line. Every field is marked as 100 "line
 * metres" long whatever its length, so the 10, 20, 30, 40 and 50 squeeze up on a
 * shorter field (the 20 is 12 m out on 60 m, 16 m on 80 m, 20 m on 100 m). Use it
 * where the rules name a line (the 40/20, the 20 m restart), not for a physical
 * distance (the 10 m back at the ruck, a kick's range, a run).
 */
export const lineM = (n: number): number => n * FIELD_LENGTH / 100;
/** Touchline to touchline. */
export const FIELD_WIDTH = 68;
/** Depth of each in-goal behind the try-line. */
export const IN_GOAL = 10;
/** Halfway across. */
export const MID_Y = FIELD_WIDTH / 2;

/** Both interchange benches are just outside the near touchline, either side of halfway. */
export const INTERCHANGE_BENCH = { seats: 5, fromHalfwayM: 5, seatM: 2.4, backM: 3.1 } as const;

export function benchSeat(side: Side, seat: number): Vec {
  const { fromHalfwayM, seatM, backM } = INTERCHANGE_BENCH;
  return { x: MID_X + (side === 'home' ? -1 : 1) * (fromHalfwayM + seat * seatM), y: FIELD_WIDTH + backM };
}

/** Engine-contract field point (ARCHITECTURE §6): fx 0..100 along, fy 0..100 across. */
export interface FieldPt {
  fx: number;
  fy: number;
}

export function toFieldPt(p: Vec, length = FIELD_LENGTH): FieldPt {
  return { fx: length === 100 ? p.x : p.x / length * 100, fy: (p.y / FIELD_WIDTH) * 100 };
}

export function fromFieldPt(f: FieldPt, length = FIELD_LENGTH): Vec {
  return { x: length === 100 ? f.fx : f.fx / 100 * length, y: (f.fy / 100) * FIELD_WIDTH };
}

/** Keep a point on the field including the in-goals (`margin` metres inside the lines). */
export function clampToGround(p: Vec, margin = 0): Vec {
  const x = clamp(p.x, -IN_GOAL + margin, FIELD_LENGTH + IN_GOAL - margin);
  const y = clamp(p.y, margin, FIELD_WIDTH - margin);
  // Already on the ground (nearly always): the same point, no new object.
  return x === p.x && y === p.y ? p : { x, y };
}

/** Inside the field of play (between the try-lines and touchlines). */
export function inPlay(p: Vec): boolean {
  return p.x >= 0 && p.x <= FIELD_LENGTH && p.y >= 0 && p.y <= FIELD_WIDTH;
}

/** In the in-goal that a side attacking in `dir` (+1 toward x=100) scores in. */
export function inGoal(p: Vec, dir: 1 | -1): boolean {
  if (p.y < 0 || p.y > FIELD_WIDTH) return false;
  return dir > 0 ? p.x > FIELD_LENGTH && p.x <= FIELD_LENGTH + IN_GOAL : p.x < 0 && p.x >= -IN_GOAL;
}

/** Over a touchline or dead-ball line. */
export function outOfBounds(p: Vec): boolean {
  return p.y < 0 || p.y > FIELD_WIDTH || p.x < -IN_GOAL || p.x > FIELD_LENGTH + IN_GOAL;
}
