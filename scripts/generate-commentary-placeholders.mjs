// Offline placeholder speech. Requires FFmpeg with libflite.
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const lines = JSON.parse(readFileSync(new URL('./commentary-lines.json', import.meta.url), 'utf8'));
const output = fileURLToPath(new URL('../public/audio/commentary/', import.meta.url));
const scratch = mkdtempSync(join(tmpdir(), 'nrl-commentary-'));
try {
  mkdirSync(output, { recursive: true });
  for (const [id, line] of Object.entries(lines)) {
    writeFileSync(join(scratch, 'line.txt'), line);
    execFileSync('ffmpeg', [
      '-nostdin', '-loglevel', 'error', '-y', '-f', 'lavfi',
      '-i', 'flite=voice=kal16:textfile=line.txt',
      '-af', 'apad=whole_dur=1.5', '-ac', '1', '-ar', '32000',
      '-c:a', 'aac', '-b:a', '56k', '-movflags', '+faststart', join(output, `${id}.m4a`),
    ], { cwd: scratch, stdio: 'inherit' });
  }
} finally {
  rmSync(scratch, { recursive: true, force: true });
}
