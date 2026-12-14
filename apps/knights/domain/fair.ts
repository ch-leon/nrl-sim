export type Champion = 'torra' | 'cael';
export type Errand = 'deliver' | 'stay';
export type Plan = 'early' | 'even' | 'late';
export type Call = 'shine' | 'save';
export type Hue = 'teal' | 'ruby' | 'azure';

export interface Choice {
  hero: Champion;
  errand: Errand;
  plan: Plan;
}

export interface Game extends Choice {
  seed: number;
  readonly generation: number; // house identity within the slot, independent of the draw seed
  revision: number;
  color: Hue;
  name: string;
  stage: 'gate' | 'courier' | 'entry' | 'live' | 'result' | 'winter' | 'spring';
  elapsed: number;
  call: Call | null;
  callAt: number | null;
  wins: boolean[];
}

export function start(seed: number): Game {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw new Error('Invalid seed');
  return {
    seed, generation: 1, revision: 0, name: 'Lastlight', color: 'teal', stage: 'gate',
    hero: 'torra', errand: 'deliver', plan: 'even',
    elapsed: 0, call: null, callAt: null, wins: [],
  };
}

export function house(g: Game, name: string, color: Hue): Game {
  if (g.stage !== 'gate') throw new Error('House already founded');
  if (typeof name !== 'string' || !/^[\p{L}\p{N} '-]{1,16}$/u.test(name)
    || name.trim() !== name || name.includes('  ')) throw new Error('Invalid house name');
  if (!['teal', 'ruby', 'azure'].includes(color)) throw new Error('Invalid house colour');
  if (g.name === name && g.color === color) return g;
  return { ...g, name, color, revision: g.revision + 1 };
}

export function checkChoice({ hero, errand, plan }: Choice): void {
  if (!['torra', 'cael'].includes(hero) || !['deliver', 'stay'].includes(errand)
    || !['early', 'even', 'late'].includes(plan)) throw new Error('Invalid entry');
}

export function choose(g: Game, choice: Choice): Game {
  if (g.stage !== 'courier' && g.stage !== 'entry') throw new Error('Cannot edit this entry');
  checkChoice(choice);
  const { hero, errand, plan } = choice;
  if (g.hero === hero && g.errand === errand && g.plan === plan) return g;
  return { ...g, hero, errand, plan, revision: g.revision + 1 };
}

export function next(g: Game): Game {
  const forward: Partial<Record<Game['stage'], Game['stage']>> = {
    gate: 'courier', courier: 'entry', entry: 'live', result: 'winter', winter: 'spring',
  };
  const stage = forward[g.stage];
  if (!stage) throw new Error('Cannot continue from this stage');
  return { ...g, stage, revision: g.revision + 1 };
}

export function back(g: Game): Game {
  if (g.stage !== 'courier' && g.stage !== 'entry') throw new Error('Cannot go back');
  return { ...g, stage: g.stage === 'courier' ? 'gate' : 'courier', revision: g.revision + 1 };
}

// Only the selection is saved. Mount, teacher, lesson and next invitation are consequences.
export function roster(choice: Choice) {
  checkChoice(choice);
  const spare: Champion = choice.hero === 'torra' ? 'cael' : 'torra';
  return choice.errand === 'deliver'
    ? { spare, mount: 'Pudding', lesson: null, invitation: 'Blossom Run' } as const
    : { spare, mount: 'Bramble', lesson: spare === 'torra' ? 'Comet' : 'Bloom', invitation: 'Squires’ Cup' } as const;
}
