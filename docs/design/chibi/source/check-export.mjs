// Read the actual exported files and reconstruct every transparent scene from
// its manifest, without using the pose generator to assemble the sheets.
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { inflateSync, crc32 } from 'node:zlib';
import assert from 'node:assert/strict';
import art from './art.mjs';
import { facings, headStyles, headSample, playerView, uniformFrame, lineup } from './samples.mjs';
const { PixelBuffer, scene, squad, strips, trial, SW, SH, GROUND, portrait, shirt, icon, iconNames, palette } = art;
const root = resolve(process.argv[2] ?? 'assets');
const read = f => readFileSync(resolve(root, f));
const json = f => JSON.parse(read(f).toString());
const info = json('index.json');
const files = new Map();
let checked = 0;
function getSheet(desc) {
  if (files.has(desc.file)) return files.get(desc.file);
  const data = read(desc.file);
  assert.equal(data.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
  const [w, h] = desc.cell;
  const b = new PixelBuffer(w * desc.columns, h * desc.rows);
  let pos = 8;
  for (const expected of ['IHDR', 'IDAT', 'IEND']) {
    const n = data.readUInt32BE(pos);
    const name = data.subarray(pos + 4, pos + 8).toString('ascii');
    assert.equal(name, expected);
    assert.equal(crc32(data.subarray(pos + 4, pos + 8 + n)), data.readUInt32BE(pos + 8 + n));
    const payload = data.subarray(pos + 8, pos + 8 + n);
    if (name === 'IHDR') {
      assert.equal(payload.readUInt32BE(0), b.w);
      assert.equal(payload.readUInt32BE(4), b.h);
      assert.equal(payload.readUInt16BE(8), 0x0806);
    } else if (name === 'IDAT') {
      const raw = inflateSync(payload);
      const stride = b.w * 4 + 1;
      assert.equal(raw.length, b.h * stride);
      for (let y = 0; y < b.h; y++) {
        assert.equal(raw[y * stride], 0);
        b.data.set(raw.subarray(y * stride + 1, (y + 1) * stride), y * b.w * 4);
      }
    }
    pos += 12 + n;
  }
  assert.equal(pos, data.length);
  files.set(desc.file, b);
  return b;
}
function cell(desc, index) {
  assert(Number.isInteger(index) && index >= 0 && index < desc.count);
  const sheet = getSheet(desc),
    [w, h] = desc.cell;
  const x0 = (index % desc.columns) * w,
    y0 = Math.floor(index / desc.columns) * h;
  const b = new PixelBuffer(w, h);
  for (let y = 0; y < h; y++) {
    const byte = ((y0 + y) * sheet.w + x0) * 4;
    b.data.set(sheet.data.subarray(byte, byte + w * 4), y * w * 4);
  }
  return b;
}
function same(a, b, key) {
  assert.equal(a.w, b.w);
  assert.equal(a.h, b.h);
  if (
    Buffer.compare(
      Buffer.from(a.data.buffer, a.data.byteOffset, a.data.byteLength),
      Buffer.from(b.data.buffer, b.data.byteOffset, b.data.byteLength),
    ) !== 0
  ) {
    const byte = a.data.findIndex((ch, i) => ch !== b.data[i]);
    throw new Error(key + ' pixel mismatch at ' + [Math.floor(byte / 4) % a.w, Math.floor(byte / (4 * a.w))]);
  }
  checked++;
}
assert.deepEqual(info.turns.byColumn, headStyles);
assert.deepEqual(info.turns.byRow, facings);
assert.deepEqual(info.playerViews.byRow, facings);
for (const [j, f] of facings.entries()) {
  for (let i = 0; i < headStyles.length; i++) {
    same(cell(info.turns, j * headStyles.length + i), headSample(i, f), 'head ' + i + '/' + f);
  }
  for (let i = 0; i < squad.length; i++) {
    const kit = strips.find(k => k.name === info.actors[i].kit);
    same(cell(info.playerViews, j * squad.length + i), playerView(i, f, kit), 'view ' + i + '/' + f);
  }
}
for (const [i, s] of strips.entries()) {
  same(cell(info.lineup, i), uniformFrame(lineup[i], s), 'lineup ' + i);
  same(cell(info.shirts, i), shirt(s, squad[0]), 'shirt ' + i);
  for (const [j, p] of squad.entries()) {
    same(cell(info.portraits, i * 4 + j), portrait(p, s), 'portrait ' + i + '/' + j);
  }
}
for (const [j, name] of iconNames.entries()) {
  same(cell(info.icons, j), icon(name, palette(squad[0].look, strips[0])), 'icon ' + name);
}
for (const actor of info.actors) {
  const data = json(actor.file),
    p = data.player,
    s = strips.find(s => s.name === actor.kit);
  for (const [a, desc] of Object.entries(data.match)) {
    for (const variant of desc) {
      for (let k = 0; k < variant.count; k++) {
        const d = variant.scaleToWorld * 4;
        same(cell(variant, k), trial(p, s, k, d, a === 'carry'), variant.file + ' ' + k);
      }
    }
  }
  for (const [a, desc] of Object.entries(data.clips)) {
    assert.equal(desc.count, desc.cues.length);
    for (const [k, cue] of desc.cues.entries()) {
      const m = new PixelBuffer(SW, SH);
      const x = SW / 2 + cue.presentationShift;
      const dx = x - data.anchor[0],
        dy = GROUND - data.anchor[1];
      m.blit(cell(desc, k), dx, dy);
      if (desc.defender) {
        const d = desc.defender;
        m.blit(cell(d, k), x + cue.defenderOffset[0] - d.anchor[0], GROUND + cue.defenderOffset[1] - d.anchor[1]);
      }
      if (cue.flight) {
        const f = cue.flight;
        m.blit(cell(info.flight, f.cell), dx + f.topLeft[0], dy + f.topLeft[1]);
      }
      same(m, scene(p, s, a, k, 'clear'), desc.file + ' ' + k);
    }
  }
}
console.log('Passed', files.size, 'lossless PNG sheets and', checked, 'pixel-exact reconstructions');
