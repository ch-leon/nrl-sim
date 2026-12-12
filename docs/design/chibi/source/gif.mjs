// Loop one carry at the original frame timing. Requires ffmpeg.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import art from './art.mjs';
const { scene, squad, strips, lengths } = art;
const file = process.argv[2] ?? 'Carry.gif';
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
    '244x192',
    '-framerate',
    '20',
    '-i',
    'pipe:0',
    '-filter_complex',
    '[0:v]scale=iw*3:ih*3:flags=neighbor,split[s0][s1];[s0]palettegen=stats_mode=full:reserve_transparent=0[p];[s1][p]paletteuse=dither=none',
    '-loop',
    '0',
    '-y',
    file,
  ],
  { stdio: ['pipe', 'inherit', 'inherit'] },
);
const done = once(ff, 'exit');
for (let i = 0; i < lengths.carry; i++) {
  const pose = scene(squad[0], strips[0], 'carry', i, 'studio', 244, 192);
  if (!ff.stdin.write(Buffer.from(pose.data))) await once(ff.stdin, 'drain');
}
ff.stdin.end();
const [status] = await done;
if (status !== 0) throw new Error('ffmpeg exited with ' + status);
