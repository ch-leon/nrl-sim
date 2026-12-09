import type { GameState } from '../core/state';
import { gearDef } from '../data/gear';
import { clubLoopOn } from './clubLoop';

const cap = gearDef('scrumCap');

/** The cap keeps its existing Kit Bag award. The higher-tier displays read saved titles. */
export const LEAGUE_TITLE_REWARDS = [
  { name: cap.name, preview: cap.effect, earned: `In your Kit Bag. ${cap.effect}` },
  { name: 'The Milk-Crate Pennant', preview: 'Will hang at the club entrance with the winning season.',
    earned: 'Hangs at the club entrance with the season you won it.' },
  { name: 'The Big Tin Lid', preview: 'Will go beneath the home scoreboard and in History → Trophies.',
    earned: 'On display beneath the home scoreboard and in History → Trophies.' },
] as const;

type TitleReward = typeof LEAGUE_TITLE_REWARDS[number];

export function leagueTitleRewards(state: GameState): { pennantSeason?: number; trophySeason?: number } {
  if (!clubLoopOn(state)) return {};
  const divisions = state.competitions?.world?.divisions ?? [];
  let championship = Infinity;
  let premier = Infinity;
  for (const { season, premiership, league } of state.history) {
    if (!premiership || !league || league.championId !== state.clubId) continue;
    const rank = divisions.find(division => division.id === league.leagueId)?.rank;
    if (rank === 1) championship = Math.min(championship, season);
    if (rank === 2) premier = Math.min(premier, season);
  }
  return {
    ...(championship < premier ? { pennantSeason: championship } : {}),
    ...(Number.isFinite(premier) ? { trophySeason: premier } : {}),
  };
}

export function titleRewardsEarnedIn(state: GameState, season: number): TitleReward[] {
  if (!clubLoopOn(state)) return [];
  const { pennantSeason, trophySeason } = leagueTitleRewards(state);
  const cap = state.clubLoop.gear.owned.some(item =>
    item.gearId === 'scrumCap' && item.source === 'leagueTitle' && item.season === season);
  return [
    ...(cap ? [LEAGUE_TITLE_REWARDS[0]] : []),
    ...(pennantSeason === season ? [LEAGUE_TITLE_REWARDS[1]] : []),
    ...(trophySeason === season ? [LEAGUE_TITLE_REWARDS[2]] : []),
  ];
}
