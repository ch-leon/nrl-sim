import { CLUB_PITCH, PITCH_DRILL_LANES } from '../../data/grounds';
import { PixelBuffer, mix, noise2 } from '../pixel';
import { IsoPainter, UNIT } from './iso3d';

const WHITE = 0xf2efcf;
const MARKING = 0xd6e1b0;
const BLUE = 0x253956;
const GOLD = 0xe7b84a;
export const CLUB_POST_ANCHOR = { x: UNIT * 2 + 5, y: 59 } as const;

/** Turf under the cast. Goalposts and the stand have separate depth-sorted sprites. */
export function clubPitchArt(): PixelBuffer {
  const length = CLUB_PITCH.w * UNIT;
  const width = CLUB_PITCH.h * UNIT;
  const buf = new PixelBuffer(length + width, (length + width) / 2);
  const iso = new IsoPainter(buf, width, 0);
  iso.top(0, 0, length, width, 0, 0x609341, (u, _v, x, y) => {
    const stripe = Math.floor(u / (UNIT * 2)) % 2;
    return noise2(x, y, 11) < 0.12
      ? (stripe ? 0x61974a : 0x6aa14c)
      : (stripe ? 0x568841 : 0x5d9344);
  });
  const rail = 4;
  const goal = UNIT * 2;
  const line = (a: number, b: number, x: number, y: number, colour = MARKING) => {
    iso.line([a, b, 0], [x, y, 0], colour);
    iso.line([a + 1, b, 0], [x + 1, y, 0], colour);
  };
  for (const v of [rail, width - rail]) line(rail, v, length - rail, v, WHITE);
  for (const u of [rail, length - rail, goal, length / 2, length - goal]) line(u, rail, u, width - rail, WHITE);
  for (let i = 1; i < 10; i++) {
    if (i === 5) continue;
    const u = goal + (length - goal * 2) * i / 10;
    for (const v of [width * 0.21, width * 0.5, width * 0.79]) line(u, v - 6, u, v + 6);
  }
  for (const lane of PITCH_DRILL_LANES) {
    for (const cell of lane) {
      const u = (cell.x - CLUB_PITCH.x + 0.25) * UNIT;
      const v = (cell.y - CLUB_PITCH.y + 0.25) * UNIT;
      iso.top(u - 3, v - 3, u + 3, v + 3, 0, 0xe1913b);
      iso.wallV(v + 2, u - 2, u + 2, 0, 4, GOLD);
    }
  }
  return buf;
}

export function clubPostArt(): PixelBuffer {
  const spread = UNIT * 2;
  const rise = 57;
  const buf = new PixelBuffer(spread + 10, rise + spread / 2 + 10);
  const iso = new IsoPainter(buf, CLUB_POST_ANCHOR.x, CLUB_POST_ANCHOR.y);
  const crossbar = 27;
  for (let u = -1; u <= 1; u++) {
    iso.line([u, 0, crossbar], [u, spread, crossbar], WHITE);
    for (const v of [0, spread]) {
      iso.line([u, v, 0], [u, v, rise], WHITE);
      iso.line([u, v, 0], [u, v, 11], BLUE);
      iso.line([u, v, 8], [u, v, 12], GOLD);
    }
  }
  return buf;
}

/** Ground anchor is the centre of the far touchline. Each tier changes the silhouette. */
export const CLUB_STAND_ANCHOR = { x: 410, y: 280 } as const;
export interface StandCrowd {
  occupancy: number;
  home: readonly [number, number];
  away: readonly [number, number];
}

