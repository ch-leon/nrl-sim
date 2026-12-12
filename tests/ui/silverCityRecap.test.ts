import { afterEach, expect, it, vi } from 'vitest';
import { bus } from '../../src/core/events';
import { loadState, type GameState } from '../../src/core/state';
import { challengeFixture } from '../../src/data/individualChallenges';
import { runMatch } from '../../src/match/league/match';
import { KICKER } from '../../src/match/league/roles';
import { teamSheetFromSquad } from '../../src/match/league/sheets';
import { fixtureBridge } from '../../src/systems/competitionCalendar';
import { changeChallenge, currentIndividualChallenge, type ChallengeAction } from '../../src/systems/individualChallenges';
import { resolveLineup } from '../../src/systems/lineup';
import { rivalMatchSheet } from '../../src/systems/matchday';
import { derbyKickOff, derbyRecap } from '../../src/systems/silverCityTrial';
import { closeModal } from '../../src/ui/dom';
import { MATCH_ACTIVE_CLASS } from '../../src/ui/screens/matchOverlay';
import { initMatchReport } from '../../src/ui/screens/matchReport';
import { startMickTestCareer } from '../data/mickDerbyFixture';
import { stubDocument } from './stubDom';

afterEach(() => {
  bus.clear();
  closeModal();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

function command(state: GameState, action: ChallengeAction) {
  const next = changeChallenge(state, 'showground', action);
  if (!next.ok) throw Error(next.message);
  return next.state;
}

async function derby(preset: 'thin' | 'ready', send: boolean) {
  let state = await startMickTestCareer(preset);
  const participantId = state.roguelite!.mick!.participantId;
  state.week = 5;
  state = command(state, send ? { kind: 'book', participantId } : { kind: 'keep' });
  state.week = 6;
  if (send) state = command(command(state, { kind: 'start' }), { kind: 'finish' });
  const match = challengeFixture(state.competitions!, state.season, state.clubId, 'showground')!;
  const fixture = fixtureBridge({ instance: match.league, fixture: match.fixture });
  const absent = new Set(send ? [participantId] : []);
  const selection = () => resolveLineup(state.lineup, state.squad, absent);
  const sheet = () => teamSheetFromSquad(state.squad, state.clubId, state.clubName, ['#fff', '#222'], selection(), absent);
  const rival = rivalMatchSheet(state.league.clubs.find(c => c.id === 'rival-brollys')!);
  const ours = sheet();
  const [home, away] = fixture.homeId === state.clubId ? [ours, rival] : [rival, ours];
  const accept = ({ homeScore, awayScore } = { homeScore: 0, awayScore: 0 }) => {
    match.fixture.status = 'completed';
    match.fixture.result = { homeScore, awayScore, decider: homeScore === awayScore ? 'draw' : 'score' };
  };
  return { state, fixture, actual: match.fixture, home, away, ours, sheet, accept };
}

it.each([['thin', true], ['ready', false]] as const)('shows the %s starting slot on the full-time and direct report routes', async (preset, live) => {
  const { state, fixture, home, away, ours, accept } = await derby(preset, live);
  const result = runMatch(home, away, { seed: 22 });
  stubDocument();
  vi.useFakeTimers();
  vi.stubGlobal('MutationObserver', class {
    observe() {}
    disconnect() {}
  });
  vi.stubGlobal('location', { search: '?derbyTrial=recap' });
  if (live) document.body.classList.add(MATCH_ACTIVE_CLASS);
  loadState(state);
  initMatchReport();
  const started = { fixture, home, away, live: { seed: 22, weather: 'clear' as const } };
  bus.emit('match:started', started);
  const starter = ours.roster![KICKER]!;
  const name = starter.name;
  // An interchange and a post-match injury cannot change the kick-off report.
  starter.name = 'Interchange';
  state.squad.find(p => p.id === starter.id)!.injuredWeeks = 2;
  accept(result);
  bus.emit('match:committed', { fixture, result });
  if (live) document.querySelector<HTMLButtonElement>('[data-report]')!.click();
  const content = () => document.querySelector('[data-derby-recap]')?.textContent;
  expect(document.querySelector('[data-roguelite-report]')).not.toBeNull();
  expect(content()).toContain(live ? 'Finn went to camp.' : 'You kept Finn at the club.');
  expect(content()).toContain(name + ' started at halfback against Broken Hill');
  loadState(structuredClone(state));
  expect(content()).toBeUndefined();
  expect(document.querySelector('[data-roguelite-report]')).toBeNull();
  bus.emit('match:committed', { fixture, result });
  if (live) document.querySelector<HTMLButtonElement>('[data-report]')!.click();
  expect(content()).toBeUndefined();
});

it('leaves the report header unchanged in regular Card Week even when the trial URL remains open', async () => {
  const { state, fixture, home, away, accept } = await derby('ready', false);
  const result = runMatch(home, away, { seed: 12 });
  stubDocument();
  vi.stubGlobal('location', { search: '?labs=1&derbyTrial=recap' });
  delete state.roguelite;
  expect(state.cardWeek).toBeDefined();
  loadState(state);
  initMatchReport();
  bus.emit('match:started', { fixture, home, away, live: { seed: 12, weather: 'clear' } });
  accept(result);
  bus.emit('match:committed', { fixture, result });
  expect(document.querySelector('.nrl-rp-head')).not.toBeNull();
  expect(document.querySelector('[data-roguelite-report]')).toBeNull();
  expect(document.querySelector('[data-derby-recap]')).toBeNull();
});

it('keeps direct reports unchanged without the cue or matching kick-off evidence', async () => {
  const { state, fixture, home, away, accept } = await derby('thin', true);
  const result = runMatch(home, away, { seed: 12 });
  stubDocument();
  vi.stubGlobal('location', { search: '?labs=1' });
  loadState(state);
  initMatchReport();
  bus.emit('match:started', { fixture, home, away, live: { seed: 12, weather: 'clear' } });
  accept(result);
  bus.emit('match:committed', { fixture, result });
  expect(document.querySelector('[data-derby-recap]')).toBeNull();
  vi.stubGlobal('location', { search: '?derbyTrial=recap' });
  bus.emit('match:committed', { fixture, result });
  expect(document.querySelector('[data-derby-recap]')).toBeNull();
});

it.each([true, false])('reports a changed lineup even when the initial Send choice was %s', async send => {
  const { state, fixture, home, away, ours, sheet, accept } = await derby('ready', send);
  const starters = state.lineup.starters;
  [starters[KICKER], starters[6]] = [starters[6]!, starters[KICKER]!];
  Object.assign(ours, sheet());
  const expected = ours.roster![KICKER]!.name;
  expect(expected).not.toMatch(/Finn Marlow|Clancy Tacklebox/);
  const evidence = derbyKickOff(state, fixture, home, away, true);
  expect(derbyRecap(state, evidence)).toBeNull();
  accept();
  const line = derbyRecap(state, evidence);
  expect(line).toContain(expected + ' started at halfback');
  expect(line).toContain(send ? 'Finn went to camp.' : 'You kept Finn at the club.');
});

it('requires actual fixture, player, slot and attendance evidence, including on a short-handed side', async () => {
  const { state, fixture, actual, home, away, ours, accept } = await derby('thin', true);
  const read = () => derbyKickOff(state, fixture, home, away, true);
  const evidence = read();
  expect(evidence?.starter).toBe('Reg Tie-Up');
  expect(derbyKickOff(state, fixture, away, home, true)).toBeNull();
  expect(derbyKickOff(state, { ...fixture, id: 'another' }, home, away, true)).toBeNull();
  expect(derbyKickOff(state, { ...fixture, slot: 7 }, home, away, true)).toBeNull();
  expect(derbyKickOff(state, fixture, home, away, false)).toBeNull();
  ours.shortHanded = 1;
  ours.roster!.shift();
  expect(read()?.starter).toBe('Reg Tie-Up');
  ours.roster = ours.roster!.filter(p => p.position !== 'halfback');
  expect(read()).toBeNull();
  delete ours.roster;
  expect(read()).toBeNull();
  accept();
  expect(derbyRecap(state, null)).toBeNull();
  const record = currentIndividualChallenge(state, 'showground')!;
  const plain = derbyRecap(state, { ...evidence!, finnSelected: true });
  expect(plain).toMatch(/^Reg Tie-Up started/);
  record.status = 'booked';
  expect(derbyRecap(state, evidence)).toBe(plain);
  record.status = 'cancelled';
  expect(derbyRecap(state, evidence)).toMatch(/^Finn’s camp was cancelled/);
  record.status = 'interrupted';
  expect(derbyRecap(state, evidence)).toMatch(/^Finn’s camp ended early/);
  record.status = 'completed';
  record.participantId = 'another';
  expect(derbyRecap(state, evidence)).toBe(plain);
  state.roguelite!.mick!.decision = 'expired';
  state.roguelite!.mick!.expiredReason = 'The player is injured and must be fit before departure.';
  expect(derbyRecap(state, evidence)).toContain('couldn’t take up');
  actual.result!.decider = 'forfeit';
  expect(derbyRecap(state, evidence)).toBeNull();
  actual.result!.decider = 'draw';
  expect(derbyRecap({ ...state, season: 2 }, evidence)).toBeNull();
  delete state.roguelite;
  expect(derbyRecap(state, evidence)).toBeNull();
});
