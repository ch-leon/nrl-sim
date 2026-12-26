import { readFileSync } from 'node:fs';
import { migrateState } from '../../src/core/save';
import { setCareerNamespace } from '../../src/core/storage/local';
import { expect, it } from 'vitest';
import { bus } from '../../src/core/events';
import { getState, loadState, type GameState, type RivalClub } from '../../src/core/state';
import { advanceWeek, advanceWeeks, clearTickHooks } from '../../src/core/time';
import type { TeamSheet } from '../../src/sim/events';
import { currentCalendarFixtures, resolveCalendarForfeits } from '../../src/systems/competitionCalendar';
import { cheapSimScore, registerFixturesSystem, simulateRivalRound } from '../../src/systems/fixtures';
import { nextMatchPreview, rivalForWeek } from '../../src/systems/league';
import { fitRivalSquad, resolveLineup } from '../../src/systems/lineup';
import { miniMissionKickoff } from '../../src/systems/miniMissions/facts';
import { nextSeasonFixture } from '../../src/systems/leagueSeasonView';
import { registerPlayerMatchSystem } from '../../src/systems/matchday';
import { awayPlayerIds, clubReservations } from '../../src/systems/playerAvailability';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { repDuty, withRepDuty } from '../../src/systems/repDuty';
import { repSide } from '../../src/systems/repFooty';
import { kickoffSheet, playerRivalContext, rivalJobs, rivalSheet } from '../../src/systems/rivalRound';
import { squadStrength } from '../../src/systems/rivals';
import { tripAttr, tripShort } from '../../src/ui/playerReservations';
import { openRivalSquad, rivalSide } from '../../src/ui/screens/rivalSquad';
import { makeRng } from '../../src/utils/rng';
import { fixtureHooks, installCupTestHooks } from '../helpers/openCupCareer';
import { stubDocument, type StubNode } from '../ui/stubDom';

installCupTestHooks();

// Exercise the calendar with an injected list. Stage 3 owns season opt-in and saves.
function round() {
  setCareerNamespace(null);
  const bytes = readFileSync(new URL('../fixtures/saves/league-career/v32-au-week-7.json', import.meta.url), 'utf8');
  const migrated = migrateState(JSON.parse(bytes));
  if (!migrated.ok) throw new Error(migrated.message);
  loadState(migrated.state);
  fixtureHooks();
  advanceWeeks(2);
  clearTickHooks();
  const state = getState();
  expect(state.week).toBe(9);
  const club = (id: string) => state.league.clubs.find(c => c.id === id)!;
  const opponent = club(nextMatchPreview(state)!.opponent.id);
  const fixture = currentCalendarFixtures(state).find(({ fixture: f }) =>
    f.homeId !== state.clubId && f.awayId !== state.clubId)!.fixture;
  return { state, opponent, fixture, home: club(fixture.homeId), away: club(fixture.awayId) };
}

function pick(clubId: string, playerId: string) {
  return { clubId, playerId, side: repSide(playerId), rating: 75 };
}

function ids(sheet: TeamSheet) {
  return [...sheet.roster!, ...(sheet.bench ?? [])].map(p => p.id);
}

function result(s: GameState, id: string) {
  return s.competitions!.instances.flatMap(i => i.fixtures).find(f => f.id === id)!.result;
}

function leaveFit(club: RivalClub, n: number) {
  club.squad!.forEach((p, i) => { p.injuredWeeks = i < n ? 0 : 2; });
}

