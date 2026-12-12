import type { GameState } from '../../src/core/state';
import { recordAcademyStart } from '../../src/systems/academyClub';
import { competitionLadder, fixtureBridge, recoverUnfinishableCompetitions } from '../../src/systems/competitionCalendar';
import { currentDivision, prepareDivisionFinals } from '../../src/systems/divisionCareer';
import { createOpenCupOffer } from '../../src/systems/openCupEntry';

export function academySeasonFixture(state: GameState, reachesFinals = true, secondJuniorStarts = 6, leaveFinalsScheduled: boolean | 'semi-final' = false): GameState {
  let next = recoverUnfinishableCompetitions(structuredClone(state));
  const finalsSlots = next.competitions!.instances.find(i => i.definition.format.kind === 'league')!
    .definition.stages.find(stage => stage.kind === 'knockout')!.slotIds!;
  // The prepared season skipped the Cup registration window.
  delete next.competitions!.openCupEntry;
  next.week = finalsSlots[0]!;
  next = createOpenCupOffer(next);
  const calendar = next.competitions!.calendar!;
  const [first, second] = next.squad;
  const juniors = [first!, second!];
  juniors.forEach((player, i) => { player.age = 20 + i; });
  let played = 0;

  for (const instance of next.competitions!.instances) {
    if (instance.definition.format.kind !== 'league' && instance.definition.format.kind !== 'exhibition') continue;
    if (instance.definition.format.kind === 'league') instance.status = 'active';
    for (const fixture of instance.fixtures) {
      const own = fixture.homeId === next.clubId || fixture.awayId === next.clubId;
      const winner = !own ? fixture.homeId : (fixture.homeId === next.clubId) === reachesFinals ? fixture.homeId : fixture.awayId;
      fixture.status = 'completed';
      fixture.result = { homeScore: winner === fixture.homeId ? 12 : 0, awayScore: winner === fixture.awayId ? 12 : 0,
        winnerId: winner, decider: 'score' };
      if (instance.definition.format.kind === 'exhibition') {
        instance.status = 'completed';
        instance.winnerId = winner;
      } else if (own) {
        const starters = [...(played < 6 ? [first!.id] : []), ...(played < secondJuniorStarts ? [second!.id] : [])];
        next = recordAcademyStart(next, next, fixtureBridge({ instance, fixture }), starters);
        played++;
      }
    }
  }

  next.league = { ...next.league, ladder: competitionLadder(currentDivision(next)!.instance) };
  for (const round of [1, 2]) {
    next.week = finalsSlots[round - 1]!;
    calendar.elapsedIntervals = next.week - 1;
    next = prepareDivisionFinals(next);
    if (leaveFinalsScheduled === 'semi-final' || (round === 2 && leaveFinalsScheduled)) break;
    for (const instance of next.competitions!.instances) {
      if (instance.definition.format.kind !== 'league') continue;
      const fixtures = instance.fixtures.filter(f => f.stageId === 'finals' && f.round === round);
      for (const fixture of fixtures) {
        const winner = fixture.homeId === next.clubId ? fixture.awayId : fixture.homeId;
        fixture.status = 'completed';
        fixture.result = { homeScore: winner === fixture.homeId ? 12 : 0, awayScore: winner === fixture.awayId ? 12 : 0,
          winnerId: winner, decider: 'score' };
        if (round === 2) {
          instance.status = 'completed';
          instance.winnerId = winner;
        }
      }
    }
  }
  return next;
}
