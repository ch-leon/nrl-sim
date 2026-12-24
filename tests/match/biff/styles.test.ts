// The shape of the win-rate table in docs/specs/BAK-208-tuning.md §22 (#1803), on scripted coaches.
import { expect, test } from 'vitest';
import { playFight, STYLES, type Style } from '../../../scripts/lib/biffStyles';
import { appearanceFor } from '../../../src/art/prototype/player';
import { profile, tellFor } from '../../../src/match/biff/fight';

const builds = ['lean', 'stocky', 'athletic'] as const;
const men = (skill?: number) => builds.map((build) => profile(build, { ...appearanceFor('biff'), build }, skill));

function wins(style: Style, skill: number): number {
  let won = 0, seed = 1;
  for (const mine of men()) for (const rival of men(skill)) {
    for (let i = 0; i < 60; i++) if (playFight(style, mine, rival, seed++ * 7919) === 'win') won++;
  }
  return won / 540;
}

test('every way of playing wins less against a better rival, and reading him stays the best', () => {
  const [easy, middle, hard] = [0, .5, 1].map((skill) => Object.fromEntries(STYLES.map((s) => [s, wins(s, skill)])) as Record<Style, number>);
  for (const style of STYLES) {
    expect(easy![style], style).toBeGreaterThan(middle![style]);
    expect(middle![style], style).toBeGreaterThan(hard![style]);
  }
  for (const table of [easy!, middle!, hard!]) expect(table.read).toBe(Math.max(...Object.values(table)));
  expect(hard!.read).toBeLessThan(.82); // not close to automatic
  expect(easy!.learner).toBeGreaterThan(.6); // a fair go for a first-time coach
});

test('the call above his head stays up long enough to see, even on the quickest man', () => {
  const quick = profile('Half', { ...appearanceFor('half'), build: 'lean' }, 1);
  expect(.145 / quick.speed + tellFor(quick, 'jab')).toBeGreaterThan(.28);
  expect(.32 / quick.speed + tellFor(quick, 'heavy')).toBeGreaterThan(.45);
});
