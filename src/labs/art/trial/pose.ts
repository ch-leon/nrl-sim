import { CENTRE, FOOT } from '../../../art/prototype/player';
import { momentHandoff } from '../../../art/match/moments';
import { finishPose } from './finish';
import { aerialPose } from './aerial';
import { expression, isMoment, momentPose } from './moments';
import type { PlayerSnap } from '../../../match/core/snapshot';
import { STRIDE_METRES, type PlayerPicture } from '../../../match/view/playerPicture';
import { stance, type CarryPose } from '../chibi/carry';
import type { ChibiLook } from '../chibi/identity';
import { sum, type P } from '../chibi/ink';
import { carryStride } from '../chibi/stride';
import { groundLeg, profileTuck } from './plant';
import { ruckPose } from './ruck';

export interface PitchPicture extends PlayerPicture {
  jump?: 'receive' | 'chase';
  sole?: P;
  stop?: 'near' | 'far';
  followThrough?: true;
  runUp?: 1 | 2;
  scoreAge?: number;
  scoreEntry?: { action: 'carry' | 'airCatch' | 'catch'; frame: number; beat: number; turn: boolean };
  jink?: 0 | 1 | 2 | 3;
  blink?: true;
  breathe?: true;
  turn?: true;
  release?: { x: number; y: number };
}

const actions = new Set<PlayerPicture['action']>([
  'idle', 'run', 'carry', 'pass', 'catch', 'receive', 'call', 'guard', 'wrongFoot', 'fend', 'dummyPass', 'intercept',
  'ready', 'ptb', 'dummyHalf', 'scrumBind', 'scrumHook', 'tackled', 'tackle', 'down', 'handsOnHead', 'handsOnHips', 'armsFolded',
]);

/** Unknown pictures use the ordinary scene, never a substitute drawing of the wrong action. */
export function supported(p: PlayerPicture): boolean {
  if (isMoment(p.action)) return true;
  if (p.teeFlip || p.lift || (p.lookUp && p.action !== 'idle' && p.action !== 'run')) return false;
  if (p.possession && ['pass', 'call', 'run', 'receive', 'ready', 'guard', 'wrongFoot'].includes(p.action)) return false;
  return actions.has(p.action);
}

/** Split the game's six beats at half-distance. No wall clock, even when scrubbing. */
export function substep(player: Pick<PlayerSnap, 'odometer' | 'slot'>, p: PlayerPicture): number {
  if (player.odometer === undefined || (p.strideFrame ?? -1) < 0 || p.movement) return 0;
  return Math.floor((player.odometer / STRIDE_METRES + player.slot * .37) * 12) % 2;
}

function blend(a: P, b: P, weight: number): P {
  return [a[0] + (b[0] - a[0]) * weight, a[1] + (b[1] - a[1]) * weight];
}

function handAngle({ wrist, elbow }: CarryPose['carry']) {
  return Math.round(90 + Math.atan2(wrist[1] - elbow[1], wrist[0] - elbow[0]) * 180 / Math.PI);
}

/** The nearer arm swings opposite the nearer leg. A short jog drops the wrist. */
function arm(q: CarryPose, a: ChibiLook, p: PlayerPicture, beat: number, running: boolean, pace: number) {
  const s = q.carry.shoulder;
  if (running) {
    const opposite = carryStride(a, p.facing, beat + 6).free;
    const project = (end: P, dy: number): P => sum(s,
      (end[0] - opposite.shoulder[0]) * pace - (p.facing === 'side' ? 0 : 3),
      (end[1] - opposite.shoulder[1]) * pace + (1 - pace) * dy);
    q.carry = { shoulder: s, elbow: project(opposite.elbow, 17), wrist: project(opposite.wrist, 29) };
  } else {
    const dx = p.facing === 'side' ? 1 : -7;
    q.carry = { shoulder: s, elbow: sum(s, dx, 15), wrist: sum(s, dx + 2, 29) };
  }
  q.nearHand = 'fist';
  q.nearAngle = handAngle(q.carry);
}

