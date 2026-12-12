import type { Facing } from '../../src/art/prototype/player';
import type { Player, Strip } from './identity';
import { PixelBuffer, tools, ink, type P, sum, palette, tilt, flipped, recorder, type LayerSink } from './ink';
import { head, type Expression } from './head';
import { jersey } from './jersey';
import { leg, type Leg, distant, upperArm, forearm, fist } from './limbs';
import { ball, grasp, openHand } from './ball';

// The live player frame and foot origin at four texels per current art pixel.
export const WIDTH = 176,
  HEIGHT = 168,
  X = 76,
  Y = 148;

const cycle = [
  // knee X and Y below hip, ankle X, ankle lift off support, boot angle
  [18, 15, 23, 0, -14],
  [18, 14, 8, 0, 0],
  [12, 19, -7, 0, 3],
  [0, 23, -22, 6, 33],
  [-10, 21, -33, 17, 60],
  [-16, 19, -39, 23, 73],
  [-17, 17, -40, 24, 81],
  [-8, 21, -30, 20, 75],
  [5, 22, -18, 16, 61],
  [16, 14, -4, 17, 45],
  [22, 6, 13, 12, 10],
  [20, 10, 26, 6, -10],
] as const;
const hipY = [101, 104, 103, 100, 98, 98];
const twist = [1, 0, -1, -2, -2, -2, -2, -1, 0, 1, 2, 2];
const pump = [
  // elbow then wrist relative to the free shoulder
  [11, 20, 23, 3],
  [9, 21, 24, 11],
  [4, 21, 19, 17],
  [-5, 21, 8, 23],
  [-13, 17, -1, 23],
  [-18, 11, -11, 22],
  [-20, 7, -15, 22],
  [-18, 11, -11, 22],
  [-13, 17, -1, 23],
  [-5, 21, 8, 22],
  [5, 22, 21, 14],
  [9, 21, 23, 6],
] as const;
interface Arm {
  shoulder: P;
  elbow: P;
  wrist: P;
  angle: number;
  hand?: 'open' | 'hold';
}
export interface Pose {
  hip: P;
  neck: P;
  near: Leg;
  far: Leg;
  a: Arm;
  b: Arm;
  expression: Expression;
  sway: number;
  twist: number;
  gaze: P;
  grip?: { centre: P; angle: number };
  roll?: number;
  headTilt?: number;
  footInFront?: boolean;
}

export function stride(player: Player, frame: number, carry = true): Pose {
  const { look } = player;
  const extra = look.build === 'stocky' ? 3 : look.build === 'lean' ? -2 : 0;
  const k = ((frame % 12) + 12) % 12,
    u = k % 6,
    swing = twist[k];
  const hip: P = [X, hipY[u] - look.stature * 2];
  const neck = sum(hip, 12 + swing, -39 + (u === 1 ? 1 : 0));
  function foot(front: boolean): Leg {
    const v = front ? 1 : -1,
      [kx, ky, ax, lift, angle] = cycle[(k + (front ? 0 : 6)) % 12];
    const anchor = sum(hip, -v * (6 + extra * 0.5), v * 1);
    return {
      hip: anchor,
      knee: sum(anchor, kx, ky + look.stature),
      ankle: [anchor[0] + ax, Y - 11 - lift - (front ? 0 : 2)],
      angle,
    };
  }
  function arm(front: boolean): Arm {
    const [ex, ey, wx, wy] = pump[(k + (front ? 6 : 0)) % 12];
    const shoulder = front ? sum(neck, -17 - extra - swing, 9) : sum(neck, 16 + extra + swing, 11);
    return {
      shoulder,
      elbow: sum(shoulder, ex, ey),
      wrist: sum(shoulder, wx, wy),
      angle: Math.round(90 + (Math.atan2(wy - ey, wx - ex) * 180) / Math.PI),
    };
  }
  const a = arm(true),
    b = arm(false);
  const grip = sum(hip, -16 - extra - swing, -12 + (u === 1 ? 1 : 0));
  if (carry) {
    a.shoulder = sum(a.shoulder, -3, 0);
    a.elbow = sum(grip, -16, -6);
    a.wrist = sum(grip, -9, 8);
    a.angle = -4;
  }
  return {
    hip,
    neck,
    near: foot(true),
    far: foot(false),
    a,
    b,
    expression: look.beard ? 'grit' : 'drive',
    sway: [0, -1, -1, 0, 1, 1][u],
    twist: swing,
    gaze: [-23, -54 + (u === 2 ? 1 : 0)],
    ...(carry ? { grip: { centre: grip, angle: -41 + swing } } : {}),
  };
}

