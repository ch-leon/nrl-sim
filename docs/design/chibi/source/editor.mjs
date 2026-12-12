// Transparent timelines in Aseprite's documented file format.
// Each character gets one file with ten named animations, editable RGBA cels,
// a foot pivot, and the player's main palette ramps. Plain Node, no editor required.
// See https://github.com/aseprite/aseprite/blob/main/docs/ase-file-specs.md
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { deflateSync } from 'node:zlib';
import assert from 'node:assert/strict';
import art from './art.mjs';
import { defaultKits, selectedKit, slug } from './samples.mjs';
const {
  SW,
  SH,
  GROUND,
  WIDTH,
  HEIGHT,
  X,
  Y,
  PixelBuffer,
  squad,
  strips,
  frame,
  drawPlayer,
  lengths,
  ball,
  flipped,
  stageShift,
} = art;
const target = resolve(process.argv[2] ?? 'editor');
const chosen = selectedKit(process.argv[3]);
mkdirSync(target, { recursive: true });
const layers = [
  'Outer outline',
  'Far arm',
  'Far leg',
  'Shorts',
  'Near leg',
  'Jersey',
  'Raised leg',
  'Supporting forearm',
  'Near sleeve',
  'Head outline',
  'Back hair',
  'Face',
  'Eyes and brows',
  'Nose and tape',
  'Mouth',
  'Hair and headgear',
  'Held ball',
  'Supporting hand',
  'Near forearm',
  'Near hand',
  'Defender',
  'Flying ball',
];
const frameMs = 50;
const bytes = (...ns) => Buffer.from(ns);
const u16 = (...ns) => {
  const b = Buffer.alloc(ns.length * 2);
  ns.forEach((value, i) => b.writeUInt16LE(value, i * 2));
  return b;
};
const u32 = (...ns) => {
  const b = Buffer.alloc(ns.length * 4);
  ns.forEach((value, i) => b.writeUInt32LE(value, i * 4));
  return b;
};
const blank = n => Buffer.alloc(n);
const concat = parts => Buffer.concat(parts);
const string = value => concat([u16(Buffer.byteLength(value)), Buffer.from(value)]);
const chunk = (tag, ...payload) => {
  const body = concat(payload);
  return concat([u32(body.length + 6), u16(tag), body]);
};
const rgb = c => bytes(c >> 16, (c >> 8) & 255, c & 255);
function swatches(player, strip) {
  const palette = art.palette(player.look, strip);
  const roles = {
    Skin: palette.skin,
    Hair: palette.hair,
    Jersey: palette.top,
    Trim: palette.trim,
    Piping: palette.pipe,
    Shorts: palette.pants,
    Boots: palette.boot,
    Tape: art.cloth,
    Accents: [art.ink, art.chalk, 0x309960, 0x80ce6b, 0xfff9e7],
  };
  const chips = Object.entries(roles).flatMap(([key, row]) =>
    row.map((colour, i) => concat([u16(1), rgb(colour), bytes(255), string(key + ' ' + (i + 1))])),
  );
  return { count: chips.length, chunk: chunk(0x2019, u32(chips.length, 0, chips.length - 1), blank(8), ...chips) };
}
function tags() {
  let first = 0;
  const colours = [0x49d8aa, 0x42afef, 0xffc05d, 0xf5848b, 0xbb9eef];
  const parts = Object.entries(lengths).map(([name, n], i) => {
    const part = concat([
      u16(first, first + n - 1),
      bytes(0),
      u16(0),
      blank(6),
      rgb(colours[i % colours.length]),
      bytes(0),
      string(name),
    ]);
    first += n;
    return part;
  });
  return chunk(0x2018, u16(parts.length), blank(8), ...parts);
}
function cel(index, b, dx, dy) {
  // Keep the complete parts behind the nearer limbs. Trim only transparent
  // margins and any loose ball pixels outside the presentation canvas.
  let x0 = b.w,
    y0 = b.h,
    x1 = -1,
    y1 = -1;
  for (let y = Math.max(0, -dy); y < Math.min(b.h, SH - dy); y++) {
    for (let x = Math.max(0, -dx); x < Math.min(b.w, SW - dx); x++) {
      if (!b.data[4 * (y * b.w + x) + 3]) continue;
      x0 = Math.min(x0, x);
      x1 = Math.max(x1, x);
      y0 = Math.min(y0, y);
      y1 = Math.max(y1, y);
    }
  }
  if (x0 > x1) return;
  const w = x1 - x0 + 1,
    h = y1 - y0 + 1;
  const data = Buffer.alloc(w * h * 4);
  for (let y = y0; y <= y1; y++) {
    const start = 4 * (y * b.w + x0);
    data.set(b.data.subarray(start, start + w * 4), 4 * w * (y - y0));
  }
  return chunk(0x2005, u16(index, dx + x0, dy + y0), bytes(255), u16(2, 0), blank(5), u16(w, h), deflateSync(data));
}
function frameChunk(parts) {
  const contents = concat(parts);
  return concat([u32(contents.length + 16), u16(0xf1fa, parts.length, frameMs, 0), u32(parts.length), contents]);
}
function timeline(p, s) {
  const palette = swatches(p, s);
  const header = concat([
    u32(0),
    u16(0xa5e0, 0, SW, SH, 32),
    u32(1),
    u16(frameMs),
    blank(12),
    u16(palette.count),
    bytes(1, 1),
    u16(0, 0, 8, 8),
    blank(84),
  ]);
  assert.equal(header.length, 128);
  const intro = [
    chunk(0x2007, u16(1, 0), blank(12)),
    palette.chunk,
    ...layers.map(name => chunk(0x2004, u16(3, 0, 0, 0, 0, 0), bytes(255), blank(3), string(name))),
    tags(),
  ];
  const keys = [],
    frames = [];
  let previousShift;
  for (const [action, n] of Object.entries(lengths))
    for (let k = 0; k < n; k++) {
      const snapshot = frame(p, action, k);
      const shift = stageShift(action, snapshot);
      const x = SW / 2 + shift,
        dx = x - X,
        dy = GROUND - Y;
      if (previousShift !== shift) {
        // Slice coordinates are signed. The first tackle pose has a few
        // transparent columns to the left of the canvas.
        keys.push(u32(frames.length, dx >>> 0, dy >>> 0, WIDTH, HEIGHT, X, Y));
        previousShift = shift;
      }
      const parts = new Map();
      const add = (label, b, ox = dx, oy = dy) => {
        const order = layers.indexOf(label);
        assert(order >= 0 && !parts.has(order), label);
        const data = cel(order, b, ox, oy);
        if (data) parts.set(order, data);
      };
      drawPlayer(p, s, snapshot.pose, undefined, undefined, add);
      if (snapshot.other) {
        const { gap, player, pose } = snapshot.other;
        const kit = strips[s === strips[1] ? 5 : 1];
        add('Defender', flipped(drawPlayer(player, kit, pose)), x + gap - WIDTH + X, dy);
      }
      if (snapshot.air) {
        const b = new PixelBuffer(SW, SH);
        const { centre, angle } = snapshot.air;
        ball(b, [dx + centre[0], dy + centre[1]], angle);
        add('Flying ball', b, 0, 0);
      }
      const sorted = Array.from(parts.keys())
        .sort((a, b) => a - b)
        .map(i => parts.get(i));
      frames.push(sorted);
    }
  // A slice key moves the 176 × 168 master with the carrier through contact.
  intro.push(chunk(0x2022, u32(keys.length, 2, 0), string('Player'), ...keys));
  const all = concat([header, ...frames.map((parts, i) => frameChunk(i ? parts : [...intro, ...parts]))]);
  all.writeUInt32LE(all.length, 0);
  all.writeUInt16LE(frames.length, 6);
  return all;
}
for (const [i, p] of squad.entries()) {
  const s = chosen ?? strips[defaultKits[i]];
  const filename = slug(p.label) + '-' + slug(s.name) + '.aseprite';
  const bytes = timeline(p, s);
  writeFileSync(resolve(target, filename), bytes);
  console.log(filename, bytes.length, 'bytes', layers.length, 'layers', bytes.readUInt16LE(6), 'frames');
}
