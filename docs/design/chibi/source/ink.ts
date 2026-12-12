// Pixel-centre sampled components. No subpixel transforms, filters, or file textures.
import { PixelBuffer, mix, shade } from '../../src/art/pixel';
import { luminance } from '../../src/art/match/kit';
import type { Appearance } from '../../src/art/prototype/player';
import type { Strip } from './identity';

export { mix, shade, PixelBuffer };
export type P = [x: number, y: number];
export type Ramp = [deep: number, shadow: number, base: number, light: number, glint: number];
export const ink = 0x191629,
  chalk = 0xfff6df;
export const cloth: Ramp = [0x6b5261, 0xbd9078, 0xf0d39f, 0xffebc8, 0xfffaed];
export const white: Ramp = [0x3e394b, 0x8b8da3, 0xdedee6, 0xfaf7ef, 0xfffffe];
export const sum = (a: P, x: number, y: number): P => [a[0] + x, a[1] + y];
export const along = (a: P, b: P, u: number): P => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];
export function dye(c: number): Ramp {
  const dark = luminance(c) < 75;
  return [
    mix(shade(c, 0.47), 0x18132a, 0.48),
    mix(shade(c, 0.74), 0x21193e, 0.18),
    c,
    mix(c, 0xedeafa, dark ? 0.18 : 0.26),
    mix(c, 0xfff7e3, 0.58),
  ];
}
export function palette(look: Appearance, strip: Strip) {
  const skins: Record<number, Ramp> = {
    0xf3c9a0: [0x74383a, 0xc66b56, 0xed946c, 0xffbc8f, 0xffdcaf],
    0xd59a68: [0x5d2a31, 0x9a4636, 0xc86c45, 0xec9863, 0xffbf89],
    0xb97a4e: [0x502536, 0x8d4033, 0xb85f3d, 0xd88250, 0xf4ae6d],
    0x8a5636: [0x401e2a, 0x6b322b, 0x91462f, 0xb66541, 0xe59760],
  };
  const skin = skins[look.skin] || dye(look.skin);
  const chocolate: Ramp = [0x241823, 0x472724, 0x713e28, 0xa55932, 0xe59452];
  const hair: Ramp =
    look.hair === 0x16141c
      ? [0x141425, 0x201c30, 0x342939, 0x54404a, 0x926450]
      : look.hair === 0x3a2416
        ? look.head === 'mullet'
          ? chocolate
          : [0x1c1520, 0x311e23, 0x4a2a26, 0x71412f, 0xa55c3b]
        : dye(look.hair);
  const top = dye(strip.kit.jersey),
    trim = dye(strip.kit.trim),
    pipe = dye(strip.piping);
  const pants = dye(strip.shorts),
    boot = dye(look.boots);
  return { skin, hair, top, trim, pipe, pants, boot };
}
export type Colour = ReturnType<typeof palette>;
type MapPoint = (x: number, y: number) => P;
export function tools(b: PixelBuffer, ox = 0, oy = 0, mapping?: MapPoint) {
  const pt = (x: number, y: number): P => {
    const v = mapping ? mapping(x, y) : [x, y];
    return [Math.round(ox + v[0]), Math.round(oy + v[1])];
  };
  const points = (v: number[]) => {
    const p: { x: number; y: number }[] = [];
    for (let i = 0; i < v.length; i += 2) {
      const [x, y] = pt(v[i], v[i + 1]);
      p.push({ x, y });
    }
    return p;
  };
  // Polygon coordinates are pixel centres, inclusive at both edges.
  function f(c: number, ...v: number[]) {
    const p = points(v);
    b.fillPoly(p, c);
    b.strokePoly(p, c);
  }
  function g(c: number, edge: number, ...v: number[]) {
    const p = points(v);
    b.fillPoly(p, c);
    b.strokePoly(p, edge);
  }
  function l(c: number, ...v: number[]) {
    for (let i = 0; i < v.length - 2; i += 2) b.line(...pt(v[i], v[i + 1]), ...pt(v[i + 2], v[i + 3]), c);
  }
  function r(c: number, x: number, y: number, w = 1, h = 1) {
    if (mapping) f(c, x, y, x + w - 1, y, x + w - 1, y + h - 1, x, y + h - 1);
    else b.fillRect(ox + x, oy + y, w, h, c);
  }
  function oval(c: number, x: number, y: number, rx: number, ry: number) {
    for (let j = -ry; j <= ry; j++) {
      const s = Math.round(rx * Math.sqrt(Math.max(0, 1 - (j * j) / (ry + 0.27) ** 2)));
      b.line(...pt(x - s, y + j), ...pt(x + s, y + j), c);
    }
  }
  return { f, g, l, r, oval };
}

// Rigid tilt about the middle of the pixel grid. Used only on the dive.
export function tilt(out: PixelBuffer, part: PixelBuffer, centre: P, angle: number) {
  const t = (angle * Math.PI) / 180,
    cos = Math.cos(t),
    sin = Math.sin(t);
  const d = Math.ceil(Math.hypot(part.w, part.h) * 0.5);
  for (let j = -d; j <= d; j++)
    for (let i = -d; i <= d; i++) {
      const u = Math.floor(part.w * 0.5 + i * cos + j * sin),
        v = Math.floor(part.h * 0.5 - i * sin + j * cos);
      if (u < 0 || v < 0 || u >= part.w || v >= part.h) continue;
      const { color, alpha } = part.get(u, v);
      if (alpha) out.set(Math.round(centre[0]) + i, Math.round(centre[1]) + j, color);
    }
}

export function flipped(src: PixelBuffer) {
  const b = new PixelBuffer(src.w, src.h);
  for (let y = 0; y < b.h; y++)
    for (let x = 0; x < b.w; x++) {
      const index = 4 * (y * b.w + x);
      b.data.set(src.data.subarray(index, index + 4), 4 * (y * b.w + b.w - 1 - x));
    }
  return b;
}

// Optional recording for the art editor. Closing a layer preserves all of
// its pixels, including the parts hidden by a later layer. With no recipient
// the ordinary game-style painter writes directly to its original target.
export type LayerSink = (label: string, cel: PixelBuffer) => void;
export function recorder(target: PixelBuffer, emit?: LayerSink) {
  if (!emit) return;
  const flat = new PixelBuffer(target.w, target.h);
  const rgba = (b: PixelBuffer) => new Uint32Array(b.data.buffer, b.data.byteOffset, b.w * b.h);
  const accumulated = rgba(flat),
    layer = rgba(target);
  return {
    take(label: string) {
      let any = false;
      for (let j = 0; j < layer.length; j++) {
        if (layer[j]) {
          accumulated[j] = layer[j];
          any = true;
        }
      }
      if (any) emit(label, new PixelBuffer(target.w, target.h, target.data.slice()));
      layer.fill(0);
    },
    finish(label: string) {
      layer.set(accumulated);
      target.outline(ink);
      const border = new PixelBuffer(target.w, target.h);
      const edge = rgba(border);
      for (let j = 0; j < layer.length; j++) {
        if (!accumulated[j]) edge[j] = layer[j];
      }
      emit(label, border);
    },
  };
}
