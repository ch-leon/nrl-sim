// tests/match/balance/setPlays.test.ts — the harness's set-play measures (#1813):
// every launch has one ending, the wide plays finish at least as often as they
// did when this was written, and a launch is compared with plays from its own spot.
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import type { Side, SimEvent } from '../../../src/match/core/snapshot';
import { FIELD_LENGTH } from '../../../src/match/core/field';
import { PLAY_LIST, type BasePlayId } from '../../../src/data/plays';
import { PLAY_ENDINGS } from '../../../src/match/league/plays';
import { measureCell } from '../../../src/match/balance/measure';
import { checkPlan, type Plan, type SideSpec } from '../../../src/match/balance/plan';
import { reportMarkdown } from '../../../src/match/balance/report';
import { SetPlayWatch } from '../../../src/match/balance/setPlays';
import type { TickView } from '../../../src/match/balance/watch';

const side = (plays: BasePlayId[], footyIQ = 60): SideSpec => ({ rating: 60, stats: { footyIQ }, tactics: { attack: 'expansive' }, ...(plays.length ? { plays } : {}) });
const measure = (home: SideSpec, away: SideSpec, seeds: number) =>
  measureCell({ variant: { name: 'baseline' }, scenario: { name: 'x', home, away, track: 'home', bothWays: true } }, seeds);

describe('how set plays end', () => {
  it('gives every launch one ending, for every play and both sides', () => {
    const ids = PLAY_LIST.map(p => p.id);
    const seen = { home: new Set<string>(), away: new Set<string>() };
    // Three plays a match, so each side works through the catalogue over the groups.
    for (let i = 0; i < ids.length; i += 2) {
      const three = [0, 1, 2].map(n => ids[(i + n) % ids.length]!);
      const cell = measure(side(three, 50), side([...three].reverse(), 70), 8);
      expect(cell.setPlays!.matches).toBe(16);
      for (const s of ['home', 'away'] as const) {
        for (const [id, row] of Object.entries(cell.setPlays![s])) {
          expect(PLAY_ENDINGS.reduce((n, how) => n + row[how], 0), `${s} ${id}`).toBe(row.launched);
          seen[s].add(id);
        }
      }
    }
    expect([...seen.home].sort()).toEqual([...ids].sort());
    expect([...seen.away].sort()).toEqual([...ids].sort());
  }, 180_000);

  // Every man at IQ 70 on the 60 m field. At engine revision 52 (#1814) these 40 matches gave 57%, 49% and
  // 57%, up from 21%, 10% and 8%. The floors leave room for the luck of 40 matches, so a change that only
  // reshuffles the seeds should pass.
  it.each<[BasePlayId, number]>([['cut-out-winger', 0.45], ['second-man', 0.37], ['block-shift', 0.4]])('%s finishes at least as often as it did', (id, floor) => {
    expect(FIELD_LENGTH).toBe(60);
    const row = measure(side([id], 70), side([], 70), 20).setPlays!.home[id]!;
    expect(row.launched).toBeGreaterThan(30);
    expect(row.cameOff / row.launched).toBeGreaterThanOrEqual(floor);
  }, 180_000);

  it('leaves the measure out of a match without plays', () => {
    expect(measure(side([]), side([]), 1).setPlays).toBeUndefined();
  }, 60_000);
});

describe('metres beside ordinary plays', () => {
  const ev = (kind: string, s: Side, detail?: string): SimEvent => ({ tick: 0, kind, text: '', side: s, ...(detail ? { detail } : {}) });
  /** One play by the side at the sim's `at` end, from `from` to `to` going right, ending in a tackle. */
  const run = (w: SetPlayWatch, at: Side, tackles: number, from: number, to: number, launch?: string, flip = false, end = 'tackle'): void => {
    const view = (phase: string, x: number): TickView => ({ phase, lastPlay: false, attacking: at, holder: at === 'home' ? 5 : 14, x: () => x });
    w.tick([], view('ruck', from), tackles, 1, flip);
    w.tick(launch ? [ev('set-play', at, launch)] : [], view('play', from), tackles, 1, flip);
    w.tick([ev(end, end === 'tackle' ? (at === 'home' ? 'away' : 'home') : at)], view(end === 'try' ? 'try' : 'tackle', to), tackles, 1, flip);
  };
  const tally = { launched: 2, cameOff: 1, brokeDown: 0, intercepted: 0, tackledFirst: 1, fellApart: 0 };

  it('weights ordinary plays by where the play ran from, on either orientation', () => {
    const w = new SetPlayWatch();
    run(w, 'home', 1, 32, 42, 'block-play');
    run(w, 'home', 1, 33, 37); // same 10 m, same tackle
    run(w, 'away', 1, 31, 37); // the other side's
    run(w, 'home', 2, 33, 60); // another tackle: not compared
    w.finish({ home: { 'block-play': { ...tally, launched: 1, tackledFirst: 0 } }, away: {} }, false);
    // Swapped ends: the written home side plays at the sim's away end.
    run(w, 'away', 2, 52, 60, 'block-play', true, 'try');
    run(w, 'away', 2, 52, 54, undefined, true);
    run(w, 'home', 2, 52, 52, undefined, true);
    w.finish({ home: {}, away: { 'block-play': { ...tally, launched: 1, cameOff: 0 } } }, true);
    const row = w.result().home['block-play']!;
    expect(row).toMatchObject({ ...tally, compared: 2, tries: { play: 0.5, own: 0, other: 0 } });
    expect(row.metres!.play.mean).toBe(9);
    expect(row.metres!.own.mean).toBe(3);
    expect(row.metres!.other.mean).toBe(3);
    expect(w.result().away).toEqual({});
  });

  it('keeps a play that ran where nothing else did out of the comparison', () => {
    const w = new SetPlayWatch();
    run(w, 'home', 1, 32, 42, 'block-play');
    w.finish({ home: { 'block-play': { ...tally, launched: 1, tackledFirst: 0 } }, away: {} }, false);
    expect(w.result().home['block-play']).toEqual({ ...tally, launched: 1, tackledFirst: 0, compared: 0 });
  });
});

it('the plays plan is sound, and the report has its table', () => {
  const plan: Plan = JSON.parse(readFileSync('balance/plans/plays.json', 'utf8'));
  expect(checkPlan(plan)).toEqual([]);
  const cell = measure(side(['cut-out-winger']), side([]), 2);
  const md = reportMarkdown({ plan, meta: {}, results: [cell] });
  expect(md).toContain('## Set plays');
  expect(md).toContain('| x | baseline | home | Cut-out to the winger |');
}, 60_000);