/** Small seated silhouettes, painted with their row so a roof can cover them. */
function paintCrowd(iso: IsoPainter, crowd: StandCrowd, extent: number, row: number, v: number, z: number): void {
  for (let u = -extent + 10; u < extent - 8; u += 11) {
    if (Math.round(u / 11) % 9 === 0 || noise2(u, row, 832) >= crowd.occupancy) continue;
    const { x, y } = iso.p(u, v, z);
    const palette = u > extent * 0.6 ? crowd.away : crowd.home;
    const shirt = palette[noise2(u, row, 730) < 0.45 ? 0 : 1];
    const skin = noise2(u, row, 329) < 0.66 ? 0xdba273 : 0x9b6548;
    iso.buf.fillRect(x - 3, y - 8, 7, 8, 0x292839);
    iso.buf.fillRect(x - 2, y - 7, 5, 5, shirt);
    iso.buf.fillRect(x - 1, y - 12, 4, 5, skin);
    iso.buf.fillRect(x - 1, y - 13, 4, 2, mix(skin, 0x1c1820, 0.78));
  }
}

export function clubStandArt(level: 0 | 1 | 2 | 3, crowd?: StandCrowd): PixelBuffer {
  const buf = new PixelBuffer(820, 460);
  const iso = new IsoPainter(buf, CLUB_STAND_ANCHOR.x, CLUB_STAND_ANCHOR.y);
  const bank = 344;
  iso.poly([[-bank, -3, 0], [-275, -74, 13], [-205, -98, 22], [210, -98, 22], [bank, -42, 6], [bank, -3, 0]], 0x557e3b);
  iso.poly([[-bank, -2, 0], [-230, -48, 16], [211, -48, 16], [bank, -2, 0]], 0x659547);
  if (level === 0) {
    if (crowd) {
      paintCrowd(iso, crowd, 220, 1, -34, 12);
      paintCrowd(iso, crowd, 270, 0, -17, 6);
    }
    for (let u = -300; u < 300; u += 22) iso.line([u, -2, 0], [u, -2, 8], 0xb4b997);
    iso.line([-300, -2, 8], [300, -2, 8], 0xd4d9b2);
    return buf;
  }
  const extent = level === 1 ? 133 : level === 2 ? 210 : 294;
  const rows = level === 1 ? 3 : level === 2 ? 4 : 5;
  for (let i = rows - 1; i >= 0; i--) {
    const head = -i * 13 - 8;
    const z = 7 + i * 8;
    iso.wallV(head, -extent, extent, 0, z, 0x656964);
    iso.top(-extent, head - 13, extent, head, z, 0xb5ad98);
    for (let u = -extent + 8; u < extent - 8; u += 11) {
      if (Math.round(u / 11) % 9 === 0) continue;
      iso.top(u, head - 12, u + 8, head - 5, z + 1, i % 3 === 0 ? GOLD : 0xbbc2bf);
    }
    if (crowd) paintCrowd(iso, crowd, extent, i, head - 5, z + 1);
  }
  if (level === 1) return buf;
  const roof = 69 + (level - 2) * 8;
  const rear = -rows * 13 - 14;
  for (let u = -extent + 5; u <= extent; u += Math.floor(extent / 2)) {
    iso.line([u, -9, 3], [u, -9, roof], BLUE);
    iso.line([u + 1, -9, 3], [u + 1, -9, roof], 0x52667a);
  }
  iso.top(-extent - 6, rear, extent + 6, -4, roof, 0x95a7b0,
    (u) => Math.floor(u) % 7 < 2 ? 0x748998 : 0x95a7b0);
  iso.wallV(-4, -extent - 6, extent + 6, roof - 6, roof, BLUE);
  iso.line([-extent - 6, -4, roof], [extent + 6, -4, roof], GOLD);
  if (level === 3) {
    iso.wallV(-33, -42, 42, roof, roof + 23, BLUE);
    iso.wallU(42, -68, -33, roof, roof + 23, 0x51667b);
    iso.top(-44, -69, 44, -31, roof + 23, 0x9baeb8);
    for (let u = -35; u < 31; u += 16) {
      iso.wallV(-32, u, u + 12, roof + 9, roof + 17, 0x92bdd5);
    }
  }
  return buf;
}
