// Reproduce the short, silent animation reel. Requires ffmpeg with libx264.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import art from './art.mjs';

const { scene, squad, strips, flipped, drawText, textWidth, lengths } = art;
const shots = [
  // Actor, kit, action, first sample, duration, mirror, stage, caption
  [0, 0, 'carry', 0, 36, false, 'studio', 'Carry'],
  [1, 1, 'idle', 3, 33, false, 'studio', 'Ready'],
  [2, 2, 'run', 0, 24, false, 'studio', 'Sprint'],
  [2, 2, 'step', 0, 24, false, 'studio', 'Side-step'],
  [3, 5, 'kick', 0, 34, false, 'studio', 'Punt'],
  [0, 0, 'pass', 0, 22, false, 'stadium', 'Pass'],
  [1, 0, 'catch', 2, 28, true, 'stadium', 'Catch'],
  [1, 0, 'wrap', 0, 29, true, 'stadium', 'Tackle'],
  [0, 0, 'carry', 0, 22, false, 'stadium', 'Break'],
  [0, 0, 'score', 0, 29, false, 'stadium', 'Grounding'],
  [0, 0, 'cheer', 1, 31, false, 'stadium', 'Try!'],
];
const file = process.argv[2] ?? 'Motion.mp4';
const w = 320,
  h = 180;
const encoder = spawn(
  'ffmpeg',
  [
    '-hide_banner',
    '-loglevel',
    'error',
    '-y',
    '-f',
    'rawvideo',
    '-pix_fmt',
    'rgba',
    '-s',
    w + 'x' + h,
    '-r',
    '20',
    '-i',
    'pipe:0',
    '-vf',
    'scale=1920:1080:flags=neighbor:out_color_matrix=bt709,format=yuv420p',
    '-an',
    '-vcodec',
    'libx264',
    '-crf',
    '13',
    '-preset',
    'fast',
    '-threads',
    '4',
    '-colorspace',
    'bt709',
    '-color_primaries',
    'bt709',
    '-color_trc',
    'bt709',
    '-movflags',
    '+faststart',
    '-metadata',
    'title=NRL Sim | Player motion study',
    file,
  ],
  { stdio: ['pipe', 'inherit', 'inherit'] },
);
const done = once(encoder, 'exit');
let count = 0;
for (const [i, j, a, first, span, left, stage, title] of shots) {
  console.log((count / 20).toFixed(2) + ' s', squad[i].label, title);
  for (let k = first; k < first + span; k++) {
    const source = scene(squad[i], strips[j], a, k % lengths[a], stage, w, h);
    const b = left ? flipped(source) : source;
    const width = 48 + textWidth(title);
    b.fillRect(7, 7, width, 13, 0x0e1b2d, 0.95);
    b.fillRect(7, 7, 2, 13, 0xa6f6bf);
    drawText('NRL SIM', (x, y) => b.set(13 + x, 11 + y, 0xa6f6bf));
    b.fillRect(43, 11, 1, 5, 0x53778c);
    drawText(title, (x, y) => b.set(49 + x, 11 + y, 0xf6f7f5));
    count++;
    if (!encoder.stdin.write(Buffer.from(b.data))) await once(encoder.stdin, 'drain');
  }
}
encoder.stdin.end();
const [code] = await done;
if (code) throw new Error('ffmpeg exited with ' + code);
console.log(count + ' frames, ' + count / 20 + ' s');
