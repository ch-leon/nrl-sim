// Run from any working directory with node verify.mjs. Pass --full to cover
// all eight shirts on every player in every action, including the two-way wrap.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import art from './art.mjs';
const {
  squad,
  strips,
  lengths,
  frame,
  drawPlayer,
  scene,
  portrait,
  icon,
  shirt,
  iconNames,
  palette,
  flipped,
  current,
  trial,
  currentPortrait,
  releaseTick,
  caughtTick,
  strikeTick,
  groundTick,
  impactTick,
  X,
  Y,
  WIDTH,
  HEIGHT,
} = art;
// Edge cases for the separate cache experiment. Start with dirty output to
// catch stale pixels in clear margins and fully blank rows between the limbs.
for (const [w, h] of [
  [1, 1],
  [7, 13],
  [88, 84],
  [255, 255],
]) {
  const table = Uint32Array.from({ length: 256 }, (_, i) => (i ? 0xff000000 + i * 30217 : 0));
  const out = new Uint32Array(w * h);
  for (const sample of [
    () => 0,
    () => 255,
    i => (i % w === 0 ? 2 : 0),
    i => (Math.floor(i / w) % 2 === 0 ? 0 : (i * 197 + 37) % 256),
    i => (i === w * h - 1 || i === 0 ? 193 : 0),
  ]) {
    const grid = Uint8Array.from({ length: w * h }, (_, i) => sample(i));
    out.fill(0xf);
    const packed = art.packRows(grid, w, h);
    assert.equal(packed.byteLength, packed.buffer.byteLength);
    art.expandRows(packed, table, out, w);
    assert.deepEqual(
      out,
      Uint32Array.from(grid, i => table[i]),
    );
  }
}
assert.throws(() => art.packRows(new Uint8Array(256), 256, 1));
assert.throws(() => art.packRows(new Uint8Array(18), 4, 5));
const full = process.argv.includes('--full');
const digest = b => createHash('sha256').update(b.data).digest('hex');
const min = [Infinity, Infinity],
  max = [-1, -1];
let tested = 0,
  rivals = 0,
  comparisons = 0,
  replays = 0;