it('keeps the saved lineup and projects cover, then releases everyone on cancellation or rollover', () => {
  const { state, opponent } = round();
  const starter = state.lineup.starters[0]!;
  const reserve = state.lineup.bench[0]!;
  const original = structuredClone(state.lineup);
  const before = JSON.stringify(state);
  const projected = withRepDuty(state, [pick(state.clubId, starter), pick(state.clubId, reserve)]);
  expect(transferBetweenClubs(projected, state.clubId, opponent.id, starter, 0)).toMatchObject({ reason: 'assignment' });
  expect(awayPlayerIds(projected)).toEqual(new Set([starter, reserve]));
  expect(repDuty(projected)?.get(opponent.id)).toBeUndefined();
  const trip = clubReservations(projected).find(r => r.playerId === starter)!;
  expect(tripShort(trip)).toBe('Rep duty');
  expect(tripAttr(trip)).toBe('data-rep-absence');
  const sheet = kickoffSheet(projected)!;
  const absent = awayPlayerIds(projected);
  const match = miniMissionKickoff(projected, nextSeasonFixture(projected)!, sheet,
    resolveLineup(projected.lineup, projected.squad, absent), absent);
  expect(match?.unavailable).toEqual(expect.arrayContaining([starter, reserve]));
  const fielded = ids(sheet);
  expect(fielded).not.toContain(starter);
  expect(fielded).not.toContain(reserve);
  expect(fielded).toHaveLength(13);
  expect(projected.lineup).toEqual(original);
  expect(JSON.stringify(projected)).toEqual(before);
  expect(awayPlayerIds(state).size).toBe(0);
  expect(awayPlayerIds({ ...projected, week: 10 }).size).toBe(0);
  expect(awayPlayerIds({ ...projected, season: 2 }).size).toBe(0);
  expect(kickoffSheet(withRepDuty(projected, null))).toEqual(kickoffSheet(state));
});

it('scouts exactly the starters and bench sent to the watched match on both sides', () => {
  const { state, opponent } = round();
  const star = nextMatchPreview(state)!.bestThree[0]!;
  const bench = rivalSheet(opponent).bench![0]!.id!;
  const projected = withRepDuty(state, [pick(opponent.id, star.id), pick(opponent.id, bench),
    pick(state.clubId, state.lineup.starters[0]!)]);
  expect(transferBetweenClubs(projected, opponent.id, state.clubId, star.id, 0)).toMatchObject({ reason: 'assignment' });
  const theirs = rivalSheet(opponent, playerRivalContext(projected));
  const ours = kickoffSheet(projected)!;
  const view = nextMatchPreview(projected)!;
  expect(view.bestThree.map(p => p.id)).not.toContain(star.id);
  expect(view.opponent.strength).toBe(squadStrength(opponent.squad!.filter(p => p.id !== star.id && p.id !== bench)));
  const side = rivalSide(opponent, repDuty(projected)!.get(opponent.id));
  expect([...side.starters, ...side.bench].map(p => p!.id)).toEqual(ids(theirs));
  expect(ids(theirs)).not.toContain(star.id);
  expect(ids(theirs)).not.toContain(bench);
  loadState(projected);
  const sheets = new Map<string, TeamSheet>();
  bus.on('match:started', ({ home, away }) => {
    for (const sheet of [home, away]) sheets.set(sheet.clubId, sheet);
  });
  registerPlayerMatchSystem();
  advanceWeek();
  expect(sheets.get(opponent.id)).toEqual(theirs);
  expect(ids(sheets.get(state.clubId)!)).toEqual(ids(ours));
  expect(getState().lineup).toEqual(state.lineup);
});

it('labels travellers on the rival reserves and list without marking them injured', () => {
  const { state, opponent } = round();
  const id = rivalSheet(opponent).roster![0]!.id!;
  loadState(withRepDuty(state, [pick(opponent.id, id)]));
  stubDocument();
  const modal = openRivalSquad(opponent) as unknown as StubNode;
  modal.querySelector('[data-rival-side="reserves"]')!.click();
  const label = `[data-rep-absence="${id}"]`;
  expect(modal.querySelector(label)?.textContent).toBe('Rep duty');
  modal.querySelector('[data-rival-view="list"]')!.click();
  expect(modal.querySelector(label)?.textContent).toBe('Rep duty');
  expect(opponent.squad!.find(p => p.id === id)!.injuredWeeks).toBe(0);
});

