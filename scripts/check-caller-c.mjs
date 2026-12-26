import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const dir = process.env.CALLER_C_DIR;
if (!dir) throw new Error('Set CALLER_C_DIR to the private Caller C pilot folder.');
const manifest = JSON.parse(readFileSync(new URL('./caller-c-lines.json', import.meta.url), 'utf8'));
const recorded = JSON.parse(readFileSync(new URL('../src/data/recordedCommentaryNames.json', import.meta.url), 'utf8'));
const keys = new Set([...Object.keys(recorded), 'first', 'hundred', 'hat', 'try', 'break', 'payoff', 'front', 'last', 'short', 'two', 'twenty', 'one', 'scrum-joke', 'scrum', 'forward', 'strip', 'handover', 'penalty', 'offside', 'high', 'recall', 'knock-play-on', 'forward-play-on']);
// Add a pickup to the checked manifest only once its private take is approved.
const pickups = new Set(['former', 'bomb', 'intercept', 'held', 'redemption', 'repeat']);
const files = new Set(readdirSync(dir));
let bytes = 0;
for (const line of manifest.lines) {
  const { key, seconds } = line;
  const file = key + '.m4a';
  if ((!keys.delete(key) && !pickups.delete(key)) || !line.text) throw new Error('Invalid or duplicate entry ' + key);
  if (recorded[key] && line.text !== recorded[key] + '!') throw new Error('Unexpected nickname ' + key);
  if (!files.delete(file)) throw new Error('Missing ' + file);
  const path = join(dir, file);
  const data = readFileSync(path);
  if (data.length !== line.bytes || createHash('sha256').update(data).digest('hex') !== line.sha256) {
    throw new Error('Unexpected recording ' + key);
  }
  const { streams, format } = JSON.parse(execFileSync('ffprobe', [
    '-v', 'error', '-show_entries', 'stream=codec_name,channels,sample_rate:format=duration', '-of', 'json', path,
  ], { encoding: 'utf8' }));
  const limit = ['first', 'hundred', 'hat', 'try', 'former'].includes(key) ? 2.5 : 4;
  if (streams.length !== 1 || streams[0].codec_name !== 'aac' || streams[0].channels !== 1
    || Number(streams[0].sample_rate) !== 32000 || Number(format.duration) !== seconds
    || !(seconds > 0 && seconds <= limit)) throw new Error('Invalid audio ' + key);
  bytes += data.length;
}
if (keys.size || files.size) throw new Error('Unexpected inventory ' + [...keys, ...files].join(', '));
if (bytes > 500000) throw new Error('Caller C exceeds the 500 kB pilot limit');
console.log('Caller C verified ' + manifest.lines.length + ' clips, ' + bytes + ' bytes');
