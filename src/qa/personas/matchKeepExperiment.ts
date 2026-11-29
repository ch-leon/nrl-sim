// Observers for #902, only activated by the experiment Vite config.
import type { CardHistoryEntry, CardOffer, GameState } from '../../core/state';
import { weeklyFatigueOf } from '../../systems/weeklyFatigue';

declare const __QA_MATCH_KEEP_COUNT__: 1 | 2 | undefined;
const recoveryIds = new Set(['fatigueWipe', 'iceBaths', 'injuryRepair']);
// QA runs on Node 22+, while the browser tsconfig still declares ES2020.
type QaHistory = CardHistoryEntry[] & { findLastIndex(predicate: (entry: CardHistoryEntry) => boolean): number };
type PlayerState = { fatigue: number; injuredWeeks: number };
type RecoveryPlay = { cardId: string; week: number; players: { id: string; before: PlayerState; after: PlayerState }[] };
type Transition = { cardId: string; week: number; regularRoundsPlayed: number };
type OfferReceipt = {
  grant: number; week: number; kind: CardOffer['kind']; cards: string[]; staffCards: string[];
  capShown: number; kept: string[]; passed: boolean;
};

export interface MatchKeepEvidence {
  arm: 1 | 2;
  offers: OfferReceipt[];
  recoveries: RecoveryPlay[];
  activeIII: Transition[];
}

export function createMatchKeepObserver() {
  if (typeof __QA_MATCH_KEEP_COUNT__ === 'undefined') return null;
  const keep = __QA_MATCH_KEEP_COUNT__;
  const offers = new Map<number, OfferReceipt>();
  const activeIII = new Map<string, Transition>();
  const recoveries: RecoveryPlay[] = [];
  const playerState = (state: GameState, p: GameState['squad'][number]): PlayerState => ({
    fatigue: weeklyFatigueOf(state, p.id), injuredWeeks: p.injuredWeeks,
  });
  return {
    observeOffer(offer: CardOffer, capShown: number): void {
      if (offer.grant === undefined) throw new Error('#902 offer has no grant identity');
      const past = offers.get(offer.grant);
      if (!past) {
        if (offer.keptCardIds.length) throw new Error('#902 observer missed the start of an offer');
        offers.set(offer.grant, {
          grant: offer.grant, week: offer.week, kind: offer.kind, cards: offer.cards.map(card => card.cardId),
          staffCards: offer.cards.filter(card => card.staffSource).map(card => card.cardId),
          capShown, kept: [], passed: false,
        });
      } else if (past.kept.join(',') !== offer.keptCardIds.join(',')) {
        throw new Error('#902 persisted keep IDs do not match the recorded grant');
      }
    },
    acceptOffer(offer: CardOffer, state: GameState, passed: boolean): void {
      const receipt = offer.grant === undefined ? undefined : offers.get(offer.grant);
      if (!receipt) throw new Error('#902 action has no corresponding offer');
      const next = state.cardWeek!.offers.find(o => o.grant === offer.grant);
      if (passed) {
        if (next) throw new Error('#902 passed offer unexpectedly remained open');
        receipt.passed = true;
        return;
      }
      const taken = state.cardWeek!.history[(state.cardWeek!.history as QaHistory).findLastIndex(entry => entry.action === 'take')];
      if (!taken || !receipt.cards.includes(taken.cardId) || receipt.kept.includes(taken.cardId)) {
        throw new Error('#902 resolved offer did not record a distinct shown card');
      }
      receipt.kept.push(taken.cardId);
      if (receipt.kept.length > receipt.capShown || !!next === (receipt.kept.length >= receipt.capShown)) {
        throw new Error('#902 accepted keep disagrees with actual offer remaining');
      }
    },
    action(before: GameState, after: GameState, rounds: () => number) {
      const cw = after.cardWeek!;
      for (const entry of cw.history.slice(before.cardWeek!.history.length)) {
        if (entry.action !== 'play' || !recoveryIds.has(entry.cardId)) continue;
        const players = after.squad.flatMap(p => {
          const prev = before.squad.find(old => old.id === p.id);
          if (!prev) return [];
          const prior = playerState(before, prev), final = playerState(after, p);
          return prior.fatigue !== final.fatigue || prior.injuredWeeks !== final.injuredWeeks
            ? [{ id: p.id, before: prior, after: final }] : [];
        });
        recoveries.push({ cardId: entry.cardId, week: after.week, players });
      }
      for (const card of cw.active) {
        if (card.level === 3 && !activeIII.has(card.cardId)) {
          activeIII.set(card.cardId, { cardId: card.cardId, week: after.week, regularRoundsPlayed: rounds() });
        }
      }
    },
    snapshot(): MatchKeepEvidence {
      return { arm: keep, offers: [...offers.values()], recoveries: [...recoveries], activeIII: [...activeIII.values()] };
    },
  };
}
