import { PixelBuffer, mix, shade } from '../pixel';
import type { HeadLook } from '../prototype/head';
import { cutOf, type Cut, type FaceDetails } from '../prototype/details';
import { complexion } from '../../labs/art/chibi/ink';
import { littleHead } from '../../labs/art/chibi/mini';
import { CHAR_W } from './figure';
import { OUTLINE } from './palette';

/** A supporter's or staff member's peaked cap. A player's own headwear comes with the match head. */
export interface PeakedCap {
  color: number;
  badge?: number;
}

const CAP_FRONT = [
  '....ddddddd....',
  '...dllllcccd...',
  '..dllccccccsd..',
  '.dllccccbbccsd.',
  '.dlcccccbbccsd.',
  '.dccccccccsssdd',
  '..ddllllllllccd',
  '....ddddddddddd',
];
const CAP_BACK = [
  '....ddddddd....',
  '...dllccccsd...',
  '..dllcccccccsd.',
  '.dllccccccccsd.',
  '.dlcccccccccsd.',
  '.dccccccccccsd.',
  '.dscccssssccsd.',
  '..ddddd..dddd..',
];

/**
 * The finer cuts (#1616) on the match's small head, in its own palette letters:
 * o outline, d/b/B/h hair edge, shade, base and light, k/K lifted hair on the back, S/s/L/H skin.
 * Each crown is eight rows from the top; each back is eight rows from row 6.
 */
