// The rival rep coaches have their own looks. A score can change the
// expression, never the person. No player or career RNG is involved.
import { REP_TEAMS, type RepSide } from '../data/repFooty';
import { kitFromColors } from './match/kit';
import { buildPortrait, encodeCanvas } from './portrait';
import type { HeadLook } from './prototype/head';
import type { Mouth } from './playerExpression';

const looks: Record<RepSide, HeadLook> = {
  bush: { skin: 0xebaf77, hair: 0x935535, head: 'short', beard: false, facialHair: 'moustache', jaw: 'broad',
    headwear: { kind: 'cap', color: 0xb7541d }, features: 'strong' },
  beach: { skin: 0xbb7750, hair: 0x585263, head: 'curls', beard: true, jaw: 'long', features: 'fine' },
};

export function repCoachPortrait(side: RepSide, result?: number) {
  const mouth: Mouth = result === undefined ? 'smirk' : result > 0 ? 'smile' : result < 0 ? 'closed' : 'parted';
  const kit = kitFromColors(REP_TEAMS[side].colors, side);
  return buildPortrait(looks[side], { ...kit, pattern: 'plain' }, mouth);
}

const faces = new Map<string, string>();
export function repCoachDataUrl(side: RepSide, result?: number): string {
  const key = side + (result === undefined ? 'first' : Math.sign(result));
  if (!faces.has(key)) {
    const url = encodeCanvas(repCoachPortrait(side, result));
    if (url) faces.set(key, url);
    return url;
  }
  return faces.get(key)!;
}
