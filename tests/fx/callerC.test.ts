import { careerNamespace, setCareerNamespace } from '../../src/core/storage/local';
import { FINALS_PREFIX } from '../../src/core/storageKeys';
import { expect, it } from 'vitest';
import { buildNewGameState, newCardWeek } from '../../src/core/state';
import { callerContext } from '../../src/fx/callerC';
import { sideSheet } from '../../src/match/balance/measure';
import type { Side, SimEvent } from '../../src/match/core/snapshot';
import { Commentator } from '../../src/match/view/commentary';
import { fixtureBridge } from '../../src/systems/competitionCalendar';
import { competitions, entrySnapshots, progress } from '../data/leagueCareerFixtures';

function match(planSide: Side = 'home', stage = 'regular') {
  const state = buildNewGameState('Town', 123);
  const c = competitions(1, false);
  state.competitions = c;
  const instance = c.instances.find(i => i.entrantIds.includes(state.clubId))!;
  const leagueId = c.world!.divisions.find(d => d.instanceId === instance.id)!.id;
  c.leagueCareer = { ...progress(), phase: 'active', accepted: {
    season: 1, leagueId, startInterval: 0, receiptId: 'receipt', allocationPolicy: 'adjacent-vacancy-v1',
    movements: [], ...entrySnapshots(c, 1, leagueId),
  } };
  const scheduled = instance.fixtures.find(f => (planSide === 'home' ? f.homeId : f.awayId) === state.clubId)!;
  state.week = scheduled.slot!;
  scheduled.stageId = stage;
  const fixture = fixtureBridge({ instance, fixture: scheduled });
  const sheets = { home: sideSheet(fixture.homeId, {}), away: sideSheet(fixture.awayId, {}) };
  const us = sheets[planSide], them = sheets[planSide === 'home' ? 'away' : 'home'];
  const [finn, mick] = state.squad;
  finn!.name = 'Finn Marlow';
  mick!.name = 'Mick Barrow';
  const tally = { games: 99, tries: 0, tackles: 0, lineBreaks: 0 };
  finn!.career = { ...tally };
  mick!.career = { ...tally, tries: 2 };
  Object.assign(us.roster![0]!, { id: finn!.id, name: finn!.name });
  Object.assign(us.bench![0]!, { id: mick!.id, name: mick!.name });
  Object.assign(them.roster![0]!, { id: 'r', name: 'John Sampson' });
  const live = { planSide };
  const prepare = () => callerContext(state, fixture, live, sheets);
  function start() {
    const ctx = prepare()!;
    const cmt = new Commentator(5, { home: 'Town', away: 'Visitors' }, sheets);
    let tick = 0;
    return (e: Partial<SimEvent>, payoff = false, restoring = false) => {
      const event = { tick: ++tick, text: '', kind: 'try', side: planSide, slot: 0, ...e };
      const said = cmt.said(event, { home: 4, away: 4 });
      if (payoff) said.push({ text: 'Play called', important: true, playHit: 'try' });
      return restoring ? undefined : ctx.cue(event, cmt, said);
    };
  }
  return { state, fixture, scheduled, live, sheets, prepare, start, us, them, finn: finn!, mick: mick! };
}

it.each(['home', 'away'] as const)('freezes career totals and prioritises the first career try in game 100 at %s', side => {
  const { start, finn } = match(side);
  const call = start();
  finn.career!.tries = 1;
  const scorer = { playerId: finn.id };
  expect(call(scorer, true)).toEqual({ name: 'marlow', milestone: 'first' });
  expect(call(scorer)).toBeUndefined();
  expect(call(scorer, true)).toEqual({ name: 'marlow', milestone: 'hat' });
  expect(call(scorer, true)).toEqual({ payoff: true });
});

it('credits the starting nine only for games and includes bench tries despite slot changes', () => {
  const { start, finn, mick } = match('away', 'finals');
  finn.career!.tries = 1;
  const call = start();
  expect(call({ playerId: mick.id })).toBeUndefined();
  expect(call({ playerId: finn.id })).toEqual({ name: 'marlow', milestone: 'hundred' });
  mick.career!.tries = 0;
  expect(start()({ player: mick.name })).toEqual({ name: 'barrow', milestone: 'first' });
});

