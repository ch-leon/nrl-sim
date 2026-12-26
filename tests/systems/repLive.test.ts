import { describe, expect, it, vi } from 'vitest';
import { bus, type Events } from '../../src/core/events';
import { exportSave, loadSlot, migrateState, setActiveSlot, slotKey } from '../../src/core/save';
import { REP_COACH_SAVE_VERSION } from '../../src/core/saveVersions';
import { getState, loadState, type GameState } from '../../src/core/state';
import { repClockKey } from '../../src/core/storageKeys';
import { setCareerNamespace } from '../../src/core/storage/local';
import { advanceWeek, advanceWeeks, clearHeldWeek, weekHeld } from '../../src/core/time';
import type { RepBooking, RepCall, RepReceipt } from '../../src/data/repFooty';
import { runMatch } from '../../src/match/league/match';
import { registerFixturesSystem } from '../../src/systems/fixtures';
import { readLiveMatch } from '../../src/systems/liveMatchRecord';
import { registerPlayerMatchSystem } from '../../src/systems/matchday';
import { postMissionOffer } from '../../src/systems/missionOffers';
import { applyMission, previewMission } from '../../src/systems/missions';
import { confirmRepCall } from '../../src/systems/repCommit';
import { currentRepGame, currentRepSeries, repAdvanceProblem, repDuty } from '../../src/systems/repDuty';
import { startRepLive, type RepLiveSession } from '../../src/systems/repLive';
import { departForReps } from '../../src/systems/repSeries';
import { registerTrainingSystem } from '../../src/systems/training';
import { finishMatch } from '../helpers/clubLoopCareer';
import { bytes, clone, installCupTestHooks } from '../helpers/openCupCareer';
import { repWeek } from '../helpers/repCareer';

installCupTestHooks();
let first: GameState;
const booking = () => currentRepGame(getState()) as RepBooking;
function setUp(keep = false) {
  setCareerNamespace(null);
  first ??= clone(repWeek());
  loadState(clone(first));
  const state = getState();
  const game = currentRepGame(state) as RepCall;
  const id = game.named.find(p => p.clubId === state.clubId)!.playerId;
  const answer = confirmRepCall(state, { season: 2, week: 9, support: 'bush', ...(keep ? { keep: id } : {}) });
  if (!answer.ok) throw Error(answer.message);
  return getState();
}
function watch() {
  const started = startRepLive(getState());
  if (!started.ok) throw Error(started.message);
  return started.session;
}
function play({ home, away, live }: RepLiveSession) {
  return runMatch(home, away, { seed: live.seed, weather: live.weather, goldenPoint: true,
    calls: live.calls ?? [], plans: live.plans ?? [], controls: live.controls ?? [] });
}
function reload() {
  const read = loadSlot();
  if (read.status !== 'ok') throw Error('No saved week');
  clearHeldWeek();
  loadState(read.state);
}
function fullDisk() {
  return vi.spyOn(localStorage, 'setItem').mockImplementation((k, v) => {
    if (k === slotKey(1)) throw Error('full');
    bytes.set(k, v);
  });
}

