import type { Fixture, GameState } from '../core/state';
import { ACADEMY_GOAL, academyJuniorLeaders, isCountedAcademyFixture, type AcademyReview } from '../data/roguelite';
import { competitionLadder } from './competitionCalendar';
import { currentDivision, divisionFinalsSeeds } from './divisionCareer';

export function playsForAcademyGoal(state: GameState): boolean {
  const career = state.roguelite;
  return career?.startingClub === 'local' && !career.weeklyChallenge && career.academyStartsFromSeason !== undefined
    && state.season >= career.academyStartsFromSeason;
}

export function recordAcademyStart(before: GameState, applied: GameState, fixture: Fixture, starters: readonly string[]): GameState {
  if (!playsForAcademyGoal(before)) return applied;
  const membership = currentDivision(applied);
  const local = applied.competitions?.world?.profile.startingDivisionId;
  if (!membership || membership.division.id !== local || membership.instance.id !== fixture.competitionId) return applied;
  const accepted = membership.instance.fixtures.find(item => item.id === fixture.id);
  if (!accepted || !isCountedAcademyFixture(membership.instance, accepted, applied.clubId)) return applied;
  const career = applied.roguelite!;
  const starts = career.academyStarts ?? [];
  if (starts.some(entry => entry.fixtureId === accepted.id)) return applied;
  const ids = new Set(starters);
  const juniors = before.squad.filter(player => player.age <= ACADEMY_GOAL.age && ids.has(player.id))
    .map(({ id, name, age }) => ({ id, name, age }));
  return { ...applied, roguelite: { ...career, academyStarts: [...starts, { fixtureId: accepted.id, juniors }] } };
}

export function academyProgress(state: GameState) {
  if (state.roguelite?.startingClub !== 'local' || state.roguelite.weeklyChallenge) return null;
  const membership = currentDivision(state);
  if (!membership || membership.division.id !== state.competitions?.world?.profile.startingDivisionId)
    return { status: 'outside-local' as const };
  if (!playsForAcademyGoal(state)) return { status: 'next-season' as const };
  const instance = membership.instance;
  if (instance.definition.format.kind !== 'league' || !instance.definition.format.finalsSize) return null;
  const ladder = competitionLadder(instance);
  const seeds = divisionFinalsSeeds(instance);
  return {
    status: 'tracking' as const,
    position: ladder.findIndex(row => row.clubId === state.clubId) + 1,
    fieldSize: ladder.length,
    finalsCut: instance.definition.format.finalsSize,
    finalsQualified: seeds?.includes(state.clubId),
    juniors: academyJuniorLeaders(state.roguelite.academyStarts ?? []),
  };
}

export function academySeasonReview(state: GameState): AcademyReview | undefined {
  const progress = academyProgress(state);
  if (progress?.status !== 'tracking' || progress.finalsQualified === undefined) return undefined;
  const { finalsQualified, juniors } = progress;
  const startsRequired = ACADEMY_GOAL.starts;
  return { finalsQualified, juniors, startsRequired, met: finalsQualified
    && juniors.length === ACADEMY_GOAL.players && juniors.every(player => player.starts >= startsRequired) };
}
