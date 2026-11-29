import { STAT_MAX } from '../config';
import type { GameState, Player } from '../core/state';
import { CARD_BOOSTER, cardDefById, type BoosterCardDef } from '../data/cards';
import type { TraitLevel } from '../data/traits';
import { leagueSeasonView } from './leagueSeasonView';
import { isSelectable, resolveLineup } from './lineup';
import { clubReservations } from './playerAvailability';
import { injuryRecoveryPerWeek } from './training';

export function boosterMatch(state: GameState) {
  const next = leagueSeasonView(state)?.next;
  if (!next || next.slot === null) return;
  const { fixture, instance } = next;
  const rivalId = fixture.homeId === state.clubId ? fixture.awayId : fixture.homeId;
  const opponent = state.league.clubs.find(c => c.id === rivalId)?.name ?? rivalId;
  const stage = next.stageKind === 'league' ? `Round ${fixture.round}`
    : instance.definition.format.kind === 'league' ? next.stageLabel : `${instance.definition.name} · ${next.stageLabel}`;
  return { week: next.slot, label: `${stage} v ${opponent}` };
}

export function boosterTargets(state: GameState, match: NonNullable<ReturnType<typeof boosterMatch>>): Player[] {
  const away = new Set(clubReservations(state).filter(r => r.week === match.week).map(r => r.playerId));
  const waits = Math.max(0, match.week - state.week);
  const injuryRecovery = waits * injuryRecoveryPerWeek(state.facilities);
  const squad = state.squad.map(player => ({
    ...player,
    injuredWeeks: Math.max(0, player.injuredWeeks - injuryRecovery),
    suspendedWeeks: Math.max(0, (player.suspendedWeeks ?? 0) - waits),
  }));
  const starters = resolveLineup(state.lineup, squad, away).starters.flatMap(p => p ? [p] : []);
  const starterIds = new Set(starters.map(p => p.id));
  const boosted = new Set(state.cardWeek?.matchBoosters?.map(b => b.playerId));
  const others = squad.filter(p => !starterIds.has(p.id)).sort((a, b) => a.name.localeCompare(b.name));
  return [...starters, ...others].filter(p => isSelectable(p, away) && !boosted.has(p.id));
}

export function boosterStatLine(player: Player, def: BoosterCardDef, level: TraitLevel, match: string): string {
  const before = player.stats[def.stat];
  return `${def.statLabel} ${before} → ${Math.min(STAT_MAX, before + CARD_BOOSTER.GAIN[level])} for ${match}`;
}

export function lineupBoosterLabels(state: GameState): ReadonlyMap<string, string> {
  const labels = new Map<string, string>();
  const boosts = state.cardWeek?.matchBoosters;
  if (!boosts?.length) return labels;
  const match = boosterMatch(state);
  for (const boost of boosts) {
    const player = state.squad.find(p => p.id === boost.playerId);
    const def = cardDefById(boost.cardId);
    if (player && def?.kind === 'booster') {
      labels.set(player.id, boosterStatLine(player, def, boost.level, match?.label ?? 'the next match'));
    }
  }
  return labels;
}