describe('rep kick-off before the club match', () => {
  it('parks outside the fixture slot and recovers the score and absences through a second, club park', () => {
    const before = setUp(true);
    const expected = departForReps(before).result!;
    const finished = vi.fn();
    bus.on('match:finished', finished);
    const session = watch();
    expect(session.live.coachSide).toBeUndefined();
    expect(session.live.planSide).toBeUndefined();
    expect(session.live.onProgress?.([], 101, [], [], 4)).toBe(true);
    expect(session.live.onProgress?.([], 55, [])).toBe(false);
    expect(readLiveMatch()).toBeNull();
    expect(repAdvanceProblem(getState())).toContain('Finish');
    advanceWeek();
    advanceWeeks(3);
    expect(getState().week).toBe(9);
    expect(weekHeld()).toBe(false);
    const exported = JSON.parse(exportSave(getState()));
    expect(migrateState(exported).ok).toBe(true);
    expect(migrateState({ ...exported, version: REP_COACH_SAVE_VERSION }).ok).toBe(false);
    reload();
    expect(session.live.onProgress?.([], 121, [])).toBe(false);
    const next = watch();
    expect(next.home).toEqual(session.home);
    expect(next.away).toEqual(session.away);
    expect(next.live).toMatchObject({ seed: session.live.seed, resumeAt: 101, playbackSpeed: 4, goldenPoint: true });
    const result = play(next);
    expect(session.finish(result).ok).toBe(false);
    expect(next.finish(result).ok).toBe(true);
    expect(next.finish(result).ok).toBe(false);
    expect(next.live.onProgress?.([], 189, [])).toBe(false);
    expect(finished).not.toHaveBeenCalled();
    expect(startRepLive(getState()).ok).toBe(false);
    reload();
    const pending = booking().pending;
    expect(pending).toEqual(expected);
    expect(booking().live).toBeUndefined();
    expect(getState().rngSeed).toBe(before.rngSeed);
    expect(getState().money).toBe(before.money);
    expect(getState().squad).toEqual(before.squad);
    expect(getState().league).toEqual(before.league);
    expect(repAdvanceProblem(getState())).toBeNull();
    expect(departForReps(getState()).result).toBe(pending);
    const away = repDuty(getState())!.get(before.clubId)!;

    registerTrainingSystem();
    registerFixturesSystem();
    registerPlayerMatchSystem();
    function kickOff() {
      let club: Events['match:started'] | undefined;
      const off = bus.on('match:started', payload => { club = payload; });
      advanceWeek();
      off();
      if (!club) throw Error('No club fixture');
      return club;
    }
    const club = kickOff();
    expect(weekHeld()).toBe(true);
    expect(startRepLive(getState()).ok).toBe(false);
    expect(club.live.onProgress?.([], 42, [])).toBe(true);
    reload();
    expect(booking().pending).toEqual(pending);
    const resumed = kickOff();
    expect(resumed.live.resumeAt).toBe(42);
    for (const sheet of [resumed.home, resumed.away])
      for (const p of [...sheet.roster ?? [], ...sheet.bench ?? []]) expect(away.has(p.id!)).toBe(false);
    finishMatch(resumed);
    expect(finished).toHaveBeenCalledTimes(1);
    expect(getState().week).toBe(10);
    reload();
    const done = currentRepSeries(getState())!.games[0] as RepReceipt;
    expect(done).toMatchObject(expected);
    for (const line of done.players.filter(p => p.clubId === before.clubId)) expect(line.xp).toBeGreaterThan(0);
    expect(readLiveMatch()).toBeNull();
  }, 30000);

  it('moves only a small clock between verified snapshots, recovers it on export and ignores stale clocks', () => {
    setUp();
    const session = watch();
    expect(session.live.onProgress?.([], 20, [], [], 2)).toBe(true);
    const career = bytes.get(slotKey(1))!;
    const writes = vi.spyOn(localStorage, 'setItem');
    for (let i = 1; i <= 35; i++) expect(session.live.onClock?.([], 20 + i * 40, [], [], 2)).toBe(true);
    const periodic = writes.mock.calls;
    expect(periodic).toHaveLength(35);
    expect(periodic.every(([k, v]) => k === repClockKey(1) && v.length < 160)).toBe(true);
    expect(bytes.get(slotKey(1))).toBe(career);
    const bookmark = bytes.get(repClockKey(1))!;
    expect(currentRepGame(JSON.parse(exportSave(getState())))).toMatchObject({ live: { tick: 1420 } });
    bytes.set(repClockKey(1), '{');
    expect(loadSlot()).toMatchObject({ status: 'ok', state: { week: 9 } });
    bytes.set(repClockKey(1), bookmark);
    reload();
    expect(booking().live?.tick).toBe(1420);
    const fresh = watch();
    expect(fresh.live.resumeAt).toBe(1420);
    expect(fresh.live.onClock?.([], 1500, [], [], 2)).toBe(true);
    const old = bytes.get(repClockKey(1))!;
    expect(fresh.live.onProgress?.([], 1450, [], [], 4)).toBe(false);
    expect(fresh.live.onProgress?.([], 1501, [], [], 4)).toBe(true);
    bytes.set(repClockKey(1), JSON.stringify({ ...JSON.parse(old), tick: 2000 }));
    reload();
    expect(booking().live).toMatchObject({ tick: 1501, playbackSpeed: 4 });
    expect(fresh.live.onClock?.([], 1540, [], [], 2)).toBe(false);
  });

  it('never publishes a failed write and lets the same full-time score be saved once space is available', () => {
    const before = setUp();
    const noStart = fullDisk();
    expect(startRepLive(before).ok).toBe(false);
    expect(booking().live).toBeUndefined();
    noStart.mockRestore();
    const session = watch();
    const result = play(session);
    const fail = fullDisk();
    expect(session.live.onProgress?.([], 25, [])).toBe(false);
    expect(session.finish(result).ok).toBe(false);
    expect(booking().live!.tick).toBe(0);
    expect(booking().pending).toBeUndefined();
    fail.mockRestore();
    expect(session.finish(result).ok).toBe(true);
    reload();
    expect(booking().pending?.bush).toBe(result.homeScore);
    expect(getState().money).toBe(before.money);
  });

  it('pins an injury waiver at departure and rejects a missing penalty for a fit player', () => {
    const state = setUp(true);
    const healthy = watch();
    const forgedLive = clone({ ...getState() });
    (currentRepGame(forgedLive) as RepBooking).keptInjury = 5;
    expect(migrateState(forgedLive).ok).toBe(false);
    expect(healthy.finish(play(healthy)).ok).toBe(true);
    const forged = clone({ ...getState() });
    delete (currentRepGame(forged) as RepBooking).pending!.refusal;
    expect(migrateState(forged).ok).toBe(false);
    (currentRepGame(forged) as RepBooking).keptInjury = 5;
    expect(migrateState(forged).ok).toBe(false);
    const injured = clone(state);
    const id = (currentRepGame(injured) as RepBooking).keep!;
    injured.squad.find(p => p.id === id)!.injuredWeeks = 5;
    loadState(injured);
    const waiver = watch();
    expect(booking().keptInjury).toBe(5);
    expect(booking().cover![0]!.injured).toContain(id);
    const hidden = clone(getState());
    delete (currentRepGame(hidden) as RepBooking).keptInjury;
    expect(migrateState(hidden).ok).toBe(false);
    expect(waiver.finish(play(waiver)).ok).toBe(true);
    reload();
    expect(booking().pending?.refusal).toBeUndefined();
  });

  it('does not waive a healthy volunteer’s refusal on a live save or an unpaid result', () => {
    const offered = postMissionOffer(setUp(true), 'roundabout', 'random');
    const id = booking().keep!;
    const mission = previewMission(offered, 'roundabout', id);
    if (!mission.ok) throw Error(mission.message);
    loadState(applyMission(offered, mission.preview));
    const session = watch();
    const check = () => {
      const edited = clone(getState());
      const g = currentRepGame(edited) as RepBooking;
      expect(g.cover![0]!.unavailable).toContain(id);
      if (g.pending) delete g.pending.refusal;
      g.keptInjury = 5;
      expect(migrateState(edited).ok).toBe(false);
      g.cover![0]!.injured!.push(id);
      expect(migrateState(edited).ok).toBe(false);
    };
    check();
    expect(session.finish(play(session)).ok).toBe(true);
    reload();
    expect(booking().pending?.refusal).toMatchObject({ playerId: id, cost: 10 });
    check();
  });

  it('rejects altered seeds, players, spectator calls, stray awards and mismatched results', () => {
    setUp();
    const session = watch();
    const forged = (change: (game: RepBooking) => void) => {
      const state = clone({ ...getState() });
      change(currentRepGame(state) as RepBooking);
      expect(migrateState(state).ok).toBe(false);
    };
    forged(g => { g.live!.seed++; });
    forged(g => { g.live!.sheets!.home.roster![0]!.id = 'somebody'; });
    forged(g => { g.live!.calls.push({ side: 'home', tick: 1, call: 'rush' }); });
    forged(g => { g.live!.sheets!.home.tactics = { attack: 'grind', defence: 'rush' }; });
    forged(g => { for (const player of g.live!.sheets!.home.roster!) delete player.startingEnergy; });
    forged(g => { g.live!.week++; });
    forged(g => { g.live!.tick = 1e9; });
    const previous = booking().live!;
    expect(session.finish(play(session)).ok).toBe(true);
    forged(g => { g.live = previous; });
    forged(g => { g.pending!.payment++; });
    forged(g => { g.pending!.week++; });
    forged(g => { g.pending!.players[0]!.xp = 50; });
    forged(g => { g.pending!.players[0]!.rating--; });
  });

  it('invalidates an abandoned session, rejects writes across slots and restarts incompatible inputs on the saved teams', () => {
    setUp();
    const session = watch();
    setActiveSlot(2);
    expect(session.live.onProgress?.([], 44, [])).toBe(false);
    setActiveSlot(1);
    expect(session.live.onProgress?.([], 45, [])).toBe(true);
    session.close();
    expect(session.live.onProgress?.([], 46, [])).toBe(false);
    const old = clone({ ...getState() });
    (currentRepGame(old) as RepBooking).live!.halfMinutes = 8;
    const read = migrateState(old);
    if (!read.ok) throw Error(read.message);
    loadState(read.state);
    const next = watch();
    expect(next.live.resumeAt).toBe(0);
    expect(next.home).toEqual(session.home);
    expect(next.away).toEqual(session.away);
  });
});
