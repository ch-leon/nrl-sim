// The win and miss card, and the queue that opens it on the grounds
// (docs/specs/reward-moments.md).
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { RewardMoment } from '../../src/systems/rewardMoments';
import { initRewardMoments, openRewardMoments, rewardMomentEl, rewardMomentsWaiting } from '../../src/ui/rewardMoment';
import { closeModal, dialogOpen } from '../../src/ui/dom';
import { bus } from '../../src/core/events';
import { getState, setState, type GameState } from '../../src/core/state';
import { __setStorage, __unlockSaves, setActiveSlot } from '../../src/core/save';
import { clearHeldWeek, clearSeasonHooks, clearTickHooks } from '../../src/core/time';
import { previewLeagueEntry } from '../../src/systems/leagueEntry';
import { confirmLeagueEntry } from '../../src/systems/leagueEntryCommit';
import { leagueCareer, playSlot } from '../helpers/clubLoopCareer';
import { createLegacyGame } from '../helpers/legacyGame';
import { stubDocument } from './stubDom';

const won: RewardMoment = { id: 'a', outcome: 'won', kicker: 'Open Cup · Round 1', title: 'Through to Round 2', why: 'You beat the Breakers by 10.',
  prizes: [{ art: { kind: 'cash' }, value: '$8,000', label: 'cup prize' }, { art: { kind: 'supporters' }, value: '+30', label: 'supporters' }] };
const missed: RewardMoment = { ...won, id: 'b', outcome: 'missed', title: 'Out of the Open Cup', why: 'You lost.', next: 'Another crack next season.' };

beforeEach(() => { stubDocument(); });
afterEach(() => { closeModal(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe('the card', () => {
  it('says what was won and why', () => {
    const card = rewardMomentEl(won);
    expect(card.textContent).toContain('You beat the Breakers by 10.');
    expect(card.textContent).toMatch(/You won.*\$8,000.*cup prize.*\+30.*supporters/);
    expect(card.querySelector('.nrl-reward-burst')).not.toBeNull();
  });

  it('says what was missed, with no confetti', () => {
    const card = rewardMomentEl(missed);
    expect(card.textContent).toMatch(/You missed out on.*\$8,000.*Another crack next season\./);
    expect(card.getAttribute('data-outcome')).toBe('missed');
    expect(card.querySelector('.nrl-reward-burst')).toBeNull();
  });

  it('puts several on one card with one way out', () => {
    const modal = openRewardMoments([won, missed]);
    expect(modal.querySelectorAll('[data-reward-moment]')).toHaveLength(2);
    expect(modal.querySelectorAll('[data-reward-close]')).toHaveLength(1);
  });
});

describe('closing', () => {
  it('closes on Escape', () => {
    const keydown: ((e: KeyboardEvent) => void)[] = [];
    vi.spyOn(document, 'addEventListener').mockImplementation((name: string, fn: unknown) => { if (name === 'keydown') keydown.push(fn as (e: KeyboardEvent) => void); });
    openRewardMoments([won]);
    keydown.forEach(fn => fn({ key: 'Escape', preventDefault() {}, stopPropagation() {}, stopImmediatePropagation() {} } as unknown as KeyboardEvent));
    expect(dialogOpen()).toBe(false);
  });
});

describe('the queue', () => {
  function settle(): void {
    const before = getState();
    const count = before.competitions?.calendar?.elapsedIntervals ?? 0;
    const player = before.squad[0]!;
    setState({ clubLoop: { ...before.clubLoop, missions: { ...before.clubLoop.missions, log: [{ missionId: 'roundabout', playerId: player.id, playerName: player.name,
      season: before.season, leftAt: count, backAt: count + 1, calledHome: false, reward: { kind: 'cash', amount: 3000 } }] } } });
    bus.emit('league:fixtures-settled', { before, after: getState() as GameState });
  }

  it('waits for an open dialog, then opens once', () => {
    vi.useFakeTimers();
    bus.clear();
    createLegacyGame('Rewards', 5);
    const off = initRewardMoments();
    openRewardMoments([won]);
    settle();
    vi.advanceTimersByTime(2000);
    expect(rewardMomentsWaiting()).toBe(true);
    closeModal();
    vi.advanceTimersByTime(1000);
    expect(rewardMomentsWaiting()).toBe(false);
    expect(dialogOpen()).toBe(true);
    expect(document.querySelector('.nrl-reward-card')!.textContent).toContain('Mission complete!');
    off();
  });
});

describe('the season’s last week', () => {
  beforeEach(() => {
    const bytes = new Map<string, string>();
    __setStorage({ getItem: k => bytes.get(k) ?? null, setItem: (k, v) => { bytes.set(k, v); }, removeItem: k => { bytes.delete(k); } });
    __unlockSaves();
    setActiveSlot(1);
  });
  afterEach(() => { clearHeldWeek(); clearTickHooks(); clearSeasonHooks(); bus.clear(); __setStorage(null); });

  /** Settle the last week with a supporter milestone due, and the season review over it. */
  async function lastWeek(): Promise<() => void> {
    await leagueCareer(42);
    vi.useFakeTimers();
    openRewardMoments([won]); // stands in for the season review
    for (;;) {
      // Milestones come due in every slot; only the closing slot's queue is kept.
      const { clubLoop } = getState();
      setState({ reputation: 60, clubLoop: { ...clubLoop, supporters: { ...clubLoop.supporters, reached: [] } } });
      const off = initRewardMoments();
      playSlot();
      if (getState().competitions!.leagueCareer!.phase === 'next-season-choice') return off;
      off();
    }
  }

  it('keeps its card until the next season has started', async () => {
    const off = await lastWeek();
    vi.advanceTimersByTime(1000);
    expect(rewardMomentsWaiting()).toBe(true);
    const s = getState();
    const quote = previewLeagueEntry(s, s.competitions!.leagueCareer!.access[0]!.leagueId);
    if (!quote.ok) throw Error(quote.message);
    expect(confirmLeagueEntry(quote.preview).ok).toBe(true);
    expect(getState().season).toBe(s.season + 1);
    expect(rewardMomentsWaiting()).toBe(true);
    closeModal();
    vi.advanceTimersByTime(1000);
    expect(document.querySelector('.nrl-reward-card')!.textContent).toContain('supporters’ club passed the hat');
    expect(rewardMomentsWaiting()).toBe(false);
    off();
  }, 60_000);

  it('drops its card when another career opens', async () => {
    const off = await lastWeek();
    vi.useRealTimers();
    expect(rewardMomentsWaiting()).toBe(true);
    createLegacyGame('Someone else', 6);
    expect(rewardMomentsWaiting()).toBe(false);
    off();
  }, 60_000);
});
