// Supporters (#983): the face the coach sees on reputation. The save keeps one
// number, GameState.reputation (1 to 100), and every rule keeps reading it. The
// coach never sees that number: he sees a head count, the crowd a home game
// draws on ordinary form before the stand's seats cap it. Pure; no state.

import { ECON } from '../config';

/** Supporters one reputation point is worth (ECON.ATTEND_PER_REP, 30). */
export const SUPPORTERS_PER_REP = ECON.ATTEND_PER_REP;

/** The head count for a reputation: ATTEND_BASE + reputation × ATTEND_PER_REP (a new club's 30 is 1,200). */
export function supporterCount(reputation: number): number {
  return ECON.ATTEND_BASE + reputation * ECON.ATTEND_PER_REP;
}

/** A reputation change as a supporter change: +1 is +30. */
export function supporterDelta(reputationDelta: number): number {
  return reputationDelta * SUPPORTERS_PER_REP;
}

/** A head count as the coach reads it, thousands-separated: "1,200". */
export function fmtSupporters(n: number): string {
  return Math.round(n).toLocaleString('en-US');
}

/** The head count at a reputation, written: "1,200". */
export function supportersText(reputation: number): string {
  return fmtSupporters(supporterCount(reputation));
}

/** A reputation change as a signed head count, with the minus News money lines use: "+30", "−60", "+1,200". */
export function signedSupporters(reputationDelta: number): string {
  const d = supporterDelta(reputationDelta);
  return `${d < 0 ? '−' : '+'}${fmtSupporters(Math.abs(d))}`;
}

/** A reputation change written as supporters: "+30 supporters", "−60 supporters". */
export function supporterChangeText(reputationDelta: number): string {
  return `${signedSupporters(reputationDelta)} supporters`;
}

/** A reputation gate as the coach reads it: "Needs 1,800 supporters. You have 1,590." */
export function supporterGateText(needRep: number, haveRep?: number): string {
  const need = `Needs ${supportersText(needRep)} supporters.`;
  return haveRep === undefined ? need : `${need} You have ${supportersText(haveRep)}.`;
}
