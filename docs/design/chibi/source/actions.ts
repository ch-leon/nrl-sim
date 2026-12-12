// An animation rehearsal at 20 samples per second. All joint coordinates are local.
// No timer, randomness or Phaser access here • seeking to a sample is deterministic.
import { squad, type Player } from './identity';
import { stride, X, Y, type Pose } from './athlete';
import { sum, along, type P } from './ink';
import type { Leg } from './limbs';

export interface Frame {
  pose: Pose;
  beat: string;
  distance: number; // px passed on the strip of turf
  air?: { centre: P; angle: number }; // drawn only by the scene
  fx?: 'confetti' | 'strike' | 'scuff' | 'impact';
  other?: { player: Player; pose: Pose; gap: number; drive: number };
}
export const lengths = {
  carry: 12,
  run: 12,
  idle: 48,
  step: 24,
  pass: 40,
  catch: 36,
  kick: 40,
  wrap: 32,
  score: 36,
  cheer: 36,
};
export type Action = keyof typeof lengths;
export const labels: Record<Action, string> = {
  carry: 'Carry',
  run: 'Sprint',
  idle: 'Ready',
  step: 'Side-step',
  pass: 'Pass',
  catch: 'Catch',
  kick: 'Punt',
  wrap: 'Tackle',
  score: 'Grounding',
  cheer: 'Celebrate',
};
const width = (p: Player) => (p.look.build === 'stocky' ? 4 : p.look.build === 'lean' ? -2 : 0);
export function stance(p: Player, dip = 0, lean = 3, breath = 0, shift = 0): Pose {
  const look = p.look,
    w = width(p);
  const hip: P = [X + shift, 98 + dip - 2 * look.stature];
  const neck = sum(hip, lean, -39 - breath);
  const limb = (n: number): Leg => ({
    hip: sum(hip, n * (8 + 0.5 * w), 1),
    knee: [X + n * (14 + w) + 5 + shift * 0.6, hip[1] + 20 + look.stature - dip * 0.28],
    ankle: [X + n * (16 + w), Y - 11 + (n === -1 ? 0 : -2)],
    angle: 0,
  });
  const a = sum(neck, -20 - w, 9),
    b = sum(neck, 18 + w, 9);
  const centre = sum(hip, -19 - w + lean * 0.5, -11 - breath);
  return {
    hip,
    neck,
    near: limb(-1),
    far: limb(1),
    a: { shoulder: a, elbow: sum(centre, -13, -4), wrist: sum(centre, -8, 8), angle: -6 },
    b: { shoulder: b, elbow: sum(b, 7, 18), wrist: sum(b, 9, 32), angle: 176 },
    expression: 'set',
    sway: 0,
    twist: 0,
    gaze: [-26, -54],
    grip: { centre, angle: -43 },
  };
}

