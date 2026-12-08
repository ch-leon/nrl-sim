// Head-and-shoulders portraits for the cards, using the match's face and kit.
import { PixelBuffer, shade } from './pixel';
import { kitFromColors, type Kit } from './match/kit';
import { drawHead, type HeadLook } from './prototype/head';
import { appearanceFor } from './prototype/player';

export const PORTRAIT_W = 24;
export const PORTRAIT_H = 26;

/** Backdrop behind the figure: a flat navy that sits under the card's UI palette. */
const BACKDROP = 0x2b3150;
/** Hard border so the portrait reads as a framed badge, not a cut-out. */
const FRAME = 0x0d0b14;

/** Neutral grey training top for free agents (not tied to any club). */
export const TRAINING_KIT: Kit = kitFromColors(['#5c6370', '#c8ccd4'], 'training');

/**
 * Cache key for a kit. Kits built from the same two colours and club pattern
 * compare equal; the shorts and shades are derived from these, so they add
 * nothing to the key.
 */
export function kitKey(kit: Kit): string {
  return `${kit.jersey.toString(16)}.${kit.trim.toString(16)}.${kit.pattern}`;
}

/** Cache key for a look + kit pair: `look|kit`. */
export function portraitKey(look: HeadLook, kit: Kit): string {
  const facialHair = look.beard ? 'beard' : look.facialHair ?? 'clean';
  return `${look.skin}.${look.hair}.${look.head}.${look.jaw ?? 'round'}.${facialHair}|${kitKey(kit)}`;
}

/** Put the match head in a three-quarter pose, with enough jersey to identify the club. */
export function buildPortrait(look: HeadLook, kit: Kit): PixelBuffer {
  const buf = new PixelBuffer(PORTRAIT_W, PORTRAIT_H);
  buf.fillRect(0, 0, PORTRAIT_W, PORTRAIT_H, FRAME);
  buf.fillRect(1, 1, PORTRAIT_W - 2, PORTRAIT_H - 2, BACKDROP);
  buf.sprite([
    '......jjjjjjjjjj......',
    '....jjJJJJJJJJJJjj....',
    '...jJJJJJJJJJJJJJJj...',
    '..jJJJJJJJJJJJJJJJJj..',
    '.jJJJJJJJJJJJJJJJJJJj.',
    '.jjJJJJJJJJJJJJJJJJjj.',
    'jjjJJJJJJJJJJJJJJJJjjj',
    'jjjJJJJJJJJJJJJJJJJjjj',
  ], { j: kit.jerseyShade, J: kit.jersey }, 1, 17);
  switch (kit.pattern) {
    case 'v':
      buf.line(7, 20, 12, 23, kit.trim);
      buf.line(12, 23, 16, 20, kit.trim);
      break;
    case 'hoops': buf.fillRect(3, 22, 18, 2, kit.trim); break;
    case 'stripes':
      for (const x of [7, 11, 15]) buf.fillRect(x, 20, 1, 5, kit.trim);
      break;
    case 'sleeves':
      buf.line(4, 22, 3, 24, kit.trim);
      buf.line(19, 22, 20, 24, kit.trim);
      break;
    case 'plain': buf.fillRect(10, 20, 4, 1, kit.trim); break;
  }
  buf.fillRect(10, 17, 5, 3, shade(look.skin, .83));
  buf.line(9, 19, 11, 21, kit.jerseyShade);
  buf.line(11, 21, 13, 21, kit.jerseyShade);
  buf.line(13, 21, 15, 19, kit.jerseyShade);
  buf.blit(drawHead(look, kit, 'portrait'), 4, 2);
  return buf;
}

/** Turns a portrait buffer into an image URL. Injected so tests skip the DOM. */
export type PortraitEncoder = (buf: PixelBuffer) => string;

/** Browser encoder: paints the buffer onto an off-DOM canvas and reads a PNG data URL. */
export function encodeCanvas(buf: PixelBuffer): string {
  const canvas = document.createElement('canvas');
  canvas.width = buf.w;
  canvas.height = buf.h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';
  const img = ctx.createImageData(buf.w, buf.h);
  img.data.set(buf.data);
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

const cache = new Map<string, string>();
const MAX_CACHED_PORTRAITS = 512;

/**
 * Data URL for a player's portrait, drawn once per look + kit and then reused.
 * `playerKey` is the id the match keys on (`id ?? name`), so a player has the
 * same face on their card and on the pitch.
 */
export function portraitDataUrl(playerKey: string, kit: Kit, encode: PortraitEncoder = encodeCanvas): string {
  const look = appearanceFor(playerKey);
  const key = portraitKey(look, kit);
  const hit = cache.get(key);
  if (hit !== undefined) return hit;
  const url = encode(buildPortrait(look, kit));
  if (cache.size >= MAX_CACHED_PORTRAITS) cache.delete(cache.keys().next().value!);
  cache.set(key, url);
  return url;
}

/** Drop every cached portrait (tests, or after a palette change). */
export function clearPortraitCache(): void {
  cache.clear();
}

/** Number of portraits currently cached. */
export function portraitCacheSize(): number {
  return cache.size;
}
