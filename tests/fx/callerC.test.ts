import { commentaryNicknames } from '../../src/data/commentaryNames';
import { careerNamespace, setCareerNamespace } from '../../src/core/storage/local';
import { FINALS_PREFIX } from '../../src/core/storageKeys';
import { expect, it } from 'vitest';
import { buildNewGameState, newCardWeek } from '../../src/core/state';
import { callerContext, callerReplay } from '../../src/fx/callerC';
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
      const cue = ctx.cue(event, cmt, said);
      return restoring ? undefined : cue;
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

it.each(['home', 'away'] as const)('calls a completed opponent spell once at %s', side => {
  const { state, mick, them, start } = match(side);
  const date = { season: 1, week: 1 };
  mick.clubHistory = { academyDiscountUsed: true, spells: [
    { clubId: them.clubId, start: date, arrival: 'opening', end: date, departure: 'transfer' },
    { clubId: state.clubId, start: date, arrival: 'transfer' },
  ] };
  const call = start();
  const scorer = { playerId: mick.id };
  const first = call(scorer);
  expect(first).toEqual({ name: 'barrow', story: 'former' });
  expect(callerReplay(first)).toBe('Against his old club!');
  const next = call(scorer);
  expect(next).toBeUndefined();
  expect(callerReplay(next)).toBeUndefined();
  expect(call(scorer)).toEqual({ name: 'barrow', milestone: 'hat' });
});

it('consumes the story on silent seek and gives an earned milestone priority', () => {
  const { state, mick, finn, them, start } = match();
  const date = { season: 1, week: 1 };
  for (const p of [mick, finn]) p.clubHistory = { academyDiscountUsed: true, spells: [
    { clubId: them.clubId, start: date, arrival: 'opening', end: date, departure: 'expiry' },
    { clubId: state.clubId, start: date, arrival: 'signing' },
  ] };
  const first = start();
  expect(first({ playerId: finn.id })).toEqual({ name: 'marlow', milestone: 'first' });
  expect(first({ playerId: mick.id }, true)).toEqual({ name: 'barrow', story: 'former' });
  finn.career!.games = 42;
  finn.career!.tries = 1;
  const resumed = start();
  resumed({ playerId: finn.id }, false, true);
  expect(resumed({ playerId: mick.id }, true)).toEqual({ payoff: true });
});

it('requires a completed, chronological opponent spell and current ownership', () => {
  const { state, them, mick, start, prepare } = match();
  const date = { season: 1, week: 1 };
  const old = { clubId: them.clubId, start: date, end: date, arrival: 'opening' as const, departure: 'release' as const };
  const current = { clubId: state.clubId, start: date, arrival: 'signing' as const };
  const active = { academyDiscountUsed: true, spells: [old, current] };
  mick.clubHistory = active;
  const frozen = start();
  expect(prepare()!.former).toBe(true);
  for (const spells of [[{...old, clubId:'another'}, current], [old], [{...old, end:{season:3, week:1}}, current],
      [old, {...current, clubId:'wrong'}], [current]]) {
    mick.clubHistory = { ...active, spells };
    expect(prepare()!.former).toBe(false);
    expect(start()({ playerId: mick.id })).toBeUndefined();
  }
  expect(frozen({ playerId: mick.id })).toEqual({ name: 'barrow', story: 'former' });
});

it('keeps chosen speech independent from a renamed player’s identity', () => {
  const { finn, mick, start, us, prepare } = match();
  finn.name = us.roster![0]!.name = 'Leon Baker';
  finn.commentaryName = 'rocket';
  const saved = start();
  expect(prepare()!.names).toContain('rocket');
  mick.commentaryName = 'rocket';
  expect(prepare()!.names).not.toContain('rocket');
  expect(start()({ playerId: finn.id })).toEqual({ milestone: 'first' });
  finn.commentaryName = 'none';
  expect(saved({ playerId: finn.id })).toEqual({ name: 'rocket', milestone: 'first' });
  expect(start()({ playerId: finn.id })).toEqual({ milestone: 'first' });
  finn.commentaryName = 'sampson'; // Conflicts with a player on the other side.
  expect(prepare()!.names).not.toContain('sampson');
  finn.commentaryName = 'marlow';
  expect(start()({ playerId: finn.id })).toEqual({ name: 'marlow', milestone: 'first' });
  expect(start()({ playerId: finn.id, player: 'Finn Marlow' })).toEqual({ milestone: 'first' });
});

