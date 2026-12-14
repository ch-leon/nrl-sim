import { makeRng } from '../../../src/utils/rng';
import { checkChoice, type Call, type Champion, type Choice, type Game, type Plan } from '../domain/fair';

export const HITS = [5600, 20600, 32600] as const;
export const OPEN = 9000;
export const CLOSE = 15000;
export const END = 39000;

type Passes = [number, number, number];
const base: Record<Champion, Passes> = { torra: [55, 45, 55], cael: [45, 55, 50] };
const plans: Record<Plan, Passes> = { early: [5, 0, -5], even: [0, 0, 0], late: [-5, 0, 5] };
const calls: Record<Call, Passes> = { shine: [0, 10, -5], save: [0, -5, 10] };

export function fixtureSeed(): number {
  return 1084284; // 34, 61, 69
}

function checkMove(move: Call): void {
  if (move !== 'shine' && move !== 'save') throw new Error('Invalid call');
}

export function chances(choice: Choice, move: Call | null = null): Passes {
  checkChoice(choice);
  if (move !== null) checkMove(move);
  const mount = choice.errand === 'stay' ? 5 : 0;
  const at = (i: number) => base[choice.hero][i] + mount + plans[choice.plan][i] + (move ? calls[move][i] : 0);
  return [at(0), at(1), at(2)];
}

export function call(g: Game, move: Call): Game {
  checkMove(move);
  if (g.stage !== 'live' || g.elapsed < OPEN || g.elapsed >= CLOSE || g.call !== null) {
    throw new Error('No call available');
  }
  return { ...g, call: move, callAt: g.elapsed, revision: g.revision + 1 };
}

export function advance(g: Game, elapsed: number): Game {
  if (g.stage !== 'live' || !Number.isInteger(elapsed) || elapsed < g.elapsed || elapsed > END) {
    throw new Error('Invalid joust time');
  }
  if (elapsed === g.elapsed) return g;

  // The nth pass always uses the nth d100 from the original seed. A call cannot affect pass one.
  // Rebuild the short prefix only when a hit falls due, even if one frame spans several hits.
  let wins = g.wins;
  if (wins.length < HITS.length && elapsed >= HITS[wins.length]) {
    const rng = makeRng(g.seed);
    const odds = chances(g, g.call);
    wins = HITS.filter(time => time <= elapsed).map((_, i) => rng.int(1, 100) <= odds[i]);
  }
  return { ...g, elapsed, wins, stage: elapsed === END ? 'result' : 'live', revision: g.revision + 1 };
}
