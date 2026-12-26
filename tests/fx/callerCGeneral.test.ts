import { FIELD_LENGTH } from '../../src/match/core/field';
import { SET_TACKLES } from '../../src/config';
import { expect, it } from 'vitest';
import { CallerCGeneral, awardCaption, callerRoutine, takesLead, oneToBeat } from '../../src/fx/callerCGeneral';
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
  expect(call('scrum', 'forward-pass')).toBe('forward');
  expect([call('kick', 'chip'), call('gamble'), call('tackle'), call('unknown')])
    .toEqual(Array(4).fill(undefined));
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
  expect(trial.choose(scrum, second, undefined, 'cheeky')).toEqual({ scrumJoke: expect.any(String) });
});

it('uses seed and tick, rebuilding the same decisions on a silent seek', () => {
  const select = (seed: number, tick: number) => {
    const trial = new CallerCGeneral(seed, 2.5);
    return [trial.choose(scrum, { ...early, tick }), trial.choose('try', early, paid)];
  };
  const samples = Array.from({ length: 40 }, (_, i) => select(i, 10));
  expect(samples).toContainEqual([{ scrumJoke: expect.any(String) }, undefined]);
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
    expect(trial.choose(scrum, early, undefined, 'cheeky')).toEqual({ scrumJoke: expect.any(String) });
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

it('counts two completed tackles once per half after the opening 30 seconds', () => {
  const trial = new CallerCGeneral(4, 2.5);
  const snap = { ...frame(), phase: { kind: 'ruck', since: 200 }, ball: {} } as Snapshot;
  snap.clock!.seconds = 29;
  expect(trial.action(snap, 2)).toBeUndefined();
  snap.clock!.seconds = 31;
  expect(trial.action({ ...snap, tick: 201 }, 2)).toBeUndefined();
  expect(trial.action(snap, 2)).toBe('caller:two');
  expect(trial.action(snap, 2)).toBeUndefined();
  snap.clock!.half = 2;
  expect(trial.action(snap, 2)).toBe('caller:two');
});

it.each(['home', 'away'] as const)('calls twenty out at the right end for %s and gives the last tackle priority', attacking => {
  const trial = new CallerCGeneral(4, 2.5);
  const snap = { ...frame(), attacking, phase: { kind: 'ruck', since: 200 },
    ball: { x: attacking === 'home' ? FIELD_LENGTH - 20 : 20 } } as Snapshot;
  const wrong = { ...snap, ball: { ...snap.ball, x: FIELD_LENGTH - snap.ball.x } };
  expect(trial.action(wrong, 1)).toBeUndefined();
  expect(trial.action(snap, SET_TACKLES - 1)).toBe('caller:last');
  expect(trial.action(snap, 1)).toBe('caller:twenty');
  expect(trial.action(snap, 1)).toBeUndefined();
  snap.clock!.half = 2;
  wrong.clock!.half = 2;
  expect(trial.action(snap, 1)).toBeUndefined();
  expect(trial.action(wrong, 1)).toBe('caller:twenty');
});

it('checks goal-side cover on a clean break, excluding empty and binned slots', () => {
  const event = { side: 'home', slot: 2 } as const;
  const runner = { side: 'home', slot: 2, x: 48 };
  const back = { side: 'away', slot: 0, x: 72 };
  const snap = { ...frame(), players: [runner, back, { ...back, binned: true }, { ...back, absent: true }] } as Snapshot;
  expect(oneToBeat(event, snap)).toBe(true);
  expect(oneToBeat({ ...event, slot: 3 }, snap)).toBe(false);
  snap.players.push({ ...snap.players[1]!, slot: 3 });
  expect(oneToBeat(event, snap)).toBe(false);
  snap.clock!.half = 2;
  expect(oneToBeat(event, snap)).toBe(false);
  snap.players[1]!.x = 25;
  expect(oneToBeat(event, snap)).toBe(true);
});

it('rotates brief scrum captions while keeping the same seed repeatable', () => {
  const variants = () => Array.from({ length: 50 }, (_, seed) =>
    new CallerCGeneral(seed, 2.5).choose(scrum, early, undefined, 'cheeky')?.scrumJoke);
  expect(variants()).toEqual(variants());
  expect(new Set(variants()).size).toBe(3);
});

it.each(['home', 'away'] as const)('uses the actual award, not a possession flip, for a %s coach', coach => {
  const other = coach === 'home' ? 'away' : 'home';
  expect(awardCaption('scrum:knock-on', coach, coach)).toBe('Knock-on · Your feed');
  expect(awardCaption('scrum:forward-pass', other, coach)).toBe('Forward pass · Their feed');
  expect(awardCaption('strip', other, coach)).toBe('One-on-one strip · Their ball');
  expect(awardCaption('handover', other, coach)).toBe('Held on the last · Your ball');
  expect(awardCaption('penalty:offside', coach, coach)).toBe('Offside · Penalty to them');
  expect(awardCaption('penalty:high', other, coach)).toBe('High tackle · Penalty to you');
  expect(awardCaption('penalty:recalled', other, coach)).toBe('No advantage · Penalty to you');
  expect(awardCaption('penalty:scuffle', other, coach)).toBe('Scuffle · Penalty to you');
  expect(awardCaption('penalty', undefined, coach)).toBeUndefined();
  expect(awardCaption('penalty', coach, undefined)).toBeUndefined();
  for (const key of ['advantage', 'advantage:handling', 'error:knock-on', 'penalty-choice:tap', 'penalty-goal:good']) {
    expect(awardCaption(key, coach, coach)).toBeUndefined();
    expect(callerRoutine(key)).toBeUndefined();
  }
});

it.each(['knock-on', 'forward-pass'])('remembers a %s through advantage without predicting a scrum', cause => {
  const trial = new CallerCGeneral(8, 2.5);
  const key = (kind: string, detail: string, side: Side = 'away') => {
    const e = { kind, detail, side, tick: 4, text: '' };
    return trial.eventKey(e, lineKey(e, false));
  };
  const reason = cause === 'knock-on' ? 'Knock-on' : 'Forward pass';
  const clip = cause === 'knock-on' ? 'knock-play-on' : 'forward-play-on';
  expect(callerRoutine(key('advantage', cause))).toBeUndefined();
  const zero = key('advantage-over', 'tackle-zero');
  expect(callerRoutine(zero)).toBe(clip);
  expect(awardCaption(zero, 'away', 'home')).toBe(reason + ' · Their ball · Tackle zero');
  expect(callerRoutine(key('advantage-over', 'tackle-zero'))).toBeUndefined();
  const played = key('advantage-over', cause);
  expect(callerRoutine(played)).toBe(clip);
  expect(awardCaption(played, 'away', 'away')).toBe(reason + ' · Your ball · Play on');
  for (const interruption of ['scrum', 'penalty', 'half-time']) {
    key('advantage', cause);
    key(interruption, cause);
    expect(callerRoutine(key('advantage-over', 'tackle-zero'))).toBeUndefined();
  }
  key('advantage', cause);
  expect(callerRoutine(key('advantage-over', 'tackle-zero', 'home'))).toBeUndefined();
  expect(callerRoutine(key('advantage-over', ''))).toBeUndefined();
});