it('does not borrow a choice for a same-named rival or suppress the phrase with No spoken name', () => {
  const { finn, start, them } = match();
  finn.commentaryName = 'none';
  expect(start()({ playerId: finn.id })).toEqual({ milestone: 'first' });
  them.roster![0]!.id = finn.id;
  const call = start(), event = { playerId: finn.id, side: 'away' as const };
  call(event);
  call(event);
  expect(call(event)).toEqual({ name: 'sampson', milestone: 'hat' });
});

it.each(['turbo', 'wombat', 'bluey'] as const)('calls %s on a break and a first career try after a rename', name => {
  const { finn, us, start } = match();
  finn.name = us.roster![0]!.name = 'Leon Baker';
  finn.commentaryName = name;
  const call = start();
  expect(call({ kind: 'line-break', playerId: finn.id })).toEqual({ name });
  expect(call({ playerId: finn.id })).toEqual({ name, milestone: 'first' });
});

it('uses an explicit, unique nickname even for an ordinary try after a rename', () => {
  const { finn, us, start, mick } = match();
  finn.career!.games = 10;
  finn.career!.tries = 6;
  finn.name = us.roster![0]!.name = 'Leon Baker';
  finn.commentaryName = 'marlow';
  expect(start()({ playerId: finn.id })).toEqual({ name: 'marlow' });
  mick.commentaryName = 'marlow';
  expect(start()({ playerId: finn.id })).toBeUndefined();
});

it('saves the coach payoff for a full break credited to our set play', () => {
  const { prepare } = match();
  const trial = prepare()!;
  const commentator = new Commentator(5, { home: 'Town', away: 'Visitors' });
  const event = { tick: 15, kind: 'line-break', side: 'home', text: '' } as const;
  const paid = [{ text: 'Drawn up', important: true, playHit: 'break' }] as const;
  expect(trial.cue(event, commentator, [])).toBeUndefined();
  expect(trial.cue({ ...event, side: 'away' }, commentator, paid)).toBeUndefined();
  expect(trial.cue({ ...event, detail: 'half' }, commentator, paid)).toBeUndefined();
  expect(trial.cue(event, commentator, paid)).toEqual({ payoff: true });
});

it('uses only explicit unambiguous names on a full break and preserves the scorer’s history', () => {
  const { finn, mick, start, us } = match();
  const e = { playerId: finn.id, kind: 'line-break' };
  expect(start()(e)).toBeUndefined();
  finn.name = us.roster![0]!.name = 'Leon Baker';
  finn.commentaryName = 'marlow';
  const call = start();
  expect(call({ ...e, detail: 'half' })).toBeUndefined();
  expect(call(e)).toEqual({ name: 'marlow' });
  expect(call({ playerId: finn.id })).toEqual({ name: 'marlow', milestone: 'first' });
  mick.commentaryName = 'marlow';
  expect(start()(e)).toBeUndefined();
});

it.each(['rocket', 'chook', 'big-red'] as const)('uses %s in replay text without changing the player identity', name => {
  const { finn, start, us } = match();
  finn.name = us.roster![0]!.name = 'Leon Baker';
  finn.commentaryName = name;
  const cue = start()({ playerId: finn.id });
  expect(cue).toEqual({ name, milestone: 'first' });
  expect(callerReplay(cue)).toContain(commentaryNicknames[name]);
  expect(callerReplay({ name, story: 'former' })).toBe('Against his old club!');
  expect(finn.name).toBe('Leon Baker');
});

it('withholds a two-word nickname when it matches another player’s full name', () => {
  const { finn, start, them } = match();
  finn.commentaryName = 'big-red';
  them.bench![0]!.name = 'Big   Red';
  expect(start()({ playerId: finn.id })).toEqual({ milestone: 'first' });
});