it('uses reduced strengths for quick games, excludes both clubs’ travellers in live jobs and preserves RNG order', () => {
  const { state, fixture, home, away } = round();
  // Keep the stored ratings distinct from the temporary ones even after score rounding.
  home.strength = 90;
  away.strength = 30;
  const homeStars = rivalSheet(home).roster!.slice(0, 4).map(p => p.id!);
  const awayStar = rivalSheet(away).roster![0]!.id!;
  const projected = withRepDuty(state, [...homeStars.map(id => pick(home.id, id)), pick(away.id, awayStar)]);
  const before = structuredClone(state.league.clubs);
  const jobs = rivalJobs(projected, makeRng(73), state.clubId);
  const job = jobs.find(j => j.homeId === home.id)!;
  for (const id of homeStars) expect(ids(job.home)).not.toContain(id);
  expect(ids(job.away)).not.toContain(awayStar);
  expect(jobs.map(j => j.seed)).toEqual(rivalJobs(state, makeRng(73), state.clubId).map(j => j.seed));
  const rng = makeRng(42);
  const played = simulateRivalRound(projected, rng);
  const expected = cheapSimScore(
    { ...home, strength: squadStrength(home.squad!.filter(p => !homeStars.includes(p.id))) },
    { ...away, strength: squadStrength(away.squad!.filter(p => p.id !== awayStar)) }, makeRng(42), true);
  expect(result(played, fixture.id)).toMatchObject(expected);
  expect(played.league.clubs.map(c => [c.squad, c.strength])).toEqual(before.map(c => [c.squad, c.strength]));
  expect(state.league.clubs).toEqual(before);
  const untouched = state.league.clubs.find(c => c.id !== home.id && c.id !== away.id)!;
  expect(rivalForWeek(untouched, repDuty(projected))).toBe(untouched);
  const control = makeRng(42);
  const normal = simulateRivalRound(state, control);
  expect(result(normal, fixture.id)).not.toMatchObject(expected);
  expect(rng.state()).toBe(control.state());
});

it('agrees at 13 fit and below on background jobs, walkovers and the coach’s opponent', () => {
  const { state, home, fixture, opponent } = round();
  leaveFit(home, 14);
  leaveFit(opponent, 13);
  const projected = withRepDuty(state, [home, opponent].map(c => pick(c.id, c.squad![0]!.id)));
  expect(fitRivalSquad(projected, home)).toHaveLength(13);
  expect(rivalJobs(projected, makeRng(3), state.clubId).some(j => j.homeId === home.id)).toBe(true);
  home.squad![13]!.injuredWeeks = 1;
  expect(rivalJobs(projected, makeRng(3), state.clubId).some(j => j.homeId === home.id)).toBe(false);
  expect(result(resolveCalendarForfeits(projected), fixture.id)?.decider).toBe('forfeit');
  expect(result(simulateRivalRound(projected, makeRng(3)), fixture.id)?.decider).toBe('forfeit');
  const ours = currentCalendarFixtures(state).find(({ fixture: f }) =>
    f.homeId === state.clubId || f.awayId === state.clubId)!.fixture;
  loadState(projected);
  registerPlayerMatchSystem();
  advanceWeek();
  expect(result(getState(), ours.id)?.decider).toBe('forfeit');
});

it('keeps identical seeded jobs and quick results when there is no duty', () => {
  const { state } = round();
  const cancelled = withRepDuty(state, null);
  expect(rivalJobs(cancelled, makeRng(71), state.clubId)).toEqual(rivalJobs(state, makeRng(71), state.clubId));
  expect(JSON.stringify(simulateRivalRound(cancelled, makeRng(71))))
    .toEqual(JSON.stringify(simulateRivalRound(state, makeRng(71))));
});

it('fast-forward uses the same quick result with live rivals enabled and releases the players next week', () => {
  const { state, fixture, home } = round();
  const travellers = rivalSheet(home).roster!.slice(0, 4).map(p => pick(home.id, p.id!));
  home.strength = 90;
  const projected = withRepDuty({ ...state, weather: 'clear',
    settings: { ...state.settings, liveRivals: true } }, travellers);
  const expected = simulateRivalRound(projected, makeRng(projected.rngSeed));
  expect(result(expected, fixture.id)).toBeDefined();
  expect(result(expected, fixture.id)).not.toEqual(result(simulateRivalRound(state, makeRng(state.rngSeed)), fixture.id));
  loadState(projected);
  registerFixturesSystem();
  registerPlayerMatchSystem();
  advanceWeeks(1);
  expect(getState().week).toBe(10);
  expect(result(getState(), fixture.id)).toEqual(result(expected, fixture.id));
  expect(repDuty(getState())).toBeUndefined();
  expect(getState().league.clubs.find(c => c.id === home.id)?.strength).toBe(90);
});
