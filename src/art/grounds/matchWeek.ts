import { mix, PixelBuffer } from '../pixel';
import type { Kit } from '../match/kit';
import { IsoPainter } from './iso3d';

export const AWAY_BUS_ANCHOR = { x: 78, y: 67 };
export function awayBusArt(kit: Kit): PixelBuffer {
  const buf = new PixelBuffer(166, 111);
  const iso = new IsoPainter(buf, AWAY_BUS_ANCHOR.x, AWAY_BUS_ANCHOR.y);
  const left = -19, right = 19, rear = -54, front = 55;
  const outline = 0x192332;
  for (const v of [-34, 34]) {
    const w = iso.p(right, v, 8);
    buf.fillRect(w.x - 6, w.y - 7, 13, 14, outline);
    buf.fillRect(w.x - 2, w.y - 3, 6, 6, 0x82919c);
  }
  iso.wallU(right, rear, front, 10, 43, kit.jerseyShade);
  iso.wallV(front, left, right, 7, 43, kit.jersey);
  iso.top(left, rear, right, front, 43, mix(kit.trim, 0xffffff, 0.34));
  iso.top(left + 3, rear + 4, right - 3, front - 5, 44, mix(kit.trim, 0xffffff, 0.57));
  iso.wallU(right + 1, rear + 1, front - 1, 12, 17, kit.trim);
  for (let v = rear + 5; v < front - 17; v += 22) {
    iso.wallU(right + 1, v, v + 17, 23, 37, outline);
    iso.wallU(right + 1, v + 2, v + 15, 33, 36, 0x8faab3);
  }
  iso.wallV(front + 1, left + 4, right - 4, 23, 38, 0x7494aa);
  iso.wallV(front + 1, left + 3, right - 3, 6, 10, 0xd7dddd);
  for (const u of [left + 4, right - 8]) iso.wallV(front + 2, u, u + 4, 13, 17, 0xffedaf);
  return buf;
}

export function kitBagArt(): PixelBuffer {
  const buf = new PixelBuffer(12, 10);
  buf.fillRect(2, 2, 8, 7, 0x222b3a);
  buf.fillRect(1, 4, 10, 4, 0x222b3a);
  buf.fillRect(3, 2, 6, 2, 0xb78c50);
  buf.fillRect(4, 0, 4, 1, 0xb78c50);
  return buf;
}

export const CLUB_LIGHT_ANCHOR = { x: 59, y: 139 };
export function clubLightArt(): PixelBuffer {
  const buf = new PixelBuffer(118, 144);
  for (let y = 0; y < 95; y++) {
    for (let x = 0; x < buf.w; x++) {
      const glow = Math.max(0, 1 - Math.hypot((x - 59) / 59, (y - 43) / 47));
      if (glow > 0) buf.set(x, y, 0xffefb8, glow * glow * 0.62);
    }
  }
  buf.fillRect(57, 46, 4, 93, 0x859aa4);
  buf.fillRect(58, 46, 1, 91, 0xa9b6b7);
  buf.fillRect(42, 36, 34, 12, 0x2b394c);
  buf.fillRect(45, 38, 28, 6, 0xfff4c7);
  return buf;
}

export function clubFlagArt(colours: readonly [number, number]): PixelBuffer {
  const buf = new PixelBuffer(30, 42);
  buf.fillRect(2, 1, 2, 40, 0xd2c09d);
  buf.fillPoly([{ x: 4, y: 3 }, { x: 13, y: 5 }, { x: 27, y: 3 }, { x: 24, y: 16 }, { x: 13, y: 18 }, { x: 4, y: 15 }], colours[0]);
  buf.line(7, 8, 23, 10, colours[1]);
  buf.line(7, 9, 23, 11, colours[1]);
  return buf;
}
