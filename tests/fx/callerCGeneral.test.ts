import { SET_TACKLES } from '../../src/config';
import { expect, it } from 'vitest';
import { CallerCGeneral, callerRoutine, takesLead } from '../../src/fx/callerCGeneral';
import type { Side, SimEvent, Snapshot } from '../../src/match/core/snapshot';
import { lineKey } from '../../src/match/view/commentary';

function frame(half = 1, minute = .5, margin = 0, events: SimEvent[] = []) {
  return {
    tick: 200, events, score: { home: margin, away: 0 },
    clock: { half, minute, seconds: 30, finished: false, siren: false },
  };
}
const scrum = 'scrum:knock-on';
const paid = { payoff: true };
const early = frame();
const second = frame(2, 3, 7);

it.each(['home', 'away'] as const)('uses the live keys without any %s player identity or career data', (side: Side) => {
  const call = (kind: string, detail: string = '') =>
    callerRoutine(lineKey({ kind, detail, side, tick: 10, text: '' }, false));
  expect(call('kick', 'bomb')).toBe('bomb');
  expect(call('intercept')).toBe('intercept');
  expect(call('held-up')).toBe('held');
  expect([call('error', 'knock-on'), call('scrum', 'knock-on')].filter(Boolean)).toEqual(['scrum']);
  expect([call('kick', 'chip'), call('gamble'), call('tackle'), call('scrum', 'forward-pass'), call('unknown')])
    .toEqual(Array(5).fill(undefined));
});

it('allows comparison of a single scrum without changing the seed and never repeats the joke', () => {
  const trial = new CallerCGeneral(8, 2.5);
  expect(trial.choose(scrum, early, undefined, 'straight')).toBeUndefined();
  const cheeky = trial.choose(scrum, early, undefined, 'cheeky');
  expect(callerRoutine(scrum, cheeky)).toBe('scrum-joke');
  expect(trial.choose(scrum, early, undefined, 'cheeky')).toBeUndefined();
  expect(trial.choose('try', early, paid)).toBeUndefined();
  expect(trial.choose(scrum, second, undefined, 'cheeky')).toBeUndefined();
  expect(trial.choose('try:bonus', second, paid)).toEqual(paid);
});

it('shares the half allowance with the coach, but never spends it on a milestone', () => {
  const trial = new CallerCGeneral(4, 2.5);
  const milestone = { milestone: 'hat' } as const;
  expect(trial.choose('try', early, milestone)).toBe(milestone);
  expect(trial.choose('try', early, paid)).toEqual(paid);
  expect(trial.choose(scrum, early, undefined, 'cheeky')).toBeUndefined();
  expect(trial.choose('try', second, paid)).toBeUndefined();
  expect(trial.choose(scrum, second, undefined, 'cheeky')).toEqual({ scrumJoke: true });
});

it('uses seed and tick, rebuilding the same decisions on a silent seek', () => {
  const select = (seed: number, tick: number) => {
    const trial = new CallerCGeneral(seed, 2.5);
    return [trial.choose(scrum, { ...early, tick }), trial.choose('try', early, paid)];
  };
  const samples = Array.from({ length: 40 }, (_, i) => select(i, 10));
  expect(samples).toContainEqual([{ scrumJoke: true }, undefined]);
  expect(samples).toContainEqual([undefined, paid]);
  expect(Array.from({ length: 40 }, (_, i) => select(i, 10))).toEqual(samples);
  expect(Array.from({ length: 40 }, (_, i) => select(i, 11))).not.toEqual(samples);
});

it('stays straight with four minutes left and six in it, in golden point and at interruptions', () => {
  const interrupted = ['injury', 'penalty', 'sin-bin', 'scuffle', 'coach-call'].map(kind =>
    frame(1, .5, 0, [{ tick: 200, kind, text: '' }]));
  for (const picture of [frame(1, 1, 6), frame(2, 4, 0), frame(3, 5, 9), ...interrupted]) {
    const trial = new CallerCGeneral(8, 2.5);
    expect(trial.choose(scrum, picture, undefined, 'cheeky')).toBeUndefined();
    expect(trial.choose('try', picture, paid)).toBeUndefined();
    expect(trial.choose(scrum, early, undefined, 'cheeky')).toEqual({ scrumJoke: true });
  }
});

it('calls the last tackle at a new ruck and a short team pass only at launch, once each per half', () => {
  const general = new CallerCGeneral(10, 2.5);
  const snap = { ...early, phase: { kind: 'ruck', since: 200 }, ball: {} } as Snapshot;
  expect(general.action(snap, SET_TACKLES)).toBeUndefined();
  expect(general.action(snap, SET_TACKLES - 1)).toBe('caller:last');
  expect(general.action(snap, SET_TACKLES - 1)).toBeUndefined();
  const pass = { via: 'pass', startedTick: 200, from: { x: 0, y: 0 }, to: { x: 3, y: 2 },
    source: { player: { side: 'away' } }, receiver: { side: 'away' } };
  const offer = (changes = {}) => general.action({ ...snap, ball: { flight: { ...pass, ...changes } } } as Snapshot, 1);
  for (const change of [{ startedTick: 199 }, { receiver: { side: 'home' } }, { via: 'kick' },
    { source: undefined }, { to: { x: 3, y: 4 } }]) expect(offer(change)).toBeUndefined();
  expect(offer()).toBe('caller:short');
  expect(offer()).toBeUndefined();
  snap.clock!.half = 2;
  expect(offer()).toBe('caller:short');
});

it('only calls a lead change from a known non-opening score', () => {
  const before = { home: 6, away: 4 };
  expect(takesLead('away', before, { home: 6, away: 8 })).toBe(true);
  expect(takesLead('home', before, { home: 10, away: 4 })).toBe(false);
  expect(takesLead('home', { home: 0, away: 0 }, before)).toBe(false);
  expect(takesLead('home', { home: 2, away: 6 }, { home: 6, away: 6 })).toBe(false);
  expect(takesLead('away', undefined, before)).toBe(false);
});