function ready(p: Player, k: number): Frame {
  const s = stance(p, 0, 3, k >= 14 && k < 32 ? 2 : k >= 10 && k < 36 ? 1 : 0);
  s.expression = k === 29 || k === 30 ? 'blink' : p.look.beard ? 'set' : 'smile';
  return { pose: s, beat: 'Ready', distance: 0 };
}
function cheer(p: Player, k: number): Frame {
  const w = width(p);
  const h = [0, 1, 3, 5, 7, 6, 3, 0, -2, -3, -3, -2, -1, 0, 2, 5, 6, 4, 2, 0, 0, 1, 2, 2, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0][
    k
  ];
  const u = [
    0, 0, 0.05, 0.1, 0.15, 0.25, 0.45, 0.68, 0.88, 1, 1, 1, 0.96, 0.9, 0.86, 0.83, 0.8, 0.82, 0.86, 0.93, 1, 1, 1, 0.96, 0.9,
    0.84, 0.74, 0.6, 0.45, 0.32, 0.2, 0.1, 0.03, 0, 0, 0,
  ][k];
  const s = stance(p, 2 + h, 1, 0);
  delete s.grip;
  s.expression = u > 0.35 ? 'roar' : u > 0.15 ? 'smile' : 'grit';
  if (k > 6 && k < 14) {
    const lift = [1, 4, 7, 8, 8, 7, 4][k - 7];
    s.near.ankle[1] -= lift;
    s.far.ankle[1] -= lift;
    s.near.ankle[0] -= 4;
    s.far.ankle[0] += 3;
    s.near.angle = lift * 2;
    s.far.angle = lift * 2;
  }
  for (const sign of [-1, 1]) {
    const arm = sign < 0 ? s.a : s.b;
    arm.shoulder = sum(s.neck, sign * (18 + w), 9 - 4 * u);
    const swing = ((110 * u - 20) * Math.PI) / 180;
    const curl = ((125 * u - 78) * Math.PI) / 180;
    arm.elbow = sum(arm.shoulder, sign * (10 + 12 * Math.cos(swing - 1.1)), -20 * Math.sin(swing - 0.65));
    arm.wrist = sum(arm.elbow, sign * (8 + 8 * Math.sin(curl)), -15 * Math.cos(curl - 0.42));
    arm.angle = sign * (152 - 131 * u);
    if (u > 0.5) {
      const ext = (u - 0.5) * 2;
      const a = arm.shoulder;
      arm.elbow = along(arm.elbow, sum(a, sign * 17, -12), ext);
      arm.wrist = along(arm.wrist, sum(a, sign * 22, -30), ext);
    }
  }
  return {
    pose: s,
    beat: u > 0.4 ? 'Try!' : 'Gather',
    distance: 0,
    ...(k >= 6 && k < 32 ? { fx: 'confetti' as const } : {}),
  };
}

function step(p: Player, k: number): Frame {
  if (k < 5 || k >= 17)
    return {
      pose: stride(p, k % 12),
      beat: k < 5 ? 'Approach' : 'Accelerate',
      distance: k < 5 ? k * 15 : 131 + (k - 17) * 15,
    };
  const t = k - 5;
  const dip = [2, 5, 8, 11, 13, 13, 11, 9, 7, 6, 4, 1][t];
  const lean = [11, 9, 5, 0, -5, -10, -4, 4, 12, 17, 18, 14][t];
  const shift = [4, 7, 9, 10, 9, 6, 2, -4, -7, -5, -2, 0][t];
  const s = stance(p, dip, lean, 0, shift);
  s.expression = t < 6 ? 'look' : t < 10 ? 'grit' : 'drive';
  s.twist = t < 5 ? -2 : 2;
  const plant = width(p);
  const near = s.near,
    far = s.far;
  near.ankle[0] = [40, 46, 57, 61, 60, 56, 52, 49, 46, 43, 40, 36][t] - plant;
  near.ankle[1] -= [20, 16, 7, 2, 0, 0, 0, 0, 0, 1, 7, 14][t];
  near.angle = [64, 50, 31, 6, 0, 0, 0, 0, 0, 8, 27, 48][t];
  near.knee = along(near.hip, near.ankle, 0.51);
  near.knee[0] += t < 5 ? 6 : -6;
  far.ankle[0] = [108, 108, 108, 108, 108, 108, 107, 105, 104, 104, 103, 103][t] + plant;
  far.ankle[1] -= [7, 1, 0, 0, 0, 0, 0, 2, 5, 8, 9, 7][t];
  far.knee = along(far.hip, far.ankle, 0.5);
  far.knee[0] += 12;
  const { b } = s;
  b.elbow = sum(b.shoulder, 17, 12 - t * 0.55);
  b.wrist = sum(b.elbow, 14, -3 - Math.sin(t * 0.28) * 8);
  b.angle = 52;
  return {
    pose: s,
    beat: t < 5 ? 'Shape' : t < 8 ? 'Plant' : 'Push off',
    distance: 75 + [0, 11, 17, 20, 21, 21, 21, 23, 26, 30, 36, 44][t],
    ...(t === 5 ? { fx: 'scuff' as const } : {}),
  };
}

