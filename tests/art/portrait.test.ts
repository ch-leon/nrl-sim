import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  TRAINING_KIT, PORTRAIT_W, PORTRAIT_H, buildPortrait, clearPortraitCache, kitKey,
  portraitCacheSize, portraitDataUrl, portraitKey,
} from '../../src/art/portrait';
import { kitFromColors } from '../../src/art/match/kit';
import { drawHead, JAWS, type HeadLook } from '../../src/art/prototype/head';
import { appearanceFor, castLooks } from '../../src/art/prototype/player';

const KIT = kitFromColors(['#8e1c1c', '#f2c14e'], 'player');

/** Deterministic stand-in for the canvas encoder: a checksum of the pixels. */
const fakeEncode = (buf: { data: Uint8ClampedArray; w: number; h: number }) => {
  let h = 0;
  for (const b of buf.data) h = (Math.imul(h, 31) + b) >>> 0;
  return `data:test/${buf.w}x${buf.h}/${h.toString(16)}`;
};

const LOOK = appearanceFor('p-7');
const pixels = (look: HeadLook, kit = KIT) => Array.from(buildPortrait(look, kit).data);

describe('buildPortrait', () => {
  it('paints a fixed-size, fully opaque framed portrait', () => {
    const p = buildPortrait(LOOK, KIT);
    expect(p.w).toBe(PORTRAIT_W);
    expect(p.h).toBe(PORTRAIT_H);
    expect(p.opaqueCount()).toBe(PORTRAIT_W * PORTRAIT_H);
  });

  it('is deterministic for the same look and kit', () => {
    expect(pixels(LOOK)).toEqual(pixels(LOOK));
  });

  it('uses the shared head with a card expression in both club kit and a training top', () => {
    const look = { ...LOOK, head: 'braids' as const, jaw: 'square' as const };
    for (const kit of [KIT, TRAINING_KIT]) {
      const head = drawHead(look, kit, 'portrait');
      const matchHead = drawHead(look, kit, 'front');
      const hairRows = head.w * 8 * 4;
      expect(head.data.subarray(0, hairRows)).toEqual(matchHead.data.subarray(0, hairRows));
      const portrait = buildPortrait(look, kit);
      for (let y = 0; y < head.h; y++) for (let x = 0; x < head.w; x++) {
        const pixel = head.get(x, y);
        if (pixel.alpha) expect(portrait.get(x + 4, y + 2)).toEqual(pixel);
      }
    }
  });

  it('draws and caches each jaw and facial hair option distinctly', () => {
    const { skin, hair, head } = LOOK;
    const clean = { skin, hair, head, beard: false };
    const looks: HeadLook[] = JAWS.flatMap(jaw => [
      { ...clean, jaw }, { ...clean, jaw, beard: true },
      { ...clean, jaw, facialHair: 'stubble' }, { ...clean, jaw, facialHair: 'moustache' },
    ]);
    expect(new Set(looks.map(look => pixels(look).join(','))).size).toBe(looks.length);
    expect(new Set(looks.map(look => portraitKey(look, KIT))).size).toBe(looks.length);
  });

  it('keeps the near ear within the cheek outline for every portrait jaw', () => {
    for (const jaw of JAWS) {
      const head = drawHead({ ...LOOK, head: 'buzz', jaw }, KIT, 'portrait');
      expect(head.get(14, 10).alpha).toBe(255);
      expect(head.get(15, 10).alpha).toBe(0);
      expect(head.get(15, 11).alpha).toBe(0);
    }
  });

  it('keeps the portrait pupils on a single row', () => {
    const head = drawHead({ ...LOOK, head: 'buzz' }, KIT, 'portrait');
    const pupil = head.get(7, 10).color;
    expect(head.get(11, 10).color).toBe(pupil);
    expect(head.get(7, 11).color).not.toBe(pupil);
    expect(head.get(11, 11).color).not.toBe(pupil);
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
    expect(portraitKey(LOOK, KIT)).not.toBe(portraitKey(LOOK, TRAINING_KIT));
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
    expect(portraitDataUrl(id, KIT, fakeEncode)).toBe(fakeEncode(buildPortrait(matchLook, KIT)));
  });

  it('different players with different looks get different portraits', () => {
    const ids = Array.from({ length: 30 }, (_, i) => `p-${i}`);
    const urls = new Set(ids.map((id) => portraitDataUrl(id, KIT, fakeEncode)));
    const looks = new Set(ids.map((id) => portraitKey(appearanceFor(id), KIT)));
    expect(urls.size).toBe(looks.size);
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
    const target = portraitKey(appearanceFor('p-0'), KIT);
    const twin = Array.from({ length: 2000 }, (_, i) => `twin-${i}`).find((id) => portraitKey(appearanceFor(id), KIT) === target)!;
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
