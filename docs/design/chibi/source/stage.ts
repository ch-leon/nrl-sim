import { PixelBuffer, tools, mix, type P, flipped } from './ink';
import { noise2 } from '../../src/art/pixel';
import { strips, type Player, type Strip } from './identity';
import { frame, type Action, type Frame } from './actions';
import { drawPlayer, X, Y } from './athlete';
import { ball } from './ball';

export const SW = 320,
  SH = 192,
  GROUND = 164;
export type Stage = 'studio' | 'stadium' | 'clear';
const mod = (n: number, d: number) => ((n % d) + d) % d;
const random = (i: number, j: number, n: number) => Math.floor(noise2(i, j, 752) * n);
const greens = [0x396044, 0x46774b, 0x59924b, 0x71ad4e, 0x95c656, 0xb1d463];
const dirt = [0x6e4a39, 0xc38e4a, 0x99c853, 0x6b9c4a, 0x425f36];
const caches = new Map<string, PixelBuffer>();

function backdrop(w: number, h: number, ground: number, mode: Stage) {
  const key = [w, h, ground, mode].join('.');
  let b = caches.get(key);
  if (b) return b;
  b = new PixelBuffer(w, h);
  const sky = mode === 'studio';
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const r = Math.sqrt(((x - w * 0.49) / (w * 0.64)) ** 2 + ((y - h * 0.54) / (h * 0.85)) ** 2);
      const value = sky
        ? mix(0x2d435b, 0x151c2e, Math.min(1, r * 1.09))
        : mix(0x1c253e, 0x736487, Math.min(1, y / (ground - 40)));
      b.set(x, y, value);
    }
  if (sky) {
    caches.set(key, b);
    return b;
  }
  const { f, r, l, oval } = tools(b);
  const horizon = ground - 51;
  // Clouds and silhouettes over the far-side terraces.
  for (let i = 0; i < 17; i++) {
    const x = random(i, 0, w),
      y = horizon - 6 - random(i, 1, 60),
      span = 8 + random(i, 2, 37);
    const c = mix(b.get(x, y).color, 0xf6a392, (y / horizon) * 0.24);
    f(c, x - span, y, x - span * 0.4, y - 2, x + span * 0.1, y - 2, x + span * 0.2, y - 4, x + span * 0.5, y - 4,
      x + span * 0.8, y - 1, x + span, y);
    l(c, x - span * 0.6, y + 2, x - span * 0.02, y + 2);
  }
  for (let i = 0; i < w; i += 6) {
    const h = 8 + random(i, 3, 24),
      x = i;
    r(0x3d405f, x, horizon - h, 6, h);
    if (random(x, 5, 3) === 0) r(0x43425f, x + 1, horizon - h - 5, 1, 9);
    for (let j = 2; j < h; j += 4) if (random(i, j, 4) > 0) r(0x786578, x + 2, horizon - h + j, 2, 1);
  }
  // Stadium light pools stay behind the action, with a few dark bulbs.
  for (const side of [-1, 1]) {
    const cx = Math.floor(w * 0.5 + side * w * 0.375),
      cy = ground - 134;
    const shadow = 0x202039;
    r(shadow, cx - 2, cy + 6, 5, 90);
    r(0x697291, cx - 1, cy + 6, 1, 78);
    for (let j = 1; j < 9; j++) l(shadow, cx - 5, cy + 8 + j * 7, cx + 5, cy + 8 + j * 7);
    for (let radius = 38; radius >= 8; radius -= 3)
      for (let j = -radius; j <= radius; j++) {
        const len = Math.floor(Math.sqrt(radius * radius - j * j) * 1.23);
        b.fillRect(cx - len, cy + j, 2 * len + 1, 1, 0xb1eaff, 0.047);
      }
    r(shadow, cx - 17, cy - 8, 35, 17);
    r(0x8495ba, cx - 16, cy - 7, 33, 15);
    for (let row = 0; row < 3; row++)
      for (let col = 0; col < 7; col++) {
        const x = cx - 15 + col * 4.6,
          y = cy - 6 + row * 4.5;
        const on = random(col, row, 13) > 0;
        r(on ? 0xdbf0fa : 0x4f5f81, x, y, 4, 4);
        r(on ? 0xf9fcee : 0x8496b6, x + 1, y + 1, 2, 2);
      }
    for (let j = 0; j < 13; j++) b.fillRect(cx - 18 - j, cy - 7 - j, 37 + 2 * j, 15 + 2 * j, 0xa8e2ff, 0.017);
    l(0xe5f4f6, cx + side * 12, cy - 11, cx + side * 12, cy - 5);
    l(0xe5f4f6, cx + side * 9, cy - 8, cx + side * 15, cy - 8);
    for (const d of [0, 1]) {
      const xx = cx - side * (d * 28 + 25),
        yy = horizon - 43 - random(0, d, 10);
      r(0x9da5b8, xx, yy, 1, 29);
      f(d ? 0x6f4d65 : 0x485887, xx + 1, yy, xx + 14, yy + 3, xx + 1, yy + 7);
      l(0x9684a0, xx + 2, yy + 1, xx + 6, yy + 2);
    }
  }
  r(0x262a43, 0, horizon - 26, w, 51);
  r(0x7e7698, 0, horizon - 27, w, 1);
  for (let i = 0; i < w; i += 12) {
    r(0x191d34, i, horizon - 26, 3, 30);
    r(0x424562, i + 1, horizon - 25, 1, 22);
  }
  // Recessed, limited-value crowd. No bright whites competing with the ball.
  const stand = [0x323a51, 0x242d46, 0x374766, 0x503e5d, 0x243e51, 0x504051, 0x495278, 0x2c4254, 0x493e5c];
  for (let line = 0; line < 6; line++)
    for (let i = -2; i < w; i += 4) {
      const x = i + random(i, line, 2),
        y = horizon - 18 + line * 5 - random(line, i, 3);
      if (random(i + 12, line, 8) < 1) continue;
      r(stand[random(line, x, stand.length)], x - 1, y, 5, 6);
      r([0x675875, 0x575477, 0x504657, 0x473b52, 0x3b3651, 0x6a5267][random(i, line, 6)], x, y - 3, 3, 3);
      if (random(i + 1, line, 5) === 0) r(0x8c7791, x + 1, y - 1, 1);
      if (random(x, line, 17) === 1) l(0x766176, x, y + 1, x - 1, y - 3);
    }
  for (let i = 0; i < w; i += 46) {
    r(0x26273f, i, horizon - 19, 4, 28);
    for (let j = 0; j < 6; j++) r(0x383752, i, horizon - 18 + 5 * j, 4, 1);
  }
  r(0x1b2338, 0, horizon + 10, w, 17);
  r(0x7989a7, 0, horizon + 10, w, 1);
  r(0x32624d, 0, horizon + 27, w, 5);
  for (let x = 0; x < w; x += 7) oval(0x233a49, x, horizon + 27, 4, 1);
  caches.set(key, b);
  return b;
}

