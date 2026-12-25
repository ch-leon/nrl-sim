// #1355. A log entry is also the receipt for this run and unit, including a pause.
import type { GameState } from '../../core/state';
import { MINI_MISSIONS, type MiniMissionLogEntry, type MiniMissionResult, type MiniMissionRun, type MiniMissionUnit } from '../../data/miniMissions';

export interface MiniMissionFact extends MiniMissionLogEntry { unit: MiniMissionUnit }
type Progress = MiniMissionRun | MiniMissionResult;

/** Saved endings that the player reads back at his renewal (promises.ts). Careers hold this text and
 *  it is compared later, so it stays as it is; miniMissionReason gives the words shown. */
export const COACH_ENDED = 'The coach ended the mission.';
/** He was already out for too long, so ending it broke nothing. */
export const COACH_ENDED_ABSENT = 'The coach ended the mission. An enforced absence had left too few chances.';
export const MISSED_START = 'A missed start left too few games this season.';

/** A saved ending in the words on screen: a mini mission is a goal inside a decision there. */
export function miniMissionReason(reason: string): string {
  return reason.replace('The coach ended the mission.', 'You ended the goal.');
}

export function endMiniMission(run: Progress, closedAt: number, reason: string): MiniMissionResult {
  if (run.phase !== 'active') return run;
  const result: MiniMissionResult = { ...run, phase:'ended', closedAt, reason, reviewed:false };
  if (run.curfew?.omitAt !== undefined) {
    const {omitAt,...curfew} = run.curfew;
    result.curfew = curfew;
  }
  return result;
}

/** The slot a season's Week 1 counts from, while that season's calendar is still on file. */
export function miniMissionSeasonStart(s: GameState, season: number): number | undefined {
  return season === s.season ? s.competitions?.leagueCareer?.accepted?.startInterval
    : s.history.find(h => h.season === season)?.league?.startInterval;
}

/** The week a finished run ended (#1808), counted from its season's start. Settlement
 * dates an ending to its own week. One called off by hand is saved against the last
 * week settled, and validation relies on that, so the week is put right here. */
export function miniMissionClosedWeek(r: MiniMissionResult, start: number): number {
  return r.closedAt - start + Number(r.reason === COACH_ENDED || r.reason === COACH_ENDED_ABSENT);
}

export function miniMissionLastChance(run: Progress, opportunities = Infinity): boolean {
  const { goals, budget } = MINI_MISSIONS[run.terms.kind];
  return run.phase === 'active' && goals.length - run.won === Math.min(opportunities, budget - run.used);
}

export function stepMiniMission(run: Progress, fact: MiniMissionFact): Progress {
  const { unit, goals, budget } = MINI_MISSIONS[run.terms.kind];
  if (run.phase !== 'active' || unit !== fact.unit || fact.slot <= (run.log[run.log.length - 1]?.slot ?? run.acceptedAt)
    || run.log.some(row => row.key === fact.key)) return run;
  const { key, slot, proof, reason, opponent } = fact;
  const logged = { ...run, log: [...run.log, { key, slot, proof, reason, ...(opponent ? {opponent} : {}), ...(fact.xp !== undefined ? {xp:fact.xp} : {}) }] };
  if (proof === 'pause') return logged;
  const used = run.used + 1;
  const won = run.won + Number(goals[run.won] === proof);
  const next = { ...logged, used, won };
  if (won === goals.length) return { ...next, phase: 'complete', closedAt: slot, reason, reviewed: false };
  if (goals.length - won > budget - used) return endMiniMission(next, slot, reason);
  return next;
}