/** Animate the shoulders and hands over the existing stride and ball anchors. */
function handle(q: CarryPose, p: PitchPicture) {
  const side = p.facing === 'side';
  const turnShoulders = (lean: number, sink: number, roll: number) => {
    q.neck = sum(q.neck, lean, sink);
    q.carry.shoulder = sum(q.carry.shoulder, lean + (side ? 2 : 4) * roll / 12, sink - roll * .32);
    q.free.shoulder = sum(q.free.shoulder, lean - (side ? 1 : 3) * roll / 12, sink + roll * .32);
    // Rear shirt digits use the upright lettering after the torso mirror.
    if (p.facing !== 'back') q.tilt = roll;
    q.twist = (q.twist ?? 0) + Math.round(roll * .4);
  };
  const reach = (limb: CarryPose['carry'], target: P, bendX: number, bendY: number, recovery = 0) => {
    const span = Math.hypot(target[0] - limb.shoulder[0], target[1] - limb.shoulder[1]);
    const wrist = blend(limb.shoulder, target, Math.min(1, 53 / Math.max(1, span)));
    limb.elbow = blend(sum(blend(limb.shoulder, wrist, .5), bendX, bendY), limb.elbow, recovery);
    limb.wrist = blend(wrist, limb.wrist, recovery);
  };
  if (p.release) {
    const ball: P = [4 * (CENTRE + p.release.x * (p.left !== !!p.turn ? -1 : 1)), 4 * (FOOT + p.release.y)];
    // The ball can leave from either hip. Bring the shoulder line over the
    // recorded carry point, with the pushing hand behind the guiding hand.
    turnShoulders(Math.max(-6, Math.min(6, (ball[0] - q.hip[0]) * .3)), 2, -11);
    reach(q.carry, sum(ball, -13, 6), -7, 9);
    reach(q.free, sum(ball, 11, -5), 5, 5);
    q.nearHand = q.farHand = 'palm';
    q.nearAngle = -22;
    q.freeAngle = 151;
    return;
  }
  if (p.action === 'pass') {
    // The empty pushing hand sweeps across the chest and the guide drops
    // away. The last beat has already rejoined the ordinary arm swing.
    const weight = [1, 1, .91, .65, .32, 0][p.frame] ?? 0;
    if (!weight) return;
    turnShoulders(12 * weight, -2 * weight, 12 * weight);
    const drop = [0, -3, 0, 8, 17][p.frame] ?? 17;
    reach(q.carry, sum(q.neck, side ? 38 : 30, 12 + drop), -4, 6, 1 - weight);
    reach(q.free, sum(q.neck, side ? 30 : 35, 25 + drop * .5), 6, 9, 1 - weight);
    q.nearHand = 'palm';
    q.nearAngle = -24 + drop * 2;
    if (weight > .65) {
      q.farHand = 'palm';
      q.freeAngle = 28 + drop * 2;
    } else q.freeAngle = handAngle(q.free);
    return;
  }
  const taking = p.action === 'catch';
  const reaching = taking ? [1, .9, .75, .46, .18, 0][p.frame] ?? 0 : p.frame ? 1 : .72;
  if (!reaching) return;
  // Keep the original centre before moving the collar. This point also
  // supplies the incoming flight's endpoint and the held ball's tuck path.
  const target = sum(q.neck, side ? 30 : 16, 17);
  const aim = blend(q.centre, target, reaching);
  const cushion = taking ? [0, 1, .84, .54, .22][p.frame] ?? 0 : 0;
  turnShoulders(8 * reaching - 12 * cushion, 5 * cushion, 9 * reaching - 13 * cushion);
  if (taking) {
    q.centre = aim;
    q.ballAngle = -40 + 36 * reaching;
  }
  // Spread the waiting hands, meet the oval, then fold the elbows before
  // letting the guide hand return to its stride.
  const spread = taking ? 0 : 4;
  reach(q.carry, sum(aim, -11 - spread, 7), -5 - 5 * cushion, 5 + 8 * cushion);
  q.nearHand = 'palm';
  q.nearAngle = taking ? -10 - 8 * (1 - reaching) : -30;
  const guide = taking ? aim : target;
  reach(q.free, sum(guide, 14 + spread, taking ? -3 : -6), 7 + 5 * cushion, 7 + 9 * cushion, 1 - reaching);
  if (reaching > .44) {
    q.farHand = 'palm';
    q.freeAngle = taking ? 153 - 20 * cushion : 143;
  } else q.freeAngle = handAngle(q.free);
}

