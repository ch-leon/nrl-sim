// Every trial look by name, and a sample of how a squad could wear them.
import { hashString, type Kit } from '../../../art/match/kit';
import type { Flair } from './flair';
import type { ChibiLook } from './identity';
import { drawBust } from './portrait';
import type { PixelBuffer } from './ink';

export type LookGroup = 'Hats' | 'Glasses' | 'Piercings' | 'Face paint' | 'Hair' | 'Beards' | 'Eyes';
export interface LookEntry {
  id: string;
  group: LookGroup;
  name: string;
  flair: Flair;
  /** A dyed head of hair replaces the player's own colour. */
  hair?: number;
}

const entry = (group: LookGroup, id: string, name: string, flair: Flair, hair?: number): LookEntry =>
  ({ id, group, name, flair, ...(hair === undefined ? {} : { hair }) });

export const LOOKBOOK: readonly LookEntry[] = [
  entry('Hats', 'backwards', 'Backwards cap', { hat: 'backwards' }),
  entry('Hats', 'trucker', 'Schooner trucker', { hat: 'trucker' }),
  entry('Hats', 'bucket', 'Bucket hat', { hat: 'bucket' }),
  entry('Hats', 'beanie', 'Pom-pom beanie', { hat: 'beanie' }),
  entry('Hats', 'bush', 'Bush hat', { hat: 'akubra' }),
  entry('Hats', 'surf', 'Surf club cap', { hat: 'surf' }),
  entry('Hats', 'bandana', 'Bandana', { hat: 'bandana' }),
  entry('Hats', 'visor', 'Sun visor', { hat: 'visor' }),
  entry('Hats', 'crown', 'Christmas cracker crown', { hat: 'paperCrown' }),
  entry('Hats', 'cone', 'Mad Monday cone', { hat: 'cone' }),
  entry('Hats', 'santa', 'Santa hat', { hat: 'santa' }),
  entry('Hats', 'melon', 'Watermelon helmet', { hat: 'melon' }),
  entry('Hats', 'headphones', 'Big headphones', { hat: 'headphones' }),
  entry('Glasses', 'round', 'Gold rounds', { glasses: 'round' }),
  entry('Glasses', 'square', 'Thick frames', { glasses: 'square' }),
  entry('Glasses', 'aviators', 'Aviators', { glasses: 'aviators' }),
  entry('Glasses', 'servo', 'Servo wraparounds', { glasses: 'servo' }),
  entry('Glasses', 'three-d', '3D glasses', { glasses: 'threeD' }),
  entry('Glasses', 'hearts', 'Heart sunnies', { glasses: 'hearts' }),
  entry('Glasses', 'goggles', 'Sports goggles', { glasses: 'goggles' }),
  entry('Glasses', 'patch', 'Eye patch', { glasses: 'patch' }),
  entry('Piercings', 'stud', 'Gold stud', { piercings: ['stud'] }),
  entry('Piercings', 'diamond', 'Big diamond', { piercings: ['diamond'] }),
  entry('Piercings', 'hoop', 'Gold hoop', { piercings: ['hoop'] }),
  entry('Piercings', 'double', 'Two rings', { piercings: ['double'] }),
  entry('Piercings', 'cross', 'Dangly cross', { piercings: ['cross'] }),
  entry('Piercings', 'tunnel', 'Ear tunnel', { piercings: ['tunnel'] }),
  entry('Piercings', 'nose', 'Nose stud', { piercings: ['nose'] }),
  entry('Piercings', 'septum', 'Bull ring', { piercings: ['septum'] }),
  entry('Piercings', 'brow', 'Eyebrow bar', { piercings: ['brow'] }),
  entry('Piercings', 'lip', 'Lip stud', { piercings: ['lip'] }),
  entry('Face paint', 'eye-black', 'Eye black', { paint: 'eyeBlack' }),
  entry('Face paint', 'zinc', 'White zinc', { paint: 'zinc' }),
  entry('Face paint', 'pink-zinc', 'Pink zinc', { paint: 'zinc', paintColour: 0xff6fb1 }),
  entry('Face paint', 'stripes', 'Club stripes', { paint: 'stripes' }),
  entry('Face paint', 'halves', 'Club halves', { paint: 'halves' }),
  entry('Face paint', 'bandit', 'Bandit mask', { paint: 'bandit' }),
  entry('Face paint', 'star', 'Star eye', { paint: 'star' }),
  entry('Face paint', 'tiger', 'Fete tiger', { paint: 'tiger' }),
  entry('Face paint', 'skull', 'Skull', { paint: 'skull' }),
  entry('Face paint', 'whiskers', 'Cat whiskers', { paint: 'whiskers' }),
  entry('Hair', 'spikes', 'Spikes', { hair: 'spikes' }),
  entry('Hair', 'bowl', 'Bowl cut', { hair: 'bowl' }),
  entry('Hair', 'skullet', 'Skullet', { hair: 'skullet' }),
  entry('Hair', 'bolt', 'Shaved bolt', { hair: 'bolt' }),
  entry('Hair', 'tips', 'Frosted tips', { hair: 'tips' }),
  entry('Hair', 'pink', 'Dyed pink', {}, 0xe85a9b),
  entry('Hair', 'blue', 'Dyed blue', {}, 0x3b78d8),
  entry('Hair', 'green', 'Dyed green', {}, 0x55a844),
  entry('Beards', 'chinstrap', 'Chinstrap', { whiskers: 'chinstrap' }),
  entry('Beards', 'soul', 'Soul patch', { whiskers: 'soulPatch' }),
  entry('Beards', 'bushy', 'Bushranger', { whiskers: 'bushy' }),
  entry('Beards', 'dyed', 'Dyed bushranger', { whiskers: 'bushy', whiskerColour: 0x3b78d8 }),
  entry('Eyes', 'odd', 'Odd eyes', { eyes: 'odd' }),
  entry('Eyes', 'shiner', 'Black eye', { eyes: 'shiner' }),
  entry('Eyes', 'liner', 'Eyeliner', { eyes: 'liner' }),
  entry('Eyes', 'wink', 'Permanent wink', { eyes: 'wink' }),
];

