import { describe, expect, it } from 'vitest';
import type { LadderRow } from '../../../src/core/state';
import { ladderWindow, snapshotLadder, type FullTimeLadderRow } from '../../../src/ui/screens/fullTimeLadder';

const standings = (size: number, playerPosition: number): FullTimeLadderRow[] =>
  Array.from({ length: size }, (_, i) => ({
    clubId: i + 1 === playerPosition ? 'player' : String(i), position: i + 1, played: 8, points: 20 - i,
  }));

describe('full-time ladder window', () => {
  it('keeps a single six-row view covering the move and a nearby finals cut', () => {
    const { before, after } = ladderWindow(standings(12, 9), standings(12, 7), 8);
    expect(before.map(row => row.position)).toEqual([5, 6, 7, 8, 9, 10]);
    expect(after.map(row => row.position)).toEqual([5, 6, 7, 8, 9, 10]);
  });

  it('follows a climb or drop too large for a single six-row view', () => {
    const low = standings(16, 15);
    const high = standings(16, 2);
    const climb = ladderWindow(low, high, 8);
    expect(climb.before.map(row => row.position)).toEqual([10, 11, 12, 13, 14, 15]);
    expect(climb.after.map(row => row.position)).toEqual([2, 3, 4, 5, 6, 7]);
    expect(ladderWindow(high, low, 8)).toEqual({ before: climb.after, after: climb.before });
  });

  it('shows the whole table when there are fewer than six clubs', () => {
    const rows = standings(4, 4);
    expect(ladderWindow(rows, rows, 0)).toEqual({ before: rows, after: rows });
  });
});

describe('full-time standings snapshot', () => {
  const row = (clubId: string, points: number): LadderRow => ({
    clubId, points, played: 8, wins: 0, draws: 0, losses: 0, pointsFor: 0, pointsAgainst: 0,
  });

  it('sorts a legacy ladder and keeps its own copy of values', () => {
    const player = row('player', 8);
    const snapshot = snapshotLadder([player, row('rival', 10)], false);
    player.points = 12;
    expect(snapshot).toEqual([
      { clubId: 'rival', position: 1, played: 8, points: 10 },
      { clubId: 'player', position: 2, played: 8, points: 8 },
    ]);
  });

  it('keeps the published legacy order before any club has played', () => {
    const player = { ...row('player', 0), played: 0 };
    const rival = { ...row('a-rival', 0), played: 0 };
    expect(snapshotLadder([player, rival], false).map(r => r.clubId)).toEqual(['player', 'a-rival']);
  });

  it('keeps the saved League tie order when points and points difference are equal', () => {
    const snapshot = snapshotLadder([row('rival', 8), row('player', 8)], true);
    expect(snapshot.map(r => r.clubId)).toEqual(['rival', 'player']);
  });
});
