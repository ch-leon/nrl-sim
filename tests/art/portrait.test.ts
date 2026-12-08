import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  TRAINING_KIT, PORTRAIT_W, PORTRAIT_H, buildPortrait, clearPortraitCache, kitKey,
  mouthForPlayer, portraitCacheSize, portraitDataUrl, portraitKey,
} from '../../src/art/portrait';
import { kitFromColors, luminance } from '../../src/art/match/kit';
import { PixelBuffer } from '../../src/art/pixel';
import { drawPortraitHead, MOUTHS, type Mouth } from '../../src/art/portraitHead';
import { HEAD_OPTIONS, JAWS, paintHeadwear, type HeadLook } from '../../src/art/prototype/head';
import { appearanceFor, castLooks } from '../../src/art/prototype/player';

const KIT = kitFromColors(['#8e1c1c', '#f2c14e'], 'player');

/** Deterministic stand-in for the canvas encoder: a checksum of the pixels. */
const fakeEncode = (buf: { data: Uint8ClampedArray; w: number; h: number }) => {
  let h = 0;
  for (const b of buf.data) h = (Math.imul(h, 31) + b) >>> 0;
  return `data:test/${buf.w}x${buf.h}/${h.toString(16)}`;
};

const LOOK = appearanceFor('p-7');
const pixels = (look: HeadLook, kit = KIT, mouth: Mouth = 'closed') => Array.from(buildPortrait(look, kit, mouth).data);
const playerPortraitKey = (id: string) => portraitKey(appearanceFor(id), KIT, mouthForPlayer(id));

describe('buildPortrait', () => {
  it('paints a fixed-size, fully opaque framed portrait', () => {
    const p = buildPortrait(LOOK, KIT, 'closed');
    expect(p.w).toBe(PORTRAIT_W);
    expect(p.h).toBe(PORTRAIT_H);
    expect(p.opaqueCount()).toBe(PORTRAIT_W * PORTRAIT_H);
  });

  it('is deterministic for the same look and kit', () => {
    expect(pixels(LOOK)).toEqual(pixels(LOOK));
  });

  it('draws the shared headwear at portrait resolution in both club kit and a training top', () => {
    const look = { ...LOOK, head: 'headband' as const, jaw: 'square' as const };
    for (const kit of [KIT, TRAINING_KIT]) {
      const hair = new PixelBuffer(34, 36);
      paintHeadwear(hair, look, kit, 'front', 0, 2);
      const portrait = buildPortrait(look, kit, 'smirk');
      for (let y = 0; y < 14; y++) for (let x = 0; x < hair.w; x++) {
        const pixel = hair.get(x, y);
        if (pixel.alpha) expect(portrait.get(x + 7, y + 3)).toEqual(pixel);
      }
    }
  });

  it('draws a distinct portrait for every assigned hairstyle and headgear option', () => {
    const portraits = HEAD_OPTIONS.map(head => fakeEncode(buildPortrait({ ...LOOK, head }, KIT, 'closed')));
    expect(new Set(portraits).size).toBe(HEAD_OPTIONS.length);
  });

  it('draws and caches each jaw and facial hair option distinctly', () => {
    const { skin, hair, head } = LOOK;
    const clean = { skin, hair, head, beard: false };
    const looks: HeadLook[] = JAWS.flatMap(jaw => [
      { ...clean, jaw }, { ...clean, jaw, beard: true },
      { ...clean, jaw, facialHair: 'stubble' }, { ...clean, jaw, facialHair: 'moustache' },
    ]);
    expect(new Set(looks.map(look => pixels(look).join(','))).size).toBe(looks.length);
    expect(new Set(looks.map(look => portraitKey(look, KIT, 'closed'))).size).toBe(looks.length);
  });

  it('keeps the near ear within the cheek outline for every portrait jaw', () => {
    for (const jaw of JAWS) {
      const head = drawPortraitHead({ ...LOOK, head: 'buzz', jaw }, KIT, 'closed');
      expect(head.get(28, 19).alpha).toBe(255);
      expect(head.get(29, 19).alpha).toBe(0);
      expect(head.get(29, 20).alpha).toBe(0);
    }
  });

  it('draws and caches each mouth distinctly for the same face', () => {
    expect(new Set(MOUTHS.map(mouth => fakeEncode(buildPortrait(LOOK, KIT, mouth)))).size).toBe(MOUTHS.length);
    expect(new Set(MOUTHS.map(mouth => portraitKey(LOOK, KIT, mouth))).size).toBe(MOUTHS.length);
  });

  it('keeps both pupils one pixel wide and centred for every hairstyle on light and dark skin', () => {
    for (const style of HEAD_OPTIONS) for (const skin of [0xf3c9a0, 0x8a5636]) {
      const head = drawPortraitHead({ ...LOOK, head: style, skin }, KIT, 'closed');
      for (const pupilX of [13, 22]) {
        const pupil = head.get(pupilX, 19);
        expect(luminance(pupil.color)).toBeLessThan(luminance(skin));
        expect(head.get(pupilX, 20)).toEqual(pupil);
        for (const adjacentX of [pupilX - 1, pupilX + 1]) {
          expect(luminance(head.get(adjacentX, 19).color)).toBeGreaterThan(luminance(skin));
          expect(head.get(adjacentX, 20).color).not.toBe(pupil.color);
        }
      }
      expect(head.get(11, 19).color).not.toBe(head.get(14, 19).color);
      expect(head.get(20, 19)).toEqual(head.get(24, 19));
    }
  });

  it('the same look in a different club kit gives different pixels', () => {
    const other = kitFromColors(['#1a237e', '#ffd54f'], 'rival-thunder');
    expect(pixels(LOOK, KIT)).not.toEqual(pixels(LOOK, other));
  });

  it('the training kit differs from a club kit', () => {
    expect(pixels(LOOK, TRAINING_KIT)).not.toEqual(pixels(LOOK, KIT));
  });
});

