import { afterEach, beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { bus } from '../../src/core/events';
import { __setStorage, __unlockSaves, setActiveSlot } from '../../src/core/save';
import { getState, loadState, type GameState } from '../../src/core/state';
import { clearHeldWeek, clearSeasonHooks, clearTickHooks } from '../../src/core/time';
import { openCardPick } from '../../src/ui/cardWeek';
import { closeModal } from '../../src/ui/dom';
import { stubLocalStorage } from '../commercial/memStorage';
import { findMatchPick, firstRound, league, TRIAL_URL } from '../helpers/rogueliteScouting';
import { stubDocument, type StubNode } from './stubDom';

let settled: GameState;
beforeAll(async () => {
  __setStorage(stubLocalStorage()); __unlockSaves();
  settled = firstRound(await league());
  clearHeldWeek(); clearTickHooks(); clearSeasonHooks(); bus.clear();
}, 60_000);

beforeEach(() => {
  stubDocument();
  __setStorage(stubLocalStorage()); __unlockSaves(); setActiveSlot(1);
  vi.stubGlobal('location', { search: TRIAL_URL });
});

afterEach(() => {
  closeModal(); bus.clear(); vi.unstubAllGlobals(); __setStorage(null);
});

const find = (selector: string) => (document.body as unknown as StubNode).querySelector(selector)!;

function open(money?: number) {
  const { state, offer, index } = findMatchPick(settled);
  if (money !== undefined) state.money = money;
  loadState(state);
  openCardPick(offer.grant);
  find(`[data-card-select="${index}"]`).click();
  return { index, card: offer.cards[index]! };
}

it('names the surrendered player, explains both prices, cancels, confirms and keeps the chosen replacement', () => {
  const { index, card } = open();
  if (card.kind !== 'player') throw new Error('No recruit');
  const before = getState();
  find('[data-card-scout]').click();
  const review = find('[data-scout-review]');
  expect(review.textContent).toContain(card.player.name);
  expect(review.textContent).toContain('$1,500 from club cash');
  expect(review.textContent).toContain('Next reroll this week $3,000');
  expect(find('[data-scout-filter="position"]').textContent).toBe('Keep position');
  expect(find('[data-scout-filter="rarity"]').textContent).toBe('Keep rarity');
  find('[data-scout-filter="rarity"]').click();
  const stale = find('[data-scout-confirm]');
  find('[data-scout-cancel]').click();
  expect(getState()).toBe(before);
  stale.click();
  expect(getState()).toBe(before);
  find('[data-card-scout]').click();
  find('[data-scout-filter="position"]').click();
  find('[data-scout-confirm]').click();
  const replacement = getState().cardWeek!.offers[0]!.cards[index]!;
  if (replacement.kind !== 'player') throw new Error('No replacement');
  expect(replacement.player.position).toBe(card.player.position);
  expect(find('[data-card-outcome]').textContent).toContain(replacement.player.name);
  expect(find('[data-card-scout]')).toBeNull();
  expect(find('[data-card-reroll]').textContent).toContain('$3,000');
  find(`[data-card-choice="${index}"]`).click();
  expect(getState().cardWeek!.hand[0]!.offered).toEqual(replacement);
  expect(find('[data-card-keeps]').textContent).toContain('1 keep');
});

it('disables both options on a cash shortage and keeps the ordinary reroll when the trial is off', () => {
  open(1499);
  find('[data-card-scout]').click();
  expect(find('[data-scout-filter="position"]').disabled).toBe(true);
  expect(find('[data-scout-filter="rarity"]').disabled).toBe(true);
  expect(find('[data-scout-review]').textContent).toContain('cannot afford');
  closeModal();
  vi.stubGlobal('location', { search: '?labs=1' });
  open();
  expect(find('[data-card-scout]')).toBeNull();
  expect(find('[data-card-reroll]').textContent).toContain('$1,500');
});
