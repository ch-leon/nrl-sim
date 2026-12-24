// tests/match/league/playReach.test.ts — a wide play starts only when it can finish
// (#1814, docs/specs/326-set-plays-that-work.md R2): the launch asks whether the ball can
// reach each man, a called play goes from further out and waits past that, and a man out of reach closes up.
import { describe, expect, it, onTestFinished } from 'vitest';
import { sideSheet } from '../../../src/match/balance/measure';
import { dist } from '../../../src/match/core/vec';
import { LiveSim } from '../../../src/match/league/live';
import { PLAYS } from '../../../src/match/league/plays';
import { applyTuning } from '../../../src/match/league/tuning';
import type { PlayId } from '../../../src/data/plays';

const REACH = 22 + PLAYS.launchSlackM; // the cut-out's own reach

/** A ruck on the right of the field with the dummy-half about to move it: the play side is the left. */
class ReachSim extends LiveSim {
  constructor(plays: PlayId[], wingM: number) {
    super({ ...sideSheet('H', { rating: 60 }), plays }, sideSheet('A', { rating: 60 }), 5);
    this.attacking = 'home';
    this.dir = 1;
    this.tackles = 1;
    this.mark = { x: 36, y: 46 };
    this.phase = { kind: 'ruck', stage: 'down', carrier: 7, tackler: 16, t0: 0, heldAt: 0, down: 30, pace: null, handover: false };
    this.man(7).body.pos = { ...this.mark };
    this.man(5).body.pos = { x: 33, y: 40 };
    this.man(4).body.pos = { x: 32, y: 34 };
    this.man(3).body.pos = { x: 31, y: 28 };
    this.man(1).body.pos = { x: 33, y: 40 - wingM };
    this.dummy.body.pos = { ...this.mark };
    this.ball = { kind: 'held', by: this.indexOf(this.dummy) };
  }
  get dummy() { return this.dummyHalf('home'); }
  man(slot: number) { return this.at('home', slot); }
  launch() { return this.launchPlay('ptb', this.dummy); }
  get script() { return this.scripted; }
  retarget() { this.assignTargets(); }
}

describe('a wide play starts only when it can finish', () => {
  it('launches at its reach plus the slack, not past it, and has the longer time', () => {
    const near = new ReachSim(['cut-out-winger'], REACH);
    expect(near.launch()).toBe(true);
    expect(near.script).toMatchObject({ id: 'cut-out-winger', until: near.tick + 120 });
    expect(new ReachSim(['cut-out-winger'], REACH + 0.1).launch()).toBe(false);
  });

  it('runs the next play in the list when the first can’t reach its man', () => {
    const sim = new ReachSim(['cut-out-winger', 'second-man'], REACH + 5);
    expect(sim.launch()).toBe(true);
    expect(sim.script?.id).toBe('second-man');
  });

  it('runs the coach’s call from further out than the half would try it', () => {
    const at = (wingM: number) => {
      const sim = new ReachSim(['cut-out-winger'], wingM);
      expect(sim.call('home', 'set-play', 'cut-out-winger')).toBeNull();
      return sim.launch();
    };
    expect(PLAYS.callReachM).toBeGreaterThan(REACH);
    expect(at(PLAYS.callReachM)).toBe(true);
    expect(at(PLAYS.callReachM + 0.1)).toBe(false);
  });

  it('keeps the coach’s call for the next play-the-ball, and runs nothing in its place', () => {
    const sim = new ReachSim(['cut-out-winger', 'second-man'], PLAYS.callReachM + 3);
    expect(sim.call('home', 'set-play', 'cut-out-winger')).toBeNull();
    expect(sim.launch()).toBe(false);
    expect(sim.pendingPlayOf('home')).toBe('cut-out-winger');
    sim.man(1).body.pos.y += 6;
    expect(sim.launch()).toBe(true);
    expect(sim.script).toMatchObject({ id: 'cut-out-winger', by: 'coach' });
  });

  it('closes up only the man out of reach during the ruck', () => {
    const targets = (closeUp: 0 | 1, wingM: number) => {
      const restore = applyTuning({ 'plays.closeUp': closeUp });
      onTestFinished(restore);
      const sim = new ReachSim(['cut-out-winger'], wingM);
      sim.retarget();
      const out = Array.from({ length: 9 }, (_, slot) => ({ ...sim.man(slot).target }));
      restore();
      return { out, half: { ...sim.man(5).body.pos } };
    };
    const far = targets(1, 30), held = targets(0, 30);
    expect(dist(far.out[1]!, far.half)).toBeLessThan(22);
    for (const slot of [0, 2, 3, 4, 5, 6, 7, 8]) expect(far.out[slot], `slot ${slot}`).toEqual(held.out[slot]);
    expect(targets(1, 21).out).toEqual(targets(0, 21).out);
  });
});
