// A League career taken to the end of its season and into the next one, for tests
// that need the annual entry (#984). The same controlled results as
// tests/systems/leagueEntry.test.ts: production bracket, standings and close owners.
import { expect } from 'vitest';
import { preparePack } from '../../src/content';
import { AU_CAREER_PROFILE } from '../../src/content/career/au';
import { createNewGame, type GameState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { DEV_TEST_PREFIX } from '../../src/core/storageKeys';
import { competitionLadder } from '../../src/systems/competitionCalendar';
import { prepareDivisionFinals, setupStructuralDivisionCareer } from '../../src/systems/divisionCareer';
import { closeLeagueSeason } from '../../src/systems/leagueCareer';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { createOpenCupOffer } from '../../src/systems/openCupEntry';

/** A League career at its first league choice. */
export async function initialLeague(): Promise<GameState> {
  setCareerNamespace(DEV_TEST_PREFIX);
  await preparePack('au');
  createNewGame('Selection', 573, {});
  const state = structuredClone(setupStructuralDivisionCareer(AU_CAREER_PROFILE, 573, undefined, { enterOpenCup: false }));
  const c = state.competitions!;
  c.leagueCareer = {
    version: 1, scheduleSeed: 573, clubId: state.clubId, phase: 'initial-choice',
    access: [{ leagueId: AU_CAREER_PROFILE.startingDivisionId }], initialFields: Object.fromEntries(c.world!.divisions.map(d =>
      [d.id, c.instances.find(i => i.id === d.instanceId)!.entrantIds.slice()]))
  };
  return state;
}

/** Accept the league entry the career is offered: the first choice, or the annual one. */
export function acceptEntry(s: GameState): GameState {
  const preview = previewLeagueEntry(s, s.competitions!.world!.profile.startingDivisionId);
  if (!preview.ok) throw new Error(preview.message);
  const result = acceptLeagueEntry(s, preview.preview);
  if (!result.ok) throw new Error(result.message);
  return result.state;
}

/** Play the whole season with a controlled result and close it, leaving the next-season choice. */
export function closeSeason(active: GameState, win = false): GameState {
  let s = structuredClone(active);
  delete s.competitions!.openCupEntry;
  s = createOpenCupOffer({ ...s, week: 7 });
  const c = s.competitions!;
  const current = () => s.competitions!.instances.filter(i => i.season === s.season);
  const play = (f: typeof c.instances[number]['fixtures'][number], winner: string) => {
    f.status = 'completed';
    f.result = { homeScore: f.homeId === winner ? 12 : 0, awayScore: f.awayId === winner ? 12 : 0, winnerId: winner, decider: 'score' };
  };
  for (const i of current()) {
    if (i.definition.format.kind !== 'league') {
      i.status = 'withdrawn'; for (const f of i.fixtures) f.status = 'cancelled';
      continue;
    }
    for (const f of i.fixtures) play(f, f.awayId === s.clubId ? s.clubId : f.homeId);
    i.status = 'active';
  }
  for (let round = 1; round <= 2; round++) {
    s.week = current().find(i => i.definition.format.kind === 'league')!.definition.stages[1]!.slotIds![round - 1]!;
    s.competitions!.calendar!.elapsedIntervals = c.leagueCareer!.accepted!.startInterval + s.week - 1;
    s = prepareDivisionFinals(s);
    for (const i of current().filter(i => i.definition.format.kind === 'league')) {
      const finals = i.fixtures.filter(f => f.stageId === i.definition.stages[1]!.id && f.round === round);
      for (const f of finals) {
        const playing = f.homeId === s.clubId || f.awayId === s.clubId;
        const winner = playing ? (win || round === 1 ? s.clubId : f.homeId === s.clubId ? f.awayId : f.homeId) : f.homeId;
        play(f, winner);
      }
      if (round === 2) { i.status = 'completed'; i.winnerId = finals[0]!.result!.winnerId!; }
    }
  }
  const own = current().find(i => i.definition.format.kind === 'league' && i.entrantIds.includes(s.clubId))!;
  s.league.ladder = competitionLadder(own);
  const closed = closeLeagueSeason(s);
  expect(closed.competitions!.leagueCareer!.phase).toBe('next-season-choice');
  return closed;
}
