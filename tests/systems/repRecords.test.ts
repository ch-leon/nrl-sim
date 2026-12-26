import { describe, expect, it } from 'vitest';
import { repCoachPortrait } from '../../src/art/repCoach';
import type { GameState } from '../../src/core/state';
import type { RepLine, RepReceipt, RepSeries, RepSide } from '../../src/data/repFooty';
import { repRecords, repRival } from '../../src/systems/repRecords';
import { clone } from '../helpers/openCupCareer';

const player = (id: string, side: RepSide, name: string, tries: number, played = true, clubId = 'old'): RepLine =>
  ({ playerId: id, clubId, played, name, tries, side, tackles: 0, injury: 0, rating: 60 });
const match = (week: number, bush: number, beach: number, players: RepLine[] = []): RepReceipt =>
  ({ week, status: 'played', bush, beach, players, payment: 0 });
const season = (year: number, games: RepSeries['games'], support: RepSide = 'bush'): RepSeries =>
  ({ season: year, games, support, hashVersion: 1, clubs: [], tier: 'local' });
function state(...repFooty: RepSeries[]) {
  return { season: repFooty[repFooty.length - 1]!.season, competitions: { repFooty } } as GameState;
}

describe('Hotplate records and the other coach', () => {
  it('counts every joint leader and keeps retired, transferred and renamed players on their own receipts', () => {
    const past = season(2, [
      match(9, 4, 4, [player('1', 'bush', 'Ray', 1), player('2', 'beach', 'Lee', 1), player('3', 'bush', 'Unused', 0, false)]),
      { week: 12, status: 'cancelled' },
      match(15, 4, 4, [player('1', 'bush', 'Ray', 1), player('2', 'beach', 'Lee', 1)]),
    ]);
    const current = season(4, [
      match(9, 0, 4, [player('1', 'bush', 'New name', 0, true, 'new'), player('4', 'beach', 'Lee', 1)]),
      { week: 12, status: 'confirmed', named: [], travellers: [], withdrawn: [],
        pending: match(12, 16, 0, [player('5', 'bush', 'Still away', 4)]) },
    ]);
    const game = state(past, current);
    const old = repRecords(game, 2);
    expect(old.all.games?.joint.map(p => p.name)).toEqual(['Lee', 'Ray']);
    expect(old.all.tries?.joint.map(p => p.id)).toEqual(['2', '1']);
    const now = repRecords(game);
    expect(now.all.games).toMatchObject({ value: 3, joint: [{ id: '1', name: 'New name', tries: 2 }] });
    expect(now.all.tries).toMatchObject({ value: 2, joint: [{ id: '2', games: 2 }, { id: '1', games: 3 }] });
    expect(now.bush.games?.joint).toHaveLength(1);
    expect(now.beach.tries?.joint.map(p => p.name)).toEqual(['Lee']);
    expect(repRecords(clone(game))).toEqual(now);
    expect(repRecords(game, 1).all.games).toBeUndefined();
    expect(repRecords(state(season(2, [match(9, 0, 0, [player('1', 'bush', 'Ray', 0)])]))).all.tries).toBeUndefined();
  });

  it('keeps results as a supporter separate from the coaching rivalry across gaps and comes back to their last duel', () => {
    const start = season(2, []);
    const first = repRival(state(start), start)!;
    expect(first.side).toBe('beach');
    expect(first.memory).toBeUndefined();
    delete start.support;
    expect(repRival(state(start), start)).toBeUndefined();
    const other = repRival(state(start), start, 'beach')!;
    expect(other.name).not.toBe(first.name);
    expect(other.side).toBe('bush');
    expect(start.support).toBeUndefined();
    start.support = 'bush';
    start.games.push(match(9, 11, 10));
    expect(repRival(state(start), start)).toMatchObject({ memory: { margin: -1 }, record: { wins: 0 } });
    const job = season(3, [match(9, 4, 8)]);
    job.job = 'title';
    const game = state(start, job);
    expect(repRival(game, job)!.record).toEqual({ wins: 0, losses: 1, draws: 0 });
    job.games.push(match(12, 8, 4));
    expect(repRival(game, job)!.quote).toContain('One each');
    job.games.push(match(15, 10, 10));
    expect(repRival(game, job)).toMatchObject({ quote: expect.stringContaining('All square'), record: { wins: 1, losses: 1, draws: 1 } });
    const spectator = season(4, [match(9, 4, 0), { week: 12, status: 'cancelled' }]);
    const comeback = season(6, [{ week: 9, status: 'called', named: [] }]);
    comeback.job = 'ladder';
    const later = state(start, job, spectator, comeback);
    expect(repRival(later, spectator)!.memory?.season).toBe(4);
    expect(repRival(later, comeback)).toMatchObject({ name: first.name, quote: expect.stringContaining('Back in'),
      memory: { season: 3, game: { week: 15 } }, record: { wins: 1, losses: 1, draws: 1 } });
    expect(repRival(later, start)).toEqual(repRival(state(start), start));
    expect(repRival(clone(later), comeback)).toEqual(repRival(later, comeback));
  });

  it('remembers a double, a series win, a loss and a retained appointment from either sideline', () => {
    const current = season(2, [match(9, 4, 8, [player('4', 'beach', 'Bluey', 2)])], 'beach');
    current.job = 'title';
    expect(repRival(state(current), current)!.quote).toContain('Bluey');
    current.games.push(match(12, 0, 4), match(15, 0, 4));
    const win = repRival(state(current), current)!;
    expect(win.quote).toContain('next year');
    expect(win.record.wins).toBe(3);
    const again = season(3, [], 'beach');
    again.job = 'retained';
    expect(repRival(state(current, again), again)!.quote).toContain('summer');
    current.support = 'bush';
    const loss = repRival(state(current), current)!;
    expect(loss.quote).toContain('tongs');
    expect(loss.record.losses).toBe(3);
  });

  it('remembers a result before the first call without claiming a coaching win, and handles a washed-out series', () => {
    const early = season(2, [match(9, 4, 12)]);
    delete early.support;
    const start = season(3, []);
    start.job = 'ladder';
    const career = state(early, start);
    expect(repRival(career, start)).toMatchObject({ memory: { season: 2, coached: false }, record: { wins: 0, losses: 0 } });
    start.games = [9, 12, 15].map(week => ({ status: 'cancelled', week }));
    expect(repRival(career, start)?.quote).toContain('called off');
    expect(repRecords(career).all.games).toBeUndefined();
  });

  it('gives each side a recognisable face and lets the score change the expression', () => {
    const face = (side: RepSide, margin: number) => repCoachPortrait(side, margin).data;
    expect(face('beach', 1)).not.toEqual(face('bush', 1));
    expect(face('beach', 1)).toEqual(face('beach', 8));
    for (const side of ['bush', 'beach'] as const) expect(face(side, 1)).not.toEqual(face(side, -1));
  });
});