// Both hands follow the same anchor. This is a visual rehearsal of a lateral
// release, with the ball in the scene only after the release pose.
function cradle(s: Pose, centre: P, angle: number, extension = 0) {
  s.grip = { centre, angle };
  const a = s.a,
    b = s.b;
  a.shoulder[0] += extension;
  a.wrist = sum(centre, -13, 6);
  a.angle = -11;
  a.elbow = sum(along(a.shoulder, a.wrist, 0.5), -Math.max(0, 6 - extension * 0.3), 11 - extension * 0.25);
  b.wrist = sum(centre, 15, 4);
  b.angle = 10;
  b.hand = 'hold';
  b.elbow = sum(along(b.shoulder, b.wrist, 0.48), 9, 11);
}
function release(s: Pose, farY = 0, u = 1) {
  delete s.grip;
  const a = s.a,
    b = s.b;
  a.shoulder[0] += 12 + u * 5;
  a.elbow = sum(a.shoulder, 21, 8 - 7 * u);
  a.wrist = sum(a.elbow, 18, -4 - 6 * u);
  a.hand = 'open';
  a.angle = -14;
  b.elbow = sum(b.shoulder, 10, 16 + farY);
  b.wrist = sum(b.elbow, 13, -7 - 9 * u);
  b.hand = 'open';
  b.angle = -12;
}

export const releaseTick = 14;
export function pass(p: Player, k: number): Frame {
  const u = Math.min(1, Math.max(0, (k - 8) / 6));
  const follow = Math.min(1, Math.max(0, (k - releaseTick - 4) / 11));
  const dip = [3, 3, 3, 3, 3, 3, 4, 5, 6, 7, 7, 6, 5, 4][k] ?? (k < 20 ? 3 : Math.round(3 * (1 - follow)));
  const s = stance(p, dip, 3 + Math.round((u - follow) * 9), 0, Math.round((u - follow) * 7));
  s.expression = k < 7 ? 'set' : k < 14 ? 'look' : k < 24 ? 'drive' : 'smile';
  s.twist = Math.round(-4 + u * 8 - follow * 4);
  if (k < releaseTick) {
    const path: P[] = [
      [5, -12],
      [5, -12],
      [5, -12],
      [5, -12],
      [4, -12],
      [1, -12],
      [-3, -12],
      [-6, -11],
      [-8, -10],
      [-7, -10],
      [-4, -11],
      [2, -14],
      [12, -17],
      [25, -20],
    ];
    cradle(s, sum(s.hip, ...path[k]), Math.round(-19 + u * 31), Math.round(8 * u));
  } else if (k < 29) {
    const armU = Math.min(1, 0.65 + (k - releaseTick) * 0.25);
    release(s, 0, armU);
    if (follow > 0) {
      const normal = stance(p, 0, 4);
      for (const limb of ['a', 'b'] as const) {
        const sign = limb === 'a' ? -1 : 1,
          m = s[limb],
          init = normal[limb].shoulder;
        m.shoulder = along(m.shoulder, init, follow);
        m.elbow = along(m.elbow, sum(init, sign * 8, 19), follow);
        m.wrist = along(m.wrist, sum(init, sign * 5, 34), follow);
        m.angle = follow * 100 - 14;
      }
    }
  } else {
    delete s.grip;
    for (const m of [s.a, s.b]) {
      const sign = m === s.a ? -1 : 1;
      m.elbow = sum(m.shoulder, sign * 8, 19);
      m.wrist = sum(m.shoulder, sign * 5, 34);
      m.hand = 'open';
      m.angle = 86;
    }
  }
  if (k >= releaseTick && k < 24) {
    const j = k - releaseTick;
    return {
      pose: s,
      beat: 'Release',
      air: { centre: [X + 55 + j * 18, 78 - 4 * j + 0.32 * j * j], angle: 14 + j * 8 },
      distance: 0,
    };
  }
  return { pose: s, beat: k < 8 ? 'Set' : k < releaseTick ? 'Transfer' : 'Follow through', distance: 0 };
}

