// A deliberately small handoff from a named Aseprite layer to the game.
// Uses ase-parser 0.0.19 at build time only. The emitted TypeScript imports
// the project's PixelBuffer type and needs no editor package at runtime.
// Usage: node import-layer.mjs input.aseprite carry Jersey destination.ts
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import assert from 'node:assert/strict';

const Aseprite = createRequire(import.meta.url)('ase-parser');
const symbols = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&()*+,-/:;<=>?@[]^_{|}~';
const hex = n => '0x' + n.toString(16).padStart(6, '0');
export function readDrawing(file) {
  const doc = new Aseprite(readFileSync(file), file);
  doc.parse();
  return doc;
}
export function convertPart(doc, tagName, layerName) {
  // Only normal, ungrouped, hard-edged layers can be represented by a grid.
  assert.equal(doc.colorDepth, 32, 'Use RGBA mode');
  const tag = doc.tags.find(t => t.name === tagName);
  assert(tag, 'Unknown animation tag ' + tagName);
  assert.equal(doc.layers.filter(l => l.name === layerName).length, 1, 'Choose one uniquely named layer');
  const id = doc.layers.findIndex(l => l.name === layerName),
    layer = doc.layers[id];
  assert(
    layer.type === 0 && layer.layerChildLevel === 0 && layer.blendMode === 0 && layer.opacity === 255,
    'Use a normal ungrouped image layer at full opacity',
  );
  const slice = doc.slices.find(s => s.name === 'Player');
  assert(slice, 'Preserve the Player slice and foot pivot');
  const names = new Map();
  for (const c of doc.palette?.colors ?? []) {
    if (c.alpha !== 255 || !c.name || c.name === 'none') continue;
    const rgb = (c.red << 16) | (c.green << 8) | c.blue;
    // Two swatches can share an RGB value. Prefer the material being edited.
    const name = layerName === 'Shorts' ? 'Shorts' : layerName === 'Jersey' ? 'Piping' : layerName;
    if (!names.has(rgb) || c.name.startsWith(name + ' ')) names.set(rgb, c.name);
  }
  const colours = new Map(),
    seen = new Map(),
    cells = [],
    grids = [];
  for (let k = tag.from; k <= tag.to; k++) {
    const bounds = slice.keys.findLast(v => v.frameNumber <= k);
    assert(
      bounds && bounds.width === 176 && bounds.height === 168 && bounds.pivot?.x === 76 && bounds.pivot?.y === 148,
      'Use the original 176 × 168 slice with foot at (76, 148)',
    );
    const frame = doc.frames[k];
    const base = frame.cels.find(c => c.layerIndex === id);
    if (!base) {
      cells.push({ x: 0, y: 0, grid: -1, ms: frame.frameDuration });
      continue;
    }
    assert(base.opacity === 255 && !base.zIndex, 'Use full opacity and normal layer ordering');
    let source = base;
    const visited = new Set();
    while (source.celType === 1) {
      assert(!visited.has(source.link), 'Cyclic cel link');
      visited.add(source.link);
      source = doc.frames[source.link]?.cels.find(c => c.layerIndex === id);
      assert(source, 'Dangling cel link');
    }
    const { rawCelData: raw, w, h } = source;
    assert(raw && raw.length === 4 * w * h, 'Expected RGBA cel data');
    const rows = [];
    for (let y = 0; y < h; y++) {
      let row = '';
      for (let x = 0; x < w; x++) {
        const ix = 4 * (y * w + x);
        if (raw[ix + 3] === 0) {
          row += '.';
          continue;
        }
        assert.equal(raw[ix + 3], 255, 'Use the pixel pencil at full opacity');
        const value = (raw[ix] << 16) | (raw[ix + 1] << 8) | raw[ix + 2];
        if (!colours.has(value)) {
          assert(colours.size < symbols.length, 'Split this layer into smaller colour groups');
          colours.set(value, symbols[colours.size]);
        }
        row += colours.get(value);
      }
      rows.push(row);
    }
    const x = base.xpos - bounds.x,
      y = base.ypos - bounds.y;
    assert(
      x >= 0 && y >= 0 && x + w <= bounds.width && y + h <= bounds.height,
      'Keep this part inside the Player slice. The separate defender and flying ball are scene layers.',
    );
    const fingerprint = rows.join('\n');
    if (!seen.has(fingerprint)) {
      seen.set(fingerprint, grids.length);
      grids.push(rows);
    }
    cells.push({ x, y, grid: seen.get(fingerprint), ms: frame.frameDuration });
  }
  assert(grids.length > 0, 'The selected animation never uses this layer');
  const keys = [...colours].map(([colour, symbol]) => {
    const role = names.get(colour);
    const key = JSON.stringify(symbol);
    return '    ' + key + ': ' + (role ? '_swatches[' + JSON.stringify(role) + '] ?? ' : '') + hex(colour) + ',';
  });
  const drawings = grids.map(rows => '  [\n' + rows.map(row => '    ' + JSON.stringify(row) + ',').join('\n') + '\n  ],');
  const manifest = cells.map(({ grid, x, y, ms }) => '  { grid: ' + grid + ', x: ' + x + ', y: ' + y + ', ms: ' + ms + ' },');
  return [
    '// Generated by import-layer.mjs. Positions are relative to the 176 × 168 master.',
    "import type { PixelBuffer, Palette } from '../../src/art/pixel';",
    'export const clipName = ' + JSON.stringify(tagName) + ';',
    'export const layerName = ' + JSON.stringify(layerName) + ';',
    'export const cells = [',
    ...manifest,
    '];',
    'const drawings = [',
    ...drawings,
    '];',
    '',
    '// Resolve this once per kit and player. A colour without a swatch keeps its source RGB.',
    'export function resolveColours(_swatches: Readonly<Record<string, number>> = {}): Palette {',
    '  return {',
    ...keys,
    '  };',
    '}',
    '',
    'export function drawPart(out: PixelBuffer, index: number, colours: Palette): void {',
    '  const cell = cells[index];',
    "  if (!cell) throw new Error('Missing animation sample ' + index);",
    '  if (cell.grid >= 0) out.sprite(drawings[cell.grid], colours, cell.x, cell.y);',
    '}',
    '',
  ].join('\n');
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [file, tag, layer, target] = process.argv.slice(2);
  if (!file || !tag || !layer || !target)
    throw new Error('Usage: node import-layer.mjs input.aseprite carry Jersey output.ts');
  const source = convertPart(readDrawing(file), tag, layer);
  mkdirSync(dirname(resolve(target)), { recursive: true });
  writeFileSync(resolve(target), source);
  console.log(target, source.length, 'characters');
}
