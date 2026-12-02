// The club loop (#963) is required from save v53. An older fixture used as a
// current career carries what the migration gives it: nothing banked and the
// slot it is on marked as paid. A current career written as an older format
// drops it.
import { openClubLoop, SAVE_VERSION, type ClubLoopState } from '../../src/core/state';

type Dated = { season: number; competitions?: { calendar?: { elapsedIntervals: number } } };

/** The club loop the v53 migration gives an older save. */
export function migratedClubLoop(old: Dated): ClubLoopState {
  return openClubLoop(old.season, old.competitions?.calendar?.elapsedIntervals ?? 0);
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
 *  Stage 3a's missions and the scouts' count (v56, #992), Stage 4's kit bag (v57, #1006)
 *  or Stage 3b's sponsors (v58, #1017). */
export function withStage1ClubLoop<T extends { clubLoop: ClubLoopState }>(state: T): Omit<T, 'clubLoop'> & { clubLoop: Omit<ClubLoopState, 'missions' | 'recruitRefresh' | 'gear' | 'sponsors'> } {
  const { missions: _missions, recruitRefresh: _refresh, gear: _gear, sponsors: _sponsors, ...clubLoop } = state.clubLoop;
  return { ...state, clubLoop };
}

/** A current career written as v56: the club loop without Stage 4's kit bag (v57, #1006)
 *  or Stage 3b's sponsors (v58, #1017). */
export function withStage3aClubLoop<T extends { clubLoop: ClubLoopState }>(state: T): Omit<T, 'clubLoop'> & { clubLoop: Omit<ClubLoopState, 'gear' | 'sponsors'> } {
  const { gear: _gear, sponsors: _sponsors, ...clubLoop } = state.clubLoop;
  return { ...state, clubLoop };
}

/** A current career written as v57: the club loop without Stage 3b's sponsors (v58, #1017). */
export function withStage4ClubLoop<T extends { clubLoop: ClubLoopState }>(state: T): Omit<T, 'clubLoop'> & { clubLoop: Omit<ClubLoopState, 'sponsors'> } {
  const { sponsors: _sponsors, ...clubLoop } = state.clubLoop;
  return { ...state, clubLoop };
}
