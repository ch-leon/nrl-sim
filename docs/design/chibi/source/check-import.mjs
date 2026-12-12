// Verify the Aseprite → TypeScript → PixelBuffer path. Test an actual pixel
// change and redraw a complete animation using three different chevron kits.
import { readDrawing, convertPart } from './import-layer.mjs';
import { transform } from 'esbuild';
import assert from 'node:assert/strict';
import art from './art.mjs';
const { squad, strips, PixelBuffer, palette, frame, drawPlayer } = art;
const doc = readDrawing(process.argv[2] ?? 'editor/halfback-harbour.aseprite');
const half = squad[0];
async function compile(tag, layer) {
  const code = convertPart(doc, tag, layer);
  const { code: js } = await transform(code, { loader: 'ts', format: 'esm' });
  return import('data:text/javascript;base64,' + Buffer.from(js).toString('base64'));
}
const getLayer = (strip, tag, k, layer) => {
  const sample = frame(half, tag, k);
  let actual;
  drawPlayer(half, strip, sample.pose, undefined, undefined, (name, b) => {
    if (name === layer) actual = b;
  });
  return actual ?? new PixelBuffer(176, 168);
};
function swatches(strip) {
  const p = palette(half.look, strip);
  const rows = { Jersey: p.top, Piping: p.pipe, Trim: p.trim, Shorts: p.pants, Skin: p.skin };
  return Object.fromEntries(Object.entries(rows).flatMap(([key, row]) => row.map((c, j) => [key + ' ' + (j + 1), c])));
}
const a = await compile('carry', 'Jersey');
let total = 0;
for (const kit of [strips[0], strips[5], strips[6]]) {
  const colours = a.resolveColours(swatches(kit));
  for (let k = 0; k < 12; k++) {
    const b = new PixelBuffer(176, 168);
    a.drawPart(b, k, colours);
    const expected = getLayer(kit, 'carry', k, 'Jersey');
    assert.deepEqual(b.data, expected.data, kit.name + ' carry frame ' + k);
    total++;
  }
}
for (const [tag, layer] of [
  ['pass', 'Held ball'],
  ['score', 'Hair and headgear'],
  ['wrap', 'Eyes and brows'],
]) {
  const asset = await compile(tag, layer),
    colours = asset.resolveColours();
  for (const [k, cell] of asset.cells.entries()) {
    const b = new PixelBuffer(176, 168);
    assert.equal(cell.ms, 50);
    asset.drawPart(b, k, colours);
    assert.deepEqual(b.data, getLayer(strips[0], tag, k, layer).data, tag + ' ' + layer + ' ' + k);
    total++;
  }
}
// Exercise an artist changing a previously opaque pixel. This copy exists
// only in memory. Compare with the exact modified master coordinate.
const id = doc.layers.findIndex(l => l.name === 'Jersey');
const cel = doc.frames[0].cels.find(v => v.layerIndex === id);
const slice = doc.slices[0].keys[0];
const source = cel.rawCelData;
let offset = 0;
while (offset < source.length && !source[offset + 3]) offset += 4;
assert(offset < source.length);
source.set([0x7a, 0xfe, 0x35, 0xff], offset);
const edit = await compile('carry', 'Jersey');
const b = new PixelBuffer(176, 168);
edit.drawPart(b, 0, edit.resolveColours());
const expected = getLayer(strips[0], 'carry', 0, 'Jersey');
expected.set(cel.xpos - slice.x + ((offset / 4) % cel.w), cel.ypos - slice.y + Math.floor(offset / 4 / cel.w), 0x7afe35);
assert.deepEqual(b.data, expected.data);
console.log('Passed', total, 'imported poses, three kit palettes and a one-pixel edit');