const CUT_FRONT: Record<Cut, readonly string[]> = {
  // Blunt, choppy fringe over faded sides.
  crop: [
    '...............',
    '.....dddddd....',
    '...ddbBBbbBdd..',
    '..dbBhhBBbbbBd.',
    '.dsBBbbbbBbbBsd',
    '.dsbbBdbBdbBdsd',
    '.dSsdsLLLLLsdSd',
    '.dSsLLLLLLLLLLd',
  ],
  // A neat side part, combed over to the right.
  parted: [
    '...............',
    '.....ddd.ddd...',
    '...ddbbsbBBBdd.',
    '..dbBBbsbBBBBBd',
    '.dBBbbbbsBBBBBd',
    '.dbbbBbdssLLLsd',
    '.dbdsLLLLLLLLLd',
    '.dbdsLLLLLLLLLd',
  ],
  // Parted in the middle, falling either side of the face.
  curtains: [
    '...............',
    '.....ddd.ddd...',
    '...ddbBBsBBBdd.',
    '..dbBBhBsBBbbBd',
    '.dBBbbBBsBBbbBd',
    '.dbbBBsLLsBBbbd',
    '.dbbBsLLLLLsBbd',
    '.dbbdsLLLLLLsdd',
  ],
  // Peroxide over the buzz cut, with dark roots.
  bleach: [
    '...............',
    '......ddddd....',
    '....ddbBBbbd...',
    '...dbBhhBBBbd..',
    '..dbBBBBBBBBBd.',
    '..dbBBBssLLssd.',
    '.dbdsLLLLLLLLd.',
    '.dSsLLLLLLLLLd.',
  ],
  // Loose curls, falling past the ears.
  perm: [
    '.......dd......',
    '....dddbbdd....',
    '..ddBbbBbbBdd..',
    '.dBbdbbBdbbBbd.',
    '.dbbBbbbbbdbbd.',
    'dbbddbdsLssdbbd',
    'dbbdLLLLLLLLdbd',
    '.dbdLLLLLLLLdbd',
  ],
  // A big round afro.
  afro: [
    '....ddddddd....',
    '..ddbBBbbBBbdd.',
    '.dbBhhBBbbBbbBd',
    'dbBbbBbbBBbbbBd',
    'dBbbBbbBbbBbbBd',
    'dbbBbbbBBbbBbbd',
    '.dbbdLLLLLLdbbd',
    '.dbdsLLLLLLLLd.',
  ],
  // Curls on top, faded close at the sides.
  curlFade: [
    '...............',
    '......dddd.....',
    '....ddbBbbdd...',
    '...dbBbBBbbBd..',
    '...dBbBbbBBbd..',
    '...dsbbBbBbssd.',
    '.dSsLLLLLLLLLd.',
    '.dSsLLLLLLLLLd.',
  ],
  // Thick twisted ropes.
  locs: [
    '...d..d..d..d..',
    '..dbdBbdBbdBbd.',
    '.dbBdBbdBbdBbBd',
    '.dBbdBbdbBdbBbd',
    'dbBdbBdbBdbBdbd',
    'dBbdBbdsLLdBdbd',
    'dbBdbLLLLLLdbBd',
    'dBbdLLLLLLLdbBd',
  ],
  // Tight rows running back, with small ends at the nape.
  cornrows: [
    '...............',
    '.....dddddd....',
    '...ddbBbBbBbd..',
    '..dbBbBbBbBbbd.',
    '.dBbBbBbBbBbbBd',
    '.dbBbBbBbBbBbd.',
    '.dbdsLLLLLLLLd.',
    '.dbdsLLLLLLLLd.',
  ],
  // A curly strip down the middle, faded at the sides.
  frohawk: [
    '......dd.dd....',
    '.....dbBdbBd...',
    '....dBbdBbbd...',
    '....dbBbdBbd...',
    '...dsBbbBbBsd..',
    '...dssbBbbssd..',
    '.dSsLLLLLLLLLd.',
    '.dSsLLLLLLLLLd.',
  ],
  // Bald on top, hair round the sides and back.
  horseshoe: [
    '...............',
    '......ddddd....',
    '....ddssLLsd...',
    '...dssLLHHLsd..',
    '..dSsLLHLLLLsd.',
    '..dSsLLLLLLLLd.',
    '.dbdsLLLLLLLLd.',
    '.dbbsLLLLLLLbd.',
  ],
  // Faded sides with a knot of hair on top.
  topknot: [
    '......dddd.....',
    '.....dbBBbd....',
    '.....dBbhBd....',
    '....ddbbbBdd...',
    '...dssbbbbssd..',
    '...dssLLLLssd..',
    '.dSsLLLLLLLLLd.',
    '.dSsLLLLLLLLLd.',
  ],
  // A flat top that rises toward the right.
  slant: [
    '.........dddddd',
    '.....ddddhhBBBd',
    '...ddbBBBbBBbbd',
    '..dbBBbBBbBbbbd',
    '.dbbbdbdddddddd',
    '.dbbdsLLLLLLLsd',
    '.dbbsLLLLLLLLLd',
    '.dbdsLLLLLLLLLd',
  ],
};