describe('portrait keys', () => {
  it('kitKey is the same for the same club colours and pattern', () => {
    expect(kitKey(kitFromColors(['#8e1c1c', '#f2c14e'], 'player'))).toBe(kitKey(KIT));
  });

  it('portraitKey keeps two kits for the same look separate', () => {
    expect(portraitKey(LOOK, KIT, 'closed')).not.toBe(portraitKey(LOOK, TRAINING_KIT, 'closed'));
  });
});

describe('portraitDataUrl', () => {
  beforeEach(() => clearPortraitCache());

  it('the same player gives the same key and the same output', () => {
    const a = portraitDataUrl('p-123', KIT, fakeEncode);
    clearPortraitCache();
    const b = portraitDataUrl('p-123', KIT, fakeEncode);
    expect(b).toBe(a);
  });

  it('uses the look the match uses for that player id', () => {
    const id = 'p-abc';
    const matchLook = castLooks([{ roster: [{ id, name: 'Renamed Player', position: 'prop' }] }])(id);
    expect(portraitDataUrl(id, KIT, fakeEncode)).toBe(fakeEncode(buildPortrait(matchLook, KIT, mouthForPlayer(id))));
  });

  it('different players with different looks get different portraits', () => {
    const ids = Array.from({ length: 30 }, (_, i) => `p-${i}`);
    const urls = new Set(ids.map((id) => portraitDataUrl(id, KIT, fakeEncode)));
    const looks = new Set(ids.map(playerPortraitKey));
    expect(urls.size).toBe(looks.size);
    expect(new Set(ids.map(mouthForPlayer)).size).toBe(MOUTHS.length);
  });

  it('reuses the cached portrait: the encoder runs once per look + kit', () => {
    const encode = vi.fn(fakeEncode);
    const first = portraitDataUrl('p-7', KIT, encode);
    const again = portraitDataUrl('p-7', KIT, encode);
    expect(again).toBe(first);
    expect(encode).toHaveBeenCalledTimes(1);
    expect(portraitCacheSize()).toBe(1);
  });

  it('a second player who shares a look and kit reuses the same entry', () => {
    const encode = vi.fn(fakeEncode);
    const target = playerPortraitKey('p-0');
    const twin = Array.from({ length: 6000 }, (_, i) => `twin-${i}`).find(id => playerPortraitKey(id) === target)!;
    portraitDataUrl('p-0', KIT, encode);
    portraitDataUrl(twin, KIT, encode);
    expect(encode).toHaveBeenCalledTimes(1);
  });

  it('a different kit is cached separately', () => {
    const encode = vi.fn(fakeEncode);
    portraitDataUrl('p-7', KIT, encode);
    portraitDataUrl('p-7', TRAINING_KIT, encode);
    expect(encode).toHaveBeenCalledTimes(2);
    expect(portraitCacheSize()).toBe(2);
  });
});
