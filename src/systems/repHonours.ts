import type { GameState } from '../core/state';
import { FINANCE_TIERS, type FinanceTier } from '../data/financeRules';
import { REP_RULES, type RepLine, type RepReceipt, type RepSeries, type RepSide } from '../data/repFooty';

export function repPayment(tier: FinanceTier): number {
  return Math.round(FINANCE_TIERS[tier].matchBase * REP_RULES.matchBaseShare);
}

export function refusalCost(series: RepSeries, id: string): number {
  const previous = series.games.filter(g => g.status === 'played' && g.refusal?.playerId === id).length;
  return REP_RULES.refusalCosts[Math.min(previous, REP_RULES.refusalCosts.length - 1)]!;
}

export function repTally(series: RepSeries, includePending = false) {
  let bush = 0, beach = 0;
  for (const game of series.games) {
    const g = includePending && game.status === 'confirmed' ? game.pending : game;
    if (g?.status !== 'played') continue;
    if (g.bush > g.beach) bush++;
    if (g.beach > g.bush) beach++;
  }
  return { bush, beach };
}

/** Only an outright series win earns a player an honour. */
export function hotplateHistory(state: GameState) {
  let holder: RepSide | undefined;
  return (state.competitions?.repFooty ?? []).flatMap(series => {
    if (series.games.length !== REP_RULES.weeks.length || series.games.some(g => g.status === 'called' || g.status === 'confirmed')) return [];
    const { bush, beach } = repTally(series);
    const winner = bush > beach ? 'bush' as const : beach > bush ? 'beach' as const : undefined;
    holder = winner ?? holder;
    return [{ season: series.season, bush, beach, winner, holder }];
  });
}

export function repHonours(state: GameState, id: string) {
  const titles = hotplateHistory(state);
  let calls = 0, appearances = 0, tries = 0, wins = 0;
  let first: { season: number; week: number } | undefined;
  for (const series of state.competitions?.repFooty ?? []) {
    const winner = titles.find(t => t.season === series.season)?.winner;
    let won = false;
    for (const g of series.games) {
      const line = g.status === 'played' && g.players.find(p => p.playerId === id);
      if (!line) continue;
      calls++;
      first ??= { season: series.season, week: g.week };
      if (line.played) {
        appearances++;
        tries += line.tries;
        if (winner === line.side) won = true;
      }
    }
    if (won) wins++;
  }
  return { calls, appearances, tries, wins, first };
}

/** The latest trip for each returning club player. Only the next appearance consumes it. */
export function repReturns(state: GameState, ids: ReadonlySet<string>): RepLine[] {
  const latest = new Map<string, RepLine>();
  for (const series of state.competitions?.repFooty ?? []) {
    for (const g of series.games) {
      if (g.status !== 'played') continue;
      for (const p of g.players) if (p.clubId === state.clubId && ids.has(p.playerId)) latest.set(p.playerId, p);
    }
  }
  return [...latest.values()].filter(p => !p.welcomed);
}

export function welcomeReps(state: GameState, ids: ReadonlySet<string>): GameState {
  const returns = new Set(repReturns(state, ids));
  if (!returns.size) return state;
  const repFooty = state.competitions!.repFooty!.map(s => ({ ...s, games: s.games.map(g => {
    if (g.status !== 'played' || !g.players.some(p => returns.has(p))) return g;
    return { ...g, players: g.players.map(p => returns.has(p) ? { ...p, welcomed: true } : p) } satisfies RepReceipt;
  }) }));
  return { ...state, competitions: { ...state.competitions!, repFooty } };
}
