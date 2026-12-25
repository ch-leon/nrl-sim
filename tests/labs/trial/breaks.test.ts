// The breaks in play are drawn with the club game's players too. One man the painter cannot draw puts the
// whole field in the plain figures, and whoever has the ball at a break used to be that man.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
vi.mock('phaser', () => ({ default: { Scenes: { Events: { SHUTDOWN: 'shutdown' } } } }));
import { LiveSim } from '../../../src/match/league/live';
import type { Snapshot } from '../../../src/match/core/snapshot';
import { RUN_BACK_MS, type RunOn } from '../../../src/match/view/runOn';
import { FT_GONE } from '../../../src/match/view/walkOff';
import { Tiles } from '../../../src/labs/art/trial/tiles';
import { TrialView } from '../../../src/labs/art/trial/view';
import { scene, sheet } from './scene';

const sheets = { home: sheet('H'), away: sheet('A') };

/** Every tick of a match that `keep` wants, with the one before it. */
function ticks(seed: number, keep: (s: Snapshot) => boolean): [Snapshot, Snapshot][] {
  const sim = new LiveSim(sheets.home, sheets.away, seed, { length: { halves: 2, halfMinutes: 4 } });
  const found: [Snapshot, Snapshot][] = [];
  let before = sim.snapshot();
  if (keep(before)) found.push([before, before]);
  while (!sim.finished) {
    sim.step();
    const next = sim.snapshot();
    if (keep(next)) found.push([before, next]);
    before = next;
  }
  return found;
}

function drawer() {
  const view = new TrialView(scene({ contact: true }).surface, sheets);
  view.drawing.select(88);
  return (prev: Snapshot, cur: Snapshot, held = 0, run?: RunOn) => {
    view.draw(prev, cur, 1, 1, held, run);
    return view.drawing.renderReason;
  };
}

describe('the breaks use the club game’s players', () => {
  // Which players are drawn is decided before any pixels are.
  beforeEach(() => {
    vi.spyOn(Tiles.prototype, 'prepare').mockReturnValue('man');
    vi.spyOn(Tiles.prototype, 'pair').mockReturnValue('pile');
    vi.spyOn(Tiles.prototype, 'miss').mockReturnValue('miss');
    vi.spyOn(Tiles.prototype, 'protect').mockImplementation(() => {});
  });
  afterEach(() => { vi.restoreAllMocks(); });

  it('running out for both halves, walking off at half-time and after the final whistle', () => {
    const found = ticks(1, s => s.tick === 0 || s.phase?.kind === 'half-time' || s.phase?.kind === 'full-time' || (s.phase?.kind === 'restart' && s.phase.since === s.tick && s.clock?.seconds === 0));
    const draw = drawer();
    const kickOffs = found.filter(([, s]) => s.phase?.kind === 'restart' && s.clock?.seconds === 0);
    expect(new Set(kickOffs.map(([, s]) => s.clock!.half))).toEqual(new Set([1, 2]));
    for (const [, s] of kickOffs) {
      expect(s.ball.holder).not.toBeNull(); // the kicker carries it out
      for (const ms of [null, 0, 600, 1500, 2500, RUN_BACK_MS]) expect(draw(s, s, 0, { ms, total: RUN_BACK_MS })).toBe('trial');
    }
    const half = found.filter(([, s]) => s.phase?.kind === 'half-time');
    expect(half.some(([, s]) => s.ball.holder)).toBe(true);
    for (const [prev, s] of half) expect(draw(prev, s)).toBe('trial');
    const end = found[found.length - 1]![1];
    expect(end.phase?.kind).toBe('full-time');
    expect(end.ball.holder).not.toBeNull();
    for (let held = 0; held < FT_GONE; held += 8) expect(draw(end, end, held)).toBe('trial');
  });

  it('a man held up over the line, once the ball is on its restart mark', () => {
    const found = ticks(6, s => s.contact?.outcome === 'held-up' && s.ball.holder?.slot !== s.contact.carrier.slot);
    expect(found.length).toBeGreaterThan(0);
    const draw = drawer();
    for (const [prev, s] of found) expect(draw(prev, s)).toBe('trial');
    // The siren holds the picture there while the pile's clock runs on.
    const [prev, s] = found[0]!;
    for (const held of [2, 4.5]) expect(draw(prev, s, held)).toBe('trial');
  });
});