export const strikeTick = 16;
function punt(p: Player, k: number): Frame {
  const w = width(p);
  const dip = [3, 3, 3, 3, 3, 3, 4, 5, 6, 7, 8, 9, 9, 8, 7, 5, 3, 1, 0, 0, 0, 0, 1, 2, 3, 4, 5, 6, 6, 5, 4, 3, 2, 1][k] ?? 1;
  const j = k - strikeTick;
  const set = Math.min(1, Math.max(0, (k - 5) / 6)),
    swing = Math.min(1, Math.max(0, (k - 12) / 7)),
    end = Math.min(1, Math.max(0, (k - 23) / 10));
  const s = stance(
    p,
    dip,
    5 + Math.round(6 * set - 18 * swing + 11 * end),
    0,
    Math.round(-2 + 10 * set + 3 * swing - 11 * end),
  );
  s.expression = k < 5 ? 'set' : k < 16 ? 'look' : k < 24 ? 'drive' : 'smile';
  const foot = s.far;
  foot.ankle = [X + 14 + w, Y - 13];
  foot.knee = along(foot.hip, foot.ankle, 0.51);
  foot.knee[0] += 9 + dip * 0.55;
  // Thigh and toe swing on distinct curves. Follow through above the hip.
  const path = [
    [-3, 20, -18, 38, 5],
    [-6, 20, -22, 34, 24],
    [-11, 19, -29, 31, 36],
    [-15, 17, -36, 25, 56],
    [-15, 17, -36, 20, 66],
    [-11, 19, -33, 18, 67],
    [-4, 21, -26, 23, 64],
    [6, 21, -15, 30, 53],
    [14, 17, 4, 34, 32],
    [18, 12, 24, 33, 3],
    [21, 6, 39, 19, -4],
    [22, 1, 44, 6, -11],
    [22, -4, 44, -6, -14],
    [21, -9, 40, -18, -23],
    [19, -11, 35, -25, -27],
    [19, -11, 35, -25, -27],
    [19, -11, 35, -25, -27],
    [21, -10, 38, -23, -24],
    [22, -7, 42, -14, -20],
    [22, -2, 44, -2, -14],
    [21, 6, 41, 13, -6],
    [20, 10, 34, 26, 0],
    [15, 16, 20, 34, 5],
    [9, 19, 5, 36, 7],
    [3, 20, -6, 36, 5],
    [2, 20, -10, 36, 2],
    [0, 20, -12, 36, 1],
  ];
  if (k >= 6 && k < 6 + path.length) {
    const [kx, ky, ax, ay, theta] = path[k - 6];
    if (k >= 14 && k <= 27) s.near.hip[0] += Math.round(Math.min(8, (k - 14) * 2, (27 - k) * 2));
    s.near.knee = sum(s.near.hip, kx, ky);
    s.near.ankle = sum(s.near.hip, ax, ay);
    const rad = (theta * Math.PI) / 180;
    const lower = Math.ceil(Math.max(16 * Math.sin(rad) + 8 * Math.cos(rad), 10));
    s.near.ankle[1] = Math.min(Y - 2 - lower, s.near.ankle[1]);
    s.near.angle = theta;
    if (k >= 15 && k <= 27) s.footInFront = true;
  }
  if (k < 12) {
    cradle(s, sum(s.hip, 8 + 20 * set, -13 + 2 * set), -17 - 54 * set, 8 * set);
  } else {
    delete s.grip;
    const a = s.a,
      b = s.b;
    const v = (k - 12) / 6,
      u = Math.min(1, v),
      recover = Math.min(1, Math.max(0, (k - 23) / 9));
    const spread = Math.max(0, u - recover);
    a.elbow = sum(a.shoulder, -6 - 14 * spread + 23 * (1 - u), 18 - 12 * spread);
    a.wrist = sum(a.elbow, -1 - 11 * spread + 20 * (1 - u), 16 - 20 * spread - 18 * (1 - u));
    a.hand = 'open';
    a.angle = 65 + 132 * spread - 53 * (1 - u);
    b.elbow = sum(b.shoulder, 8 + 12 * spread, 19 - 29 * spread);
    b.wrist = sum(b.elbow, 2 + 14 * spread + 13 * (1 - u), 13 - 27 * spread - 13 * (1 - u));
    b.hand = 'open';
    b.angle = 71 - 110 * spread - 65 * (1 - u);
  }
  const beat = k < 8 ? 'Set' : j < 0 ? 'Drop' : j === 0 ? 'Strike' : k < 27 ? 'Follow through' : 'Recover';
  if (k >= 12 && j <= 9) {
    const centre: P = j < 0 ? [X + 36 + (j + 4) * 3, 91 + (j + 4) * 1.5 + (j + 4) ** 2 * 0.48] : sum(s.near.ankle, 13, -17);
    if (j > 0) {
      centre[0] = X + 56 + j * 17;
      centre[1] = 103 - 22 * j + 0.95 * j * j;
    }
    return {
      pose: s,
      beat,
      distance: 0,
      air: { centre, angle: -72 + Math.max(j, 0) * 24 },
      ...(j === 0 ? { fx: 'strike' as const } : {}),
    };
  }
  return { pose: s, beat, distance: 0 };
}

