// Original artwork as inline PNGs for a comparison board, brief, or design review.
import a from './art.mjs';
import { uniformFrame, lineup, defaultKits } from './samples.mjs';
import { uri } from './png.mjs';
import { fontCss } from './fonts.mjs';
export { a };
const { squad, strips, PixelBuffer, scene, portrait, icon, iconNames, palette } = a;
export const fonts = await fontCss(true);
export const img = (b, cls = '', alt = '') =>
  '<img class="' + cls + '" alt="' + alt + '" width="' + b.w + '" height="' + b.h + '" src="' + uri(b) + '">';
export function crop(b, pad = 1) {
  let x0 = b.w,
    y0 = b.h,
    x1 = 0,
    y1 = 0;
  for (let y = 0; y < b.h; y++)
    for (let x = 0; x < b.w; x++)
      if (b.get(x, y).alpha) {
        x0 = Math.min(x, x0);
        x1 = Math.max(x, x1);
        y0 = Math.min(y, y0);
        y1 = Math.max(y, y1);
      }
  const out = new PixelBuffer(x1 - x0 + 1 + 2 * pad, y1 - y0 + 1 + 2 * pad);
  out.blit(b, pad - x0, pad - y0);
  return out;
}
export const artAt = (i, j, action, k) => crop(scene(squad[i], strips[j], action, k, 'clear'));
export const actions = [
  [1, 1, 'idle', 0, 'Ready'],
  [2, 2, 'run', 0, 'Sprint'],
  [0, 4, 'step', 10, 'Side-step'],
  [3, 3, 'pass', 15, 'Pass'],
  [0, 5, 'kick', 17, 'Punt'],
  [1, 7, 'wrap', 18, 'Tackle'],
  [2, 6, 'score', 17, 'Grounding'],
  [3, 0, 'cheer', 10, 'Celebrate'],
];
export const hero = scene(squad[0], strips[0], 'carry', 0, 'studio', 224, 192);
export const portraits = squad.map((p, i) => [portrait(p, strips[defaultKits[i]]), p.label]);
export const uniform = (p, s) => crop(uniformFrame(p, s));
export const uniforms = strips.map((s, i) => [uniform(lineup[i], s), s.name]);
export const icons = iconNames.map(name => [icon(name, palette(squad[0].look, strips[0])), name]);
