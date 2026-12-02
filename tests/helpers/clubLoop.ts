// The club loop (#963) is required from save v53. An older fixture used as a
// current career carries what the migration gives it: nothing banked and the
// slot it is on marked as paid. A current career written as an older format
// drops it.
import { openClubLoop, SAVE_VERSION, type ClubLoopState } from '../../src/core/state';
import { STARTING_REPUTATION, supporterCount, supporterMilestonesPassed } from '../../src/systems/supporters';

type Dated = { season: number; reputation?: number; competitions?: { calendar?: { elapsedIntervals: number } } };

/** The club loop the migrations give an older save: nothing banked, the slot it is on
 *  paid, and (v59, #984) every milestone its supporter count already passes reached. */
export function migratedClubLoop(old: Dated): ClubLoopState {
  const count = supporterCount(old.reputation ?? STARTING_REPUTATION);
  return { ...openClubLoop(old.season, old.competitions?.calendar?.elapsedIntervals ?? 0),
    supporters: { reached: supporterMilestonesPassed(count), seasonStart: count } };
}

/** An older save as the migration leaves it: the current version and a fresh club loop. */
export function asCurrent<T extends Dated>(old: T): T & { version: typeof SAVE_VERSION; clubLoop: ClubLoopState } {
  return { ...old, version: SAVE_VERSION, clubLoop: migratedClubLoop(old) };
}

/** A current career without its club loop, to write it as an older format. */
export function withoutClubLoop<T extends object>(state: T): Omit<T, 'clubLoop'> {
  const { clubLoop: _clubLoop, ...rest } = state as T & { clubLoop?: unknown };
  return rest;
}

/** A current career written as v53–v55: the club loop as Stage 1 left it, without
 *  Stage 3a's missions and the scouts' count (v56, #992), Stage 4's kit bag (v57, #1006),
 *  Stage 3b's sponsors (v58, #1017) or Stage 2's supporters and outreach (v59, #984). */
export function withStage1ClubLoop<T extends { clubLoop: ClubLoopState }>(state: T): Omit<T, 'clubLoop'> & { clubLoop: Omit<ClubLoopState, 'missions' | 'recruitRefresh' | 'gear' | 'sponsors' | 'supporters' | 'outreach'> } {
  const { missions: _missions, recruitRefresh: _refresh, gear: _gear, sponsors: _sponsors, supporters: _supporters, outreach: _outreach, ...clubLoop } = state.clubLoop;
  return { ...state, clubLoop };
}

/** A current career written as v56: the club loop without Stage 4's kit bag (v57, #1006),
 *  Stage 3b's sponsors (v58, #1017) or Stage 2's supporters and outreach (v59, #984). */
export function withStage3aClubLoop<T extends { clubLoop: ClubLoopState }>(state: T): Omit<T, 'clubLoop'> & { clubLoop: Omit<ClubLoopState, 'gear' | 'sponsors' | 'supporters' | 'outreach'> } {
  const { gear: _gear, sponsors: _sponsors, supporters: _supporters, outreach: _outreach, ...clubLoop } = state.clubLoop;
  return { ...state, clubLoop };
}

/** A current career written as v57: the club loop without Stage 3b's sponsors (v58, #1017)
 *  or Stage 2's supporters and outreach (v59, #984). */
export function withStage4ClubLoop<T extends { clubLoop: ClubLoopState }>(state: T): Omit<T, 'clubLoop'> & { clubLoop: Omit<ClubLoopState, 'sponsors' | 'supporters' | 'outreach'> } {
  const { sponsors: _sponsors, supporters: _supporters, outreach: _outreach, ...clubLoop } = state.clubLoop;
  return { ...state, clubLoop };
}

/** A current career written as v58: the club loop without Stage 2's supporters and outreach (v59, #984). */
export function withStage3bClubLoop<T extends { clubLoop: ClubLoopState }>(state: T): Omit<T, 'clubLoop'> & { clubLoop: Omit<ClubLoopState, 'supporters' | 'outreach'> } {
  const { supporters: _supporters, outreach: _outreach, ...clubLoop } = state.clubLoop;
  return { ...state, clubLoop };
}
