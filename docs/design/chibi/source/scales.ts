import { head } from './head';
import { littleHead } from './mini';
import { PixelBuffer, ink, palette } from './ink';
import type { Player, Strip } from './identity';
import { drawPlayer, stride } from './athlete';
import { drawLivePlayer } from '../../src/art/match/livePlayer';
import { buildPortrait } from '../../src/art/portrait';
import { lookForPlayer } from '../../src/art/match/players';

// Bake small, hard-edged pixel clusters. Choose the nearest original colour to
// the covered samples, with a deliberate dark rim where coverage drops away.
export function reduce(b: PixelBuffer, step: number) {
  const out = new PixelBuffer(b.w / step, b.h / step);
  const block = new Uint8ClampedArray(step * step * 3);
  for (let y = 0; y < out.h; y++)
    for (let x = 0; x < out.w; x++) {
      let n = 0,
        rd = 0,
        gr = 0,
        bl = 0;
      for (let j = 0; j < step; j++)
        for (let i = 0; i < step; i++) {
          const k = ((y * step + j) * b.w + x * step + i) * 4;
          if (!b.data[k + 3]) continue;
          rd += block[n++] = b.data[k];
          gr += block[n++] = b.data[k + 1];
          bl += block[n++] = b.data[k + 2];
        }
      if (n < step * step * (step === 4 ? 2.2 : 1.25)) continue;
      if (step !== 4 && n < step * step * 2.5) {
        out.set(x, y, ink);
        continue;
      }
      const factor = 3 / n;
      let best = Infinity,
        index = 0;
      for (let k = 0; k < n; k += 3) {
        const score =
          (block[k] - rd * factor) ** 2 + 1.5 * (block[k + 1] - gr * factor) ** 2 + (block[k + 2] - bl * factor) ** 2;
        if (score < best) {
          best = score;
          index = k;
        }
      }
      out.set(x, y, (block[index] << 16) | (block[index + 1] << 8) | block[index + 2]);
    }
  if (step === 4) out.outline(ink);
  return out;
}
export function current(player: Player, strip: Strip, f: number, carry = true) {
  const beat = Math.floor(f / 2) % 6;
  return drawLivePlayer(player.look, strip.kit, carry ? 'carry' : 'run', beat, 'front', carry, beat);
}
export function currentPortrait(player: Player, strip: Strip) {
  return buildPortrait(lookForPlayer(player.id), strip.kit);
}
export function trial(player: Player, strip: Strip, f: number, step = 2, carry = true) {
  const pose = stride(player, f, carry);
  const c = palette(player.look, strip);
  const source = drawPlayer(player, strip, pose, (out, x, y) => {
    const xx = Math.round(x / step) * step,
      yy = Math.round(y / step) * step;
    if (step === 2) out.blit(head(player.look, c, pose.expression, pose.sway), xx, yy);
    else {
      const tiny = littleHead(player.look, c, pose.expression);
      for (let v = 0; v < tiny.h; v++)
        for (let u = 0; u < tiny.w; u++) {
          const { color, alpha } = tiny.get(u, v);
          if (alpha) out.fillRect(xx + u * 4, yy + v * 4, 4, 4, color);
        }
    }
  });
  return reduce(source, step);
}
