import type { GameState } from '../core/state';
import { championsSeriesResult, isChampionsSeries } from '../data/championsSeries';

function seriesWins(state: GameState, season: number): number | undefined {
  const series = state.competitions?.instances.find(i => i.season === season && isChampionsSeries(i));
  return championsSeriesResult(series, state.clubId)?.wins;
}

/** The Series finishes in preseason. Only earlier seasons can contribute honours.
 * Keep the season penalty linear (no floor to tie long careers). Even all bonuses
 * combined cannot buy back a season. */
export function careerScore(state: GameState, seasons = state.season) {
  const divisions = state.competitions?.world?.divisions ?? [];
  let highest = -1;
  let titles = 0;
  for (const row of state.history) {
    if (row.season >= seasons || !row.premiership) continue;
    const rank = divisions.find(d => d.id === row.league?.leagueId)?.rank ?? -1;
    if (rank > highest) {
      highest = rank;
      titles++;
    }
  }
  const cups = state.competitionRewards.filter(r => r.season < seasons && r.status === 'settled'
    && r.definitionId.endsWith(':open-cup') && r.receipts.some(receipt =>
      receipt.kind === 'honour' && receipt.clubId === state.clubId)).length;
  const wins = state.competitions?.individualChallenges?.filter(c => c.season < seasons
    && c.clubId === state.clubId && c.status === 'completed' && c.award?.honour) ?? [];
  const breakTheLine = wins.filter(c => c.editionId === 'showground').length;
  const invitational = wins.filter(c => c.editionId === 'invitational').length;
  const base = 10000 - 100 * (seasons - 1);
  const honours = Math.min(60, 10 * titles + 5 * (cups + breakTheLine + invitational));
  const difficulty = state.settings.difficulty;
  const bonus = { easy: 0, normal: 10, hard: 20 }[difficulty];
  return { seasons, titles, cups, breakTheLine, invitational, base, honours, difficulty, bonus, score: base + honours + bonus };
}

/** Award only on the winning transition, never on loading a pre-score sweep. */
export function settleCareerCompletion(before: GameState, state: GameState): GameState {
  if (state.careerCompletion || seriesWins(state, state.season) !== 2 || seriesWins(before, state.season) === 2) return state;
  return { ...state, careerCompletion: { season: state.season, score: careerScore(state).score } };
}

export function validCareerCompletion(state: GameState): boolean {
  if (state.careerCompletion === undefined) return true;
  const { season, score } = state.careerCompletion;
  const won = season === state.season ? seriesWins(state, season) === 2
    : state.history.some(row => row.season === season && row.league?.championsSeries?.wins === 2);
  return won && score === careerScore(state, season).score;
}
