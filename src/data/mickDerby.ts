import type { GameState } from '../core/state';
import type { IndividualChallengeRecord } from './individualChallenges';

export const MICK_CARD = 'finnMarlow';
export const MICK_NAME = 'Finn Marlow';
export const MICK_SEED = 941;
export const CARRY_TARGET = 4;
export const MICK_TARGET = 'Win the Invitational or score four points across your three regular carries to unlock Finn’s card for future careers.';
export type MickPreset = 'thin' | 'ready';
export interface MickBranch {
  preset: MickPreset;
  participantId: string;
  decision: 'pending' | 'send' | 'keep' | 'expired';
  expiredReason?: string;
}

export function derbyBranch(state: Pick<GameState,'roguelite' | 'season'>) {
  return state.season === 1 ? state.roguelite?.mick : undefined;
}

export function mickCardEarned(branch: MickBranch | undefined, records: readonly IndividualChallengeRecord[] = []): boolean {
  return branch?.decision === 'send' && records.some(r => r.editionId === 'invitational' && r.season === 1
    && r.participantId === branch.participantId && r.status === 'completed' && r.contest?.progress.result != null
    && (r.contest.progress.result === 'won' || r.contest.progress.playerScore >= CARRY_TARGET));
}
