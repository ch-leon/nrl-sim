import type { GameState, Player } from '../core/state';
import { supportedCampCalendar } from '../data/playerAssignments';
import { REP_RULES, REP_TEAMS, repLabel, type RepPick, type RepSeries, type RepSide } from '../data/repFooty';
import { experimentOn } from '../labs/flags';
import { injuryClearsByKickoff, kickoffSquad } from '../systems/kickoffFitness';
import { nextSeasonFixture } from '../systems/leagueSeasonView';
import { resolveLineup } from '../systems/lineup';
import { lineupAbsences } from '../systems/playerAvailability';
import { currentRepGame, currentRepSeries, repDuty } from '../systems/repDuty';
import { repSide } from '../systems/repFooty';
import { hotplateHistory, refusalCost, repHonours, repPayment } from '../systems/repHonours';
import { answerRepCall } from '../systems/repSeries';

export function showRepFooty(state: GameState) {
  const c = state.competitions;
  return !!c?.repFooty || (!!c?.leagueCareer && !state.cardWeek && !state.roguelite && (state.pack ?? 'au') === 'au'
    && experimentOn('rep-footy') && supportedCampCalendar(c, 'au'));
}

export function repProfile(state: GameState, id: string) {
  if (!showRepFooty(state)) return;
  const side = repSide(id);
  const { first, calls, appearances, tries, wins } = repHonours(state, id);
  return {
    side, label: repLabel(side),
    badge: first ? `First call · S${first.season} W${first.week}` : 'Yet to get the call',
    record: `${calls} ${calls === 1 ? 'call' : 'calls'} · ${appearances} ${appearances === 1 ? 'game' : 'games'} · ${tries} ${tries === 1 ? 'try' : 'tries'} · ${wins} series ${wins === 1 ? 'win' : 'wins'}`,
  };
}

export function engraving(row: ReturnType<typeof hotplateHistory>[number]) {
  if (row.winner) return `${repLabel(row.winner)} won`;
  return row.holder ? `${repLabel(row.holder)} retained` : 'Shared';
}

export function repDate(series: RepSeries): string {
  const week = REP_RULES.weeks.find(w => !series.games.some(g => g.week === w));
  return week ? `Next game · Week ${week}` : 'Series complete';
}

export function repPlayer(state: GameState, pick: RepPick): Player {
  const players = pick.clubId === state.clubId ? state.squad : state.league.clubs.find(c => c.id === pick.clubId)?.squad;
  return players!.find(p => p.id === pick.playerId)!;
}

/** Rebuild Saturday twice, with and without the trip. Bench cover must be a real new face. */
export function repPreview(state: GameState, support?: RepSide, keep?: string, selection?: string[]) {
  const series = currentRepSeries(state);
  const game = currentRepGame(state);
  if (!series || game?.status !== 'called') return;
  const answer = { season: state.season, week: state.week, support: support ?? series.support ?? 'bush', ...(keep ? { keep } : {}), ...(selection ? { selection } : {}) };
  const projection = answerRepCall(state, answer);
  if (!projection.ok) return;
  const projected = projection.state;
  const booking = currentRepGame(projected);
  const cancelled = booking?.status === 'cancelled';
  const team = booking?.status === 'confirmed' ? booking.travellers : [];
  const before = resolveLineup(state.lineup, kickoffSquad(state), lineupAbsences(state));
  const after = resolveLineup(state.lineup, kickoffSquad(projected), lineupAbsences(projected));
  const duty = repDuty(projected);
  const travelling = duty?.get(state.clubId);
  const old = new Set([...before.starters, ...before.bench].map(p => p?.id));
  const newBench = after.bench.filter(p => !old.has(p.id));
  const fixture = nextSeasonFixture(state);
  const opponent = fixture && state.league.clubs.find(c => c.id === (fixture.homeId === state.clubId ? fixture.awayId : fixture.homeId));
  const opposition = opponent?.squad?.filter(p => duty?.get(opponent.id)?.has(p.id)) ?? [];
  const original = new Set(game.named.map(p => p.playerId));
  const picks = [...game.named, ...team.filter(p => !original.has(p.playerId))].filter(p => p.clubId === state.clubId).map(p => {
    const player = repPlayer(state, p);
    const slot = before.starters.findIndex(q => q?.id === player.id);
    const bench = before.bench.some(q => q.id === player.id);
    const away = !!travelling?.has(player.id);
    const cover = away && slot >= 0 ? after.starters[slot] : away && bench ? newBench.shift() : undefined;
    const cost = injuryClearsByKickoff(player, state) ? refusalCost(series, player.id) : 0;
    const reason = cancelled ? 'Game called off' : keep === player.id ? 'Stays home'
      : !away ? 'Withdrawn · no penalty' : slot >= 0 ? (cover ? `${cover.name} covers` : 'No cover')
        : bench ? (cover ? `${cover.name} onto the bench` : 'Bench reshuffled') : 'Outside your 13';
    return { ...p, player, cost, away, reason, extra: !original.has(p.playerId) };
  });
  const sent = travelling?.size ?? 0;
  return { answer, picks, team, opponent, opposition, sent, cancelled,
    payment: sent * repPayment(series.tier), cost: cancelled ? 0 : picks.find(p => p.playerId === keep)?.cost ?? 0 };
}

export function supporterLine(side?: RepSide) {
  return side ? REP_TEAMS[side].chant : 'Winners scratch their name on the barbecue plate.';
}