function turf(b: PixelBuffer, dy: number, distance: number, stadium: boolean, action: Action) {
  const w = b.w,
    mid = Math.floor(w / 2);
  const radius = Math.min(action === 'wrap' ? 147 : 108, mid - 6);
  for (let i = stadium ? -21 : -13; i < (stadium ? b.h - dy : 19); i++) {
    const y = i + dy;
    const half = stadium ? mid : Math.round(radius * Math.sqrt(1 - ((i - 2) / 17) ** 2));
    const x0 = Math.max(0, mid - half),
      x1 = Math.min(w, mid + half);
    const jitter = random(y, 1, 4);
    const line =
      action === 'score' ? mid + 293 - distance - (i + 2) * 1.35 : mid + mod(46 - distance + 90, 180) - 90 - (i + 2) * 1.35;
    for (let x = x0 + jitter * (stadium ? 0 : 1); x < x1; x++) {
      const band = mod(Math.round(x + distance + i * 1.35), 90);
      const g = random(Math.floor(mod(x + distance, 180) / 4), Math.floor(i / 2), 20);
      const d = action === 'score' ? Math.abs(x - line) : Math.abs(mod(x - line + 90, 180) - 90);
      let value = mix(greens[2], greens[3], (band < 45 ? 0.88 : 0.44) + (g === 0 ? -0.35 : g === 1 ? 0.18 : 0));
      if (stadium) value = mix(value, 0x285850, Math.max(0.1, 0.38 - i / 120));
      if (i < -13) value = mix(value, 0x203e43, 0.36);
      if (i > 11 && !stadium) value = mix(value, greens[1], 0.32);
      if (d < 4.5) value = mix(value, 0xe7f4dc, d < 3 ? 0.91 : 0.54);
      if (!stadium && Math.abs(x - mid) > half - 4) value = greens[1];
      b.set(x, y, value);
    }
    for (let x = x0 + mod(random(33, y, 20) - distance - x0, 20); x < x1 - 4; x += 20) {
      if (random(mod(x + distance, 180), y, 5) < 2) continue;
      b.fillRect(x, y, 2 + random(mod(x + distance, 180), y, 2), 1, 0x213f38, 0.15);
      if (i > -9) b.set(x + 1, y - 1, 0xb9e16a, 0.3);
    }
  }
  const { f, l } = tools(b);
  if (stadium) {
    const y = dy - 39,
      d = Math.round(distance * 0.25);
    for (let i = mod(-d, 45) - 45; i < w; i += 45) {
      b.fillRect(i + 1, y + 1, 42, 12, 0x354a68);
      b.fillRect(i + 1, y + 12, 42, 1, 0x273853);
      for (let j = 0; j < 3; j++) {
        const px = i + 4 + j * 7;
        f(0x607aa0, px, y + 3, px + 4, y + 3, px + 8, y + 6, px + 4, y + 10, px, y + 10, px + 4, y + 6);
      }
      b.fillRect(i + 31, y + 4, 8, 5, 0x465d7e);
    }
  }
  for (let i = 0; i < 26; i++) {
    const x = mod(i * 21 - distance, 180) + mid - 90;
    const y = dy - (stadium ? 13 : Math.round(16 * Math.sqrt(1 - ((x - mid) / radius) ** 2)) - 4);
    if (random(i, y, 3) === 0) continue;
    l(greens[(i % 3) + 2], x - 1, y - 3, x, y, x + 2, y - 2);
    l(greens[(i % 2) + 3], x + 1, y - 3, x + 1, y - 1);
  }
}
function shadow(b: PixelBuffer, x: number, y: number, span: number, h: number) {
  for (let i = -h; i <= h; i++) {
    const w = Math.round(span * Math.sqrt(1 - (i / (h + 0.4)) ** 2));
    b.fillRect(x - w, y + i, w * 2, 1, 0x13233a, 0.38);
    b.fillRect(x - w * 0.74, y + i, w * 1.48, 1, 0x112635, 0.17);
  }
}

