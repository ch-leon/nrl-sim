// The Big Three's chase (#1871, docs/specs/career-competitions.md): when the player's
// club wins the region's top league, each Big Three club aims higher next season. The
// raised levels live in the saved world, and the season's entry receipt keeps what each
// club did over the summer, so the coach is told before the season starts. No Phaser.
import type { GameState } from '../core/state';
import { bigThreeOf, raisedBigThree } from '../content/career/bigThree';
import { divisionForClub } from '../data/competitionDivisions';
import type { BigThreeReport } from '../data/leagueEntryReceipt';
import { overallRating } from '../data/player';

/** The player's club won the finals title in the region's top league in the season just closed. */
export function wonTopLeague(state: GameState): boolean {
  const { world, leagueCareer } = state.competitions ?? {};
  const top = world?.divisions[world.divisions.length - 1];
  return !!top && leagueCareer?.close?.season === state.season
    && leagueCareer.close.leagues.some(l => l.leagueId === top.id && l.championId === state.clubId);
}

/** Each Big Three club's level this season and next, from a closed season. Empty for a career without them. */
export function nextBigThree(state: GameState): { clubId: string; from: number; to: number }[] {
  const levels = Object.fromEntries(bigThreeOf(state.competitions?.world));
  const next = wonTopLeague(state) ? raisedBigThree(levels) : levels;
  return Object.entries(levels).map(([clubId, from]) => ({ clubId, from, to: next[clubId]! }));
}

/** What each Big Three club did between the closed season and the one now open. */
export function bigThreeReport(closed: GameState, opened: GameState): BigThreeReport[] {
  return nextBigThree(closed).map(({ clubId, from, to }) => {
    const before = closed.league.clubs.find(c => c.id === clubId)!;
    const now = opened.league.clubs.find(c => c.id === clubId)!;
    const had = new Set(before.squad!.map(p => p.id));
    return {
      clubId, level: { from, to }, strength: { from: before.strength, to: now.strength },
      signed: now.squad!.filter(p => !had.has(p.id) && p.emergencyDealEndSeason === undefined)
        .map(p => ({ playerId: p.id, name: p.name, position: p.position, rating: Math.round(overallRating(p)) }))
        .sort((a, b) => b.rating - a.rating || a.playerId.localeCompare(b.playerId)),
    };
  });
}

/**
 * The summer's report while it is news: before the season's first week is played, and
 * only when the club is in the Big Three's league or a title has lifted them.
 */
export function bigThreeNews(state: GameState): { reports: BigThreeReport[]; chasing: boolean } | null {
  const c = state.competitions;
  const accepted = c?.leagueCareer?.accepted;
  const reports = accepted?.annualChanges?.bigThree;
  if (!c?.world || !accepted || !reports || c.leagueCareer!.phase !== 'active' || accepted.season !== state.season || state.week !== 1) return null;
  const chasing = reports.some(r => r.level.to > r.level.from);
  const field = divisionForClub(c.world, c.instances, state.clubId)?.instance.entrantIds ?? [];
  return chasing || reports.some(r => field.includes(r.clubId)) ? { reports, chasing } : null;
}
