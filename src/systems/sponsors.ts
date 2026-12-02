// src/systems/sponsors.ts — the club loop's named sponsors (Stage 3b,
// docs/specs/club-loop-stage-3b-sponsors.md). For now only the read models later
// issues use; the sit-down rules join them in #1019. Pure. Not Card Week's sponsor
// deals (sponsorDeals.ts).
import type { GameState } from '../core/state';
import { SIGN_SPACES, type SponsorId } from '../data/sponsors';

/** The best Sponsor Board placed, as a level 1 to 3; 0 with none. */
export function sponsorBoardLevel(state: Pick<GameState, 'facilities'>): number {
  return state.facilities.reduce((m, f) => (f.defId === 'sponsorBoard' ? Math.max(m, f.level) : m), 0);
}

/** Is the sponsor signed? True from the moment it signs, whatever happens to the board. */
export function sponsorSigned(state: Pick<GameState, 'clubLoop'>, id: SponsorId): boolean {
  return state.clubLoop.sponsors.signed.includes(id);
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
