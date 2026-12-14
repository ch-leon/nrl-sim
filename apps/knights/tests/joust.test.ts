import { describe, expect, it } from 'vitest';
import { makeRng } from '../../../src/utils/rng';
import {
  advance, call, chances, choose, CLOSE, END, fixtureSeed, HITS, ledger, next, OPEN, start,
  type Call, type Choice,
} from '../domain/game';

const defaultChoice: Choice = { hero: 'torra', errand: 'deliver', plan: 'even' };
const backfire = 1531669;

function enter(seed: number, choice = defaultChoice) {
  return next(next(choose(next(start(seed)), choice)));
}

describe('Three indexed passes', () => {
  it('fixes the demo rolls and timeline independently of frame rate', () => {
    expect([HITS, OPEN, CLOSE, END]).toEqual([[5600, 20600, 32600], 9000, 15000, 39000]);
    function rolls(seed: number) {
      const rng = makeRng(seed);
      return Array.from({ length: 3 }, () => rng.int(1, 100));
    }
    expect(rolls(fixtureSeed())).toEqual([34, 61, 69]);
    expect(rolls(backfire)).toEqual([73, 50, 49]);
  });

  it.each([
    ['torra', 'deliver', 'even', null, [55, 45, 55]],
    ['cael', 'deliver', 'even', null, [45, 55, 50]],
    ['torra', 'stay', 'early', null, [65, 50, 55]],
    ['cael', 'stay', 'late', null, [45, 60, 60]],
    ['torra', 'deliver', 'late', 'shine', [50, 55, 55]],
    ['cael', 'stay', 'early', 'save', [55, 55, 60]],
  ] as const)('%s + %s + %s + %s modifies each pass once', (hero, errand, plan, move, expected) => {
    expect(chances({ hero, errand, plan }, move)).toEqual(expected);
  });

  it('scores ties as wins on the inclusive 1–100 scale and adds no extra draws', () => {
    expect(advance(enter(1183285), END).wins).toEqual([true, true, true]); // 55, 45, 55
    expect(advance(enter(1081844), END).wins).toEqual([false, false, false]); // 56, 46, 56
    expect(advance(enter(140499), END).wins).toEqual([true, false, true]); // 1, 100, 55
  });

  it('scores only hits due, skips no hit on a long frame and leaves earlier states alone', () => {
    const live = enter(fixtureSeed());
    expect(advance(live, 0)).toBe(live);
    const before = advance(live, 5599);
    const first = advance(before, 5600);
    const third = advance(first, 32600);
    expect(before.wins).toEqual([]);
    expect(first.wins).toEqual([true]);
    expect(advance(first, 20599).wins).toEqual([true]);
    expect(advance(first, 20600).wins).toEqual([true, false]);
    expect(advance(first, 32599).wins).toEqual([true, false]);
    expect(third).toMatchObject({ revision: live.revision + 3, stage: 'live', wins: [true, false, false] });
    expect(advance(third, 38999).stage).toBe('live');
    const result = advance(third, END);
    expect(result).toEqual({ ...third, stage: 'result', elapsed: END, revision: third.revision + 1 });
    expect(() => advance(result, END)).toThrow();
    expect(() => advance(start(1), 0)).toThrow();
    for (const elapsed of [5599, END + 1, 6500.5, NaN, Infinity]) {
      expect(() => advance(first, elapsed)).toThrow();
    }
  });

  it('accepts at most one call between passes within the exact half-open window', () => {
    const live = enter(fixtureSeed());
    for (const time of [OPEN - 1, CLOSE, END]) expect(() => call(advance(live, time), 'shine')).toThrow();
    for (const time of [OPEN, CLOSE - 1]) {
      const window = advance(live, time);
      const called = call(window, 'shine');
      expect(called).toEqual({ ...window, revision: window.revision + 1, call: 'shine', callAt: time });
      expect(() => call(called, 'save')).toThrow();
      expect(() => call(window, 'bad' as Call)).toThrow();
      expect(window.call).toBeNull();
    }
  });

  it('can earn the cup or lose it by saving energy without rerolling pass one', () => {
    const choice: Choice = { ...defaultChoice, errand: 'stay' };
    for (const [seed, without, withSave] of [
      [fixtureSeed(), [true, false, false], [true, false, true]],
      [backfire, [false, true, true], [false, false, true]],
    ] as const) {
      const turn = advance(enter(seed, choice), OPEN);
      expect(advance(turn, END).wins).toEqual(without);
      expect(advance(call(turn, 'save'), END).wins).toEqual(withSave);
    }
  });

  it('gives the same results when watched, fast-forwarded, or left unattended', () => {
    for (const hero of ['torra', 'cael'] as const) {
      for (const errand of ['deliver', 'stay'] as const) {
        for (const plan of ['early', 'even', 'late'] as const) {
          for (const move of [null, 'shine', 'save'] as const) {
            const live = enter(backfire, { hero, errand, plan });
            let watched = live;
            for (const time of [4500, 5600, OPEN, CLOSE, 20200, 20600, 26300, 32600, 38000, END]) {
              watched = advance(watched, time);
              if (move && time === OPEN) watched = call(watched, move);
            }
            const skipped = advance(move ? call(advance(live, OPEN), move) : live, END);
            expect(watched).toEqual({ ...skipped, revision: watched.revision });
            expect(ledger(watched)).toEqual(ledger(skipped));
          }
        }
      }
    }
  });
});

describe('The purse', () => {
  it.each([
    [1081844, 0, 0, 0, 9],
    [1084284, 1, 3, 0, 12],
    [140499, 2, 6, 3, 18],
    [1183285, 3, 9, 3, 21],
  ])('settles seed %i only once across the result, winter and spring', (seed, stars, prize, bonus, balance) => {
    const threeHits = advance(enter(seed), HITS[2]);
    expect(ledger(threeHits)).toMatchObject({ stars, prize: 0, bonus: 0, delivery: 0, balance: 4 });
    const result = advance(threeHits, END);
    const winter = next(result);
    const spring = next(winter);
    expect([result.stage, winter.stage, spring.stage]).toEqual(['result', 'winter', 'spring']);
    for (const game of [result, winter, spring]) {
      expect(ledger(game)).toEqual({ stars, prize, bonus, balance, entry: 4, stable: 4, delivery: 5 });
    }
    expect(() => next(spring)).toThrow();
  });
});