/** Load the outside boot, compress, push across and come out of the cut.
 * Keep both studs on the recorded supports and the near hand on the oval. */
function sidestep(q: CarryPose, phase: 0 | 1 | 2 | 3, side: -1 | 1) {
  const drop = [3, 8, 5, 1][phase]!;
  const lean = (side > 0 ? [-4, 3, 11, 5] : [2, -11, -18, -8])[phase]!;
  const balance = [6, 14, 11, 4][phase]!;
  q.hip[1] += drop;
  for (const leg of [q.near, q.far]) {
    leg.hip[1] += drop;
    leg.knee[0] += side * drop * .6;
    leg.knee[1] += drop * .4;
  }
  for (const joint of [q.neck, q.carry.shoulder, q.free.shoulder, q.free.elbow, q.free.wrist]) {
    joint[0] += lean;
    joint[1] += drop;
  }
  q.carry.elbow[0] += lean * .4;
  q.carry.elbow[1] += drop * .6;
  q.free.elbow[0] -= side * balance * .5;
  q.free.wrist[0] -= side * balance;
  q.free.wrist[1] -= balance * .5;
  q.freeAngle = handAngle(q.free);
}

/** Pure pose calculation is shared by the texture and the flight's synthetic hand samples. */
export function matchPose(a: ChibiLook, p: PitchPicture, half: number): CarryPose {
  if (p.action === 'highReach' || p.action === 'airCatch') {
    if (p.action === 'highReach' || p.frame < 4) return aerialPose(a, p);
    const action = p.possession ? 'carry' : (p.strideFrame ?? -1) < 0 ? 'idle' : 'run';
    const travel = matchPose(a, { ...p, action, frame: 0 }, half);
    return p.frame === 4 ? aerialPose(a, p, travel) : travel;
  }
  if (isMoment(p.action)) {
    const end = momentHandoff(p.action, p.frame, p.possession, p.strideFrame);
    if (end) return matchPose(a, { ...p, action: end, frame: 0 }, half);
  }
  const moment = momentPose(a, p);
  if (moment && p.scoreAge !== undefined) {
    const e = p.scoreEntry;
    const entry = e && matchPose(a, { who: p.who, facing: p.facing, left: p.left, possession: true,
      action: e.action, frame: e.frame, strideFrame: Math.floor(e.beat / 2) }, e.beat > 0 ? e.beat % 2 : 0);
    return finishPose(a, p, moment, entry);
  }
  if (moment) return moment;
  const ruck = ruckPose(a, p);
  if (ruck) return ruck;
  const stride = p.strideFrame ?? -1;
  const running = stride >= 0;
  const beat = Math.max(0, stride % 6) * 2 + half;
  const q: CarryPose = running ? carryStride(a, p.facing, beat) : stance(a, p.action === 'guard', p.facing);
  if (p.facing === 'side' && p.possession) profileTuck(q);
  const move = p.movement;
  const reverse = move === 'backpedal' || move === 'shuffleBack';
  const short = reverse || move === 'shuffleForward' || move === 'brake';
  const pace = short ? .52 : stride >= 6 ? .72 : 1;
  const bend = p.jink !== undefined ? 0 : move === 'drive' || move === 'shoulder' || move === 'cutForward' ? 5
    : move === 'brake' || move === 'cutBack' || reverse ? -7 : 0;
  if (running) {
    for (const leg of [q.near, q.far]) {
      const k = (reverse ? -1 : 1) * pace * (p.facing === 'side' ? 1 : .82);
      leg.knee[0] = leg.hip[0] + (leg.knee[0] - leg.hip[0]) * k;
      leg.ankle[0] = leg.hip[0] + (leg.ankle[0] - leg.hip[0]) * k;
      leg.ankle[1] += (4 * FOOT - 11 - leg.ankle[1]) * (1 - pace);
      leg.angle *= pace;
    }
  }
  groundLeg(q, p, beat);
  // A jog has a shorter arm swing as well as a shorter leg swing.
  if (running && pace < 1) {
    const arm = q.free;
    arm.elbow = blend(sum(arm.shoulder, 3, 17), arm.elbow, pace);
    arm.wrist = blend(sum(arm.shoulder, 5, 29), arm.wrist, pace);
    q.freeAngle = handAngle(arm);
  }
  if (p.jink !== undefined) sidestep(q, p.jink, move === 'cutBack' ? -1 : 1);
  if (p.stop) {
    // Sink into the last support before straightening into the idle stance.
    q.hip[1] += 4;
    for (const leg of [q.near, q.far]) {
      leg.hip[1] += 4;
      leg.knee[0] += 5;
      leg.knee[1] += 2;
    }
  }
  const breath = p.action === 'idle' ? p.frame : p.breathe ? 1 : 0;
  const sag = (p.tired ?? 0) * 2 + breath * 2 + (p.stop ? 4 : p.action === 'guard' ? 3 : 0);
  for (const joint of [q.neck, q.carry.shoulder, q.free.shoulder, q.free.elbow, q.free.wrist]) {
    joint[0] += bend;
    joint[1] += sag;
  }
  if (p.tired) q.headLift = (q.headLift ?? 0) + p.tired;
  if (!p.possession) arm(q, a, p, beat, running, pace);
  if (p.action === 'pass' || p.action === 'catch' || p.action === 'receive') handle(q, p);
  if (p.action === 'dummyPass' || p.action === 'intercept') {
    // The first three beats feint or gather. The next three use the other lane.
    const beats = p.action === 'dummyPass' ? [4, 0, 3] : [0, 2, 4];
    handle(q, { ...p, action: 'catch', frame: beats[p.frame % 3]! });
  }
  if (p.action === 'wrongFoot') {
    // Reach at the old line, then recoil as the runner cuts away.
    const reach = [13, 21, 27, 24, 18, 10][p.frame] ?? 10;
    const s = q.free.shoulder;
    q.free.elbow = sum(s, 12, 8);
    q.free.wrist = sum(s, reach, 18 - reach * .6);
    q.freeAngle = -68;
    q.farHand = 'palm';
    q.neck[0] += Math.round(reach / 4);
  }
  if (p.action === 'call' || p.action === 'guard') {
    const calling = p.action === 'call';
    const far = q.free.shoulder;
    q.free.elbow = sum(far, 15, calling ? 0 : 8);
    q.free.wrist = sum(far, calling ? 22 : 20 + p.frame * 5, calling ? -14 - p.frame * 6 : -5);
    q.freeAngle = calling ? -78 : -20;
    q.farHand = 'palm';
    if (!calling) {
      const near = q.carry.shoulder;
      q.carry.elbow = sum(near, -4, 14);
      q.carry.wrist = sum(near, 12 + p.frame * 5, 8);
      q.nearAngle = -20;
      q.nearHand = 'palm';
    }
  }
  expression(q, p);
  return q;
}

export function centreOffset(q: CarryPose, left: boolean) {
  return { x: (q.centre[0] / 4 - CENTRE) * (left ? -1 : 1), y: q.centre[1] / 4 - FOOT };
}