/** Put one or more entries on a player. A later entry replaces the same slot; piercings add up. */
export function wear(look: ChibiLook, entries: readonly LookEntry[]): ChibiLook {
  let out = look;
  for (const { flair, hair } of entries) {
    const piercings = [...out.flair?.piercings ?? [], ...flair.piercings ?? []];
    out = { ...out, ...(hair === undefined ? {} : { hair }), flair: { ...out.flair, ...flair, ...(piercings.length ? { piercings } : {}) } };
    // A trial beard replaces his own.
    if (flair.whiskers) {
      const { facialHair: _hair, whiskers: _shape, ...rest } = out;
      out = { ...rest, beard: false };
    }
  }
  return out;
}

/** One loud thing at most. A cap, band or beard he already has rules some of them out. */
function suits(look: ChibiLook, { group, flair, hair }: LookEntry) {
  const covered = look.head === 'headgear' || !!look.headwear;
  if (group === 'Hats' || group === 'Hair') return !covered && !(look.head === 'bald' && (hair !== undefined || flair.hair));
  if (group === 'Piercings') return look.head !== 'headgear';
  return group !== 'Beards' || !look.beard && !look.facialHair;
}

/**
 * A sample only, for judging how many is too many: `share` of players (0–1) wear something from `from`.
 * The same key gives the same answer, and a bigger share only adds players.
 */
export function sampleEntries(key: string, look: ChibiLook, share: number, from: readonly LookEntry[] = LOOKBOOK): LookEntry[] {
  const roll = (salt: string) => {
    let h = hashString(`${key}/${salt}`);
    h = Math.imul(h ^ h >>> 15, 0x2c1b3c6d);
    h = Math.imul(h ^ h >>> 12, 0x297a2d39);
    return (h ^ h >>> 15) >>> 0;
  };
  if (roll('flair') % 1000 >= share * 1000) return [];
  const open = from.filter(e => suits(look, e));
  // Choose the kind first, or the longest list would win most of the time.
  const groups = [...new Set(open.map(e => e.group))];
  if (!groups.length) return [];
  const group = groups[roll('group') % groups.length]!;
  const options = open.filter(e => e.group === group);
  const picked = [options[roll('entry') % options.length]!];
  const ears = open.filter(e => e.group === 'Piercings');
  if (group !== 'Piercings' && ears.length && roll('extra') % 4 === 0) picked.push(ears[roll('ear') % ears.length]!);
  return picked;
}

/** The art lab's contact sheet. */
export function showLookbook(table: HTMLElement, look: ChibiLook, kit: Kit, texture: (pixels: PixelBuffer) => HTMLCanvasElement) {
  if (table.childElementCount) return;
  for (const one of LOOKBOOK) {
    const item = document.createElement('figure');
    const label = document.createElement('figcaption');
    label.textContent = one.name;
    item.append(texture(drawBust(wear(look, [one]), kit, look.restingMouth ?? 'smile')), label);
    table.append(item);
  }
}
