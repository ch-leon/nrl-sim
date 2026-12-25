// tests/match/core/look.test.ts — the eased look a player is drawn along: steady on a
// shuffle, quick at a run, and never read back by the sim.
import { describe, expect, it } from 'vitest';
import { makeLook, stepLook } from '../../../src/match/core/look';
import { LiveSim } from '../../../src/match/league/live';
import { screenPlayerFacing } from '../../../src/match/view/screenFacing';
import type { Snapshot } from '../../../src/match/core/snapshot';
import { labSheet } from '../../../src/match/lab/sheets';

const at = (deg: number) => ({ x: Math.cos(deg * Math.PI / 180), y: Math.sin(deg * Math.PI / 180) });
const degrees = (v: { x: number; y: number }) => Math.atan2(v.y, v.x) * 180 / Math.PI;
const here = { x: 50, y: 20 };

describe('a player’s look', () => {
  it('holds still while a standing man’s heading twitches either way', () => {
    const look = makeLook(here, at(90));
    for (let i = 0; i < 40; i++) stepLook(look, here, at(i % 2 ? 60 : 120), .3, false, null);
    expect(degrees(look)).toBeCloseTo(90);
  });

  it('turns a runner within a fifth of a second and a walker within a second', () => {
    const runner = makeLook(here, at(0)), walker = makeLook(here, at(0));
    for (let i = 0; i < 4; i++) stepLook(runner, here, at(90), 7, false, null);
    for (let i = 0; i < 20; i++) stepLook(walker, here, at(90), 1.5, false, null);
    expect(degrees(runner)).toBeGreaterThan(75);
    expect(degrees(walker)).toBeGreaterThan(55);
  });

  it('takes the heading at once in contact, and when he is set down somewhere new', () => {
    const look = makeLook(here, at(0));
    stepLook(look, here, at(180), 0, true, null);
    expect(look.x).toBeCloseTo(-1);
    stepLook(look, { x: 60, y: 20 }, at(0), 0, false, null);
    expect(look.x).toBeCloseTo(1);
  });

  it('keeps a retreating defender’s eyes on the ball, and lets a chaser look where he runs', () => {
    const look = makeLook(here, at(180));
    const ball = { x: 60, y: 20 };
    for (let i = 0; i < 40; i++) stepLook(look, here, at(180), 2, false, ball);
    expect(look.x).toBeGreaterThan(.7);
    for (let i = 0; i < 10; i++) stepLook(look, here, at(180), 7, false, ball);
    expect(look.x).toBeLessThan(-.9);
  });

  it('flicks a man back to the view he just left far less often than his heading would', () => {
    const sim = new LiveSim(labSheet('rival-reapers'), labSheet('rival-wolves'), 3);
    const flicks = (seen: Snapshot[], plain: boolean): number => {
      let n = 0;
      seen[0]!.players.forEach((_, i) => {
        const views = seen.slice(1).map((s, t) => {
          const strip = (p: Snapshot['players'][number]) => (plain ? { headX: p.headX, headY: p.headY ?? 0 } : p);
          const f = screenPlayerFacing(strip(s.players[i]!), strip(seen[t]!.players[i]!));
          return f.facing + f.left;
        });
        // Back within a quarter of a second of leaving it.
        let left = -9, from = '';
        views.forEach((view, t) => {
          if (!t || view === views[t - 1]) return;
          if (view === from && t - left <= 5) n++;
          left = t;
          from = views[t - 1]!;
        });
      });
      return n;
    };
    const seen: Snapshot[] = [];
    while (seen.length < 1500) { sim.step(); seen.push(sim.snapshot()); }
    const before = flicks(seen, true);
    expect(before).toBeGreaterThan(20);
    expect(flicks(seen, false)).toBeLessThan(before / 2);
  });

  it('is left alone in a match nobody sees, which plays out the same', () => {
    const play = (unseen: boolean) => {
      const sim = new LiveSim(labSheet('rival-reapers'), labSheet('rival-wolves'), 3, { unseen });
      const looks = sim.snapshot().players.map(p => [p.lookX, p.lookY]);
      const men: (number | undefined)[][] = [];
      while (!sim.finished) {
        sim.step();
        if (sim.tick % 50 === 0) men.push(...sim.snapshot().players.map(p => [p.x, p.y, p.headX, p.headY, p.legs]));
      }
      return { men, points: sim.points, looked: sim.snapshot().players.some((p, i) => p.lookX !== looks[i]![0]) };
    };
    const seen = play(false), unseen = play(true);
    expect(seen.looked).toBe(true);
    expect(unseen.looked).toBe(false);
    expect(unseen.men).toEqual(seen.men);
    expect(unseen.points).toEqual(seen.points);
  }, 30_000);
});