export function frame(p: Player, action: Action, k: number): Frame {
  k = ((Math.floor(k) % lengths[action]) + lengths[action]) % lengths[action];
  switch (action) {
    case 'idle':
      return ready(p, k);
    case 'cheer':
      return cheer(p, k);
    case 'step':
      return step(p, k);
    case 'pass':
      return pass(p, k);
    case 'kick':
      return punt(p, k);
    case 'catch':
      return take(p, k);
    case 'wrap':
      return tackle(p, k);
    case 'score':
      return score(p, k);
    default:
      return {
        pose: stride(p, k, action === 'carry'),
        beat: ['Contact', 'Load', 'Support', 'Push', 'Flight', 'Reach'][k % 6],
        distance: k * 15,
      };
  }
}

export const groundTick = 17;
function score(p: Player, k: number): Frame {
  if (k < 6) return { pose: stride(p, k + 10), beat: 'Approach', distance: k * 15 };
  const i = Math.min(15, k - 6);
  // hip centre, chest angle, head tilt, ball centre, ball angle
  const keys = [
    [75, 98, 25, 3, 64, 86, -41],
    [73, 97, 33, 7, 69, 87, -38],
    [70, 95, 42, 12, 76, 87, -33],
    [67, 95, 51, 16, 85, 88, -29],
    [65, 96, 59, 20, 95, 90, -24],
    [63, 98, 65, 25, 105, 94, -19],
    [62, 101, 70, 28, 115, 99, -15],
    [61, 105, 74, 30, 124, 106, -11],
    [61, 110, 76, 31, 130, 114, -8],
    [61, 117, 78, 33, 135, 123, -6],
    [61, 123, 79, 34, 138, 131, -4],
    [61, 129, 80, 36, 140, 136, -4],
    [61, 131, 80, 37, 140, 136, -4],
    [61, 130, 79, 35, 140, 136, -4],
    [61, 129, 78, 32, 140, 136, -4],
    [61, 130, 78, 30, 140, 136, -4],
  ] as const;
  const [x0, y0, deg, tilt, bx0, by, angle] = keys[i];
  const advance = Math.min(5, i);
  const x = x0 + advance,
    bx = bx0 + advance;
  const y = y0 - Math.round((p.look.build === 'stocky' ? 3 : 0) * Math.min(i / 10, 1));
  const theta = (deg * Math.PI) / 180,
    cos = Math.cos(theta),
    sin = Math.sin(theta);
  const u = Math.min(1, i / 9),
    load = Math.min(1, i / 11);
  const hip: P = [x, y],
    neck: P = [x + 40 * sin, y - 40 * cos];
  const near: Leg = {
    hip: sum(hip, -5, 3),
    knee: sum(hip, -17 - 10 * load, 17 - 11 * load),
    ankle: sum(hip, -38 - 6 * load, 23 - 32 * Math.min(1, i / 6) - 4 * Math.sin(i * 0.5)),
    angle: 57 + u * 68,
  };
  const far: Leg = {
    hip: sum(hip, 2, -5),
    knee: sum(hip, 20 - 38 * u, 10 - 21 * u),
    ankle: sum(hip, 12 - 43 * u, 27 - 62 * u - 6 * Math.sin(i * 0.54)),
    angle: 8 + u * 130,
  };
  const shoulder = sum(neck, -10 * cos - 8 * sin, 10 * sin + 8 * cos);
  const wrist: P = [bx - 10, by + 6 - u * 10];
  const bShoulder = sum(neck, 10 * cos - 5 * sin, -10 * sin + 5 * cos);
  const elbow = sum(along(shoulder, wrist, 0.48), -13 * (1 - u), 6 - 1 * u);
  const reach = Math.max(0, (u - 0.3) / 0.7);
  const s: Pose = {
    hip,
    neck,
    near,
    far,
    roll: deg - 16,
    headTilt: tilt,
    expression: i === 11 || i === 12 ? 'grit' : 'drive',
    gaze: [-22 + 10 * u, -53 - 3 * u],
    twist: -2,
    sway: 1,
    a: { shoulder, elbow, wrist, angle: -10 + u * 31 },
    b: {
      shoulder: bShoulder,
      elbow: sum(bShoulder, -7 + 29 * reach, 15 - 6 * reach),
      wrist: sum(bShoulder, -8 + 48 * reach, 26 - 8 * reach),
      angle: 119 - 127 * reach,
      hand: 'open',
    },
    grip: { centre: [bx, by], angle },
  };
  return {
    pose: s,
    beat: k < 10 ? 'Take off' : k < groundTick ? 'Reach' : 'Grounded',
    distance: 90 + Math.min(11, i) * 13 + [0, 10, 16, 20, 22][Math.max(0, i - 11)],
    ...(k >= groundTick && k < 26 ? { fx: 'scuff' as const } : {}),
  };
}

