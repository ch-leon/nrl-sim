// Optional independent reader for the editable art. Requires ase-parser 0.0.19.
// This checks files created by editor.mjs, before any manual adjustments.
import { createRequire } from 'node:module';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
import art from './art.mjs';
import { defaultKits, selectedKit, slug } from './samples.mjs';
const Aseprite = createRequire(import.meta.url)('ase-parser');
const root = resolve(process.argv[2] ?? 'editor');
const chosen = selectedKit(process.argv[3]);
const { squad, strips, lengths, scene, SW, SH, WIDTH, HEIGHT, X, Y, GROUND, stageShift, frame } = art;
let checked = 0,
  cels = 0;
for (const [i, p] of squad.entries()) {
  const kit = chosen ?? strips[defaultKits[i]];
  const name = slug(p.label) + '-' + slug(kit.name) + '.aseprite';
  const raw = readFileSync(resolve(root, name));
  const doc = new Aseprite(raw, name);
  doc.parse();
  assert.equal(doc.fileSize, raw.length);
  assert.equal(
    doc.frames.reduce((size, f) => size + f.bytesInFrame, 128),
    raw.length,
  );
  assert.equal(raw.readUInt16LE(4), 0xa5e0);
  assert.deepEqual([doc.width, doc.height, doc.colorDepth, doc.numFrames], [SW, SH, 32, 316]);
  assert.equal(doc.colorProfile.type, 'sRGB');
  assert.equal(doc.layers.length, 22);
  assert.equal(doc.palette.colors.length, 45);
  assert.equal(doc.slices[0].name, 'Player');
  assert.deepEqual(
    doc.tags.map(tag => tag.name),
    Object.keys(lengths),
  );
  assert(doc.layers.every(l => l.flags.visible && l.flags.editable && l.opacity === 255 && l.blendMode === 0));
  const used = new Set();
  let num = 0;
  for (const tag of doc.tags) {
    assert.equal(tag.from, num);
    assert.equal(tag.to, tag.from + lengths[tag.name] - 1);
    for (let k = 0; k < lengths[tag.name]; k++, num++) {
      const key = doc.slices[0].keys.findLast(a => a.frameNumber <= num);
      const shift = stageShift(tag.name, frame(p, tag.name, k));
      assert.deepEqual(
        [key.x, key.y, key.width, key.height, key.pivot.x, key.pivot.y],
        [SW / 2 + shift - X, GROUND - Y, WIDTH, HEIGHT, X, Y],
      );
      const sheet = doc.frames[num];
      assert.equal(sheet.frameDuration, 50);
      const pixels = Buffer.alloc(SW * SH * 4);
      // Compose every cel from the external reader in document layer order.
      let previous = -1;
      for (const cel of sheet.cels) {
        const { layerIndex, xpos, ypos, rawCelData: ink, w, h } = cel;
        assert(layerIndex > previous && layerIndex < doc.layers.length);
        previous = layerIndex;
        used.add(doc.layers[layerIndex].name);
        assert.equal(cel.celType, 2);
        assert.equal(cel.zIndex, 0);
        assert.equal(cel.opacity, 255);
        assert.equal(ink.length, 4 * w * h);
        assert(xpos >= 0 && ypos >= 0 && xpos + w <= SW && ypos + h <= SH);
        for (let j = 0; j < h; j++)
          for (let l = 0; l < w; l++) {
            const src = (w * j + l) * 4;
            if (!ink[src + 3]) continue;
            assert.equal(ink[src + 3], 255);
            pixels.writeUInt32LE(ink.readUInt32LE(src), 4 * ((ypos + j) * SW + xpos + l));
          }
        cels++;
      }
      const ref = scene(p, kit, tag.name, k, 'clear');
      if (Buffer.compare(pixels, Buffer.from(ref.data.buffer, ref.data.byteOffset, ref.data.byteLength)) !== 0) {
        const j = Math.floor(pixels.findIndex((v, i) => v !== ref.data[i]) / 4);
        throw new Error(name + ' ' + tag.name + ' ' + k + ' mismatch at ' + [j % SW, Math.floor(j / SW)]);
      }
      checked++;
    }
  }
  assert.equal(num, 316);
  console.log(name, num, 'frames', doc.tags.length, 'tags', used.size, 'nonempty layers');
}
console.log('Passed', checked, 'pixel-exact editable frames from', cels, 'cels');
