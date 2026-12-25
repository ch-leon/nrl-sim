import { expect, it, vi } from 'vitest';
import { bus } from '../../src/core/events';
import { buildNewGameState, type Fixture, type SeasonRecord } from '../../src/core/state';
import type { MatchResult } from '../../src/sim/events';
import { titleCall, watchTitle } from '../../src/fx/callerCTitle';

const fixture: Fixture = { id: 'gf2', competitionId: 'year2', stageId: 'finals', round: 3, slot: 25, homeId: 'player', awayId: 'them' };
function row(season: number, won: boolean): SeasonRecord {
  const championId = won ? 'player' : 'them';
  return { season, premiership: won, ladderPosition: 2, league: {
    leagueId: 'top', instanceId: 'year'+season, closeId: 'close'+season, startInterval: 0, endingInterval: 25,
    regularRounds: 22, finalsSize: 6, slotCount: 25, fieldSize: 12, championId,
    final: { fixtureId: 'gf'+season, homeId: 'player', awayId: 'them',
      result: { homeScore: won ? 12 : 8, awayScore: won ? 8 : 12, winnerId: championId, decider: 'score' } },
  } };
}

it('recognises consecutive titles and redemption only after the right final', () => {
  const current = row(2, true);
  expect(titleCall(row(1, true), current, fixture, 'player')).toBe('repeat');
  expect(titleCall(row(1, false), current, fixture, 'player')).toBe('redemption');
  current.league!.final!.result = { homeScore: 10, awayScore: 10, winnerId: 'player', decider: 'higher-seed' };
  expect(titleCall(row(1, false), current, fixture, 'player')).toBe('redemption');
  expect(titleCall(row(1, false), current, { ...fixture, id: 'semi' }, 'player')).toBeUndefined();
  expect(titleCall(row(1, true), row(2, false), fixture, 'player')).toBeUndefined();
});

it('suppresses conflicting, incomplete and irrelevant title evidence', () => {
  const before = row(1, false);
  const now = row(2, true);
  const check = () => titleCall(before, now, fixture, 'player');
  expect(titleCall(undefined, now, fixture, 'player')).toBeUndefined();
  expect(titleCall(row(0, true), now, fixture, 'player')).toBeUndefined();
  expect(titleCall(row(1, true), undefined, fixture, 'player')).toBeUndefined();
  before.league!.leagueId = 'lower';
  expect(check()).toBeUndefined();
  before.league!.leagueId = 'top';
  before.league!.final!.homeId = 'another';
  expect(check()).toBeUndefined();
  before.league!.final!.homeId = 'player';
  before.league!.final!.result.decider = 'forfeit';
  expect(check()).toBeUndefined();
  before.league!.final!.result.decider = 'score';
  before.league!.championId = 'player';
  expect(check()).toBeUndefined();
  delete before.league!.final;
  expect(check()).toBeUndefined();
});

it.each(['watched', 'skipped', 'left'] as const)('waits for settlement and retires a %s final exactly once', mode => {
  const before = { ...buildNewGameState('Town', 123), season: 2, week: 25, history: [row(1, false)] };
  const after = { ...before, history: [...before.history, row(2, true)] };
  const heard = vi.fn();
  const off = watchTitle(fixture, before, () => after, heard);
  try {
    bus.emit('match:finished', { fixture, result: {} as MatchResult, skipped: mode === 'skipped' });
    expect(heard).not.toHaveBeenCalled();
    if (mode === 'left') off();
    for (let i = 0; i < 2; i++) bus.emit('league:fixtures-settled', { before, after });
    expect(heard).toHaveBeenCalledTimes(mode === 'watched' ? 1 : 0);
    if (mode === 'watched') expect(heard).toHaveBeenCalledWith('redemption');
  } finally { off(); }
});
