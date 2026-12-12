// Reassemble the halfback with the converted Aseprite jersey layer and review
// three palette variations. Supply a trusted conversion made by import-layer.mjs.
// Usage: node preview-jersey.mjs imported-jersey.ts Three-kits.gif
import { readFileSync } from 'node:fs';
import { transform } from 'esbuild';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import assert from 'node:assert/strict';
import art from './art.mjs';
const { frame, drawPlayer, palette, squad, strips, PixelBuffer, WIDTH, HEIGHT, X, Y, textWidth, drawText, tools } = art;
const source = readFileSync(process.argv[2] ?? 'imported-jersey.ts', 'utf8');
const { code } = await transform(source, { loader: 'ts', format: 'esm' });
const part = await import('data:text/javascript;base64,' + Buffer.from(code).toString('base64'));
assert.equal(part.layerName, 'Jersey');
assert.equal(part.clipName, 'carry');
assert.equal(part.cells.length, 12);
assert(
  part.cells.every(c => c.ms === 50),
  'The sample preview expects the unretimed carry',
);
const half = squad[0],
  file = process.argv[3] ?? 'Three-kits.gif';
const choices = [0, 5, 6].map(j => {
  const s = strips[j],
    p = palette(half.look, s);
  const roles = { Jersey: p.top, Trim: p.trim, Piping: p.pipe, Shorts: p.pants, Skin: p.skin };
  const swatches = Object.fromEntries(
    Object.entries(roles).flatMap(([key, row]) => row.map((colour, i) => [key + ' ' + (i + 1), colour])),
  );
  return { s, colours: part.resolveColours(swatches) };
});
const width = 154,
  height = 191;
let same = 0;
function display(k) {
  const b = new PixelBuffer(width * 3, height);
  b.fillRect(0, 0, b.w, b.h, 0x111d2b);
  const { oval } = tools(b);
  choices.forEach(({ s, colours }, i) => {
    const out = new PixelBuffer(WIDTH, HEIGHT);
    const reference = drawPlayer(half, s, frame(half, 'carry', k).pose, undefined, undefined, (name, buffer) => {
      if (name === 'Jersey') part.drawPart(out, k, colours);
      else out.blit(buffer);
    });
    if (!reference.data.some((v, n) => v !== out.data[n])) same++;
    const left = i * width,
      mid = left + width / 2,
      ground = 154;
    b.fillRect(left + 1, 0, width - 2, 167, 0x1d3043);
    b.fillRect(left + 1, 0, width - 2, 2, s.kit.jersey);
    b.fillRect(left + 1, 2, width - 2, 2, s.kit.trim);
    const airborne = k % 6 >= 4;
    oval(0x0f1d2c, mid, ground + 2, airborne ? 33 : 39, airborne ? 3 : 4);
    oval(0x152334, mid, ground + 2, 25, 2);
    b.blit(out, mid - X - 5, ground - Y);
    const label = s.name.toUpperCase(),
      x = mid - textWidth(label);
    drawText(label, (px, py) => b.fillRect(x + px * 2, 174 + py * 2, 2, 2, 0xeaf4f9));
  });
  return b;
}
const ff = spawn(
  'ffmpeg',
  [
    '-hide_banner',
    '-loglevel',
    'error',
    '-f',
    'rawvideo',
    '-pixel_format',
    'rgba',
    '-video_size',
    width * 3 + 'x' + height,
    '-framerate',
    '20',
    '-i',
    'pipe:0',
    '-filter_complex',
    '[0:v]scale=iw*2:ih*2:flags=neighbor,split[s0][s1];[s0]palettegen=stats_mode=full:reserve_transparent=0[p];[s1][p]paletteuse=dither=none',
    '-loop',
    '0',
    '-y',
    file,
  ],
  { stdio: ['pipe', 'inherit', 'inherit'] },
);
const done = once(ff, 'exit');
for (let k = 0; k < 12; k++) {
  const b = display(k);
  if (!ff.stdin.write(Buffer.from(b.data))) await once(ff.stdin, 'drain');
}
ff.stdin.end();
const [status] = await done;
if (status !== 0) throw new Error('ffmpeg exited with ' + status);
console.log('Imported jersey rendered. ' + same + ' of 36 full player images match the unedited study before GIF encoding.');
if (process.argv.includes('--check-original')) assert.equal(same, 36);