it('restores two tries silently, then calls one rival hat trick on a bonus try', () => {
  const { start, them, finn } = match();
  them.roster![0]!.id = finn.id;
  const call = start();
  const rival = { side: 'away' as const, playerId: finn.id };
  expect(call(rival, true)).toBeUndefined();
  call(rival, false, true);
  expect(call({ ...rival, detail: 'bonus' })).toEqual({ name: 'sampson', milestone: 'hat' });
  expect(call({ ...rival, kind: 'conversion' }, true)).toBeUndefined();
  expect(call(rival)).toBeUndefined();
});

it('uses exact, unambiguous names only and never repairs stale IDs from text', () => {
  const { start, us, them, finn, mick, prepare } = match();
  expect(prepare()!.names).toEqual(expect.arrayContaining(['marlow', 'barrow', 'sampson']));
  expect(start()({ player: finn.name, playerId: 'stale' }, true)).toBeUndefined();
  expect(start()({ player: mick.name, playerId: finn.id })).toEqual({ milestone: 'first' });
  them.bench![0]!.name = 'Other Marlow';
  expect(prepare()!.names).not.toContain('marlow');
  expect(start()({ player: finn.name })).toEqual({ milestone: 'first' });
  us.bench![0]!.name = finn.name;
  expect(start()({ player: finn.name })).toBeUndefined();
  us.roster![0]!.name = 'Renamed';
  expect(start()({ playerId: finn.id })).toEqual({ milestone: 'first' });
});

it('does not invent missing career facts or announce a hundredth in adjacent games', () => {
  const { start, finn } = match();
  const scorer = { playerId: finn.id };
  for (const games of [98, 100, NaN]) {
    Object.assign(finn.career!, { tries: 1, games });
    expect(start()(scorer)).toBeUndefined();
  }
  delete finn.career;
  expect(start()(scorer)).toBeUndefined();
  expect(start()({ ...scorer, kind: 'line-break' }, true)).toBeUndefined();
});

it('requires the current unsettled AU league fixture, matching sides and an active career', () => {
  const { state, fixture, live, sheets, scheduled, prepare } = match();
  expect(prepare()).toBeDefined();
  expect(callerContext(state, undefined, live, sheets)).toBeUndefined();
  expect(callerContext(state, fixture, {}, sheets)).toBeUndefined();
  expect(callerContext(state, fixture, { planSide: 'away' }, sheets)).toBeUndefined();
  expect(callerContext(state, { ...fixture, id: 'stale' }, live, sheets)).toBeUndefined();
  expect(callerContext({ ...state, pack: 'uk' }, fixture, live, sheets)).toBeUndefined();
  expect(callerContext({ ...state, cardWeek: newCardWeek(5) }, fixture, live, sheets)).toBeUndefined();
  expect(callerContext(state, fixture, { ...live, coachSide: 'away' }, sheets)).toBeUndefined();
  expect(callerContext(state, fixture, live, { away: sheets.home, home: sheets.away })).toBeUndefined();
  expect(match('home', 'trial').prepare()).toBeUndefined();
  scheduled.status = 'completed';
  expect(prepare()).toBeUndefined();
});

it('suppresses player facts for a duplicated ID on the same sheet', () => {
  const { start, us, finn } = match();
  us.bench![0]!.id = finn.id;
  expect(start()({ playerId: finn.id })).toBeUndefined();
});

it('never attributes a career milestone to a duplicate squad record', () => {
  const { start, state, finn } = match();
  state.squad.push({ ...finn });
  expect(start()({ playerId: finn.id })).toBeUndefined();
});

it('drops only the career claim contradicted by the season record', () => {
  const { start, finn } = match();
  const scorer = { playerId: finn.id };
  finn.seasonStats = { ...finn.career!, season: 1, tries: 2 };
  expect(start()(scorer)).toEqual({ name: 'marlow', milestone: 'hundred' });
  finn.seasonStats.games = 101;
  const call = start();
  expect(call(scorer)).toBeUndefined();
  call(scorer);
  expect(call(scorer)).toEqual({ name: 'marlow', milestone: 'hat' });
});

it('leaves the Reapers finals prologue silent even though it uses league fixtures', () => {
  const { prepare } = match('home', 'finals');
  const previous = careerNamespace();
  try {
    setCareerNamespace(FINALS_PREFIX);
    expect(prepare()).toBeUndefined();
  } finally {
    setCareerNamespace(previous);
  }
});
