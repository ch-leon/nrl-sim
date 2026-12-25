// What won it's set plays (#1820): the try or line break each one led to, off the sim's own events. A read: no dice.
import { describe, expect, it } from 'vitest';
import type { SimEvent } from '../../../src/match/core/snapshot';
import { sideSheet } from '../../../src/match/balance/measure';
import { runMatch } from '../../../src/match/league/match';
import { WhatWonTally } from '../../../src/match/league/whatWon';

const ev = (kind: string, rest: Partial<SimEvent> = {}): SimEvent => ({ tick: 1, kind, text: '', side: 'home', slot: 3, player: 'H centre 3', ...rest });

describe('set plays (#1820)', () => {
  const full = { home: { ...sideSheet('H', { rating: 60 }), plays: ['cut-out-winger' as const, 'kick-pass' as const] }, away: sideSheet('A', { rating: 60 }) };
  const run = (...events: SimEvent[]) => {
    const t = new WhatWonTally(full);
    for (const e of events) t.note(e);
    return t.result()?.plays;
  };
  const cutOut = ev('set-play', { detail: 'cut-out-winger' }), off = ev('play-comes-off', { detail: 'cut-out-winger' });
  const stop = ev('tackle', { side: 'away' });
  it('credits the try or line break made off a play, and counts every run of it', () => {
    expect(run(cutOut, off, ev('line-break', { player: 'H winger 2' }), ev('try', { player: 'H winger 2' }), cutOut, off, stop, cutOut, ev('play-breaks-down', { detail: 'cut-out-winger' }), stop))
      .toMatchObject([{ side: 'home', play: 'cut-out-winger', launched: 3, cameOff: 2, tries: 1, breaks: 1, player: 'H winger 2' }]);
  });
  it('credits nothing after the tackle, for a play that did nothing, or for one the side did not bring', () => {
    expect(run(cutOut, off, stop, ev('line-break'), ev('try'))).toBeUndefined();
    expect(run(cutOut, ev('play-falls-apart', { detail: 'cut-out-winger' }), ev('try'))).toBeUndefined();
    expect(run(ev('set-play', { detail: 'tap-rambo' }), ev('try'))).toBeUndefined();
    expect(run(cutOut, ev('kick'), ev('try'))).toBeUndefined();
  });
  it('tallies real matches without touching the result, and only plays that led to something', () => {
    const plays = [1, 2, 3, 4, 5, 6].flatMap((seed) => {
      const { whatWon, ...result } = runMatch(full.home, full.away, { seed, includeWhatWon: true });
      expect(result).toEqual(runMatch(full.home, full.away, { seed }));
      for (const p of whatWon?.plays ?? []) {
        expect(p.tries + p.breaks).toBeGreaterThan(0);
        expect(p.cameOff).toBeLessThanOrEqual(p.launched);
        expect(p.side).toBe('home');
      }
      return whatWon?.plays ?? [];
    });
    expect(plays.length).toBeGreaterThan(0);
  }, 30_000);
  it('takes back a line break the referee called back', () => {
    expect(run(cutOut, off, { ...ev('line-break', { player: 'H winger 2' }), tick: 9 }, { ...ev('penalty', { side: 'away', calledBackFrom: 5 }), tick: 12 })).toBeUndefined();
  });
  it('follows a kick-pass through its own kick', () => {
    expect(run(ev('set-play', { detail: 'kick-pass' }), ev('kick'), ev('play-comes-off', { detail: 'kick-pass' }), ev('regather'), ev('try')))
      .toMatchObject([{ play: 'kick-pass', cameOff: 1, tries: 1 }]);
  });
});
