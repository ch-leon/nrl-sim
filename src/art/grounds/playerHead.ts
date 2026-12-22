import { PixelBuffer, mix, shade } from '../pixel';
import type { Head, HeadLook } from '../prototype/head';
import { cutOf, type Cut, type FaceDetails } from '../prototype/details';
import { CHAR_W } from './figure';
import { OUTLINE } from './palette';

export type GroundsPlayerHead = Pick<HeadLook, 'skin' | 'hair' | 'head' | 'headwear' | 'beard' | 'facialHair'>
  & Pick<FaceDetails, 'cut' | 'whiskers' | 'capHair'>;

// Right-facing crowns at the grounds' native scale. The neck details below
// carry long hair into the walk silhouette, even when the player faces away.
const SHORT_HAIR = ['..lllll...', '.lhhhhhh..', 'hhhhhhhhh.', 'dhhhhhdhd.', 'ddh.......'];
const CROWN: Record<Head, readonly string[]> = {
  short: SHORT_HAIR,
  buzz: ['..........', '...llll...', '..hhhhhh..', '.dhhhhhd..', '.dh.......'],
  mullet: SHORT_HAIR,
  headgear: ['...llll...', '..lhhhhh..', '.dhhdhhdh.', '.dhhhhhdd.', '.dhhhhhh..'],
  headband: SHORT_HAIR,
  curls: ['...ll.ll..', '.hlhhlhhl.', 'lhhlhhhhh.', 'hhlhhldhdh', '.ddhd..d..'],
  braids: ['..l.l.l...', '.ldldldh..', 'hdhdhdhdh.', 'ddhdhdhhd.', 'ddh.......'],
  mohawk: ['....ll....', '....lhl...', '...dhh....', '...dhh....', '....dh....'],
  bald: [],
  ponytail: SHORT_HAIR,
  flatTop: ['.lllllll..', '.lhhhhhhh.', '.hhhhhhhh.', '.dhhhhdhd.', '.dd.......'],
};

/** The finer cuts, at the same scale. */
const CUT_CROWN: Record<Cut, readonly string[]> = {
  crop: ['..........', '..llllll..', '.hhhhhhhh.', '.dhhdhhdh.', '...d..d.d.'],
  parted: ['...llll...', '.hhllhhhh.', '.hd.hhhhhh', '.hd...hhhd', '.d......d.'],
  curtains: ['...llll...', '.lhhldhhl.', 'hhhhd.hhhh', 'hhhd...hhh', 'hhh.....hh'],
  bleach: ['..........', '...llll...', '..hhhhhh..', '.hhhhhhhh.', '.dd.....d.'],
  perm: ['...ll.ll..', '.lhdhhdhl.', '.hhlhhlhh.', '.dhhdhhdh.', '.dd.......'],
  afro: ['.llllllll.', 'lhhhhhhhhl', 'hhhhhhhhhh', 'hhhhhhhhhh', 'hhhd..dhhh'],
  curlFade: ['...l.l.l..', '..lhhlhhl.', '..hlhhlhh.', '...dhdhd..', '..........'],
  locs: ['...llll...', '.lhdhhdhh.', 'hhdhhdhhd.', 'hdhhdhhdh.', 'dhd.dh.dh.'],
  cornrows: ['..........', '..lhlhlh..', '.hdhdhdhd.', '.dhdhdhd..', '.d........'],
  frohawk: ['...l.ll...', '..lhhlhh..', '...dhhdh..', '....dh....', '..........'],
  horseshoe: ['..........', '..........', '..........', '..........', 'hh........'],
  topknot: ['.lh.......', '.hhdlll...', '..dhhhhh..', '.dhhhhhhd.', '..........'],
  slant: ['.....llll.', '..lllhhhh.', '.lhhhhhhh.', '.hhhhhdhd.', '.dd.......'],
};
/** Clippered at the back. The hair stops high and leaves the nape bare. */
const CLIPPED = new Set<Cut>(['crop', 'curlFade', 'topknot', 'frohawk', 'horseshoe']);

const FACE = [
  '...ssss...',
  '..ssssss..',
  '.Ssssssss.',
  '.Ssssssss.',
  '.Ssssssss.',
  'SSssessess',
  'SsSsbsnsbs',
  '.SSsssmsSs',
  '..SSsssSS.',
  '....SSS...',
];

const BACK = [
  '...ssss...',
  '..ssssss..',
  '.Ssssssss.',
  '.Ssssssss.',
  '.Ssssssss.',
  'SSsssssssS',
  'SSsssssssS',
  '.SSsssssS.',
  '..SSsssS..',
  '....SSS...',
];