export const caughtTick = 10;
function take(p: Player, k: number): Frame {
  if (k >= 22) return { pose: stride(p, k - 22), distance: 56 + (k - 22) * 15, beat: 'Accelerate' };
  const i = k - caughtTick;
  const s = stance(
    p,
    5 + Math.round(6 * Math.exp(-0.22 * (i - 3) ** 2)),
    11 - Math.round(12 * Math.exp(-0.15 * (i - 3) ** 2)),
  );
  s.expression = i < 0 ? 'look' : i < 6 ? 'grit' : 'drive';
  if (i < 0) {
    const extension = Math.min(1, 0.24 + 0.09 * k);
    release(s, 1, extension);
    s.a.angle = 8;
    s.b.angle = 4;
    s.a.wrist[1] += 6;
    s.b.wrist[1] += 7;
    const u = i / 10;
    return {
      pose: s,
      distance: 0,
      beat: 'Reach',
      air: { centre: [X + 57 - 158 * u, 78 + 28 * u + 18 * u * u], angle: 4 - 6 * i },
    };
  }
  const out = stride(p, 0);
  if (i < 6) {
    const path: P[] = [
      [47, 77],
      [36, 81],
      [23, 86],
      [13, 91],
      [5, 93],
      [-4, 92],
    ];
    const [x, y] = path[i];
    cradle(s, [X + x, y], -5 * i, 13 - 2 * i);
  } else {
    const u = (i - 6) / 6;
    for (const a of ['a', 'b'] as const) {
      for (const joint of ['shoulder', 'elbow', 'wrist'] as const) s[a][joint] = along(s[a][joint], out[a][joint], u);
      s[a].angle += (out[a].angle - s[a].angle) * u;
    }
    for (const a of ['near', 'far'] as const) {
      for (const joint of ['hip', 'knee', 'ankle'] as const) s[a][joint] = along(s[a][joint], out[a][joint], u);
      s[a].angle = out[a].angle * u;
    }
    s.grip = { centre: along([X - 11, 91], out.grip!.centre, u), angle: -29 - 13 * u };
    s.a.wrist = sum(s.grip.centre, -10, 7);
  }
  return {
    pose: s,
    distance: Math.max(0, Math.round(56 * ((i - 6) / 6) ** 2) * (i > 6 ? 1 : 0)),
    beat: i < 3 ? 'Catch' : 'Tuck',
  };
}

