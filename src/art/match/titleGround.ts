// src/art/match/titleGround.ts: the corner of the ground behind the title screen (#1723).
// The match's own stands, crowd and night light, cropped to one still. Pure and Phaser-free:
// the art worker paints it, so the title never waits for it.
import { PixelBuffer, mix, noise2 } from '../pixel';
import { atmosphereGrade, drawGlow, lightAt, mulColor } from './atmosphere';
import { CROWD_BASE, CROWD_FW, FLAG_HAND_X, FLAG_HAND_Y, crowdShirts, drawFlag, drawSpectator, flipForSeat, lookForSeat, shirtForSeat, type CrowdFrame } from './crowd';
import type { FixtureKits } from './fixtureArt';
import { isoProject } from './iso3d';
import { crowdSeats, floodlightLamps, paintBackground } from './stadium';

/** The still, in world pixels: the hill on the left, the stand on the right, turf along the foot. */
export const TITLE_W = 480;
export const TITLE_H = 440;
/** Its left edge and foot, measured from the pitch's far corner. */
const LEFT = -234;
const FOOT = 116;

/** Draw a sprite, mirrored if asked. */
function stamp(to: PixelBuffer, sprite: PixelBuffer, ox: number, oy: number, flip = false): void {
  for (let y = 0; y < sprite.h; y++) {
    for (let x = 0; x < sprite.w; x++) {
      const p = sprite.get(flip ? sprite.w - 1 - x : x, y);
      if (p.alpha) to.set(ox + x, oy + y, p.color, p.alpha / 255);
    }
  }
}

export function paintTitleGround(offsetX: number, kits: FixtureKits): PixelBuffer {
  const corner = isoProject(0, 0, 0, offsetX);
  const left = Math.round(corner.x) + LEFT;
  const top = Math.round(corner.y) + FOOT - TITLE_H;
  const { buf, ox, oy } = paintBackground(offsetX, kits.home, kits.away);
  const out = new PixelBuffer(TITLE_W, TITLE_H);
  for (let y = 0; y < TITLE_H; y++) {
    const from = ((top - oy + y) * buf.w + left - ox) * 4;
    out.data.set(buf.data.subarray(from, from + TITLE_W * 4), y * TITLE_W * 4);
  }

  // The crowd, back rows first, some of them up for the home side.
  const shirts = crowdShirts(kits.home, kits.away);
  const fans = crowdSeats().filter((seat) => seat.layer === 'back')
    .map((seat) => ({ seat, at: isoProject(seat.gx, seat.gy, seat.z, offsetX) }))
    .filter(({ at }) => at.x > left - CROWD_FW && at.x < left + TITLE_W + CROWD_FW)
    .sort((a, b) => a.at.y - b.at.y);
  for (const { seat, at } of fans) {
    const x = Math.round(at.x - Math.floor(CROWD_FW / 2)) - left;
    const y = Math.round(at.y - CROWD_BASE) - top;
    const mood = noise2(Math.floor(seat.r * 1e6), 11, 41);
    const frame: CrowdFrame = mood < 0.1 ? 1 : mood < 0.24 ? 2 : mood < 0.34 ? 5 : 0;
    if (seat.flag) stamp(out, drawFlag(shirts[0]!, shirts[1]!, 1), x + CROWD_FW - 4 - FLAG_HAND_X, y + CROWD_BASE - 10 - FLAG_HAND_Y);
    stamp(out, drawSpectator(shirts[shirtForSeat(seat)]!, lookForSeat(seat), seat.view, frame), x, y, flipForSeat(seat));
  }

  // Under lights: the pitch lit, the stands falling away into the dark.
  const night = atmosphereGrade('clear', 'night');
  for (let y = 0; y < TITLE_H; y++) {
    for (let x = 0; x < TITLE_W; x++) {
      out.set(x, y, mulColor(out.get(x, y).color, lightAt(left + x, top + y, offsetX, night)));
    }
  }
  const glow = drawGlow(120);
  for (const lamp of floodlightLamps(offsetX)) {
    const x = Math.round(lamp.x) - left - glow.w / 2;
    const y = Math.round(lamp.y) - top - glow.h / 2;
    for (let j = Math.max(0, -y); j < glow.h && y + j < TITLE_H; j++) {
      for (let i = Math.max(0, -x); i < glow.w && x + i < TITLE_W; i++) {
        const a = glow.get(i, j).alpha / 255;
        if (a) out.set(x + i, y + j, mix(out.get(x + i, y + j).color, night.lampColor, a * night.glow));
      }
    }
  }
  return out;
}
