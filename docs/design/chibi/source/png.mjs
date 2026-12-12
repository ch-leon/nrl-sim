// Small lossless, no-filter RGBA writer using Node's zlib. Requires Node 22.2+.
import { crc32, deflateSync } from 'node:zlib';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';

function chunk(tag, bytes) {
  const b = Buffer.alloc(12 + bytes.length);
  b.writeUInt32BE(bytes.length, 0);
  b.write(tag, 4, 4, 'ascii');
  b.set(bytes, 8);
  b.writeUInt32BE(crc32(b.subarray(4, 8 + bytes.length)), 8 + bytes.length);
  return b;
}
export function png({ w, h, data }) {
  const row = w * 4;
  if (data.length !== row * h) throw new Error('RGBA dimensions do not match');
  const scan = Buffer.alloc((row + 1) * h);
  for (let y = 0; y < h; y++) scan.set(data.subarray(y * row, y * row + row), y * (row + 1) + 1);
  const header = Buffer.alloc(13);
  header.writeUInt32BE(w, 0);
  header.writeUInt32BE(h, 4);
  header[8] = 8;
  header[9] = 6;
  return Buffer.concat([
    Buffer.from('89504e470d0a1a0a', 'hex'),
    chunk('IHDR', header),
    chunk('IDAT', deflateSync(scan, { level: 8 })),
    chunk('IEND', Buffer.alloc(0)),
  ]);
}
export function save(path, b) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, png(b));
}
export function uri(b) {
  return 'data:image/png;base64,' + png(b).toString('base64');
}
