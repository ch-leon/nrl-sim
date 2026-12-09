import type { GameState } from '../core/state';
import { homeGate } from '../systems/economy';
import { getCurrentFixture, isFinalsRound } from '../systems/fixtures';
import { leagueChoiceRequired } from '../systems/leagueSeasonView';

export type GroundsMatchWeek =
  | { kind: 'training' }
  | { kind: 'away'; opponentId: string }
  | { kind: 'home' | 'final'; opponentId: string; occupancy: number };

/** The occasion comes from this week's actual tie and the match-day gate forecast. */
export function groundsMatchWeek(state: GameState, fixture = getCurrentFixture(state, state.clubId)): GroundsMatchWeek {
  if (!fixture || fixture.result || fixture.unplayed || leagueChoiceRequired(state)) return { kind: 'training' };
  const instance = state.competitions?.instances.find(i => i.id === fixture.competitionId);
  const scheduled = instance?.fixtures.find(f => f.id === fixture.id);
  if (scheduled?.neutral) return { kind: 'training' };
  if (fixture.awayId === state.clubId) return { kind: 'away', opponentId: fixture.homeId };
  if (fixture.homeId !== state.clubId) return { kind: 'training' };

  const stage = instance?.definition.stages.find(s => s.id === fixture.stageId);
  const isFinal = instance
    ? instance.definition.format.kind === 'league' && (stage?.kind === 'knockout' || stage?.kind === 'series')
    : isFinalsRound(fixture.round);
  const gate = homeGate(state, fixture);
  return { kind: isFinal ? 'final' : 'home', opponentId: fixture.awayId, occupancy: gate.attendance / gate.capacity };
}
