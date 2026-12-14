import { describe, expect, it } from 'vitest';
import {
  back, choose, house, ledger, next, roster, start,
  type Choice, type Hue,
} from '../domain/game';

const pick: Choice = { hero: 'cael', errand: 'stay', plan: 'late' };

describe('House Lastlight', () => {
  it('starts with one champion selected, the default plan and twelve gold', () => {
    const game = start(0);
    expect(game).toEqual({
      seed: 0, generation: 1, revision: 0, stage: 'gate', color: 'teal', name: 'Lastlight',
      hero: 'torra', errand: 'deliver', plan: 'even',
      call: null, callAt: null, elapsed: 0, wins: [],
    });
    expect(ledger(game)).toEqual({
      balance: 12, stars: 0, prize: 0, bonus: 0, delivery: 0, entry: 0, stable: 0,
    });
    expect(start(0xffffffff).seed).toBe(0xffffffff);
    for (const bad of [NaN, Infinity, -1, 0x100000000, 0.5]) expect(() => start(bad)).toThrow();
  });

  it('accepts up to 16 letters, numbers, spaces, hyphens and apostrophes at the gate', () => {
    const gate = start(14);
    for (const name of ['A', "O'Neill 3", 'Étoile-du-Nord', 'ABCDEFGHIJKLMNOP']) {
      expect(house(gate, name, 'ruby')).toEqual({ ...gate, name, color: 'ruby', revision: 1 });
    }
    expect(house(gate, gate.name, gate.color)).toBe(gate);
    expect(() => house(gate, 'Good', 'red' as Hue)).toThrow();
    for (const invalid of ['', ' ', ' A', 'A ', 'A  B', '<b>X</b>', 'A\n', 'A\tB', 'A&B', 'A'.repeat(17)]) {
      expect(() => house(gate, invalid, 'azure')).toThrow();
    }
  });

  it('can reconsider a choice before the first pass without spending anything', () => {
    const gate = house(start(14), 'Moss', 'azure');
    const courier = next(gate);
    const entry = next(choose(courier, pick));
    expect(entry).toEqual({ ...gate, ...pick, stage: 'entry', revision: 4 });
    expect(choose(entry, pick)).toBe(entry);
    expect(choose(entry, { ...pick, plan: 'even' }).plan).toBe('even');
    const again = back(back(entry));
    expect(again).toEqual({ ...gate, ...pick, revision: 6 });
    expect(ledger(again)).toEqual(ledger(entry));
    expect(ledger(entry).balance).toBe(12);
    expect(courier.hero).toBe('torra');
    expect(gate.revision).toBe(1);
  });

  it('rejects invalid setup changes and locks the roster at entry', () => {
    const gate = start(22);
    const courier = next(gate);
    const entry = next(courier);
    const live = next(entry);
    expect(() => back(gate)).toThrow();
    expect(() => choose(gate, pick)).toThrow();
    expect(() => house(courier, 'Moss', 'azure')).toThrow();
    for (const key of ['hero', 'errand', 'plan']) {
      expect(() => choose(entry, { ...pick, [key]: 'bad' })).toThrow();
    }
    expect(() => choose(live, pick)).toThrow();
    expect(() => next(live)).toThrow();
    expect(() => back(live)).toThrow();
    // A form populated by spreading a previous state may only edit the three choice fields.
    const form = { ...gate, ...pick, seed: 9000 };
    expect(choose(entry, form)).toEqual({ ...entry, ...pick, revision: 3 });
  });

  it.each([
    ['torra', 'deliver', 'cael', 'Pudding', null, 'Blossom Run'],
    ['cael', 'deliver', 'torra', 'Pudding', null, 'Blossom Run'],
    ['torra', 'stay', 'cael', 'Bramble', 'Bloom', 'Squires’ Cup'],
    ['cael', 'stay', 'torra', 'Bramble', 'Comet', 'Squires’ Cup'],
  ] as const)('%s competes, %s assigns the other knight and determines Pip’s lesson', (
    hero, errand, spare, mount, lesson, invitation,
  ) => {
    const choice = { ...pick, hero, errand };
    expect(roster(choice)).toEqual({ spare, mount, lesson, invitation });
    const live = next(next(choose(next(start(23)), choice)));
    expect(ledger(live)).toEqual({
      balance: 4, stars: 0, prize: 0, bonus: 0, delivery: 0, entry: 4, stable: 4,
    });
  });
});