function effects(b: PixelBuffer, action: Action, k: number, pose: Frame, x: number, y: number) {
  const { l, f } = tools(b);
  const run = action === 'run' || action === 'carry';
  const colour = [0x6ce3ce, 0xffcf4b, 0xff5967, 0x90c7ff, 0xff984b];
  if (run || action === 'step' || (action === 'score' && k < 16)) {
    for (let i = 0; i < 7; i++) {
      const span = 6 + random(10, i, 4) * 5;
      const p = x - 43 - mod(pose.distance * 0.4 + i * 22, 72);
      const yy = y - 118 + random(99, i, 96);
      b.fillRect(p - span, yy, span, 1, 0xc4e8fb, 0.19 + (i % 3) * 0.1);
      b.fillRect(p - span - 5, yy, 2, 1, 0xd6f7ff, 0.24);
    }
    for (let i = 0; i < 15; i++) {
      const phase = mod(k - (3 + (i % 3)), 6);
      const px = x - 17 - phase * (11 + random(i, 4, 5)) - random(5, i, 17);
      const py = y - 2 + random(1, i, 5) - phase * (4 + random(11, i, 6)) + phase * phase;
      const size = 1 + (i % 3);
      if (py > y + 8) continue;
      f(dirt[i % 5], px, py, px - size, py - 1, px - size - 1, py - 2, px - 1, py - 1);
    }
  }
  if (pose.fx === 'confetti') {
    const t = k - 6;
    for (let i = 0; i < 42; i++) {
      const sign = i % 2 ? 1 : -1;
      const px = x + sign * (21 + random(1, i, 16) + (1 + random(2, i, 7) * 0.72) * t);
      const py = y - 68 - random(3, i, 47) - t * (4 + random(5, i, 8)) + 0.59 * t * t;
      l(colour[i % 5], px, py, px + sign * (i % 3), py + 2 + ((k + i) % 3));
      l(colour[i % 5], px + 1, py, px + sign * (i % 3) + 1, py + 3);
    }
  }
  if (pose.fx === 'scuff') {
    for (let i = 0; i < 20; i++) {
      const t = k - 16;
      const px = x + random(i, 2, 70) + Math.max(0, t) * 3,
        py = y - random(3, i, 4) - Math.max(0, t * (3 + (i % 5)) - t * t);
      b.fillRect(px, py, 3, 2, dirt[i % 5]);
    }
  }
}

