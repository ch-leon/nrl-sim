import { PixelBuffer, mix, shade } from '../../src/art/pixel';
import { drawHead } from '../../src/art/prototype/head';
import { OUTLINE } from '../../src/art/match/kit';
import { mid, soles } from './poses.mjs';

const tape = 0xfff5d8;
const heads = new Map();
const point = (p, x, y) => ({ x: p.x + x, y: p.y + y });

function patch(out, points, fill, edge = OUTLINE) {
  out.fillPoly(points, fill);
  out.strokePoly(points, edge);
}

// A rounded pixel stroke keeps the elbow and wrist solid at steep angles.
function stroke(out, from, to, r, colour) {
  const dx = to.x - from.x, dy = to.y - from.y;
  const count = Math.max(1, Math.ceil(Math.max(Math.abs(dx), Math.abs(dy))));
  for (let i = 0; i <= count; i++) {
    const x = Math.round(from.x + i * dx / count);
    const y = Math.round(from.y + i * dy / count);
    out.fillRect(x - r, y - r + 1, r * 2 + 1, r * 2 - 1, colour);
    out.fillRect(x - r + 1, y - r, r * 2 - 1, r * 2 + 1, colour);
  }
}

function limb(out, a, b, c, skin, width) {
  stroke(out, a, b, width + 1, OUTLINE);
  stroke(out, b, c, width + 1, OUTLINE);
  stroke(out, a, b, width, shade(skin, .79));
  stroke(out, b, c, width, skin);
  stroke(out, point(b, 0, -width + 1), point(c, 0, -width + 1), 1, mix(skin, tape, .23));
}

function legs(out, p, look, kit) {
  const { dir, hip, front, back } = p;
  for (const foot of [back, front]) {
    const rear = foot === back;
    const thigh = point(hip, (rear ? -5 : 5) * dir, 2);
    const knee = point(foot, (rear ? 5 : 2) * dir, -11 + Math.round(p.pose.dip * .6));
    const ankle = point(foot, 0, -5);
    const skin = rear ? shade(look.skin, .72) : look.skin;
    limb(out, thigh, knee, ankle, skin, 4);
    stroke(out, point(ankle, 0, -3), ankle, 4, kit.sock);
    out.fillRect(ankle.x - 4, ankle.y - 5, 9, 2, kit.trim);
    const x = foot.x - (dir > 0 ? 5 : 10);
    out.fillRect(x, foot.y - 5, 16, 7, OUTLINE);
    out.fillRect(x + 1, foot.y - 4, 14, 3, rear ? 0x343049 : 0x44435b);
    out.fillRect(x + 3, foot.y - 4, 5, 1, tape);
    out.fillRect(x + 1, foot.y, 14, 1, kit.jerseyLight);
  }
}

function jersey(out, p, kit) {
  const { dir, chest, hip } = p;
  const top = (x, y) => point(chest, dir * x, y);
  const bottom = (x, y) => point(hip, dir * x, y);
  patch(out, [bottom(-11, -3), bottom(10, -3), bottom(13, 6), bottom(1, 7),
    bottom(-1, 4), bottom(-4, 7), bottom(-13, 6)], kit.shorts);
  const hem = [top(-12, 0), top(-7, -3), top(10, -3), top(13, 3),
    bottom(10, 0), bottom(-11, 0)];
  patch(out, hem, kit.jersey);
  patch(out, [top(-11, 2), top(-7, 5), bottom(-5, -1), bottom(-10, -1)], kit.jerseyShade, kit.jerseyShade);
  const stripe = top(3, kit.pattern === 'v' ? 13 : 9);
  stroke(out, top(-8, 7), stripe, 1, kit.trim);
  stroke(out, stripe, top(10, 7), 1, kit.trim);
  stroke(out, top(-3, 0), top(4, 3), 1, kit.trimShade);
  stroke(out, top(4, 3), top(9, 0), 1, kit.trim);
  stroke(out, bottom(-6, -3), bottom(1, -5), 1, kit.jerseyLight);
}

// The jersey itself runs through the fist. Draw its stretched seams over the
// far arms, then close the fingers around the peak of the fold.
function fold(out, p, kit) {
  const { chest, dir, collar, hip } = p;
  const top = point(chest, dir * 6, -1);
  const pointOfGrip = point(collar, dir * 2, 0);
  const low = point(hip, dir * 8, -3);
  patch(out, [top, pointOfGrip, low, point(chest, dir * 5, 6)], kit.jersey, kit.jersey);
  stroke(out, top, pointOfGrip, 1, kit.jerseyLight);
  stroke(out, low, pointOfGrip, 1, kit.jerseyShade);
  stroke(out, point(chest, dir * 7, 7), collar, 1, kit.trim);
  out.line(top.x, top.y - 1, pointOfGrip.x, pointOfGrip.y - 1, OUTLINE);
  out.line(low.x, low.y + 1, pointOfGrip.x, pointOfGrip.y + 1, OUTLINE);
}

