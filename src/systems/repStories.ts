import type { Events } from '../core/events';
import type { GameState } from '../core/state';
import { REP_TITLE, repLabel, type RepLine, type RepReceipt, type RepSeries } from '../data/repFooty';
import { fmtMoney } from '../utils/money';
import { currentRepSeries } from './repDuty';
import { repHonours, repReturns, repTally } from './repHonours';

export function repScore(g: RepReceipt): string {
  return `${repLabel('bush')} ${g.bush}–${g.beach} ${repLabel('beach')}`;
}

export function repSeriesLine(s: RepSeries): string {
  const { bush, beach } = repTally(s, true);
  return `Series ${bush}–${beach}`;
}

export function repPlayerLine(p: RepLine): string {
  const stats = p.played ? `${p.tries} ${p.tries === 1 ? 'try' : 'tries'} · ${p.tackles} ${p.tackles === 1 ? 'tackle' : 'tackles'}` : 'Unused reserve';
  return `${p.name} · ${stats}${p.xp ? ' · +' + Number(p.xp.toFixed(2)) + ' XP' : ''}${p.injury ? ' · Out ' + p.injury + 'w' : ''}`;
}

export function repWeekLines(state: GameState, season: number, since: number) {
  const series = currentRepSeries(state);
  if (!series || series.season !== season) return [];
  return series.games.flatMap(g => {
    if (g.week < since || g.week >= state.week) return [];
    if (g.status === 'cancelled') return [`${REP_TITLE} · Week ${g.week} called off. Everyone stayed home.`];
    if (g.status !== 'played') return [];
    const tally = repSeriesLine({ ...series, games: series.games.filter(r => r.week <= g.week) });
    return [`${repScore(g)} · ${tally}`,
      ...g.players.filter(p => p.clubId === state.clubId).map(repPlayerLine),
      ...(g.payment ? [`Club payment +${fmtMoney(g.payment)}`] : []),
      ...(g.refusal ? [`${g.refusal.name} stayed home · −${g.refusal.cost} morale`] : [])];
  });
}

/** Sent only from the successful save callback, including a deferred retry. */
export function repNews(before: GameState, after: GameState): Events['ui:notify'][] {
  const series = currentRepSeries(after);
  if (!series) return [];
  const item = series.games.find(g => g.week === before.week);
  if (item?.status !== 'played') return [];
  const news: Events['ui:notify'][] = [{ kind: 'info', quiet: true,
    text: `${REP_TITLE} · ${repScore(item)} · ${repSeriesLine(series)}` }];
  for (const p of item.players) {
    if (p.clubId !== before.clubId || repHonours(before, p.playerId).first) continue;
    news.push({ id: `rep-first-${p.playerId}`, kind: 'success', from: 'coach', mood: 'pleased',
      text: `First rep call for ${p.name}! That’s his ${repLabel(p.side)} jumper to keep.` });
  }
  return news;
}

/** Read from the last saved week. A skipped club game consumes the same return at full time. */
export function repCommentary(state: GameState, ids: string[]): Record<string, string> | undefined {
  if (!state.competitions?.repFooty || !ids.length) return;
  const byId = new Map(state.squad.map(p => [p.id, p.name]));
  const back = repReturns(state, new Set(ids));
  if (!back.length) return;
  return Object.fromEntries(back.map(p => [p.playerId, byId.get(p.playerId) ?? p.name]));
}