// Camera offset for a centred study at SW × SH. Match positions always
// come from the simulation and never use this presentation adjustment.
export function stageShift(action: Action, fr: Frame) {
  if (fr.other) return -Math.round(fr.other.gap / 2) - fr.other.drive;
  if (action === 'kick' || action === 'pass') return -22;
  return action === 'score' ? -8 : action === 'cheer' ? 0 : -7;
}

export function scene(p: Player, s: Strip, action: Action, k: number, mode: Stage = 'studio', w = SW, h = SH) {
  const fr = frame(p, action, k);
  const ground = h - (SH - GROUND),
    mid = Math.floor(w / 2);
  const x = mid + stageShift(action, fr);
  const clear = mode === 'clear';
  const b = clear ? new PixelBuffer(w, h) : new PixelBuffer(w, h, backdrop(w, h, ground, mode).data.slice());
  if (!clear) turf(b, ground, fr.distance, mode === 'stadium', action);
  const dive = action === 'score' && k >= 6;
  const stretch = dive ? Math.round(Math.max(0, Math.min(1, (k - 6) / 11)) * 28) : 0;
  const lift = action === 'cheer' && k >= 8 && k <= 13 ? 8 : (action === 'run' || action === 'carry') && k % 6 >= 4 ? 4 : 0;
  if (!clear) shadow(b, x + 3 + stretch * 0.55, ground + 1, 40 + stretch - lift, 5);
  if (!clear) effects(b, action, k, fr, x, ground);

  const other = fr.other;
  if (other) {
    const centre = x + other.gap;
    const kit = strips[s.kit.jersey === strips[1].kit.jersey ? 5 : 1];
    const defender = flipped(drawPlayer(other.player, kit, other.pose));
    if (!clear) shadow(b, centre + 14, ground + 1, 37, 5);

    if (!clear && fr.fx === 'impact') {
      const { f, l } = tools(b, x + 54, ground - 87);
      f(0xffd971, -10, -13, 2, -7, 9, -17, 8, -4, 19, -7, 12, 1, 16, 8, 3, 5, 0, 12, -4, 5, -12, 8, -7, 0);
      l(0xfffbeb, -6, -6, 1, -1, 6, -7);
      l(0xfffbeb, 9, -1, 0, 0, -4, 6);
    }
    b.blit(drawPlayer(p, s, fr.pose), x - X, ground - Y);
    b.blit(defender, centre - defender.w + X, ground - Y);
  } else {
    b.blit(drawPlayer(p, s, fr.pose), x - X, ground - Y);
  }
  if (fr.air) {
    const point: P = [x - X + fr.air.centre[0], ground - Y + fr.air.centre[1]];
    if (!clear && fr.fx === 'strike') {
      const { l } = tools(b, ...point);
      for (let i = 0; i < 4; i++) l(0xffda6a, -12 - i * 3, 9 - i * 4, -17 - i * 3, 13 - i * 5);
    }
    ball(b, point, fr.air.angle);
  }
  return b;
}
