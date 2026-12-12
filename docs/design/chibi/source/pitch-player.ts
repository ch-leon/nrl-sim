// Open-play sample adapter only. Simulation pictures still control action,
// direction and possession. The airborne ball always belongs to LiveView.
import { type Player, type Strip } from './identity';
import { frame, stance, caughtTick, releaseTick } from './actions';
import { sum, along, palette, type P, flipped, PixelBuffer } from './ink';
import { drawPlayer, stride, type Pose, X, Y } from './athlete';
import { viewHead } from './head';
import { reduce } from './scales';
import type { PlayerPicture } from '../../src/match/view/playerPicture';

export function pitchPose(p: Player, pic: PlayerPicture, sub = 0, turning = false): Pose {
  const beat = pic.strideFrame ?? (pic.action === 'run' || pic.action === 'carry' ? pic.frame : -1);
  const moving = beat >= 0 && pic.action !== 'idle';
  const k = 2 * (Math.max(0, beat) % 6) + sub;
  const lower = moving ? stride(p, k, pic.possession) : stance(p, 1, 2, pic.frame % 2);
  if (!moving && !pic.possession) {
    delete lower.grip;
    lower.a.elbow = sum(lower.a.shoulder, -9, 17);
    lower.a.wrist = sum(lower.a.elbow, 5, 13);
    lower.a.angle = 147;
    lower.b.wrist = sum(lower.b.elbow, 0, 14);
  }
  if (beat >= 6 && moving) {
    // Shorten a jog at the hip while keeping the support foot on the turf.
    for (const limb of [lower.near, lower.far]) {
      limb.knee = along(limb.knee, sum(limb.hip, 8, 21), 0.34);
      limb.ankle = along(limb.ankle, [limb.hip[0], Y - 12], 0.45);
      limb.angle *= 0.56;
    }
  }
  let upper: Pose;
  switch (pic.action) {
    case 'pass':
      upper = frame(p, 'pass', releaseTick + pic.frame * 2).pose;
      break;
    case 'receive':
    case 'call':
      upper = frame(p, 'catch', pic.frame ? 9 : 4).pose;
      break;
    case 'catch':
      upper = frame(p, 'catch', caughtTick + Math.round(pic.frame * (turning ? 0.85 : 1.2))).pose;
      break;
    case 'guard':
      upper = stance(p, pic.frame ? 10 : 6, 12);
      delete upper.grip;
      upper.expression = 'grit';
      for (const a of [upper.a, upper.b]) {
        a.elbow = sum(a.shoulder, a === upper.a ? -3 : 10, 15);
        a.wrist = sum(a.elbow, 14, -3);
        a.angle = 0;
        a.hand = 'open';
      }
      break;
    case 'idle':
    case 'run':
    case 'carry':
      upper = lower;
      break;
    default:
      throw new Error('The open-play study has no pose for ' + pic.action);
  }
  // Place the hands and head relative to the current hip so passing or catching
  // never restarts the stride. No preview timing or preview flight is read.
  if (upper !== lower) {
    const dx = lower.hip[0] - upper.hip[0],
      dy = lower.hip[1] - upper.hip[1];
    const move = (pt: P) => sum(pt, dx, dy);
    upper.neck = move(upper.neck);
    for (const arm of [upper.a, upper.b]) {
      arm.shoulder = move(arm.shoulder);
      arm.elbow = move(arm.elbow);
      arm.wrist = move(arm.wrist);
    }
    if (upper.grip) upper.grip.centre = move(upper.grip.centre);
    upper.hip = lower.hip;
    upper.near = lower.near;
    upper.far = lower.far;
  }
  if (!!upper.grip !== pic.possession) throw new Error('Ball ownership mismatch ' + pic.action);
  if (pic.facing === 'side') {
    upper.gaze = [-23, -54];
    upper.twist = 3;
    for (const arm of [upper.a, upper.b]) {
      arm.shoulder[0] = upper.neck[0] + (arm === upper.a ? -8 : 8);
      if (arm === upper.a && upper.grip && pic.action === 'carry') {
        // In profile the elbow follows the ball forward of the body.
        const by = upper.grip.centre;
        by[0] = upper.hip[0] + 12;
        arm.elbow = sum(by, -22, -1);
        arm.wrist = sum(by, -9, 8);
      }
    }
  }
  if (pic.facing === 'back') {
    upper.gaze = [-28, -54];
    if (upper.grip && pic.action === 'carry') {
      const shift = upper.hip[0] - 24 - upper.grip.centre[0];
      upper.grip.centre[0] += shift;
      upper.a.elbow[0] += shift;
      upper.a.wrist[0] += shift;
    }
  }
  if (moving && pic.movement === 'drive') upper.neck[0] += 3;
  if (moving && pic.movement === 'brake') upper.neck[0] -= 5;
  if (pic.tired) upper.neck[1] += pic.tired * 2;
  return upper;
}

export function pitchAnchor(p: Player, pic: PlayerPicture, sub = 0, turning = false) {
  const pose = pitchPose(p, pic, sub, turning);
  if (!pose.grip) throw new Error('No grip for ' + pic.action);
  const [x, y] = pose.grip.centre;
  return { x: ((x - X) / 4) * (pic.left !== turning ? -1 : 1), y: (y - Y) / 4 };
}

export function pitchPlayer(p: Player, s: Strip, pic: PlayerPicture, sub = 0, turning = false, release?: P) {
  const pose = pitchPose(p, pic, sub, turning);
  // On the launch sample the ball has left the hand already. Open the hands
  // at the current flight origin before following through towards the receiver.
  if (release && pic.action === 'pass') {
    const centre: P = [X + 4 * release[0] * (pic.left !== turning ? -1 : 1), Y + 4 * release[1]];
    for (const arm of [pose.a, pose.b]) {
      const near = arm === pose.a;
      const goal = sum(centre, near ? -12 : 10, near ? 4 : 6);
      const span = Math.hypot(arm.shoulder[0] - goal[0], arm.shoulder[1] - goal[1]);
      arm.wrist = along(arm.shoulder, goal, Math.min(1, 41 / Math.max(span, 1)));
      arm.elbow = sum(along(arm.shoulder, arm.wrist, 0.5), near ? -6 : 6, Math.max(3, 13 - span * 0.22));
      arm.hand = 'open';
      arm.angle = near ? -10 : 172;
    }
  }
  const face = viewHead(p.look, palette(p.look, s), pose.expression, pose.sway, pic.facing);
  const master = drawPlayer(p, s, pose, (out, x, y) => out.blit(face, 2 * Math.round(x / 2), 2 * Math.round(y / 2)), {
    facing: pic.facing,
    mirrored: pic.left !== turning,
    reverseLegs: turning,
  });
  if (!turning) return reduce(master, 2);
  // Shoulders turn to a pass behind the runner. The double reflection on the
  // legs preserves their exact world pixels and the unchanged foot anchor.
  const turned = new PixelBuffer(master.w, master.h);
  turned.blit(flipped(master), 2 * X - master.w, 0);
  return reduce(turned, 2);
}
