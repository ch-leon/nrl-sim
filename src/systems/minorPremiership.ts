import type { GameState } from '../core/state';
import { divisionForClub } from '../data/competitionDivisions';
import { completedRegularFixtures } from '../data/leagueCareer';
import { competitionLadder } from './competitionCalendar';
import { grantClubGear } from './gear';

export function clubMinorPremiership(state: Pick<GameState, 'clubId' | 'competitions' | 'season'>) {
  const { competitions, clubId, season } = state;
  if (!competitions?.leagueCareer || !competitions.world) return undefined;
  const membership = divisionForClub(competitions.world, competitions.instances, clubId);
  if (!membership || membership.instance.season !== season || !completedRegularFixtures(membership.instance)) return undefined;
  const leader = competitionLadder(membership.instance)[0];
  return leader?.clubId === clubId ? { league: membership.division.name, season, leader } : undefined;
}

/** Book the reward in the same checkpoint as the ladder result. */
export function settleMinorPremiership(before: GameState, state: GameState) {
  const honour = clubMinorPremiership(state);
  if (!honour) return { state };
  const rewarded = grantClubGear(state, 'goldLaces');
  const unlockedLaces = rewarded !== state;
  return {
    state: rewarded,
    // A repeat season earns the honour again. An older active save can still earn its missing gear.
    celebration: unlockedLaces || !clubMinorPremiership(before) ? { ...honour, unlockedLaces } : undefined,
  };
}