function hand(out, at, dir, skin, fabric) {
  const colours = {
    o: OUTLINE, s: shade(skin, .65), f: skin, l: mix(skin, tape, .44),
    w: tape, b: 0xc6bec6, t: fabric,
  };
  const grip = [
    '.....oooooo..',
    '....ollllffo.',
    '..ooofffffso.',
    '.owwoosstooto',
    'oowwoflfottoo',
    'obwwofsofflfo',
    'obwwoffffssso',
    '.obboossssso.',
    '..ooo.ooooo..',
  ];
  const closed = [
    '....oooooo.',
    '...ollllfso',
    '..offffffso',
    'oowofffffso',
    'owwossssfso',
    'obwoffffsso',
    'obboosssso.',
    '.ooo.oooo..',
  ];
  const rows = fabric ? grip : closed;
  const offset = dir > 0 ? rows[0].length - 5 : 4;
  out.sprite(rows, colours, Math.round(at.x) - offset, Math.round(at.y) - 4, dir < 0);
}

function head(out, p, look, kit, flinch) {
  const key = look.name + p.dir + flinch;
  if (!heads.has(key)) {
    const base = drawHead(look, kit, 'front');
    // Turn the match faces inwards so the eye line follows the opposite shoulder.
    base.fillRect(5, 8, 9, 4, look.skin);
    base.line(7, 7, 10, 8, OUTLINE);
    base.line(12, 8, 14, 7, OUTLINE);
    if (flinch) {
      base.line(8, 10, 10, 10, OUTLINE);
      base.line(12, 10, 14, 10, OUTLINE);
    } else {
      for (const x of [8, 12]) {
        base.fillRect(x, 9, 2, 3, OUTLINE);
        base.set(x, 9, tape);
      }
    }
    base.set(11, 12, mix(look.skin, tape, .45));
    const face = new PixelBuffer(36, 38);
    for (let y = 0; y < base.h; y++) for (let x = 0; x < base.w; x++) {
      const hit = base.get(x, y);
      if (hit.alpha) face.fillRect(1 + (p.dir > 0 ? x : 16 - x) * 2, 1 + y * 2, 2, 2, hit.color);
    }
    face.outline(OUTLINE);
    heads.set(key, face);
  }
  const face = heads.get(key);
  // Tilt with the recoil in whole pixel rows to keep the little face crisp.
  const tilt = p.pose.tilt * p.dir * .65;
  for (let y = 0; y < face.h; y++) {
    const x0 = p.head.x - 18 + Math.round((19 - y) * tilt / 12);
    for (let x = 0; x < face.w; x++) {
      const pixel = face.get(x, y);
      if (pixel.alpha) out.set(x0 + x, p.head.y - 19 + y, pixel.color);
    }
  }
}

function punch(out, p, look, kit) {
  limb(out, p.free, p.elbow, p.fist, look.skin, 3);
  const sleeve = point(p.free, (p.elbow.x - p.free.x) * .38, (p.elbow.y - p.free.y) * .38);
  stroke(out, p.free, sleeve, 5, OUTLINE);
  stroke(out, p.free, sleeve, 4, kit.jersey);
  stroke(out, point(p.free, 0, -2), point(sleeve, 0, -2), 1, kit.jerseyLight);
  const dx = sleeve.x - p.free.x, dy = sleeve.y - p.free.y;
  const length = Math.max(1, Math.hypot(dx, dy));
  stroke(out, point(sleeve, -3 * dy / length, 3 * dx / length),
    point(sleeve, 3 * dy / length, -3 * dx / length), 1, kit.trim);
  hand(out, p.fist, p.dir, look.skin);
}

export function clinchLayer(kits) {
  const buffer = new PixelBuffer(mid * 2, soles + 4);
  const canvas = document.createElement('canvas');
  canvas.width = buffer.w;
  canvas.height = buffer.h;
  const paint = canvas.getContext('2d');
  const data = new ImageData(buffer.data, buffer.w, buffer.h);
  return (players, pair, connected, only = null) => {
    buffer.data.fill(0);
    const sides = only === null ? [0, 1] : [only];
    for (const i of sides) {
      const p = pair[i], look = players[i].profile;
      legs(buffer, p, look, kits[i]);
      limb(buffer, p.shoulder, p.bend, p.grip, shade(look.skin, .86), 3);
    }
    for (const i of sides) {
      const p = pair[i], player = players[i];
      jersey(buffer, p, kits[i]);
      head(buffer, p, player.profile, kits[i], !!player.stun || p.state === 'hit');
      if (connected) fold(buffer, p, kits[i]);
    }
    for (const i of sides) {
      hand(buffer, pair[i].grip, pair[i].dir, players[i].profile.skin, connected && kits[1 - i].jersey);
    }
    const left = players[0].action;
    if (left && Math.abs(left.age - left.wind) < .16) sides.reverse();
    for (const i of sides) punch(buffer, pair[i], players[i].profile, kits[i]);
    paint.putImageData(data, 0, 0);
    return canvas;
  };
}
