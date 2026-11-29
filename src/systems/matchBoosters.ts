import { STAT_MAX } from '../config';
import type { GameState, Player, Position } from '../core/state';
import { CARD_BOOSTER, cardDefById, type BoosterCardDef } from '../data/cards';
import type { TraitLevel } from '../data/traits';
import { leagueSeasonView } from './leagueSeasonView';
import { isSelectable, LINEUP_SLOTS, resolveLineup, statsAt } from './lineup';
import { clubReservations } from './playerAvailability';
import { injuryRecoveryPerWeek } from './training';

export function boosterMatch(state: GameState) {
  const view = leagueSeasonView(state);
  const next = view?.next;
  if (!view || !next || next.slot === null) return;
  const { fixture } = next;
  const rivalId = fixture.homeId === state.clubId ? fixture.awayId : fixture.homeId;
  const opponent = state.league.clubs.find(c => c.id === rivalId)?.name ?? rivalId;
  const stage = next.stageKind === 'league' ? `Round ${fixture.round}` : next.stageLabel;
  const recovered = view.currentFixtures.some(f => f.status === 'completed'
    && [f.fixture.homeId, f.fixture.awayId].includes(state.clubId));
  return { week: next.slot, recoveries: next.slot - state.week + Number(!recovered),
    label: `${stage} v ${opponent}` };
}

function availableForMatch(state: GameState, match: NonNullable<ReturnType<typeof boosterMatch>>): { player: Player; slot?: Position }[] {
  const away = new Set(clubReservations(state).filter(r => r.week === match.week).map(r => r.playerId));
  const injuryRecovery = match.recoveries * injuryRecoveryPerWeek(state.facilities);
  // Recovery runs before kick-off. A ban is served on the fixture, so a gap
  // before the next match cannot use up any of its remaining weeks.
  const squad = state.squad.map(player => ({
    ...player,
    injuredWeeks: Math.max(0, player.injuredWeeks - injuryRecovery),
  }));
  const starters = resolveLineup(state.lineup, squad, away).starters.flatMap((player, i) =>
    player ? [{ player, slot: LINEUP_SLOTS[i]! }] : []);
  const starterIds = new Set(starters.map(({ player }) => player.id));
  const others = squad.filter(p => !starterIds.has(p.id) && isSelectable(p, away))
    .sort((a, b) => a.name.localeCompare(b.name)).map(player => ({ player }));
  return [...starters, ...others];
}

export function boosterTargets(state: GameState, match: NonNullable<ReturnType<typeof boosterMatch>>) {
  const boosted = new Set(state.cardWeek?.matchBoosters?.map(b => b.playerId));
  return availableForMatch(state, match).filter(({ player }) => !boosted.has(player.id));
}

export function boosterStatLine(player: Player, def: BoosterCardDef, level: TraitLevel, match: string, slot?: Position): string {
  const before = slot ? statsAt(player, slot)[def.stat] : player.stats[def.stat];
  return `${def.statLabel} ${before} → ${Math.min(STAT_MAX, before + CARD_BOOSTER.GAIN[level])} for ${match}`;
}

export function lineupBoosterLabels(state: GameState): ReadonlyMap<string, string> {
  const labels = new Map<string, string>();
  const boosts = state.cardWeek?.matchBoosters;
  if (!boosts?.length) return labels;
  const match = boosterMatch(state);
  const slots = new Map(match ? availableForMatch(state, match).map(t => [t.player.id, t.slot]) : []);
  for (const boost of boosts) {
    const player = state.squad.find(p => p.id === boost.playerId);
    const def = cardDefById(boost.cardId);
    if (player && def?.kind === 'booster') {
      labels.set(player.id, boosterStatLine(player, def, boost.level, match?.label ?? 'the next match', slots.get(player.id)));
    }
  }
  return labels;
}
