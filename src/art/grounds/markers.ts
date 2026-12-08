import { PixelBuffer } from '../pixel';

const INK = 0x17273a;
const IVORY = 0xfff2ce;
const GOLD = 0xffc764;

/** A small map pin. The tip points at the site beneath its symbol. */
function pin(width: number, height: number, border: number): PixelBuffer {
  const art = new PixelBuffer(width, height);
  const middle = width / 2;
  art.fillPoly([
    { x: 7, y: 0 }, { x: width - 7, y: 0 }, { x: width, y: 7 },
    { x: width, y: height - 15 }, { x: width - 7, y: height - 8 },
    { x: middle + 7, y: height - 8 }, { x: middle, y: height - 1 },
    { x: middle - 7, y: height - 8 }, { x: 7, y: height - 8 },
    { x: 0, y: height - 15 }, { x: 0, y: 7 },
  ], border);
  art.fillPoly([
    { x: 8, y: 3 }, { x: width - 8, y: 3 }, { x: width - 3, y: 8 },
    { x: width - 3, y: height - 16 }, { x: width - 8, y: height - 11 },
    { x: middle + 6, y: height - 11 }, { x: middle, y: height - 5 },
    { x: middle - 6, y: height - 11 }, { x: 8, y: height - 11 },
    { x: 3, y: height - 16 }, { x: 3, y: 8 },
  ], INK);
  return art;
}

export function plotMarkerArt(): PixelBuffer {
  const art = pin(48, 45, 0xc7d5ac);
  art.fillRect(21, 9, 6, 18, IVORY);
  art.fillRect(15, 15, 18, 6, IVORY);
  return art;
}

export function stadiumMarkerArt(): PixelBuffer {
  const art = pin(74, 57, GOLD);
  // Three rising rows of seating and an upgrade arrow.
  art.fillPoly([
    { x: 13, y: 32 }, { x: 22, y: 32 }, { x: 22, y: 24 },
    { x: 31, y: 24 }, { x: 31, y: 16 }, { x: 40, y: 16 },
    { x: 40, y: 38 }, { x: 13, y: 38 },
  ], IVORY);
  art.fillRect(28, 31, 4, 4, INK);
  art.fillRect(34, 24, 4, 4, INK);
  art.fillPoly([
    { x: 55, y: 11 }, { x: 66, y: 23 }, { x: 59, y: 23 },
    { x: 59, y: 37 }, { x: 51, y: 37 }, { x: 51, y: 23 },
    { x: 44, y: 23 },
  ], GOLD);
  return art;
}
