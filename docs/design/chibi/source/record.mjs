// Build-time playback asset. Frame IDs are deduplicated by exact pixels. The
// browser decodes these sheets only when the replay tab is opened.
import { build } from 'esbuild';
import { createHash } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { resolve, dirname } from 'node:path';
import art from './art.mjs';
import { measure } from './measure.mjs';
import { uri } from './png.mjs';
const dir = dirname(fileURLToPath(import.meta.url));
async function record(reportPath) {
  const { outputFiles } = await build({
    absWorkingDir: dir,
    entryPoints: ['capture.ts'],
    platform: 'node',
    format: 'esm',
    write: false,
    bundle: true,
    define: { 'import.meta.env': '{}' },
  });
  const moduleUrl = 'data:text/javascript;base64,' + Buffer.from(outputFiles[0].contents).toString('base64');
  const { capture, pictureMix } = await import(moduleUrl);
  const data = capture();
  const { meta } = data;
  const report = measure(data, pictureMix());
  console.log('Indexed palette check', report.indexTrial);
  const images = Object.fromEntries(Object.entries(data.stills).map(([key, b]) => [key, uri(b)]));
  function pack(arr, col, name) {
    const seen = new Map(),
      ids = [],
      unique = [];
    for (const b of arr) {
      const key = createHash('sha256').update(b.data).digest('hex');
      if (!seen.has(key)) {
        seen.set(key, unique.length);
        unique.push(b);
      }
      ids.push(seen.get(key));
    }
    for (const sample of meta.samples) for (const tile of sample.tiles) tile[col] = ids[tile[col]];
    const { w, h } = arr[0];
    const cols = 20,
      capacity = 400;
    const parts = Math.ceil(unique.length / capacity);
    for (let i = 0; i < parts; i++) {
      const cells = unique.slice(i * capacity, (i + 1) * capacity);
      const atlas = new art.PixelBuffer(w * cols, h * Math.ceil(cells.length / cols));
      for (const [n, b] of cells.entries()) {
        const x = (n % cols) * w,
          y = Math.floor(n / cols) * h;
        for (let j = 0; j < h; j++) atlas.data.set(b.data.subarray(j * w * 4, (j + 1) * w * 4), ((y + j) * atlas.w + x) * 4);
      }
      images[name + i] = uri(atlas);
    }
    report.lab[name + 'Unique'] = unique.length;
    console.log(name, arr.length, 'picture keys,', unique.length, 'unique drawings');
  }
  pack(data.before, 3, 'before');
  pack(data.after, 4, 'after');
  const faces = new art.PixelBuffer(data.portraits.length * 80, 80);
  data.portraits.forEach((b, i) => faces.blit(b, i * 80, 0));
  images.faces = uri(faces);
  const json = JSON.stringify({ images, meta }).replaceAll('<', '\\u003c');
  console.log(meta.first, meta.last, meta.stats, meta.passes.length, 'passes,', Math.ceil(json.length / 1024), 'KiB');
  if (reportPath) writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');
  return json;
}
export { record };
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    writeFileSync(resolve(process.argv[2] ?? 'excerpt.json'), await record(process.argv[3]));
  } catch (err) {
    console.error(err.message, err.stack?.slice(0, 300));
    process.exitCode = 1;
  }
}
