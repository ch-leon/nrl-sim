// src/systems/sponsors.ts — the club loop's named sponsors (Stage 3b,
// docs/specs/club-loop-stage-3b-sponsors.md). For now only the read models later
// issues use; the sit-down rules join them in #1019. Pure. Not Card Week's sponsor
// deals (sponsorDeals.ts).
import type { GameState } from '../core/state';
import { SIGN_SPACES, SPONSOR_IDS, SPONSORS, type SponsorId } from '../data/sponsors';
import { sponsorQuestDone } from './sponsorQuests';
import { supporterMilestoneReached } from './supporters';

/** The best Sponsor Board placed, as a level 1 to 3; 0 with none. */
export function sponsorBoardLevel(state: Pick<GameState, 'facilities'>): number {
  return state.facilities.reduce((m, f) => (f.defId === 'sponsorBoard' ? Math.max(m, f.level) : m), 0);
}

/** Is the sponsor signed? True from the moment it signs, whatever happens to the board. */
export function sponsorSigned(state: Pick<GameState, 'clubLoop'>, id: SponsorId): boolean {
  return state.clubLoop.sponsors.signed.includes(id);
}

/**
 * Has the sponsor seen what it wanted (#1018)? Its supporter milestone is reached
 * or its quest is done; both stay so. Dazza's Discount Utes wants neither and is
 * always unlocked: needing a Sponsor Board is the sit-down's own check (#1019).
 */
export function sponsorUnlocked(state: Pick<GameState, 'clubLoop'>, id: SponsorId): boolean {
  const unlock = SPONSORS[id].unlock;
  return unlock.kind === 'board' || (unlock.kind === 'quest' ? sponsorQuestDone(state, unlock.quest)
    : supporterMilestoneReached(state, unlock.milestone));
}

/** How many signs the Sponsor Board holds: 0, 3, 5 or 8 by its level. */
export function signSpaces(state: Pick<GameState, 'facilities'>): number {
  return SIGN_SPACES[Math.min(sponsorBoardLevel(state), SIGN_SPACES.length - 1)] ?? 0;
}

/** Is the sponsor signed and inside the sign spaces? The first signed hold them, in signing order. */
export function sponsorPerkOn(state: Pick<GameState, 'clubLoop' | 'facilities'>, id: SponsorId): boolean {
  const place = state.clubLoop.sponsors.signed.indexOf(id);
  return place >= 0 && place < signSpaces(state);
}

/** One named sponsor's payment for one match, as kept on the match's receipt. */
export interface SponsorPayment { id: SponsorId; amount: number }

/** The sponsors that pay cash at a match kicked off now: signed, inside the sign spaces and with a cash rule, in signing order. */
export function payingSponsors(state: Pick<GameState, 'clubLoop' | 'facilities'>): SponsorId[] {
  return state.clubLoop.sponsors.signed.filter(id => SPONSORS[id].pay !== null && sponsorPerkOn(state, id));
}

/**
 * What each of the paying sponsors pays for one played match: its percentage of
 * the match base, by its rule ("each match" always, "each home game" at the club's
 * own ground, "each win" on a win). Those that pay nothing are left out. Pure; the
 * caller decides whether the match counts at all (trials, byes, forfeits and
 * cancellations pay nothing).
 */
export function sponsorPayments(ids: readonly SponsorId[], matchBase: number,
  venue: 'home' | 'away' | 'neutral', result: 'win' | 'draw' | 'loss'): SponsorPayment[] {
  const out: SponsorPayment[] = [];
  for (const id of ids) {
    const pay = SPONSORS[id].pay;
    if (!pay || (pay.when === 'home' && venue !== 'home') || (pay.when === 'win' && result !== 'win')) continue;
    const amount = Math.round(matchBase * pay.percent / 100);
    if (amount > 0) out.push({ id, amount });
  }
  return out;
}

/** Is `id` the id of one of the eight sponsors that pays cash? For save validation. */
export function isCashSponsorId(id: unknown): id is SponsorId {
  return typeof id === 'string' && (SPONSOR_IDS as readonly string[]).includes(id) && SPONSORS[id as SponsorId].pay !== null;
}
