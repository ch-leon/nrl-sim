import { describe, expect, it } from 'vitest';
import {
  advance, back, call, choose, END, fixtureSeed, house, KEY, ledger, next, OPEN, read, restart, start, write, type Game,
} from '../domain/game';

import { Slot } from './memory-slot';

const gate = house(start(fixtureSeed()), 'North', 'ruby');
const courier = choose(next(gate), { hero: 'torra', errand: 'stay', plan: 'even' });
const entry = next(courier);
const live = next(entry);
const turn = advance(live, OPEN);
const called = call(turn, 'save');
const result = advance(called, END);
const winter = next(result);
const spring = next(winter);

describe('Local fair slot', () => {
  it('round-trips each checkpoint in a single write, with no other keys touched', () => {
    const slot = new Slot();
    slot.data.set('existing-game', 'untouched');
    expect(KEY).toBe('knights-tourney.v1.slot.1');
    expect(read(slot)).toBeNull();
    let prev: Game | null = null;
    const steps = [gate, courier, entry, live, turn, called, result, winter, spring];
    for (const g of steps) {
      write(slot, prev, g);
      prev = read(slot);
      expect(prev).toEqual(g);
      expect(prev).not.toBe(g);
      write(slot, prev, g); // no state change
    }
    expect(slot.writes).toBe(steps.length);
    expect(slot.length).toBe(2);
    expect(slot.getItem('existing-game')).toBe('untouched');
    expect(ledger(read(slot)!)).toEqual({
      balance: 13, stars: 2, prize: 6, bonus: 3, delivery: 0, entry: 4, stable: 4,
    });
  });

  it('accepts returning to the gate, editing the house and entering after a reload', () => {
    const slot = new Slot();
    write(slot, null, entry);
    const returned = back(back(read(slot)!));
    write(slot, entry, returned);
    const edited = house(read(slot)!, 'South', 'teal');
    write(slot, returned, next(next(next(edited))));
    expect(read(slot)).toMatchObject({ stage: 'live', name: 'South', errand: 'stay' });
  });

  it('accepts unsaved changes at the entry followed by a return to customise the house', () => {
    const slot = new Slot();
    write(slot, null, entry);
    const edited = choose(entry, { ...entry, hero: 'cael' });
    const renamed = house(back(back(edited)), 'South', 'teal');
    write(slot, entry, renamed);
    expect(read(slot)).toEqual(renamed);
  });

  it('requires actual changes for single-step saves even at the gate', () => {
    const slot = new Slot();
    write(slot, null, gate);
    expect(() => write(slot, gate, { ...gate, revision: gate.revision + 1 })).toThrow();
    const returned = back(next(gate));
    write(slot, gate, returned);
    expect(read(slot)).toEqual(returned);
  });

  it('accepts unsaved frames and a committed call, and resumes with identical remaining rolls', () => {
    const slot = new Slot();
    write(slot, null, live);
    let frame = read(slot)!;
    for (const time of [100, 4100, 5690, 7420, OPEN]) frame = advance(frame, time);
    frame = advance(call(frame, 'save'), 11000);
    write(slot, live, frame);
    const loaded = read(slot)!;
    expect(() => call(loaded, 'shine')).toThrow();
    const resumed = advance(advance(loaded, 25000), END);
    expect(resumed.wins).toEqual([true, false, true]);
    expect(ledger(resumed)).toEqual(ledger(result));
    write(slot, loaded, resumed);
    expect(read(slot)).toEqual(resumed);
  });

  it('rejects a missing prior, a stale revision and a competing state with the same seed and revision', () => {
    const slot = new Slot();
    expect(() => write(slot, live, turn)).toThrow();
    write(slot, null, turn);
    const concurrent = advance(live, OPEN + 1);
    expect(concurrent.revision).toBe(turn.revision);
    for (const prev of [null, live, concurrent]) expect(() => write(slot, prev, called)).toThrow();
    write(slot, turn, called);
    expect(() => write(slot, turn, called)).toThrow();
    expect(read(slot)).toEqual(called);
  });

  it('cannot roll the clock back, change a locked choice, call retroactively, or pay twice', () => {
    const slot = new Slot();
    const late = advance(live, 18000);
    write(slot, null, late);
    for (const change of [
      { ...turn, revision: late.revision + 1 }, { ...entry, revision: late.revision + 1 },
      { ...late, elapsed: 18500 }, { ...late, revision: late.revision + 1 },
      { ...advance(late, 19000), plan: 'late' }, { ...advance(late, 19000), seed: 1084285 },
      { ...advance(late, 19000), name: 'South' }, { ...advance(late, 19000), errand: 'deliver' },
      advance(called, 19000),
    ]) expect(() => write(slot, late, change as Game)).toThrow();
    expect(read(slot)).toEqual(late);
    const withoutCall = advance(late, END);
    write(slot, late, withoutCall);
    expect(() => write(slot, withoutCall, { ...live, revision: withoutCall.revision + 2 })).toThrow();
    expect(() => write(slot, withoutCall, { ...withoutCall, revision: withoutCall.revision + 1 })).toThrow();
    expect(read(slot)).toEqual(withoutCall);
  });

  it('cannot erase, replace or retime an accepted call', () => {
    const slot = new Slot();
    write(slot, null, called);
    for (const delta of [{ callAt: OPEN + 1 }, { call: 'shine' }, { call: null, callAt: null }]) {
      expect(() => write(slot, called, { ...advance(called, 12000), ...delta } as Game)).toThrow();
    }
    expect(read(slot)).toEqual(called);
  });

  it('refuses invalid states even for the first write and checks the outcome against the seed', () => {
    const slot = new Slot();
    expect(read(slot)).toBeNull();
    for (const delta of [
      { stage: 'unknown' }, { elapsed: END - 1 }, { revision: 1 }, { revision: 10.5 },
      { hero: 'pip' }, { errand: 'fake' }, { color: 'gold' }, { plan: 'invalid' }, { name: '<script>' },
      { callAt: null }, { callAt: OPEN - 1 }, { callAt: 15000 }, { call: null }, { call: 'oops' },
      { wins: [true, true, true] }, { wins: [true, 0, true] }, { wins: [] }, { balance: 200 },
    ]) expect(() => write(slot, null, { ...result, ...delta } as Game)).toThrow();
    expect(slot.writes).toBe(0);
  });

  it('preserves corrupt, unsupported and altered data for recovery', () => {
    const slot = new Slot();
    write(slot, null, result);
    const encoded = slot.getItem(KEY)!;
    const stored = JSON.parse(encoded);
    for (const raw of [
      '', '{', 'null', '[]', '{}', JSON.stringify({ ...stored, version: 2 }),
      encoded.replace('North', 'South'), encoded.replace('torra', 'cael'),
      encoded.replace('save', 'shine'), encoded.replace('[true,false,true]', '[true,true,true]'),
    ]) {
      expect(raw).not.toBe(encoded);
      slot.setItem(KEY, raw);
      expect(() => read(slot)).toThrow();
      expect(() => write(slot, null, start(10))).toThrow();
      expect(slot.getItem(KEY)).toBe(raw);
    }
  });

  it('starts a new house only from the saved spring, without clearing the old slot first', () => {
    const slot = new Slot();
    write(slot, null, winter);
    expect(() => restart(slot, winter, 5)).toThrow();
    write(slot, winter, spring);
    expect(() => restart(slot, winter, 5)).toThrow();
    expect(() => restart(slot, spring, -1)).toThrow();
    expect(() => write(slot, spring, start(5))).toThrow();
    slot.blocked = true;
    expect(() => restart(slot, spring, 5)).toThrow('No space');
    expect(read(slot)).toEqual(spring);
    slot.blocked = false;
    const fresh = restart(slot, spring, 5);
    expect(fresh).toEqual({ ...start(5), generation: 2 });
    expect(read(slot)).toEqual(fresh);
    expect(slot.writes).toBe(3);
    expect(() => restart(slot, spring, 7)).toThrow();
  });

  it('keeps the old checkpoint after a quota failure, allowing an exact retry', () => {
    const slot = new Slot();
    write(slot, null, called);
    slot.blocked = true;
    expect(() => write(slot, called, result)).toThrow('No space');
    expect(read(slot)).toEqual(called);
    slot.blocked = false;
    write(slot, called, result);
    expect(ledger(read(slot)!)).toEqual(ledger(result));
  });
});
