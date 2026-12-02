// src/systems/clubLoop.ts — the club loop's weekly payout (#965,
// docs/specs/club-loop-stage-1.md). Pure: time.ts pays the slot that just settled
// inside the same state change that settles it, so the balance and the paid-slot
// marker always save together. Playtest defaults: #547 owns the numbers.
import type { ClubLoopState, GameState } from '../core/state';
import { weeklyProduction } from '../data/facility';

/** The club loop runs in League careers with Card Week off. Card Week careers keep the old XP bonus instead. */
export function clubLoopOn(state: Pick<GameState, 'competitions' | 'cardWeek'>): boolean {
  return !!state.competitions?.leagueCareer && !state.cardWeek;
}

export type PaidSlot = ClubLoopState['lastPaidSlot'];

/** `slot` comes after `paid`: a later season, or a later calendar count in the same season. */
export function slotAfter(slot: PaidSlot, paid: PaidSlot): boolean {
  return slot.season > paid.season || (slot.season === paid.season && slot.elapsedIntervals > paid.elapsedIntervals);
}

/** The club loop has not yet settled `slot`: it is on, and the slot comes after the paid marker. */
export function clubLoopSlotDue(state: GameState, slot: PaidSlot): boolean {
  return clubLoopOn(state) && slotAfter(slot, state.clubLoop.lastPaidSlot);
}

/**
 * Pay one week's production for the slot that just settled (`slot`: its season,
 * and the calendar's elapsedIntervals once it has settled) and mark it paid. One
 * week, however far behind the marker is, so nothing is back-paid; a slot at or
 * before the marker pays nothing. The buildings are the ones placed now, so
 * building or upgrading changes the next payout. Snags stay unpaid in Stage 1.
 */
export function payClubLoopSlot(state: GameState, slot: PaidSlot): GameState {
  if (!clubLoopSlotDue(state, slot)) return state;
  const made = weeklyProduction(state.facilities);
  return { ...state, clubLoop: {
    ...state.clubLoop,
    electrolytes: state.clubLoop.electrolytes + made.electrolytes,
    smarts: state.clubLoop.smarts + made.smarts,
    snags: state.clubLoop.snags + made.snags,
    lastPaidSlot: { season: slot.season, elapsedIntervals: slot.elapsedIntervals },
  } };
}