export function drawPlayer(
  player: Player,
  strip: Strip,
  p: Pose,
  drawFace?: (b: PixelBuffer, x: number, y: number) => void,
  turn?: { facing: Facing; mirrored: boolean; reverseLegs?: boolean },
  emit?: LayerSink,
) {
  // The editor exports three-quarter masters. The pitch has its own turns.
  if (emit && (turn || drawFace)) throw new Error('Record the master pose before turning it');
  const a = player.look;
  const out = new PixelBuffer(WIDTH, HEIGHT);
  const layers = recorder(out, emit);
  const c = palette(a, strip),
    far = distant(c);
  const { hip, neck } = p;
  const lower = turn?.reverseLegs ? new PixelBuffer(WIDTH, HEIGHT) : out;
  const { f, g } = tools(lower, ...hip);
  const back = p.b;
  upperArm(out, back.shoulder, back.elbow, far, a, strip);
  if (back.hand !== 'hold') {
    forearm(out, back.elbow, back.wrist, far, a);
    if (back.hand === 'open') openHand(out, back.wrist, far, back.angle, true);
    else fist(out, back.wrist, back.angle, far);
  }
  layers?.take('Far arm');
  // From behind, a free arm swinging forward passes behind the ribcage.
  // A carrying arm stays above the shirt so the ball remains legible.
  const behind = turn?.facing === 'back' && !p.grip && p.a.wrist[0] > p.hip[0] - 17;
  const freeArm = () => {
    forearm(out, p.a.elbow, p.a.wrist, c, a);
    layers?.take('Near forearm');
    if (p.a.hand === 'open') openHand(out, p.a.wrist, c, p.a.angle);
    else fist(out, p.a.wrist, p.a.angle, c, true);
  };
  if (behind) {
    upperArm(out, p.a.shoulder, p.a.elbow, c, a, strip);
    freeArm();
  }
  leg(lower, p.far, far, a, false);
  layers?.take('Far leg');
  const w = a.build === 'stocky' ? 20 : a.build === 'lean' ? 15 : 17;
  g(c.pants[1], ink, -w, -6, w - 2, -5, w, 5, 9, 12, -11, 11, -w, 5);
  f(c.pants[2], -w + 5, -4, w - 3, -4, w - 2, 5, 9, 9, -9, 8);
  layers?.take('Shorts');
  if (!p.footInFront) leg(lower, p.near, c, a, true);
  layers?.take('Near leg');
  if (turn?.reverseLegs) out.blit(flipped(lower), 2 * X - WIDTH, 0);
  jersey(out, hip, neck, c, a, strip, p.twist, p.roll, turn);
  layers?.take('Jersey');
  if (p.footInFront) leg(out, p.near, c, a, true);
  layers?.take('Raised leg');
  if (back.hand === 'hold') forearm(out, back.elbow, back.wrist, far, a);
  layers?.take('Supporting forearm');
  if (!behind) upperArm(out, p.a.shoulder, p.a.elbow, c, a, strip);
  layers?.take('Near sleeve');
  const [x, y] = sum(neck, ...p.gaze);
  if (layers) {
    // Rotate the individual layers with the same pixel transform as the
    // composite head. The editor can change the eyes without touching hair.
    head(a, c, p.expression, p.sway, (label, cel) => {
      if (p.headTilt) tilt(out, cel, [x + 30, y + 32], p.headTilt);
      else out.blit(cel, x, y);
      layers.take(label);
    });
  } else if (drawFace) drawFace(out, x, y);
  else if (p.headTilt) tilt(out, head(a, c, p.expression, p.sway), [x + 30, y + 32], p.headTilt);
  else out.blit(head(a, c, p.expression, p.sway), x, y);
  if (p.grip) {
    ball(out, p.grip.centre, p.grip.angle);
    layers?.take('Held ball');
    if (back.hand === 'hold') grasp(out, back.wrist, far, back.angle, true);
    layers?.take('Supporting hand');
    forearm(out, p.a.elbow, p.a.wrist, c, a);
    layers?.take('Near forearm');
    grasp(out, p.a.wrist, c, p.a.angle);
  } else if (!behind) freeArm();
  if (layers) {
    layers.take('Near hand');
    layers.finish('Outer outline');
  } else out.outline(ink);
  return out;
}
