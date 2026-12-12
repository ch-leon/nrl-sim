// CPU pixel formats for this particular replay. No phone timings or GPU claims.
import assert from 'node:assert/strict';
import art from './art.mjs';
const mib = bytes => Math.round((bytes / 1048576) * 1000) / 1000;
const rgba = b => new Uint32Array(b.data.buffer, b.data.byteOffset, b.w * b.h);
function indexTrial({ meta, after }) {
  const palettes = meta.cast.map(() => new Map([[0, 0]]));
  const owners = new Map();
  for (const s of meta.samples)
    for (const t of s.tiles) {
      const actor = t[2],
        drawing = t[4];
      if (owners.has(drawing)) {
        assert.equal(owners.get(drawing), actor);
        continue;
      }
      owners.set(drawing, actor);
      const table = palettes[actor];
      for (const colour of rgba(after[drawing])) if (!table.has(colour)) table.set(colour, table.size);
    }
  const tables = palettes.map(p => Uint32Array.from(p.keys()));
  // Round-trip every channel including transparency. This guard must be
  // retained for new effects, palettes or lighting conditions in production.
  let count = 0;
  const sizes = [],
    stage = new Uint32Array(88 * 84);
  for (const [id, owner] of owners) {
    const original = rgba(after[id]);
    const palette = palettes[owner],
      table = tables[owner];
    assert(palette.size <= 256);
    const coded = Uint8Array.from(original, c => palette.get(c));
    for (let i = 0; i < coded.length; i++) if (table[coded[i]] !== original[i]) assert.fail('Pixel changed during indexing');
    const rows = art.packRows(coded, 88, 84);
    art.expandRows(rows, table, stage, 88);
    assert.deepEqual(stage, original, 'Row packing changed pixels');
    sizes.push(rows.byteLength);
    count += coded.length;
  }
  const bytes = tables.reduce((n, t) => n + t.byteLength, 0);
  const entries = tables.map(p => p.length);
  const rowBytes = sizes.reduce((a, b) => a + b, 0);
  const mean = rowBytes / sizes.length;
  const rowTrial = {
    frameCount: sizes.length,
    totalRowBytes: rowBytes,
    minimum: Math.min(...sizes),
    maximum: Math.max(...sizes),
    meanBytesPerFrame: Math.round(mean),
    fullSampleMiB: mib(rowBytes + bytes),
    fullGridSampleMiB: mib(count + bytes),
    estimatedMiBAt768: mib(768 * mean + bytes),
    estimatedFramesAtOldPixelBudget: Math.floor((768 * 44 * 42 * 4 - bytes) / mean),
    verifiedPixels: count,
  };
  return {
    actors: tables.length,
    paletteBytes: bytes,
    minimum: Math.min(...entries),
    maximum: Math.max(...entries),
    verifiedDrawings: owners.size,
    verifiedPixels: count,
    payloadMiBAt768: mib(768 * 88 * 84 + bytes),
    rowTrial,
  };
}
function replayLru(samples, column, capacity) {
  const lru = new Map(),
    last = new Map();
  let requests = 0,
    hits = 0,
    misses = 0,
    evictions = 0;
  for (const s of samples)
    for (const t of s.tiles) {
      const id = t[column];
      if (last.get(t[2]) === id) continue;
      last.set(t[2], id);
      requests++;
      if (lru.has(id)) {
        lru.delete(id);
        hits++;
      } else {
        misses++;
        if (lru.size === capacity) {
          lru.delete(lru.keys().next().value);
          evictions++;
        }
      }
      lru.set(id, true);
    }
  return { capacity, requests, hits, misses, evictions };
}
export function measure(data, mix) {
  return {
    pictureMix: mix,
    lab: {
      seed: data.meta.seed,
      first: data.meta.first,
      last: data.meta.last,
      ...data.meta.stats,
      passes: data.meta.passes,
      keys: { current: data.before.length, proposed: data.after.length },
    },
    rawMiBAt768: [44, 88, 176].map((w, i) => ({ w, h: 42 * 2 ** i, mib: mib(w * 42 * 2 ** i * 4 * 768) })),
    indexTrial: indexTrial(data),
    coldReplayLru: {
      current: replayLru(data.meta.samples, 3, 768),
      study: [192, 512, 768].map(n => replayLru(data.meta.samples, 4, n)),
    },
  };
}
