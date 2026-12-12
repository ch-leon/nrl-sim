// Independent, repeatable CPU drawing trial. It times pure player pixels in
// Node without any Phaser, GPU, camera, network, match loop or simulated phone.
// Every measured call deliberately does its work, even for repeated poses.
import { writeFileSync } from 'node:fs';
import { arch, platform } from 'node:os';
import { performance } from 'node:perf_hooks';
import assert from 'node:assert/strict';
import art from './art.mjs';
import { facings, defaultKits } from './samples.mjs';
const { squad, strips, pitchPlayer, drawLivePlayer } = art;
const rgba = b => new Uint32Array(b.data.buffer, b.data.byteOffset, b.w * b.h);
const cases = [];
for (const [i, source] of squad.entries()) {
  const p = { ...source, look: { ...source.look, number: i + 1 } };
  const kit = strips[defaultKits[i]];
  const colours = new Map([[0, 0]]);
  const table = new Uint32Array(256);
  for (const facing of facings)
    for (const action of ['carry', 'run'])
      for (let k = 0; k < 12; k++) {
        const beat = Math.floor(k / 2),
          holding = action === 'carry';
        const pic = { who: p.id, action, frame: beat, strideFrame: beat, facing, left: false, possession: holding };
        const old = () => drawLivePlayer(p.look, kit.kit, action, beat, facing, holding, beat);
        const next = () => pitchPlayer(p, kit, pic, k % 2);
        const pixels = rgba(next());
        const grid = new Uint8Array(pixels.length);
        for (let j = 0; j < grid.length; j++) {
          const value = pixels[j];
          if (!colours.has(value)) {
            assert(colours.size < 256);
            table[colours.size] = value;
            colours.set(value, colours.size);
          }
          grid[j] = colours.get(value);
        }
        cases.push({ old, next, table, grid, pixels, rows: art.packRows(grid, 88, 84) });
      }
}
assert.equal(cases.length, 288);
const stage = new Uint32Array(88 * 84);
function expand({ grid, table }) {
  for (let j = 0; j < grid.length; j++) stage[j] = table[grid[j]];
}
for (const sample of cases) {
  expand(sample);
  assert.deepEqual(stage, sample.pixels);
  art.expandRows(sample.rows, sample.table, stage, 88);
  assert.deepEqual(stage, sample.pixels);
}
let hash = 0;
const currentDraw = sample => {
  const b = sample.old();
  hash += b.data[44 * 20 * 4 + 19 * 4];
};
const studyDraw = sample => {
  const b = sample.next();
  hash += b.data[88 * 40 * 4 + 38 * 4];
};
const expandCached = sample => {
  expand(sample);
  hash += stage[88 * 40 + 38];
};
const expandRowCached = sample => {
  art.expandRows(sample.rows, sample.table, stage, 88);
  hash += stage[88 * 40 + 38];
};
const copyCached = sample => {
  stage.set(sample.pixels);
  hash += stage[88 * 40 + 38];
};
function measure(fn, repetitions) {
  const started = performance.now();
  for (let i = 0; i < repetitions; i++) for (const item of cases) fn(item);
  return ((performance.now() - started) * 1000) / (repetitions * cases.length);
}
const tasks = [
  [currentDraw, 1],
  [studyDraw, 1],
  [expandCached, 18],
  [expandRowCached, 18],
  [copyCached, 36],
];
// Warm up the code paths and rotate their order over the measured rounds.
for (const [fn, n] of tasks) measure(fn, n);
const rounds = 9;
const runs = Object.fromEntries(tasks.map(([fn]) => [fn.name, []]));
for (let r = 0; r < rounds; r++) {
  for (const [fn, n] of tasks) runs[fn.name].push(measure(fn, n));
  tasks.push(tasks.shift());
}
const round = n => Math.round(n * 100) / 100;
const medians = {};
for (const [name, series] of Object.entries(runs)) {
  medians[name] = round(series.slice().sort((a, b) => a - b)[Math.floor(rounds / 2)]);
  runs[name] = series.map(round);
}
const report = {
  scope:
    'CPU only. One draw or copy per request. Excludes cache lookup, compression, texture upload, scene drawing and game logic.',
  host: { platform: platform(), arch: arch(), node: process.version },
  workload:
    'Four players × two running actions × three directions × twelve phases. Current repeats each pose twice. No cache used for either redraw.',
  units: 'Microseconds per request. Median of nine round averages after warm-up. Costs depend on the test machine.',
  requestsPerPass: cases.length,
  rounds,
  medianMicroseconds: medians,
  roundMeansMicroseconds: runs,
  pixelCheck:
    'All indexed expansions matched the 88 × 84 study pixels. An expanded cache hit is only possible once the drawing has been prepared.',
  check: hash,
};
if (process.argv[2]) writeFileSync(process.argv[2], JSON.stringify(report, null, 2) + '\n');
console.log(report.medianMicroseconds);
