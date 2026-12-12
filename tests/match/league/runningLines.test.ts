import { describe, expect, it } from 'vitest';
import { makeBody } from '../../../src/match/core/body';
import { gapTarget, runningLineTarget } from '../../../src/match/league/tactics';

const runner = (dir: 1 | -1) => ({ ...makeBody({ x: 20, y: 30 }, 7), vel: { x: 6 * dir, y: 0 } });
const defender = (x: number, y: number, vy = 0) => ({ pos: { x, y }, vel: { x: 0, y: vy } });

describe('projected running lines', () => {
  it.each([1, -1] as const)('finds the wider reachable seam in direction %s', (dir) => {
    const carrier = runner(dir);
    const x = carrier.pos.x + 7 * dir;
    const defenders = [defender(x, 29), defender(x, 31), defender(x, 39)];
    const usual = gapTarget(carrier.pos, dir, defenders.map((d) => d.pos));
    expect(usual.y).toBe(30);
    expect(runningLineTarget(carrier, dir, defenders, usual, 7, 1.2)).toEqual({ x: usual.x, y: 35 });
  });

  it('runs straight when a sliding defender will close the usual lane', () => {
    const carrier = runner(1);
    const defenders = [defender(25, 29), defender(25, 35)];
    const usual = gapTarget(carrier.pos, 1, defenders.map((d) => d.pos));
    expect(usual.y).toBe(32);
    expect(runningLineTarget(carrier, 1, defenders, usual, 7, 1.2)).toBe(usual);
    const sliding = [defender(25, 29, 4), defender(25, 35)];
    expect(runningLineTarget(carrier, 1, sliding, usual, 7, 1.2)).toEqual({ x: usual.x, y: 30 });
  });

  it('keeps the usual line when there is no safer route', () => {
    const carrier = runner(1);
    const defenders = [defender(23, 29), defender(23, 31)];
    const usual = gapTarget(carrier.pos, 1, defenders.map((d) => d.pos));
    expect(runningLineTarget(carrier, 1, defenders, usual, 7, 1.2)).toBe(usual);
  });
});
