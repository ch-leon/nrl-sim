// Reproduce trajectories recorded before revision 37. Only use for tests
// whose seed, event tick or scripted sequence depends on the old movement.
// Also restores the pre-rev-41 gas (0.5 s base tank, no line-break second wind).
// Replay the old uncapped defensive line too (before revision 44), and no quick play-the-ball
// edge on a short line (before revision 46), and the hooker always at dummy-half (dhCover),
// and set plays that launch out of reach and get 60 ticks (before revision 52), first in the list first (before revision 53),
// and nobody held by a play's lead man (before revision 55).
import { onTestFinished } from 'vitest';
import { PLAYS_BY_ID, type PlayId } from '../../src/data/plays';
import { applyTuning } from '../../src/match/league/tuning';

/** The half's pick before revision 53 (#1815). */
export const BEFORE_PICK_SUITS = { 'plays.auto.suits': 0 };

/** The rules a play's runners followed before #1817: nobody holds a defender, and nobody times his run. */
export const BEFORE_RUNNERS_TIME = { 'plays.holdTicks': 0, 'plays.runOnM': 2.5, 'plays.timeRunM': 999 };

/** Set plays as they ran before revision 52 (#1814). */
export const BEFORE_PLAYS_FINISH = { ...BEFORE_PICK_SUITS, ...BEFORE_RUNNERS_TIME, 'plays.scriptTicks': 60, 'plays.launchSlackM': 999, 'plays.closeUp': 0 };

export const BEFORE_RUNNING_LINES = {
  ...BEFORE_PLAYS_FINISH,
  'touch.autoGround': 1,
  'live.holdGoalLine': 0, 'live.meetPassM': 0, 'live.shortLineBust': 0, 'dhCover.on': 0, 'live.restartChaseOn': 0,
  'runningLines.on': 0, 'live.fullbackEarlyPull': 0.6, 'gas.tankBase': 0.5, 'gas.breakRefill': 0,
};

/** What the catalogue said before revision 55 (#1817), which no knob reaches. */
const OLD_BUST: Partial<Record<PlayId, number>> = { 'block-play': 0.1, 'inside-ball': 0.08, 'short-side-raid': 0.06 };

export function replayBeforeRunningLines(): void {
  onTestFinished(applyTuning(BEFORE_RUNNING_LINES));
  for (const [id, broken] of Object.entries(OLD_BUST)) {
    const mods = PLAYS_BY_ID[id as PlayId].mods, now = mods.broken;
    mods.broken = broken;
    onTestFinished(() => { if (now !== undefined) mods.broken = now; });
  }
}