const CUT_BACK: Record<Cut, readonly string[]> = {
  crop: [
    '.dbbBBBbbBBbbd.',
    '.dSbbbSbbbSbSs.',
    '.dSsSsssSssSLs.',
    '.dSssssssssSLs.',
    '.dSsssLLsssSSd.',
    '..dSssLLssSd...',
    '...dSsLLsSd....',
    '...............',
  ],
  parted: [
    '.dbbBBBbbBBbbd.',
    '.dbBBbbbBBbbbd.',
    '.dbbBBbbbBbbSs.',
    '.dbbBbbbBbbSLs.',
    '.dbbbBbbbbbsLs.',
    '..dbbddbbddsd..',
    '...dbdddsLsd...',
    '...............',
  ],
  curtains: [
    '.dbbBBBbbBBbbd.',
    '.dbBBbbbBBbbbd.',
    '.dbbBBbbbBbbSs.',
    '.dbbBbbbBbbSLs.',
    'dbbbBbbbbbsLsbd',
    'dbbddbbddssdbd.',
    '.dbd........dbd',
    '...............',
  ],
  bleach: [
    '.dbbBBBbbBBbbd.',
    '.dbbBbbbBBbbbd.',
    '.dbbbBbbbbbSLs.',
    '.dSsssSsssSSLs.',
    '.dSssssssssSSd.',
    '..dSssLLssSd...',
    '...dSsLLsSd....',
    '...............',
  ],
  perm: [
    '.dkKdkKdkKdkkd.',
    '.dKkkdKkkdKkkd.',
    'dkdKkdKkdkdSskd',
    'dKkdkKkdkKdksKd',
    'dkKdkKdkKdkdKkd',
    '.ddkdKkdkdkkd..',
    '..dd.dddd.dd...',
    '...............',
  ],
  afro: [
    'dkKkKkKkKkKkKkd',
    'dKkkdKkkdKkkdKd',
    'dkdKkdKkdKkdkkd',
    'dKkdKkdKkdKkdKd',
    'dkKkdkKkdkKkdKd',
    '.dkkdKkdKkdkkd.',
    '..dddddddddd...',
    '...............',
  ],
  curlFade: [
    '.dkKdkKdkKdkkd.',
    '.dSSksSkskSSSs.',
    '.dSssSsssSssSs.',
    '.dSssssssssSLs.',
    '.dSsssLLsssSSd.',
    '..dSssLLssSd...',
    '...dSsLLsSd....',
    '...............',
  ],
  locs: [
    'dkkdkKKdkKKkkd.',
    'dkdkKKdkKKdkkd.',
    'dkKdkKdkKdkKdkd',
    'dkKdkKdkKdkKdkd',
    'dkKdkKdkKdkKdSd',
    'dkKdkKdkKdkKd..',
    '.dd.dd.dd.dd...',
    '...............',
  ],
  cornrows: [
    'dkkdkKKdkKKkkd.',
    'dkdkKKdkKKdkkd.',
    '.ddkKdkKKdkKSs.',
    '.dkKdkKdkKdSLs.',
    '.dkKdkKdkKdSSs.',
    '.dkKkdSsssSSSd.',
    '.dKkKdLLssSd...',
    '..dd.dd.dd.....',
  ],
  frohawk: [
    '.dSSSkKKkSSSSd.',
    '.dSssdKKdssssd.',
    '.dSssdKkdsssSs.',
    '.dSssdKKdssSLs.',
    '.dSsssdkdssSLs.',
    '.dSsssdkdssSSd.',
    '..dSsssdssSd...',
    '...............',
  ],
  horseshoe: [
    '.dSsLLLLLLLLLd.',
    '.dSsLLLLLLLLsd.',
    '.dbbssLLLLssbd.',
    '.dbBBssssBbbbd.',
    '.dbbBBbbbbbSSd.',
    '..dbbBbbbbSd...',
    '...dbbbbsSd....',
    '...............',
  ],
  topknot: [
    '.dSsssSsssSSSd.',
    '.dSssssssssSLs.',
    '.dSssssssssSLs.',
    '.dSssssssssSSd.',
    '.dSsssLLsssSSd.',
    '..dSssLLssSd...',
    '...dSsLLsSd....',
    '...............',
  ],
  slant: [
    '.dkKkKkKkKkKkd.',
    '.dkkdkkdkkdkkd.',
    '.dkkkkkkkkkkSs.',
    '.dkkkkkkkkkSLs.',
    '.dSdddddddsSLs.',
    '.dSsssLLsssSSd.',
    '..dSssLLssSd...',
    '...dSsLLsSd....',
  ],
};

