// How often each way of playing BIFF wins, against easier and tougher rivals (#1803).
//   npx vite-node scripts/biff-styles.ts [fights per cell, default 1800]
// The coaches are scripted (scripts/lib/biffStyles.ts), so read the gaps between rows and
// columns, not the exact numbers: real coaches will differ.
import { appearanceFor } from '../src/art/prototype/player';
import { profile, tellFor, type Move } from '../src/match/biff/fight';
import { readLabel, rivalSkill } from '../src/match/biff/fixture';
import { playFight, STYLES } from './lib/biffStyles';

const fights = Number(process.argv[2] ?? 1800);
const overalls = [38, 46, 55, 64, 72];
const builds = ['lean', 'stocky', 'athletic'] as const;
const men = (skill?: number) => builds.map((build) => profile(build, { ...appearanceFor('biff'), build }, skill));
const row = (cells: readonly unknown[]) => console.log(`| ${cells.join(' | ')} |`);

row(['Rival', ...overalls.map(readLabel)]);
row(['---', ...overalls.map(() => '---')]);
for (const style of STYLES) {
  row([style, ...overalls.map((overall) => {
    let wins = 0, seed = 1;
    const each = Math.ceil(fights / 9);
    for (const mine of men()) {
      for (const rival of men(rivalSkill(overall))) {
        for (let i = 0; i < each; i++) if (playFight(style, mine, rival, seed++ * 7919) === 'win') wins++;
      }
    }
    return `${Math.round(wins / (each * 9) * 100)}%`;
  })]);
}
const wind: Record<Move, number> = { jab: .145, heavy: .32, tug: .18 };
for (const kind of ['jab', 'heavy'] as const) {
  row([`${kind} call up`, ...overalls.map((overall) => {
    const times = men(rivalSkill(overall)).map((p) => wind[kind] / p.speed + tellFor(p, kind));
    return `${Math.min(...times).toFixed(2)}-${Math.max(...times).toFixed(2)} s`;
  })]);
}
