import { beforeAll, describe, expect, it } from 'vitest';
import { migrateState } from '../../src/core/save';
import { REP_FOOTY_SAVE_VERSION } from '../../src/core/saveVersions';
import { getState, loadState, type GameState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { advanceWeeks } from '../../src/core/time';
import type { RepBooking, RepCall, RepReceipt } from '../../src/data/repFooty';
import { generateLeagueCareerUIFixtures } from '../../src/qa/leagueCareer';
import { coachedTeams, repJob } from '../../src/systems/repCoach';
import { confirmRepCall } from '../../src/systems/repCommit';
import { currentRepGame, currentRepSeries } from '../../src/systems/repDuty';
import { startRepLive } from '../../src/systems/repLive';
import { runMatch } from '../../src/match/league/match';
import { repFitSquad, repPool } from '../../src/systems/repFooty';
import { validRepFooty } from '../../src/systems/repValidation';
import { answerRepCall, departForReps, openRepSeries } from '../../src/systems/repSeries';
import { clone, fixtureHooks, installCupTestHooks } from '../helpers/openCupCareer';
import { registerEventsSystem } from '../../src/systems/events';
import { releasePlayer, signPlayer } from '../../src/systems/freeagency';
import { renewEarly } from '../../src/systems/contracts';
import { nextYear, repStart, repWeek } from '../helpers/repCareer';

installCupTestHooks();
let premiers: GameState;
beforeAll(async () => {
  const generated = await generateLeagueCareerUIFixtures({ pack: 'au', seed: 573, seasons: 1,
    snapshot(name, s) { if (name === 'season-2-accepted') premiers = s; } });
  expect(generated.problems).toEqual([]);
}, 60000);
function appointed() {
  setCareerNamespace(null);
  loadState(openRepSeries(clone(premiers)));
  fixtureHooks();
  advanceWeeks(8);
  const state = getState();
  const game = currentRepGame(state) as RepCall;
  expect(game.status).toBe('called');
  expect(currentRepSeries(state)?.job).toBe('title');
  return {state, game};
}
const reply = { season: 2, week: 9, support: 'beach' as const };
function replacement(state: GameState, game: RepCall) {
  const pool = repPool(state);
  const ids = game.named.filter(p => p.side === 'beach').map(p => p.playerId);
  for (const p of pool.candidates) {
    if (p.side !== 'beach' || ids.includes(p.playerId)) continue;
    for (const old of ids) {
      const selected = ids.map(id => id === old ? p.playerId : id);
      const legal = coachedTeams(state, 'beach', game.named, selected, undefined, pool);
      if (legal.ok) return { incoming: p, old, selected, legal };
    }
  }
  throw Error('No replacement');
}

describe('the big job', () => {
  it('offers the job from either achievement, renews it only with a win and requires fresh qualification after a loss', () => {
    const state = clone(premiers);
    const club = state.history[0]!;
    expect(repJob(state, 2)).toBe('title');
    club.premiership = false;
    expect(repJob(state, 2)).toBe('ladder');
    club.ladderPosition = 2;
    expect(repJob(state, 2)).toBeUndefined();
    const current = openRepSeries(clone(premiers));
    const series = currentRepSeries(current)!;
    const score = (week: number, bush: number, beach: number): RepReceipt =>
      ({ week, status:'played', bush, beach, payment:0, players:[] });
    series.support = 'beach';
    series.games = [score(9, 4, 0), score(12, 0, 8), score(15, 0, 4)];
    expect(repJob(current, 3)).toBe('retained');
    current.history.push({ season:2, ladderPosition:1, premiership:true });
    series.games[2] = score(15, 0, 0);
    expect(repJob(current, 3)).toBeUndefined();
    series.games[2] = score(15, 8, 0);
    expect(repJob(current, 3)).toBeUndefined();
    current.history.push({ season:3, ladderPosition:1, premiership:false });
    expect(repJob(current, 4)).toBe('ladder');
  });

  it('lets a thin club coach the side. Its edited team survives reload and an injury is covered at departure', () => {
    const { state, game } = appointed();
    expect(game.named.some(p => p.clubId === state.clubId)).toBe(false);
    const { incoming, selected, old, legal } = replacement(state, game);
    const response = confirmRepCall(state, { ...reply, selection: selected });
    if (!response.ok) throw Error(response.message);
    const saved = getState();
    const read = migrateState(JSON.parse(JSON.stringify(saved)));
    if (!read.ok) throw Error(read.message);
    expect((currentRepGame(read.state) as RepBooking).travellers).toEqual(legal.picks);
    const travelled = departForReps(read.state).result!.players;
    expect(travelled.some(p => p.playerId === incoming.playerId)).toBe(true);
    expect(travelled.some(p => p.playerId === old)).toBe(false);
    const club = read.state.league.clubs.find(c => c.id === incoming.clubId)!;
    club.squad!.find(p => p.id === incoming.playerId)!.injuredWeeks = 1;
    const again = departForReps(read.state).result!.players;
    expect(again.some(p => p.playerId === incoming.playerId)).toBe(false);
    expect(again.filter(p => p.side === 'beach').length).toBeGreaterThanOrEqual(9);
    for (const id of currentRepSeries(saved)!.clubs) expect(again.filter(p => p.clubId === id).length).toBeLessThanOrEqual(4);
  }, 20000); // Eight club intervals and two full rep matches, as in the playback tests below.

  it.each(['bush', 'beach'] as const)('parks plans and calls on the appointed %s side only', support => {
    const { state } = appointed();
    expect(confirmRepCall(state, { ...reply, support }).ok).toBe(true);
    const start = startRepLive(getState());
    if (!start.ok) throw Error(start.message);
    const side = support === 'bush' ? 'home' : 'away';
    const { live } = start.session;
    expect(live.coachSide).toBe(side);
    expect(live.planSide).toBe(side);
    expect(live.aiCoach).toBeUndefined();
    const calls = [{ tick: 10, side, call: 'fresh-legs' }] as const;
    const plans = [{ tick: 31, side, tactics: { attack: 'grind', defence: 'rush' } }] as const;
    const controls = [{ tick: 9, side, kind: 'step-up' }] as const;
    expect(live.onProgress?.([{ ...calls[0], side: side === 'home' ? 'away' : 'home' }], 40, [])).toBe(false);
    expect(live.onProgress?.(calls, 7, [])).toBe(false);
    expect(live.onProgress?.(calls, 40, plans, controls, 2)).toBe(true);
    const saved = migrateState(clone({ ...getState() }));
    if (!saved.ok) throw Error(saved.message);
    loadState(saved.state);
    const resumed = startRepLive(getState());
    if (!resumed.ok) throw Error(resumed.message);
    const game = resumed.session;
    expect(game.live).toMatchObject({ coachSide: side, calls, plans, controls, resumeAt: 40, playbackSpeed: 2 });
    const result = runMatch(game.home, game.away, { seed: game.live.seed, weather: game.live.weather, goldenPoint: true,
      calls: [...calls], plans: [...plans], controls: [...controls] });
    expect(game.finish(result).ok).toBe(true);
    expect(departForReps(getState()).result).toMatchObject({ bush: result.homeScore, beach: result.awayScore });
    advanceWeeks(1);
    expect(getState().week).toBe(10);
    expect(currentRepSeries(getState())!.games[0]).toMatchObject({ status: 'played', bush: result.homeScore, beach: result.awayScore });
  }, 20000);

  it('rejects forged jobs, older versions carrying a job, duplicate picks and picking the wrong side', () => {
    const { state, game } = appointed();
    const selected = game.named.filter(p => p.side === 'beach').map(p => p.playerId);
    expect(migrateState({ ...state, version: REP_FOOTY_SAVE_VERSION }).ok).toBe(false);
    const invalid = clone(state);
    currentRepSeries(invalid)!.job = 'retained';
    expect(migrateState({ ...invalid }).ok).toBe(false);
    for (const selection of [selected.slice(1), [...selected.slice(1), selected[1]!], ['nobody', ...selected.slice(1)],
      [game.named.find(p => p.side === 'bush')!.playerId, ...selected.slice(1)]])
      expect(answerRepCall(state, { ...reply, selection }).ok).toBe(false);
    const old = openRepSeries(clone(premiers));
    delete currentRepSeries(old)!.job;
    const read = migrateState({ ...old, version: REP_FOOTY_SAVE_VERSION });
    expect(read.ok && currentRepSeries(read.state)?.job).toBeUndefined();
    delete currentRepSeries(state)!.job;
    expect(answerRepCall(state, { ...reply, selection: selected }).ok).toBe(false);
  });

  it('checks a second omission against genuine withdrawal and floor protection, even on a coached side', () => {
    loadState(repStart());
    fixtureHooks();
    advanceWeeks(25);
    for (const p of getState().squad) if (p.deal?.endSeason === 2 && !p.deal.renewal) renewEarly(getState(), p.id);
    loadState(openRepSeries(nextYear(getState())));
    advanceWeeks(8);
    const state = getState();
    expect(currentRepSeries(state)!.job).toBeDefined();
    const named = (currentRepGame(state) as RepCall).named.filter(p => p.clubId === state.clubId);
    const keep = named[0]!.playerId;
    const omitted = named[1]!.playerId;
    const answer = answerRepCall(state, { ...reply, season: state.season, keep });
    if (!answer.ok) throw Error(answer.message);
    const booked = answer.state;
    expect(validRepFooty(booked)).toBe(true);
    expect(migrateState(clone({ ...booked })).ok).toBe(true);
    const game = currentRepGame(booked) as RepBooking;
    game.travellers = game.travellers.filter(p => p.playerId !== omitted);
    game.withdrawn.push(omitted);
    expect(validRepFooty(booked)).toBe(false);
    expect(migrateState({ ...booked }).ok).toBe(false);
    game.cover = [{ held: [omitted], fit: repFitSquad(state).map(p => p.id), unavailable: [], released: [] }];
    expect(validRepFooty(booked)).toBe(false);
    game.cover[0]!.fit = game.cover[0]!.fit.filter(id => id !== omitted);
    expect(validRepFooty(booked)).toBe(false);

    const hurt = clone(state);
    hurt.squad.find(p => p.id === omitted)!.injuredWeeks = 5;
    const withdrawal = answerRepCall(hurt, { ...reply, season: state.season, keep });
    if (!withdrawal.ok) throw Error(withdrawal.message);
    expect(validRepFooty(withdrawal.state)).toBe(true);

    const reserve = repFitSquad(state).find(p => !named.some(q => q.playerId === p.id) && !state.capAccount.protectedIds.includes(p.id))!;
    // The last match of a suspension is served before the interval validates the booking.
    const banned = clone(state);
    banned.squad.find(p => p.id === reserve.id)!.suspendedWeeks = 1;
    loadState(banned);
    registerEventsSystem();
    expect(confirmRepCall(banned, { ...reply, season: state.season }).ok).toBe(true);
    expect((currentRepGame(getState()) as RepBooking).cover).toHaveLength(1);
    advanceWeeks(1);
    expect(getState().week).toBe(10);
    expect(getState().squad.find(p => p.id === reserve.id)?.suspendedWeeks).toBe(0);
    expect(migrateState(clone({ ...getState() })).ok).toBe(true);

    // Release a fit reserve before answering. Sign him back afterwards.
    loadState(state);
    expect(releasePlayer(state, reserve.id).ok).toBe(true);
    expect(confirmRepCall(getState(), { ...reply, season: state.season }).ok).toBe(true);
    const confirmed = currentRepGame(getState()) as RepBooking;
    const home = confirmed.cover![0]!.held[0]!;
    expect(confirmed.withdrawn).toContain(home);
    expect(signPlayer(getState(), reserve.id).ok).toBe(true);
    const read = migrateState(clone({ ...getState() }));
    if (!read.ok) throw Error(read.message);
    const later = clone(read.state);
    const second = confirmed.travellers.find(p => p.clubId === state.clubId)!.playerId;
    later.squad.find(p => p.id === second)!.injuredWeeks = 5;
    const trip = departForReps(later);
    expect((currentRepGame(trip.state) as RepBooking).cover).toHaveLength(2);
    expect(validRepFooty(trip.state)).toBe(true);
    expect(trip.result?.players.some(p => p.playerId === home || p.playerId === second)).toBe(false);

    loadState(read.state);
    fixtureHooks();
    advanceWeeks(1);
    expect(getState().week).toBe(10);
    const receipt = currentRepSeries(getState())!.games[0] as RepReceipt;
    expect(receipt.players.some(p => p.playerId === home)).toBe(false);
    expect(receipt.refusal).toBeUndefined();
    expect(migrateState(clone({ ...getState() })).ok).toBe(true);
  }, 30000);

  it('will not silently drop a called player, use the wrong side or exceed a club allowance', () => {
    const state = repWeek();
    const game = currentRepGame(state) as RepCall;
    const own = game.named.find(p => p.clubId === state.clubId)!;
    const pool = repPool(state);
    const ids = game.named.filter(p => p.side === own.side).map(p => p.playerId);
    const candidate = pool.candidates.find(p => p.side === own.side && !ids.includes(p.playerId))!;
    const choice = coachedTeams(state, own.side, game.named, ids.map(id => id === own.playerId ? candidate.playerId : id));
    expect(choice).toMatchObject({ ok:false, message: expect.stringContaining('Keep home') });
    const other = pool.candidates.find(p => p.side === own.side && p.clubId !== state.clubId)!;
    const supply = pool.candidates.filter(p => p.side === own.side && p.clubId === other.clubId);
    const limit = pool.limits.get(other.clubId)!;
    expect(supply.length).toBeGreaterThan(limit);
    const tooMany = [...new Set([own.playerId, ...supply.slice(0, limit + 1).map(p => p.playerId), ...ids])].slice(0, ids.length);
    expect(coachedTeams(state, own.side, game.named, tooMany).ok).toBe(false);
  });
});
