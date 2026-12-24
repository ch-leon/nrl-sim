import { beforeEach, describe, expect, it } from 'vitest';
import { createNewGame, getState, loadState } from '../../src/core/state';
import { bus } from '../../src/core/events';
import { importSave } from '../../src/core/save';
import { renewalFeeQuote } from '../../src/data/financeRules';
import { commitment, publishedCap, renewalAsk } from '../../src/systems/cap';
import { canTakeBackRenewal, renewalQuote, renewalRefusal, renewEarly, takeBackRenewal } from '../../src/systems/contracts';

const last = { startSeason: 1, endSeason: 1 };
const him = (id: string) => getState().squad.find(p => p.id === id)!;
let id = '';
beforeEach(() => {
  bus.clear(); createNewGame('Renewals', 3);
  const s = getState(); id = s.squad[0]!.id;
  loadState({ ...s, money: 500_000, squad: s.squad.map(p => ({ ...p, deal: { salary: 10_000, ...last } })) });
});

describe('the signing-on fee', () => {
  it('is a tenth of a year for each season signed, moved by his own reasons', () => {
    expect([1, 2, 3].map(n => renewalFeeQuote(62_000, n))).toEqual([6_200, 12_400, 18_600]);
    expect([renewalFeeQuote(24_000, 1, -0.25), renewalFeeQuote(24_000, 1, 0.4)]).toEqual([1_800, 3_360]);
    for (const bad of [0, 4, 1.5]) expect(() => renewalFeeQuote(62_000, bad)).toThrow();
  });

  it.each([1, 2, 3] as const)('charges the quoted fee once and books it for %i season(s)', (n) => {
    const quote = renewalQuote(getState(), him(id), n);
    const before = getState().money;
    const moves: { delta: number; reason: string; booked?: boolean }[] = [];
    bus.on('money:changed', m => moves.push(m));
    expect(renewEarly(getState(), id, n).ok).toBe(true);
    expect(getState().money).toBe(before - quote.fee);
    expect(getState().finance.find(f => f.season === 1)!.contracts).toBe(-quote.fee);
    expect(moves).toHaveLength(1);
    expect(moves[0]).toMatchObject({ delta: -quote.fee, reason: `renew:${id}`, booked: true });
    expect(him(id).deal!.renewal).toEqual({ salary: quote.salary, startSeason: 2, endSeason: 1 + n });
    expect(renewEarly(getState(), id, n).reason).toBe('already-renewed');
    expect(getState().money).toBe(before - quote.fee);
    const loaded = importSave(JSON.stringify(getState()));
    expect(loaded.ok && loaded.state.squad.find(p => p.id === id)!.deal).toEqual(him(id).deal);
  });

  it('takes the last dollar, and one short changes nothing', () => {
    const { fee } = renewalQuote(getState(), him(id), 2);
    loadState({ ...getState(), money: fee - 1 });
    const before = structuredClone(getState());
    expect(renewEarly(getState(), id, 2).reason).toBe('insufficient-funds');
    expect(getState()).toEqual(before);
    expect(renewalRefusal(getState(), him(id), 1)).toBeNull();
    loadState({ ...getState(), money: fee });
    expect(renewEarly(getState(), id, 2).ok).toBe(true);
    expect(getState().money).toBe(0);
  });

  it('needs cap room in every season it covers', () => {
    const s = getState(); const cap = publishedCap(s.capAccount); const other = s.squad[1]!;
    const ask = renewalAsk(him(id), false).salary;
    // A signed deal fills season 3 only, one dollar too far.
    loadState({ ...s, squad: s.squad.map(p => p.id === other.id
      ? { ...p, deal: { salary: 1_000, startSeason: 1, endSeason: 2, renewal: { salary: cap - ask + 1, startSeason: 3, endSeason: 3 } } } : p) });
    expect(renewalRefusal(getState(), him(id), 1)).toBeNull();
    expect(renewalRefusal(getState(), him(id), 2)).toMatchObject({ reason: 'over-cap', message: expect.stringContaining('season 3') });
    expect(renewEarly(getState(), id, 1).ok).toBe(true);
    expect(commitment(getState().squad, 2)).toBe(1_000 + ask);
  });
});

describe('changing your mind', () => {
  it('returns the whole fee and his old terms in the same week, once', () => {
    const before = structuredClone(getState());
    const signed = renewEarly(getState(), id, 3);
    expect(canTakeBackRenewal(getState(), signed.receipt!)).toBe(true);
    expect(takeBackRenewal(signed.receipt!).ok).toBe(true);
    expect(him(id).deal).toEqual(before.squad[0]!.deal);
    expect(getState().money).toBe(before.money);
    expect(getState().finance.find(f => f.season === 1)!.contracts).toBe(0);
    expect(takeBackRenewal(signed.receipt!).reason).toBe('stale');
    expect(getState().money).toBe(before.money);
  });

  it('is locked in once the week moves on, the deal changes or another career loads', () => {
    const { receipt } = renewEarly(getState(), id, 1);
    const held = getState();
    loadState({ ...held, week: held.week + 1 });
    expect(takeBackRenewal(receipt!).ok).toBe(false);
    loadState(held);
    expect(canTakeBackRenewal(getState(), receipt!)).toBe(false); // a fresh install of the same save
  });
});
