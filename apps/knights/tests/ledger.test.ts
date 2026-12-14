import { describe, expect, it } from 'vitest';
import { makeRng } from '../../../src/utils/rng';
import {
  advance, call, chances, choose, END, fixtureSeed, house, KEY, ledger, next, OPEN, read,
  receipt, restart, start, write, type Champion, type Errand, type Game,
} from '../domain/game';
import { Slot } from './memory-slot';

function enter(gate: Game, hero: Champion = 'cael', errand: Errand = 'deliver') {
  return next(next(choose(next(gate), { hero, errand, plan: 'even' })));
}

describe('Settlement', () => {
  it.each([
    [1084284, '34,61,69', 'cael', 'deliver', null, 'WLL', 12],
    [1084284, '34,61,69', 'cael', 'deliver', 'shine', 'WWL', 18],
    [1084284, '34,61,69', 'cael', 'deliver', 'save', 'WLL', 12],
    [1531669, '73,50,49', 'cael', 'deliver', null, 'LWW', 18],
    [1531669, '73,50,49', 'cael', 'deliver', 'shine', 'LWL', 12],
    [893395, '45,55,50', 'cael', 'deliver', null, 'WWW', 21],
    [1084284, '34,61,69', 'cael', 'stay', 'shine', 'WWL', 13],
    [826840, '100,100,100', 'torra', 'stay', null, 'LLL', 4],
  ] as const)('seed %i (%s) / %s / %s / %s yields %s and %i gold', (
    seed, rolls, hero, errand, move, score, balance,
  ) => {
    const rng = makeRng(seed);
    expect([rng.int(1, 100), rng.int(1, 100), rng.int(1, 100)].join(',')).toBe(rolls);
    const turn = advance(enter(start(seed), hero, errand), OPEN);
    const live = advance(move ? call(turn, move) : turn, END - 1);
    expect(ledger(live)).toMatchObject({ balance: 4, delivery: 0, prize: 0, bonus: 0 });
    expect(() => receipt(live)).toThrow();
    const result = advance(live, END);
    const slip = receipt(result);
    expect(slip.wins.map(w => w ? 'W' : 'L').join('')).toBe(score);
    expect(slip.ledger).toEqual(ledger(result));
    expect(slip.ledger.balance).toBe(balance);
    expect(slip.cup).toBe(slip.ledger.stars >= 2);
    const spare = hero === 'torra' ? 'cael' : 'torra';
    expect(slip).toMatchObject({
      year: 1, rulesVersion: 1, hero, spare, assignment: errand, returns: [hero, spare, 'Bramble'],
      mount: errand === 'stay' ? 'Bramble' : 'Pudding', sapling: errand === 'deliver',
      lesson: errand === 'deliver' ? null : spare === 'torra' ? 'Comet' : 'Bloom',
      invitation: errand === 'deliver' ? 'Blossom Run' : 'Squires’ Cup',
    });
    expect(receipt(next(result))).toEqual(slip);
    expect(receipt(next(next(result)))).toEqual(slip);
  });

  it('matches the even-plan cup odds and Cael’s expected closing purse', () => {
    for (const [hero, errand, cup] of [
      ['cael', 'deliver', 0.5], ['cael', 'stay', 0.575],
      ['torra', 'deliver', 0.52525], ['torra', 'stay', 0.6],
    ] as const) {
      const [p, q, r] = chances({ hero, errand, plan: 'even' }).map(x => x / 100);
      expect(p*q + p*r + q*r - 2*p*q*r).toBeCloseTo(cup, 6);
      if (hero === 'cael') {
        const expected = 4 + (errand === 'deliver' ? 5 : 0) + 3 * (p + q + r + cup);
        expect(expected).toBeCloseTo(errand === 'deliver' ? 15 : 10.675, 6);
      }
    }
  });

  it('rejects an old tab at the same seed, revision and stage after a restart', () => {
    const slot = new Slot();
    const first = start(fixtureSeed());
    write(slot, null, first);
    const stale = read(slot)!;
    const spring = next(next(advance(enter(first), END)));
    write(slot, first, spring);
    const fresh = restart(slot, spring, first.seed);
    expect(() => write(slot, stale, next(stale))).toThrow();
    expect(() => write(slot, stale, next(fresh))).toThrow();
    expect(() => write(slot, fresh, next(stale))).toThrow();
    expect(read(slot)).toEqual(fresh);
    const again = next(next(advance(enter(fresh), END)));
    expect(receipt(spring).id).not.toBe(receipt(again).id);
    write(slot, fresh, again);
    expect(() => restart(slot, spring, first.seed)).toThrow();
    expect(restart(slot, again, first.seed).generation).toBe(3);
  });

  it('keeps one immutable receipt per house, year and event, independent of cosmetics or playback', () => {
    const gate = start(fixtureSeed());
    const result = advance(enter(gate), END);
    const custom = house(gate, 'West', 'ruby');
    const replayed = advance(advance(enter(custom), 30000), END);
    const slip = receipt(result);
    expect(slip.id).toBeTruthy();
    expect(receipt(replayed)).toEqual(slip);
    expect(slip.wins).not.toBe(result.wins);
    for (const value of [slip, slip.wins, slip.returns, slip.ledger]) expect(Object.isFrozen(value)).toBe(true);
  });

  it('settles delivery, prizes, homecoming and one letter atomically on retry', () => {
    const slot = new Slot();
    const live = call(advance(enter(start(fixtureSeed())), OPEN), 'shine');
    write(slot, null, live);
    const result = advance(live, END);
    slot.blocked = true;
    expect(() => write(slot, live, result)).toThrow('No space');
    expect(ledger(read(slot)!)).toMatchObject({ balance: 4, delivery: 0 });
    expect(JSON.parse(slot.getItem(KEY)!).receipt).toBeNull();
    slot.blocked = false;
    write(slot, live, result);
    write(slot, result, result);
    expect(() => write(slot, live, result)).toThrow();
    expect(slot.writes).toBe(2);
    const saved = JSON.parse(slot.getItem(KEY)!);
    expect(saved.receipt).toEqual(receipt(read(slot)!));
    expect(saved.receipt.ledger).toMatchObject({ balance: 18, delivery: 5, prize: 6, bonus: 3 });
    for (const delta of [
      { invitation: 'Squires’ Cup' }, { returns: ['pip'] }, { id: 'other' },
      { ledger: { ...saved.receipt.ledger, balance: 23 } },
    ]) {
      const raw = JSON.stringify({ ...saved, receipt: { ...saved.receipt, ...delta } });
      slot.setItem(KEY, raw);
      expect(() => read(slot)).toThrow();
      expect(slot.getItem(KEY)).toBe(raw);
    }
  });
});
