import type { Player } from '../core/state';
import { OUTLINE, type Kit } from './match/kit';
import { bentContactArm, fitLegs } from './match/limbs';
import { drawMomentPlayer, momentPoseAt } from './match/moments';
import { PixelBuffer } from './pixel';
import { drawHead } from './prototype/head';
import { appearanceFor, CENTRE, drawPrototypePlayer, PAINT_FOOT, PAINT_H, stand, WIDTH, type Appearance, type Facing } from './prototype/player';
import { add, blend, blendBody, body, contactPainter, type Body, type Point } from './prototype/tackle';

export type DrillPlayerPose = 'idle' | 'run' | 'launch' | 'stair' | 'winded' | 'pass' | 'catch' | 'lift' | 'liftSetup' | 'watch' | 'point' | 'bath' | 'kick';
export interface DrillPlayerFrame { pixels: PixelBuffer; anchor?: Point }

export function drillPlayerAppearance(id: string, player?: Pick<Player, 'appearanceKey' | 'position'>): Appearance {
  return appearanceFor(player?.appearanceKey ?? id, player?.position);
}

export interface DrillPose {
  body: Body;
  near: Point;
  far: Point;
  prop?: Point;
  gaze?: number;
  facing?: Facing;
}

const standing = (crouch = 0, lean = 0) => body([19, 27 + crouch], [19 + lean, 20 + crouch], [12 + lean, 3 + crouch],
  [22, 31], [23, 34], [16, 31], [15, 34]);

function pass(progress: number, catching: boolean): DrillPose {
  const hand = catching ? blend([31, 23], [21, 25], progress) : blend([21, 25], [31, 23], progress);
  return { body: standing(catching ? 1 + progress : 1 - progress, catching ? 2 - progress * 3 : progress * 3),
    near: hand, far: add(hand, -4, -2), prop: add(hand, 0, -2) };
}

const lowLift = body([17, 31], [23, 25], [17, 10], [24, 32], [25, 34], [13, 32], [14, 34]);
const lowGrip: Point = [31, 33];

function lift(progress: number): DrillPose {
  const middle = body([19, 27], [19, 20], [11, 3], [23, 31], [25, 34], [15, 31], [14, 34]);
  const high = body([19, 26], [18, 19], [11, 2], [23, 30], [25, 34], [15, 30], [14, 34]);
  const arms = (p: Point): [Point, Point] => [add(p, 0, 1), add(p, -5, 0)];
  const prop = progress < .5 ? blend(lowGrip, [29, 22], 2 * progress) : blend([29, 22], [25, 11], 2 * progress - 1);
  const [near, far] = arms(prop);
  return { body: progress < .5 ? blendBody(lowLift, middle, 2 * progress) : blendBody(middle, high, 2 * progress - 1),
    near, far, prop, gaze: Math.round(progress * 2) };
}

function stair(frame: number): DrillPose {
  const f = frame % 6;
  // One boot pushes off while the other lands on the next tread.
  const high = [3, 5, 6, 6, 5, 3][f]!;
  const sweep = [-8, -5, -1, 3, 7, 8][f]!;
  const planted = [6, 3, 0, -3, -6, -9][f]!;
  const forward = (f < 3 ? 1 : -1) * (frame < 6 ? 1 : -1);
  const lead: Point = [18 + sweep, 34 - high];
  const leadKnee: Point = [22 + Math.round(sweep / 2), 31 - high];
  const support: Point = [18 + planted, 34];
  const supportKnee: Point = [21 + Math.round(planted / 2), 30];
  const p = frame < 6 ? body([18, 27], [22, 20], [15, 3], leadKnee, lead, supportKnee, support)
    : body([18, 27], [22, 20], [15, 3], supportKnee, support, leadKnee, lead);
  return { body: p, near: [24 + forward * 5, 23 - forward * 3], far: [21 - forward * 5, 23 + forward * 3], gaze: 1 };
}

