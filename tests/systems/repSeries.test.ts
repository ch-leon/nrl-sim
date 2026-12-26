import { describe, expect, it, vi } from 'vitest';
import { PROGRESSION } from '../../src/config';
import type { MiniMissionTerms } from '../../src/data/miniMissions';
import { nextSeasonFixture } from '../../src/systems/leagueSeasonView';
import { resolveLineup } from '../../src/systems/lineup';
import { miniMissionFixtureFact, miniMissionKickoff } from '../../src/systems/miniMissions/facts';
import { kickoffSheet } from '../../src/systems/rivalRound';
import { advanceUntil } from '../../src/core/advance';
import { bus, type Events } from '../../src/core/events';
import { installImportedSave, loadSlot, migrateState, MIGRATIONS, pendingLeagueSaveProblem, retryPendingLeagueSave, saveIfChanged, slotKey } from '../../src/core/save';
import { REP_FOOTY_SAVE_VERSION, TITLE_SQUAD_SAVE_VERSION } from '../../src/core/saveVersions';
import { getState, loadState, type GameState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { advanceWeek, advanceWeeks, clearHeldWeek, failedIntervalProblem, weekHeld } from '../../src/core/time';
import type { RepBooking, RepCall, RepReceipt } from '../../src/data/repFooty';
import * as labs from '../../src/labs/flags';
import { asOldSave } from '../../src/qa/soak';
import { postMissionOffer } from '../../src/systems/missionOffers';
import { applyMission, previewMission } from '../../src/systems/missions';
import { releasePlayer } from '../../src/systems/freeagency';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { registerGameSystems } from '../../src/systems/registerGameSystems';
import { registerFixturesSystem } from '../../src/systems/fixtures';
import { registerPlayerMatchSystem } from '../../src/systems/matchday';
import { awayPlayerIds } from '../../src/systems/playerAvailability';
import { campDisposalProblem } from '../../src/systems/playerAssignments';
import { confirmRepCall } from '../../src/systems/repCommit';
import { currentRepGame, currentRepSeries, repDuty } from '../../src/systems/repDuty';
import { hotplateHistory, refusalCost, repHonours, repPayment, repReturns, welcomeReps } from '../../src/systems/repHonours';
import { answerRepCall, callForReps, departForReps, openRepSeries, settleReps } from '../../src/systems/repSeries';
import { applyTraining, registerTrainingSystem } from '../../src/systems/training';
import { finishMatch } from '../helpers/clubLoopCareer';
import { bytes, clone, fixtureHooks, installCupTestHooks } from '../helpers/openCupCareer';
import { nextYear, repStart, repWeek } from '../helpers/repCareer';

installCupTestHooks();
let first: GameState;
function call() {
  setCareerNamespace(null);
  if (!first) first = clone(repWeek());
  loadState(clone(first));
  const state = getState();
  const g = currentRepGame(state) as RepCall;
  expect(state.week).toBe(9);
  expect(g?.status).toBe('called');
  const ours = g.named.filter(p => p.clubId === state.clubId);
  expect(ours.length).toBeGreaterThan(0);
  return { state, g, ours };
}
const release = { season: 2, week: 9, support: 'bush' as const };

function answer(state: GameState, keep?: string) {
  const result = answerRepCall(state, { ...release, ...(keep ? { keep } : {}) });
  if (!result.ok) throw Error(result.message);
  return result.state;
}
function reload(state: GameState) {
  const parsed = migrateState(clone(state) as unknown as Record<string, unknown>);
  if (!parsed.ok) throw Error(parsed.message);
  return parsed.state;
}
function play() {
  registerTrainingSystem();
  registerFixturesSystem();
  registerPlayerMatchSystem();
  advanceWeeks(1);
  if (failedIntervalProblem()) throw Error(failedIntervalProblem()!);
  return getState();
}

describe('annual entry and the saved call', () => {
  it('opts in only on annual entry, never invents results for old saves or a late switch', () => {
    const off = repStart();
    expect(currentRepSeries(off)).toBeUndefined();
    vi.spyOn(labs, 'experimentOn').mockImplementation(id => id === 'rep-footy');
    const on = repStart();
    expect(currentRepSeries(on)).toMatchObject({ season: 2, games: [] });
    expect(MIGRATIONS.find(m => m.to === REP_FOOTY_SAVE_VERSION)?.from).toBe(TITLE_SQUAD_SAVE_VERSION);
    expect(migrateState({ ...on, version: TITLE_SQUAD_SAVE_VERSION })).toMatchObject({ ok: false });
    const old = migrateState(asOldSave(on, TITLE_SQUAD_SAVE_VERSION));
    if (!old.ok) throw Error(old.message);
    expect(old.state.competitions).toEqual(off.competitions);
    expect(old.state.money).toEqual(off.money);
    expect(openRepSeries({ ...off, week: 8 }).competitions?.repFooty).toBeUndefined();
    expect(openRepSeries({ ...off, pack: 'uk' }).competitions?.repFooty).toBeUndefined();
    expect(openRepSeries({ ...off, season: 1 }).competitions?.repFooty).toBeUndefined();
    expect(openRepSeries({ ...off, cardWeek: {} as never }).competitions?.repFooty).toBeUndefined();
    expect(openRepSeries({ ...off, roguelite: {} as never }).competitions?.repFooty).toBeUndefined();
  });

  it('blocks ordinary and multi-week advances and sales until a single final answer is saved', async () => {
    const { state, ours } = call();
    const keep = ours[0]!.playerId;
    expect(callForReps(state)).toBe(state);
    expect(reload(state)).toEqual(state);
    expect(campDisposalProblem(state, keep)).toContain('selectors');
    expect(awayPlayerIds(state).size).toBe(0);
    advanceWeek();
    advanceWeeks(4);
    expect(await advanceUntil({ kind: 'weeks', weeks: 3 })).toMatchObject({ weeksPlayed: 0, stop: { kind: 'rep-call' } });
    expect(getState()).toBe(state);
    expect(answerRepCall(state, { ...release, keep: [keep, keep] as never }).ok).toBe(false);
    expect(answerRepCall(state, { ...release, keep: 'other' }).ok).toBe(false);
    expect(answerRepCall(state, { ...release, week: 12 }).ok).toBe(false);
    expect(confirmRepCall(state, { ...release, keep }).ok).toBe(true);
    const confirmed = getState();
    expect(confirmRepCall(state, release).ok).toBe(false);
    expect(answerRepCall(confirmed, release).ok).toBe(false);
    expect(campDisposalProblem(confirmed, keep)).toBeNull();
    expect(awayPlayerIds(confirmed)).toEqual(new Set(ours.slice(1).map(p => p.playerId)));
    expect(reload(confirmed)).toEqual(confirmed);
    expect(loadSlot()).toMatchObject({ status: 'ok', state: confirmed });
    expect(installImportedSave(JSON.stringify(confirmed), 2).ok).toBe(true);
  });

  it('stops on entering the call even when fast-forward asked for more weeks', async () => {
    repWeek(8);
    fixtureHooks();
    const result = await advanceUntil({ kind: 'weeks', weeks: 6 });
    expect(result).toMatchObject({ weeksPlayed: 1, stop: { kind: 'rep-call' } });
    expect(currentRepGame(getState())?.status).toBe('called');
    expect(getState().week).toBe(9);
  });

  it('pauses both an appearance promise and the fans’ pick when their man is on rep duty', () => {
    const { state, ours } = call();
    const booked = answer(state);
    const away = awayPlayerIds(booked);
    const match = miniMissionKickoff(booked, nextSeasonFixture(booked)!, kickoffSheet(booked)!,
      resolveLineup(booked.lineup, booked.squad, away), away)!;
    const player = booked.squad.find(p => p.id === ours[0]!.playerId)!;
    const other = booked.squad.find(p => !away.has(p.id))!;
    const h = { season: state.season, clubId: state.clubId, eventId: 'e', runKey: 'r', ruleVersion: 1 as const, cost: 0 };
    const vote = { reserveId: player.id, starterId: other.id, slot: 0, week: 9 };
    const stories: MiniMissionTerms[] = [
      { ...h, kind: 'unhappyTalk', profile: 'forwards', slot: 0, people: [player, other] },
      { ...h, kind: 'tvFeature', people: [player, other], votes: [vote, vote, vote] },
    ];
    for (const terms of stories) {
      const fact = miniMissionFixtureFact({ terms, phase: 'active', acceptedAt: 1, won: 0, used: 0, log: [] }, match);
      expect(fact).toMatchObject({ proof: 'pause', reason: expect.stringContaining(player.name) });
    }
  });

  it('protects a named withdrawal when another release takes the club below its original allowance', () => {
    const { state, ours } = call();
    const other = state.squad.find(p => !ours.some(q => q.playerId === p.id) && !state.capAccount.protectedIds.includes(p.id))!;
    expect(releasePlayer(state, other.id).ok).toBe(true);
    expect(confirmRepCall(getState(), release).ok).toBe(true);
    const booked = getState();
    const g = currentRepGame(booked) as RepBooking;
    expect(g.withdrawn.length).toBeGreaterThan(0);
    const id = g.withdrawn.find(id => ours.some(p => p.playerId === id))!;
    expect(id).toBeTruthy();
    expect(awayPlayerIds(booked).has(id)).toBe(false);
    expect(releasePlayer(booked, id)).toMatchObject({ ok: false, reason: 'assignment' });
    expect(transferBetweenClubs(booked, state.clubId, 'other', id, 0)).toMatchObject({ ok: false, reason: 'assignment' });
    expect(reload(booked)).toEqual(booked);
    expect(play().week).toBe(10);
  });

  it('keeps the cost of refusing a healthy player who gets another job before Saturday', () => {
    const { state, ours } = call();
    const id = ours[0]!.playerId;
    const offered = postMissionOffer(answer(state, id), 'roundabout', 'random');
    const mission = previewMission(offered, 'roundabout', id);
    if (!mission.ok) throw Error(mission.message);
    const sent = applyMission(offered, mission.preview);
    loadState(sent);
    fixtureHooks();
    advanceWeeks(1);
    expect(currentRepSeries(reload(getState()))!.games[0]).toMatchObject({ refusal: { playerId: id, cost: 10 } });
  });

  it('never charges a refusal when an injury rules the player out before departure', () => {
    const { state, ours } = call();
    const id = ours[0]!.playerId;
    const booked = answer(state, id);
    const injured = { ...booked, squad: booked.squad.map(p => p.id === id ? { ...p, injuredWeeks: 5 } : p) };
    const trip = departForReps(injured);
    expect(trip.result).toBeDefined();
    expect(trip.result!.refusal).toBeUndefined();
  });

  it('replays the same trip after a reload, applies the receipt once, and releases everyone', () => {
    const { state, ours } = call();
    const confirmed = answer(state);
    const trip = departForReps(confirmed);
    const result = trip.result!;
    expect(departForReps(reload(confirmed))).toEqual(trip);
    expect(result.payment).toBe(ours.length * 2000);
    const settled = settleReps(trip.state, result);
    expect(settleReps(settled, result)).toBe(settled);
    expect(settled.money - confirmed.money).toBe(result.payment);
    expect(settled.rngSeed).toBe(confirmed.rngSeed);
    expect(settled.matchIncome).toBe(confirmed.matchIncome);
    expect(settled.league.ladder).toEqual(confirmed.league.ladder);
    expect(repDuty(settled)).toBeUndefined();
    expect(confirmed.lineup).toEqual(settled.lineup);
    expect(ours.map(p => repHonours(settled, p.playerId).calls)).toEqual(ours.map(() => 1));
    loadState(confirmed);
    const post = play();
    expect(post.week).toBe(10);
    expect(reload(post)).toEqual(post);
    const receipt = currentRepSeries(post)!.games[0] as RepReceipt;
    expect(receipt).toMatchObject({ status: 'played', payment: result.payment, bush: result.bush, beach: result.beach });
    expect(receipt.players.filter(p => p.xp !== undefined)).toHaveLength(ours.length);
    expect(post.finance.find(f => f.season === 2)!.prize - confirmed.finance.find(f => f.season === 2)!.prize).toBe(result.payment);
    expect(installImportedSave(JSON.stringify(post), 2).ok).toBe(true);
  });
});

describe('settlement and recovery', () => {
  function kickoff() {
    let match: Events['match:started'] | undefined;
    const off = bus.on('match:started', m => { match = m; });
    advanceWeek();
    off();
    if (!match) throw Error(failedIntervalProblem() ?? 'No club match');
    return match;
  }
  function fullDisk() {
    return vi.spyOn(localStorage, 'setItem').mockImplementation((k,v) => {
      if (k === slotKey(1)) throw Error('quota');
      bytes.set(k,v);
    });
  }
  it('keeps the unanswered call on write failure, replays a parked match and retries the completed week exactly once', () => {
    const { state, ours } = call();
    expect(saveIfChanged(state)).toBe(true);
    const fail = fullDisk();
    expect(confirmRepCall(state, release).ok).toBe(false);
    expect(getState()).toBe(state);
    fail.mockRestore();
    expect(confirmRepCall(state, release).ok).toBe(true);
    const confirmed = getState();
    const checkpoint = bytes.get(slotKey(1));
    const expected = departForReps(confirmed).result!;
    registerTrainingSystem();
    registerFixturesSystem();
    registerPlayerMatchSystem();
    const first = kickoff();
    expect(weekHeld()).toBe(true);
    expect(first.live.onProgress?.([], 50, [])).toBe(true);
    expect(currentRepGame(getState())?.status).toBe('confirmed');
    const loaded = loadSlot();
    if (loaded.status !== 'ok') throw Error('No saved checkpoint');
    clearHeldWeek();
    loadState(loaded.state);
    const resumed = kickoff();
    expect(resumed.live.resumeAt).toBe(50);
    expect(resumed.home).toEqual(first.home);
    expect(resumed.away).toEqual(first.away);
    for (const p of ours) {
      for (const sheet of [resumed.home, resumed.away]) {
        expect([...(sheet.roster ?? []), ...(sheet.bench ?? [])].map(r => r.id)).not.toContain(p.playerId);
      }
    }
    const failAgain = fullDisk();
    finishMatch(resumed);
    expect(pendingLeagueSaveProblem()).toBeTruthy();
    expect(bytes.get(slotKey(1))).toBe(checkpoint);
    const settled = getState();
    expect(currentRepSeries(settled)?.games[0]).toMatchObject({
      status: 'played', bush: expected.bush, beach: expected.beach, payment: expected.payment,
    });
    failAgain.mockRestore();
    expect(retryPendingLeagueSave()).toBeNull();
    expect(retryPendingLeagueSave()).toBeNull();
    expect(loadSlot()).toMatchObject({ status: 'ok', state: settled });
    finishMatch(resumed);
    expect(getState()).toBe(settled);
  });

  it('keeps ordinary training and clears every commitment when the sides run out of starters', () => {
    const { state, ours } = call();
    const booked = answer(state, ours[0]!.playerId);
    const injured = { ...booked, league: { ...booked.league, clubs: booked.league.clubs.map(c => !c.squad ? c
      : { ...c, squad: c.squad.map(p => ({ ...p, injuredWeeks: 3 })) }) } };
    const trip = departForReps(injured);
    expect(trip.result).toBeUndefined();
    expect(currentRepGame(trip.state)).toEqual({ week: 9, status: 'cancelled' });
    expect(repDuty(trip.state)).toBeUndefined();
    expect(trip.state.money).toBe(state.money);
    expect(trip.state.squad).toEqual(state.squad);
    loadState(trip.state);
    const trained = applyTraining(trip.state);
    loadState(state);
    expect(trained.squad).toEqual(applyTraining(state).squad);
    expect(reload(trip.state)).toEqual(trip.state);
    expect(refusalCost(currentRepSeries(trip.state)!, ours[0]!.playerId)).toBe(10);
  });

  it('plays with no answer when the fit floor protects everyone at our club', () => {
    const start = repStart(false);
    loadState(openRepSeries(start));
    fixtureHooks();
    advanceWeeks(8);
    const empty = currentRepGame(getState()) as RepBooking;
    expect(empty.status).toBe('confirmed');
    expect(empty.named.some(p => p.clubId === start.clubId)).toBe(false);
    advanceWeeks(1);
    expect(getState().week).toBe(10);
    expect(currentRepSeries(getState())!.games[0]).toMatchObject({ status: 'played', payment: 0 });
    expect(reload(getState())).toEqual(getState());
  });

  it('settles the injury on the right player at both clubs and replaces training with assignment XP', () => {
    const { state, ours } = call();
    const trip = departForReps(answer(state));
    const result = trip.result!;
    const oursId = ours[0]!.playerId;
    const rival = result.players.find(p => p.clubId !== state.clubId && p.played)!;
    const club = (s: GameState) => s.league.clubs.find(c => c.id === rival.clubId)!.squad!.find(p => p.id === rival.playerId)!;
    const our = (s: GameState) => s.squad.find(p => p.id === oursId)!;
    loadState(trip.state);
    const trained = applyTraining(trip.state);
    expect(our(trained).xp).toBe(our(state).xp);
    result.players.find(p => p.playerId === oursId)!.injury = 4;
    rival.injury = 3;
    const returned = settleReps(trained, result);
    expect(club(returned).injuredWeeks).toBe(3);
    expect(our(returned).injuredWeeks).toBe(4);
    expect(club(returned).xp).toBe(club(state).xp);
    expect(our(returned).morale).toBe(Math.min(100, our(state).morale + 8));
    const record = currentRepGame(returned) as RepReceipt;
    expect(record.players.find(p => p.playerId === oursId)!.xp).toBeGreaterThan(0);
    expect(record.players.find(p => p.playerId === rival.playerId)!.xp).toBeUndefined();
    expect(repPayment('championship')).toBe(3000);
    expect(repPayment('premier')).toBe(4500);
  });

  it('admits a fractional veteran award and never gives him ordinary training too', () => {
    const { state, ours } = call();
    const player = state.squad.find(p => p.id === ours[0]!.playerId)!;
    player.age = 32;
    player.traits = [];
    loadState(answer(state));
    const after = play();
    const game = currentRepSeries(reload(after))!.games[0] as RepReceipt;
    const veteran = after.squad.find(p => p.id === player.id)!;
    expect(game.players.find(p => p.playerId === player.id)!.xp).toBeCloseTo(12.5);
    expect(veteran.xp).toBeCloseTo(((player.xp ?? 0) + 12.5) % PROGRESSION.XP_PER_LEVEL);
  });

  it('credits an injury replacement in the deciding game and finishes all three real club weeks', () => {
    call();
    const stop = registerGameSystems();
    try {
      for (let week = 9; week <= 15; week++) {
        if (currentRepGame(getState())?.status === 'called')
          expect(confirmRepCall(getState(), { ...release, week }).ok).toBe(true);
        advanceWeeks(1);
        expect(failedIntervalProblem()).toBeNull();
        expect(getState().week).toBe(week + 1);
      }
      const decider = currentRepSeries(reload(getState()))!.games[2] as RepReceipt;
      const sub = decider.players.find(p => p.playerId === 'p_u7s2nq_858009');
      expect(sub).toMatchObject({ played: true, tries: 1, tackles: 1 });
    } finally { stop(); }
  }, 30000);

  it('charges only settled refusals in the same series and preserves earlier names after rollover', () => {
    const { ours } = call();
    const id = ours[0]!.playerId;
    const other = ours[1]!.playerId;
    fixtureHooks();
    for (const [i, week] of [9, 12, 15].entries()) {
      const state = getState();
      expect(state.week).toBe(week);
      const series = currentRepSeries(state)!;
      expect(refusalCost(series, id)).toBe((i + 1) * 10);
      const choice = { ...release, week, keep: id };
      expect(answerRepCall(state, { ...choice, support: 'beach' }).ok).toBe(i === 0);
      expect(confirmRepCall(state, choice)).toMatchObject({ ok: true });
      const before = getState().squad.find(p => p.id === id)!.morale;
      advanceWeeks(3);
      const saved = reload(getState());
      expect(saved.squad.find(p => p.id === id)!.morale).toBe(Math.max(1, before - (i + 1) * 10));
      expect(currentRepSeries(saved)!.games[i]).toMatchObject({ refusal: { playerId: id, cost: (i + 1) * 10 } });
    }
    expect(repHonours(getState(), id)).toMatchObject({ calls: 0, appearances: 0, wins: 0 });
    expect(repHonours(getState(), other).calls).toBe(3);
    expect(hotplateHistory(getState())).toHaveLength(1);
    advanceWeeks(8);
    const next = nextYear(getState());
    expect(currentRepSeries(next)).toBeUndefined();
    const opened = openRepSeries(next);
    expect(refusalCost(currentRepSeries(opened)!, id)).toBe(10);
    expect(currentRepSeries(opened)!.support).toBe('bush');
    expect(hotplateHistory(reload(opened))).toEqual(hotplateHistory(getState()));
    expect(repHonours(reload(opened), other)).toEqual(repHonours(getState(), other));
  }, 30000);

  it('counts a first call even for an unused reserve, marks the next appearance only once, and distinguishes retention from a win', () => {
    const { state, ours } = call();
    const trip = departForReps(answer(state));
    const id = ours[0]!.playerId;
    const line = trip.result!.players.find(p => p.playerId === id)!;
    Object.assign(line, { played: false, tries: 0, tackles: 0, injury: 0 });
    const returned = settleReps(trip.state, trip.result!);
    expect(repHonours(returned, id)).toMatchObject({ calls: 1, appearances: 0, tries: 0, wins: 0, first: { season: 2, week: 9 } });
    expect(repReturns(returned, new Set([id]))).toHaveLength(1);
    const welcomed = welcomeReps(returned, new Set([id]));
    expect(repReturns(welcomed, new Set([id]))).toHaveLength(0);
    expect(welcomeReps(welcomed, new Set([id]))).toBe(welcomed);
    const series = currentRepSeries(welcomed)!;
    const g = series.games[0] as RepReceipt;
    const win = line.side === 'bush' ? { bush: 12, beach: 8 } : { bush: 8, beach: 12 };
    const draw = { bush: 12, beach: 12 };
    series.games = [9, 12, 15].map(week => ({ ...g, week, ...draw }));
    expect(hotplateHistory(welcomed)[0]!.holder).toBeUndefined();
    const shared = clone(series);
    Object.assign(series.games[0]!, win);
    expect(repHonours(welcomed, id).wins).toBe(0);
    g.players.find(p => p.playerId === id)!.played = true;
    expect(repHonours(welcomed, id).wins).toBe(1);
    welcomed.competitions!.repFooty!.push({ ...shared, season: 3 });
    expect(hotplateHistory(welcomed)[1]).toMatchObject({ season: 3, holder: line.side, winner: undefined });
    expect(repHonours(welcomed, id).wins).toBe(1);
  });
});

it('rejects wrong dates, IDs, fields, sequence, two refusals, duplicate receipts and altered payments', () => {
  const { state, ours } = call();
  const booked = answer(state, ours[0]!.playerId);
  const rejects = (s: GameState) => expect(migrateState(clone(s) as unknown as Record<string, unknown>).ok).toBe(false);
  for (const tamper of [
    (g: RepBooking) => { g.week++; },
    (g: RepBooking) => { g.named[0]!.playerId = 'ghost'; },
    (g: RepBooking) => { g.named[0] = g.named[1]!; },
    (g: RepBooking) => { g.travellers[0] = g.travellers[1]!; },
    (g: RepBooking) => { g.keep = [g.keep, g.keep] as never; },
    (g: RepBooking) => { g.travellers = g.travellers.filter(p => p.playerId !== ours[1]!.playerId); },
    (g: RepBooking) => { Object.assign(g, { keepAlso: ours[1]!.playerId }); },
    (g: RepBooking) => { g.keep = 'another'; },
    (g: RepBooking) => { g.status = 'played' as never; },
  ]) {
    const bad = clone(booked);
    tamper(currentRepGame(bad) as RepBooking);
    rejects(bad);
  }
  loadState(booked);
  const post = play();
  const duplicate = clone(post);
  currentRepSeries(duplicate)!.games.push(currentRepSeries(duplicate)!.games[0]!);
  rejects(duplicate);
  const bad = clone(post);
  const g = currentRepSeries(bad)!.games[0] as RepReceipt;
  g.payment++;
  rejects(bad);
  g.payment--;
  g.refusal!.cost = 30;
  rejects(bad);
});