/** The finer cut, whiskers and loose hair under a scrum cap (#1616), at the grounds' scale. */
function paintDetails(out: PixelBuffer, look: HeadLook & FaceDetails, front: boolean): void {
  if ((look as { reference?: boolean }).reference) return;
  const c = complexion(look);
  const [edge, lo, mid, hi] = c.hair;
  const cap = look.headwear?.kind === 'cap';
  const cut = cap ? undefined : cutOf(look);
  const put = (x: number, y: number, color: number) => { if (x >= 0 && y >= 0 && x < out.w && y < out.h) out.set(x, y, color); };

  if (cut) {
    const hair = cut === 'bleach' ? [shade(0xf0d680, 0.55), shade(0xf0d680, 0.78), 0xf0d680, mix(0xf0d680, 0xfff6df, 0.5)] : [edge, lo, mid, hi];
    const lifted = [mix(hair[1]!, c.skin[2]!, 0.25), mix(hair[2]!, c.skin[3]!, 0.2)];
    const palette: Record<string, number> = {
      o: OUTLINE, d: hair[0]!, b: hair[1]!, B: hair[2]!, h: hair[3]!,
      k: lifted[0]!, K: lifted[1]!,
      S: c.skin[1]!, s: c.skin[2]!, L: c.skin[3]!, H: c.skin[4]!,
    };
    if (front) out.sprite(CUT_FRONT[cut], palette, 1, 0);
    else {
      if (cut === 'topknot') {
        out.sprite(['.dddd.', 'dbBBbd', 'dBbhBd', '.dddd.'], palette, 5, 0);
      }
      out.sprite(CUT_BACK[cut], palette, 1, 6);
    }
  }

  // Long hair that hangs out from under a scrum cap.
  if (cap && look.capHair === 'mullet') {
    if (front) out.sprite(['dbb', 'dbd', 'dbd', 'bBd', 'dbd'], { d: edge, b: lo, B: mid }, 1, 7);
    else out.sprite(['dbBbbBbbBbbd', 'dbdbBbbdbBbd', '.bbdbbbBbbd.', '.dbbdbbdbbd.', '..dbbdbdbd..'], { d: edge, b: lo, B: mid }, 2, 9);
  } else if (cap && look.capHair === 'braids') {
    if (front) {
      out.sprite(['dbb', 'dbd', 'dbd', 'bBd', 'dbd'], { d: edge, b: lo, B: mid }, 1, 7);
      put(2, 8, look.hairTie ?? 0xcbb997);
    } else {
      for (const x of [3, 6, 9]) {
        out.sprite(['bB', 'Bb', 'bB', 'Bb', 'dd'], { d: edge, b: lo, B: mid }, x, 9);
        put(x, 11, look.hairTie ?? 0xcbb997);
      }
    }
  }

  if (!front) return;
  // A shape within the beard or moustache.
  if (look.beard && look.whiskers === 'goatee') {
    for (const [x, y] of [[3, 11], [4, 12], [12, 11], [11, 12], [3, 12], [12, 12]] as const) {
      const p = out.get(x, y);
      if (p.alpha && (p.color === lo || p.color === mid || p.color === edge)) put(x, y, c.skin[2]!);
    }
  } else if (look.beard && look.whiskers === 'chops') {
    for (let x = 6; x <= 10; x++) for (const y of [12, 13]) {
      const p = out.get(x, y);
      if (p.alpha && (p.color === lo || p.color === mid || p.color === edge)) put(x, y, c.skin[2]!);
    }
  }
  if (!look.beard && look.facialHair === 'moustache' && look.whiskers === 'handlebar') {
    put(5, 12, mid);
    put(11, 12, mid);
  }
}

/**
 * The match's small head at the grounds' scale: the same hair, brows, eyes and beard, facing
 * three quarters toward or away from the camera. It is mirrored for the other two directions.
 */
export function groundsHead(look: HeadLook & FaceDetails, front: boolean, blink: boolean, cap?: PeakedCap): PixelBuffer {
  const out = new PixelBuffer(CHAR_W, 16);
  out.blit(littleHead(look, complexion(look), front ? 'front' : 'back', blink), 1);
  if (!cap) paintDetails(out, look, front);
  if (cap) {
    // A cap sits a row lower than hair, with its peak over the brow.
    out.sprite(front ? CAP_FRONT : CAP_BACK, {
      c: cap.color, l: mix(cap.color, 0xf8eddd, 0.27), s: shade(cap.color, 0.72),
      b: cap.badge ?? cap.color, d: OUTLINE,
    }, 1, 0);
  }
  return out;
}