export const impactTick = 12;
function tackle(p: Player, k: number): Frame {
  const rival = squad[p.id === squad[1].id ? 2 : 1];
  const age = k - impactTick;
  const u = Math.max(0, Math.min(1, (age + 6) / 6)),
    v = Math.min(1, Math.max(0, age / 4));
  const force = Math.max(0, Math.min(1, (age - 2) / 9));
  const dip = Math.round(5 * u + 7 * v + 3 * force);
  const x = Math.round(5 * u - 8 * v);
  const a = stance(p, 2 + dip, Math.round(9 + 2 * u - 15 * v + 3 * force), 0, x);
  a.expression = v > 0.1 ? 'grit' : 'set';
  a.headTilt = Math.round(-10 * v + 3 * force);
  a.twist = 2;
  a.a.wrist[1] -= 6 * u;
  a.a.elbow[1] -= 4 * u;
  a.grip!.centre[1] -= 6 * u;
  a.grip!.angle = -51;
  a.near.ankle[0] -= u * 13;
  a.near.knee = along(a.near.hip, a.near.ankle, 0.5);
  a.near.knee[0] += 4;
  a.far.ankle[0] += u * 13;
  a.far.knee = along(a.far.hip, a.far.ankle, 0.5);
  a.far.knee[0] += 9;
  a.b.elbow = sum(a.b.shoulder, 18, 13 - 10 * u);
  a.b.wrist = sum(a.b.elbow, 16, 6 - 12 * u);
  a.b.angle = 21;
  a.b.hand = 'open';

  const b = stance(rival, 6 + Math.round(12 * u));
  delete b.grip;
  const slant = 20 + 50 * u + 5 * v - 2 * force,
    rad = (slant * Math.PI) / 180;
  b.neck = sum(b.hip, 39 * Math.sin(rad), -39 * Math.cos(rad));
  b.roll = slant - 15;
  b.headTilt = Math.round(28 * u);
  b.expression = 'grit';
  b.gaze = [-24 + u * 5, -53 + 6 * u];
  b.a.shoulder = sum(b.neck, -11, 8 + u * 2);
  b.a.elbow = sum(b.a.shoulder, 13 + u * 9, 14 - 7 * u);
  b.a.wrist = sum(b.a.elbow, 14 + 7 * u, -5 - 3 * u);
  b.a.angle = -12;
  b.a.hand = 'open';
  b.b.shoulder = sum(b.neck, 6 - 9 * u, 9 - 20 * u);
  b.b.elbow = sum(b.b.shoulder, 19, 8);
  b.b.wrist = sum(b.b.elbow, 13, 5);
  b.b.angle = 3;
  b.b.hand = 'open';
  b.near.ankle = sum(b.hip, -42, 22);
  b.near.ankle[1] = 129;
  b.near.knee = sum(b.hip, -19, 15);
  b.near.angle = 37;
  b.far.ankle = sum(b.hip, -10, 22);
  b.far.ankle[1] = 135;
  b.far.knee = sum(b.hip, 9, 14);
  const drive = Math.round(v * 6 + force * 9);
  const gap = Math.round(91 + Math.max(0, -age) * 7 - v * 4);
  const other = { player: rival, pose: b, gap, drive };
  if (k < 8) {
    const runner = stride(p, k + 8);
    const d = stride(rival, k + 1, false);
    if (k <= 4) return { pose: runner, beat: 'Close down', other: { ...other, pose: d }, distance: 0 };
    const t = (k - 4) / 4;
    for (const [to, from] of [
      [a, runner],
      [b, d],
    ]) {
      for (const limb of ['near', 'far'] as const) {
        for (const key of ['hip', 'knee', 'ankle'] as const) to[limb][key] = along(from[limb][key], to[limb][key], t);
        to[limb].angle = from[limb].angle * (1 - t) + to[limb].angle * t;
      }
      for (const arm of ['a', 'b'] as const) {
        for (const key of ['shoulder', 'elbow', 'wrist'] as const) to[arm][key] = along(from[arm][key], to[arm][key], t);
      }
    }
  }
  return {
    pose: a,
    beat: age < 0 ? 'Brace' : age < 3 ? 'Contact' : age < 10 ? 'Drive' : 'Held',
    other,
    distance: 0,
    ...(age >= 0 && age < 3 ? { fx: 'impact' as const } : {}),
  };
}