/** Front and back three-quarter heads, mirrored to match the four walk directions. */
export function groundsPlayerHead(look: GroundsPlayerHead, front: boolean, trim: number, blink: boolean): PixelBuffer {
  const b = new PixelBuffer(CHAR_W, 15);
  const body = {
    s: look.skin, S: shade(look.skin, 0.78), e: blink ? shade(look.skin, 0.65) : OUTLINE,
    b: mix(look.skin, 0xd88078, 0.28), n: mix(look.skin, 0xffdfb0, 0.24), m: shade(look.skin, 0.66),
  };
  const cap = look.headwear?.kind === 'cap' ? look.headwear.color : undefined;
  const head = cap === undefined ? look.head : 'short';
  const cut = cap === undefined ? cutOf(look) : undefined;
  const hair = cut === 'bleach' ? 0xf0d680 : head === 'headgear' ? mix(trim, 0xb0cddd, 0.4) : look.hair;
  const h = head === 'buzz' && !cut ? mix(hair, look.skin, 0.25) : hair;
  const d = shade(h, 0.65);
  const l = mix(h, 0xf6dcc2, 0.28);
  const draw = (rows: readonly string[], palette: Record<string, number>, x: number, y: number) =>
    b.sprite(rows, palette, x, y);

  draw(front ? FACE : BACK, body, 3, 3);
  if (!front && cut && CLIPPED.has(cut)) {
    if (cut === 'frohawk') draw(['lh', 'hd', 'lh', 'hd'], { d, h, l }, 7, 6);
    else if (cut === 'horseshoe') draw(['hhhhhhhh', 'lhhhhhhd', '.dhhhhd.'], { d, h, l }, 4, 7);
    else draw(['dhhhhhhd'], { d, h }, 4, 6);
  } else if (!front && head !== 'bald' && head !== 'mohawk') {
    draw(['ldhhhhhd', 'dhhhhhhd', 'dhhhhhd.', '.ddddd..'], { d, h, l }, 4, 6);
  }
  if (!front && head === 'mohawk') draw(['lh', 'hh', 'hd', 'hd'], { d, h, l }, 7, 6);
  // A parting belongs to the front. From behind, those crowns close over.
  const parted = cut === 'parted' || cut === 'curtains';
  draw(cut && (front || !parted) ? CUT_CROWN[cut] : CROWN[head], { d, h, l }, 3, 2);
  if (cut === 'afro') draw(['hh', 'hh', 'hd'], { d, h }, 3, 7);
  if (cut === 'horseshoe' && front) draw(['hh', 'dh'], { d, h }, 3, 7);
  if (cut === 'curtains') draw(front ? ['lhh', 'hhd', 'hd.'] : ['lhhhhhhhd', 'hhhhhhhhd', '.hhhhhhd.'], { d, h, l }, 3, front ? 7 : 8);

  if (head === 'mullet') draw(['.hd', 'lhd', 'hhd', '.d.'], { d, h, l }, 2, 9);
  const under = cap === undefined ? undefined : look.capHair;
  if (under === 'mullet') draw(['.hd', 'lhd', 'hhd', '.d.'], { d, h, l }, 2, 9);
  if (cut === 'cornrows') draw(['.h.', '.d.'], { d, h }, 2, 9);
  else if (head === 'braids' || under === 'braids') draw(['hd.h', 'ld.d', 'hd.d', 't..t'], { d, h, l, t: 0xcbb997 }, 2, 9);
  if (head === 'ponytail' && !cut) draw(['..h', '.th', 'lh.', 'hd.', 'd..'], { d, h, l, t: 0xcbb997 }, 1, 7);

  if (head === 'headgear') {
    draw(front ? ['dh......dd', 'dh.......d', '.d......d.'] : ['dhhhhhhhdd', 'dhhhhhdhdd', '.ddddddd..'], { d, h }, 3, 7);
  } else if (look.headwear?.kind === 'band' || look.headwear?.kind === 'tape' || head === 'headband') {
    const color = look.headwear?.color ?? 0xf3e8d2;
    const band = look.headwear?.kind !== 'tape';
    draw(band ? ['bbbbbbbbb', 'b.......b'] : ['.bbbbbb..', 'bb......b'], { b: color }, 3, 6);
  }

  if (cap !== undefined) {
    const hat = { c: cap, l: mix(cap, 0xf8eddd, 0.27), d: shade(cap, 0.66), t: mix(cap, 0xe9cf90, 0.33) };
    draw(front
      ? ['...llcc....', '..lccccd...', '.lccccctd..', '.ccccccddd.', 'dccccdddddd']
      : ['...llcc....', '..lccccd...', '.lccccccd..', '.cccccccdd.', '.dddtdddd..'], hat, 3, 2);
  }

  if (front && look.beard) {
    draw(look.whiskers === 'goatee' ? ['.......', '..dhhd.'] : look.whiskers === 'chops' ? ['dh...hd', 'dh.....'] : ['d.....d', 'dhhhhd.'],
      { d: shade(look.hair, 0.65), h: look.hair }, 5, 10);
  }
  if (front && look.facialHair === 'moustache') draw(look.whiskers === 'handlebar' ? ['.hh.', 'h..h'] : ['.hh.'], { h: look.hair }, 8, 10);
  if (front && look.facialHair === 'stubble') draw(['.sss.'], { s: mix(look.hair, look.skin, 0.7) }, 7, 11);
  return b;
}
