// tests/match/league/boost.test.ts — a starter's own boost (the twins, #1890).
import { describe, expect, it } from 'vitest';
import { STAT_MAX } from '../../../src/config';
import { shownStats } from '../../../src/data/player';
import { boostSheets } from '../../../src/match/league/boost';
import { runMatch } from '../../../src/match/league/match';
import { spreadSheets } from '../../../src/match/league/spread';
import { scenarioSides } from '../../../src/match/balance/measure';
import type { TeamSheet } from '../../../src/sim/events';

const { home, away } = scenarioSides({ rating: 60 }, { rating: 60 }, 1);
const twins = (points: number): TeamSheet => ({ ...home, roster: home.roster!.map(e => (e.position === 'winger' ? { ...e, boost: points } : e)) });

describe('a starter’s boost', () => {
  it('lands whole on his four shown stats and takes nothing from the other seven', () => {
    const [plain] = spreadSheets(home, away);
    const [h, a] = boostSheets(...spreadSheets(twins(6), away));
    expect(a).toEqual(spreadSheets(home, away)[1]);
    for (const [i, e] of h.roster!.entries()) {
      for (const key of ['speed', 'strength', 'stamina', 'handling', 'kicking', 'footyIQ'] as const) {
        const gain = e.position === 'winger' && shownStats(e.position).includes(key) ? 6 : 0;
        expect(e.stats![key]).toBeCloseTo(plain.roster![i]!.stats![key] + gain, 9);
      }
    }
  });

  it('stops at the top of the bar', () => {
    const [h] = boostSheets(twins(90), away);
    const winger = h.roster!.find(e => e.position === 'winger')!;
    for (const key of shownStats('winger')) expect(winger.stats![key]).toBe(STAT_MAX);
  });

  it('leaves a match without one exactly as it was, and changes a match with one', () => {
    expect(boostSheets(home, away)).toEqual([home, away]);
    const events = (sheet: TeamSheet) => JSON.stringify(runMatch(sheet, away, { seed: 7 }).events);
    expect(events(twins(0))).toBe(events(home));
    expect(events(twins(30))).not.toBe(events(home));
  });
});