function watch(progress: number): DrillPose {
  const nod = Math.round(3 * Math.sin(Math.PI * progress));
  return { body: body([17, 29], [20, 22], [13, 5 + nod], [26, 30], [27, 34], [22, 30], [20, 34]),
    near: [28, 28 - Math.round(7 * progress)], far: [20, 27], gaze: nod === 0 ? 1 : 0 };
}

function bath(progress: number): DrillPose {
  const tuck = 1 - progress;
  return { body: body([19, 29], [19, 22], [12, 5], [25, 30 - 5 * tuck], [24, 34 - 6 * tuck], [15, 30 - 4 * tuck], [14, 34 - 5 * tuck]),
    near: blend([30, 17], [25, 24], progress), far: blend([5, 18], [12, 23], progress), facing: 'front' };
}

/** Body and hand targets in logical paint pixels, shared with the larger trial figure. */
export function drillPose(pose: DrillPlayerPose, frame: number): DrillPose | undefined {
  const progress = frame / 8;
  switch (pose) {
    case 'pass': return pass(progress, false);
    case 'catch': return pass(progress, true);
    case 'lift': return lift(progress);
    case 'liftSetup': return { body: blendBody(standing(), lowLift, progress),
      near: blend([24, 26], add(lowGrip, 0, 1), progress), far: blend([15, 27], add(lowGrip, -5, 0), progress), prop: lowGrip };
    case 'kick': {
      if (frame >= 2) return undefined;
      const { pose: body, ball, near, far } = momentPoseAt('kick', frame, true);
      return { body, near, far, prop: add(ball, 4.5, 3.5) };
    }
    case 'watch': return watch(progress);
    case 'bath': return bath(progress);
    case 'stair': return stair(frame);
    case 'point': return { body: standing(0, 1), near: blend([23, 27], [32, 15], progress), far: [15, 27] };
    default: return undefined;
  }
}

/** Draw the same head, build and kit as a match, with training poses sampled at explicit scene beats.
 * Prop anchors come from the painted pose and use the same baseline and height adjustment as the sprite.
 */
export function drawDrillPlayer(look: Appearance, kit: Kit, pose: DrillPlayerPose, frame: number): DrillPlayerFrame {
  if (pose === 'idle' || pose === 'run' || pose === 'launch') {
    return { pixels: drawPrototypePlayer(look, kit, pose === 'idle' ? 'idle' : 'run', frame, 'side', false,
      undefined, 0, pose === 'launch' ? 'drive' : undefined) };
  }
  if (pose === 'winded') return { pixels: drawMomentPlayer(look, kit, 'blowing', frame, 'side', false) };
  if (pose === 'kick' && frame >= 2) {
    return { pixels: drawMomentPlayer(look, kit, 'kick', frame, 'side', false), anchor: frame === 2 ? [9, -10] : [10, -6] };
  }

  const sample = drillPose(pose, frame)!;
  const b = new PixelBuffer(WIDTH, PAINT_H);
  const brush = contactPainter(b);
  const p = fitLegs(sample.body);
  const arm = (shoulder: Point, hand: Point, far: boolean) => {
    const points = bentContactArm(shoulder, hand, hand[1] < shoulder[1] ? -1 : 1);
    brush.arm(points.shoulder, points.elbow, points.hand, look, far);
  };
  brush.legs(p, look, kit);
  // In side view both shoulders turn toward the crate, leaving room for a paired grip.
  arm(add(p.shoulder, sample.prop ? 0 : -4, 0), sample.far, true);
  brush.torso(p, look, kit);
  b.blit(drawHead(look, kit, sample.facing ?? 'side', 0, sample.gaze ?? 0), Math.round(p.head[0]), Math.round(p.head[1]));
  arm(add(p.shoulder, 4, 0), sample.near, false);
  b.outline(OUTLINE);
  const stature = pose === 'bath' || pose === 'watch' ? 0 : look.stature;
  return { pixels: stand(b, stature),
    ...(sample.prop ? { anchor: [sample.prop[0] - CENTRE, sample.prop[1] - PAINT_FOOT - stature] } : {}) };
}
