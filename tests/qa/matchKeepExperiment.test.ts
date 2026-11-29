import { afterEach, describe, expect, it, vi } from 'vitest';
import { selectPack } from '../../src/content';
import { bus } from '../../src/core/events';
import { __setStorage, __unlockSaves, loadSlot, saveIfChanged, setActiveSlot } from '../../src/core/save';
import { getState, loadState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { clearHeldWeek, clearSeasonHooks, clearTickHooks, failedIntervalProblem } from '../../src/core/time';
import { advanceWeekAsTapped, registerAllSystems } from '../../src/qa/soak';
import { cardOfferView, chooseCard, passPick, playChosenCard, rerollCard } from '../../src/systems/cardWeek';
import { startLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { previewLeagueEntry } from '../../src/systems/leagueEntry';
import { confirmLeagueEntry } from '../../src/systems/leagueEntryCommit';
import { hireAttackCoach, hireStaff } from '../../src/systems/staff';
import { openCardPick } from '../../src/ui/cardWeek';
import { closeModal } from '../../src/ui/dom';
import { stubLocalStorage } from '../commercial/memStorage';
import { stubDocument, type StubNode } from '../ui/stubDom';

declare const __QA_MATCH_KEEP_COUNT__: 1 | 2 | undefined;
const keep = typeof __QA_MATCH_KEEP_COUNT__ === 'undefined' ? 2 : __QA_MATCH_KEEP_COUNT__;

describe.skipIf(typeof __QA_MATCH_KEEP_COUNT__ === 'undefined')('#902 match keep experiment', () => {
  afterEach(() => {
    if (typeof document !== 'undefined') closeModal();
    vi.unstubAllGlobals(); clearHeldWeek(); clearTickHooks(); clearSeasonHooks(); bus.clear(); __setStorage(null);
    setCareerNamespace(null);
  });
  function reload(): void {
    expect(saveIfChanged(getState())).toBe(true);
    const saved = loadSlot(1);
    expect(saved).toMatchObject({ status: 'ok', repairs: [] });
    if (saved.status !== 'ok') throw new Error('normal slot could not reload');
    expect(saved.state.cardWeek).toEqual(getState().cardWeek);
    loadState(saved.state);
  }
  async function realSeason(seed: number) {
    selectPack('au'); __setStorage(stubLocalStorage()); __unlockSaves(); setCareerNamespace(null); setActiveSlot(1);
    const started = await startLeagueCareer({ clubName:'Keep QA', seed, cardWeek:true }, {slot:1, expectedOriginal:null});
    if (!started.ok) throw new Error(started.message);
    const preview = previewLeagueEntry(started.state, started.state.competitions!.world!.profile.startingDivisionId);
    if (!preview.ok) throw new Error(preview.message);
    const entered = confirmLeagueEntry(preview.preview);
    if (!entered.ok) throw new Error(entered.message);
    registerAllSystems();
    const starters = getState().cardWeek!.offers;
    expect(starters).toHaveLength(3);
    expect(starters.every(o => o.kind === 'starter')).toBe(true);
    for (const [i, o] of starters.entries()) {
      expect(cardOfferView(getState(), o.grant)).toMatchObject({keepsLeft:1});
      expect(o.cards).toHaveLength(5);
      const candidate = cardOfferView(getState(), o.grant).cards.find(face => !face.takeRefusal)!;
      const accepted = i === 0 ? chooseCard(candidate.index, o.grant) : passPick(o.grant);
      expect(accepted.ok).toBe(true);
      expect(getState().cardWeek!.offers.some(p => p.grant === o.grant)).toBe(false);
    }
    expect(getState().cardWeek!.starterLeft).toBe(0);
  }
  function advanceTo(kind: 'decree' | 'match', afterWeek = 0) {
    for (let i = 0; i < 25; i++) {
      advanceWeekAsTapped();
      expect(failedIntervalProblem()).toBeNull();
      const next = getState().cardWeek!.offers.slice(-1)[0];
      if (!next || next.week <= afterWeek) continue;
      if (next.kind === kind) return next;
      expect(passPick(next.grant).ok).toBe(true);
    }
    throw new Error('no '+kind+' grant in a full season');
  }
  it('shows five and spends precisely the selected cap through normal pick UI, store and reload', async () => {
    await realSeason(7919);
    const pick = advanceTo('match');
    const view = cardOfferView(getState(), pick.grant);
    expect(view.keepsLeft).toBe(keep);
    expect(view.cards).toHaveLength(5);
    reload(); stubDocument(); openCardPick(pick.grant);
    const dom = (document.body as unknown as StubNode).querySelector('[data-card-pick]')!;
    expect(dom).toBeTruthy();
    expect(dom.words()).toContain(keep === 2 ? 'Keep 2 cards' : 'Keep 1 card');
    expect(dom.querySelectorAll('[data-card-choice]')).toHaveLength(5);
    const candidate = view.cards.find(face => !face.takeRefusal)!;
    const button = dom.querySelectorAll('[data-card-choice]').find(node =>
      node.getAttribute('data-card-choice') === String(candidate.index),
    )!;
    expect(button.disabled).toBe(false);
    button.click();
    closeModal();
    reload();
    if (keep === 1) {
      expect(getState().cardWeek!.owed).toBe(0);
      expect(getState().cardWeek!.offers).toEqual([]);
      const saved = getState();
      expect(chooseCard(0, pick.grant).ok).toBe(false);
      expect(getState()).toEqual(saved);
    } else {
      expect(getState().cardWeek!.owed).toBe(1);
      expect(cardOfferView(getState(), pick.grant).keepsLeft).toBe(1);
      expect(getState().cardWeek!.offers[0]!.keptCardIds).toEqual([candidate.cardId]);
      const second = cardOfferView(getState(), pick.grant).cards.find(face => !face.takeRefusal)!;
      expect(chooseCard(second.index, pick.grant).ok).toBe(true);
      expect(getState().cardWeek!.owed).toBe(0);
    }
    const decree = advanceTo('decree', pick.week);
    expect(cardOfferView(getState(), decree.grant)).toMatchObject({keepsLeft:1});
    expect(decree.cards).toHaveLength(3);
    expect(playChosenCard('pick', 0, undefined, decree.grant).ok).toBe(true);
    expect(getState().cardWeek!.offers.some(o => o.grant === decree.grant)).toBe(false);
  }, 60_000);
  it('does not change staff supply at third match; a real direct play consumes one keep', async () => {
    await realSeason(7919);
    expect(hireStaff('welfare')).not.toBeNull();
    expect(hireAttackCoach('direct')).not.toBeNull();
    let last = 0;
    for (let n = 1; n <= 3; n++) {
      const offer = advanceTo('match', last);
      if (n < 3) {
        expect(offer.cards.every(card => !card.staffSource)).toBe(true);
        expect(passPick(offer.grant).ok).toBe(true); last = offer.week; continue;
      }
      expect(offer.cards).toHaveLength(5);
      expect(offer.cards.filter(card => card.staffSource).map(card => card.staffSource).sort()).toEqual(['attackCoach','welfare']);
      reload();
      const view = cardOfferView(getState(), offer.grant);
      const staff = view.cards.find(face => face.cardId === offer.cards.find(card => card.staffSource === 'attackCoach')!.cardId)!;
      expect(staff.refusal).toBeNull();
      const original = getState();
      const redraw = rerollCard(original, offer.grant);
      expect(typeof redraw).not.toBe('string');
      if (typeof redraw === 'string') throw new Error(redraw);
      expect(redraw.cardWeek!.offers[0]!.cards.filter(card => card.staffSource)).toEqual(offer.cards.filter(card => card.staffSource));
      expect(cardOfferView(redraw, offer.grant)).toMatchObject({keepsLeft:keep});
      expect(playChosenCard('pick', staff.index, undefined, offer.grant).ok).toBe(true);
      expect(getState().cardWeek!.history.slice(-2).map(h => [h.cardId,h.action])).toEqual([[staff.cardId,'take'],[staff.cardId,'play']]);
      reload();
      expect(cardOfferView(getState(), offer.grant).keepsLeft).toBe(keep - 1);
    }
  }, 60_000);
});