const awards = new Set();
function visible(b, kind, size, edge = false) {
  assert.deepEqual([b.w, b.h], size, kind + ' size');
  const [w, h] = size;
  let xMin = w,
    xMax = -1,
    yMin = h,
    yMax = -1;
  for (let y = 0, i = 3; y < h; y++)
    for (let x = 0; x < w; x++, i += 4) {
      const a = b.data[i];
      if (a === 0) continue;
      if (a !== 255) assert.fail(kind + ' translucent pixel');
      if (x < xMin) xMin = x;
      if (x > xMax) xMax = x;
      if (y < yMin) yMin = y;
      if (y > yMax) yMax = y;
    }
  assert(xMin < xMax && yMin < yMax, kind + ' blank image');
  if (edge) {
    assert(xMin > 0 && yMin > 0 && xMax < w - 1 && yMax < h - 1, kind + ' clipped ' + [xMin, yMin, xMax, yMax]);
    min[0] = Math.min(min[0], xMin);
    min[1] = Math.min(min[1], yMin);
    max[0] = Math.max(max[0], xMax);
    max[1] = Math.max(max[1], yMax);
    assert(yMax <= Y + 1, kind + ' below the ground ' + yMax);
  }
}
function finite(obj, kind) {
  if (obj && typeof obj === 'object') for (const value of Object.values(obj)) finite(value, kind);
  if (typeof obj === 'number') assert(Number.isFinite(obj), kind + ' invalid coordinate');
}
function possession(a, k, fr) {
  assert(!(fr.pose.grip && fr.air), a + ' ball drawn twice at ' + k);
  const expectedHeld =
    a === 'pass' ? k < releaseTick : a === 'catch' ? k >= caughtTick : a === 'kick' ? k < 12 : !['run', 'cheer'].includes(a);
  assert.equal(!!fr.pose.grip, expectedHeld, a + ' grip at ' + k);
  const expectedFlight =
    (a === 'pass' && k >= releaseTick && k < 24) ||
    (a === 'catch' && k < caughtTick) ||
    (a === 'kick' && k >= 12 && k <= strikeTick + 9);
  assert.equal(!!fr.air, expectedFlight, a + ' air at ' + k);
  if (a === 'score' && k >= groundTick) assert.deepEqual(fr.pose.grip.centre, [145, 136]);
  if (a === 'kick' && k === strikeTick) assert.equal(fr.fx, 'strike');
  if (a === 'wrap' && k === impactTick) assert.equal(fr.fx, 'impact');
}
assert.deepEqual([X, Y, WIDTH, HEIGHT], [76, 148, 176, 168]);
assert.equal(
  Object.values(lengths).reduce((a, b) => a + b),
  316,
);
for (const [i, p] of squad.entries()) {
  const choices = full ? strips : [strips[i]];
  for (const [j, s] of choices.entries()) {
    const label = p.label + ' / ' + s.name;
    const bust = portrait(p, s);
    visible(bust, label, [80, 80]);
    visible(currentPortrait(p, s), 'Old ' + label, [16, 16]);
    visible(shirt(s, p), label, [64, 56]);
    for (const name of iconNames) visible(icon(name, palette(p.look, s)), name, [48, 48]);
    assert(!awards.has(digest(bust)), label + ' duplicate portrait');
    awards.add(digest(bust));
    for (const [a, n] of Object.entries(lengths)) {
      const hashes = [];
      for (let k = 0; k < n; k++) {
        const kind = label + ' · ' + a + ' ' + k;
        const fr = frame(p, a, k);
        finite(fr, kind);
        possession(a, k, fr);
        const b = drawPlayer(p, s, fr.pose);
        visible(b, kind, [WIDTH, HEIGHT], true);
        tested++;
        if (j === 0) hashes.push(digest(b));
        if (fr.other) {
          const other = fr.other;
          assert.equal(a, 'wrap');
          assert(!other.pose.grip);
          assert.notEqual(other.player.id, p.id);
          const defender = drawPlayer(other.player, strips[s === strips[1] ? 5 : 1], other.pose);
          visible(defender, kind + ' defender', [WIDTH, HEIGHT], true);
          rivals++;
          if (j === 0) {
            const joined = scene(p, s, a, k, 'clear');
            visible(joined, kind + ' paired scene', [320, 192]);
            for (let y = 0; y < joined.h; y++) {
              assert.equal(joined.get(0, y).alpha + joined.get(319, y).alpha, 0, kind + ' scene edge');
            }
          }
        }
        if (a === 'run' || a === 'carry') {
          const run = a === 'carry';
          const before = current(p, s, k, run);
          visible(before, kind + ' current', [44, 42]);
          if (k % 2) assert.equal(digest(before), digest(current(p, s, k - 1, run)));
          for (const d of [2, 4]) visible(trial(p, s, k, d, run), kind + ' trial ' + d, [176 / d, 168 / d]);
          comparisons++;
        }
      }
      if (j !== 0) continue;
      for (let k = n - 1; k >= 0; k--) {
        // Seek in reverse across an earlier loop with a fresh, identical identity.
        const f = frame(structuredClone(p), a, k - n);
        assert.equal(digest(drawPlayer(p, s, f.pose)), hashes[k], a + ' inconsistent seek');
        replays++;
      }
      for (const k of [0, Math.floor(n / 2), n - 1]) {
        for (const mode of ['studio', 'stadium', 'clear']) {
          const b = scene(p, s, a, k, mode);
          assert.equal(digest(scene(structuredClone(p), s, a, k, mode)), digest(b));
          assert.equal(digest(flipped(flipped(b))), digest(b));
          if (mode === 'clear') visible(b, 'clear', [320, 192]);
          else assert.equal(b.opaqueCount(), 320 * 192);
        }
      }
      if (a === 'run' || a === 'carry') assert.equal(new Set(hashes).size, 12);
    }
  }
  console.log('Checked', p.label, choices.length, 'kit(s)');
}
console.log('Passed', JSON.stringify({ tested, defenders: rivals, comparisons, replays, portraits: awards.size, min, max }));
