import { describe, expect, it, onTestFinished } from 'vitest';
import { sideSheet } from '../../../src/match/balance/measure';
import { LiveSim } from '../../../src/match/league/live';
import { FIELD_WIDTH } from '../../../src/match/core/field';
import { applyTuning } from '../../../src/match/league/tuning';
import { dist } from '../../../src/match/core/vec';
import type { PlayId } from '../../../src/data/plays';

class CutOutRuck extends LiveSim {
  constructor(y: number, enabled = true) {
    const home = sideSheet('H', { rating: 60 });
    home.plays = ['cut-out-winger:II', 'block-play'];
    if (enabled) home.cardWeekPairings = true;
    super(home, sideSheet('A', { rating: 60 }), 17);
    this.attacking = 'home';
    this.dir = 1;
    this.tackles = 2;
    this.mark = { x: 52, y };
    this.ball = { kind: 'held', by: 7 };
    this.at('home', 7).body.pos = { ...this.mark };
    this.phase = { kind: 'ruck', stage: 'down', carrier: 7, tackler: 16,
      t0: 0, heldAt: 0, down: 30, pace: null, handover: false };
    this.man(5).body.pos = { x: 49, y: 34 };
    this.man(5).traits = [{ id: 'playmaker', level: 1 }];
    this.man(1).body.pos = { x: 42, y: 3 };
    this.man(2).body.pos = { x: 42, y: FIELD_WIDTH - 3 };
    this.man(1).traits = [{ id: 'jets', level: 1 }];
    this.man(2).traits = [{ id: 'finisher', level: 1 }];
  }

  man(slot: number) { return this.at('home', slot); }
  prepare(id: PlayId = 'cut-out-winger:II') {
    expect(this.call('home', 'set-play', id)).toBeNull();
    this.assignTargets();
  }
  /** Let the script run a good launch, then put the winger at a measured release distance. */
  releaseAt(metres: number, roll = 0.99) {
    this.prepare();
    const dummy = this.dummyHalf('home');
    dummy.body.pos = { ...this.mark };
    // The wingers have closed up in the ruck: a cut-out only launches when the ball can get there (#1814).
    this.man(1).body.pos = { x: 47, y: this.man(5).body.pos.y - 20 };
    this.man(2).body.pos = { x: 47, y: this.man(5).body.pos.y + 20 };
    this.ball = { kind: 'held', by: this.indexOf(dummy) };
    this.rng.next = () => roll;
    expect(this.launchPlay('ptb', dummy)).toBe(true);
    // The script's launch roll is fixed. Keep the subsequent release legal and the catch clean.
    this.rng.next = () => 0.99;
    this.tick = 40;
    this.phase = { kind: 'play' };
    const half = this.man(5);
    half.body.pos = { x: 50, y: 40 };
    half.catchTick = 15;
    half.decided = false;
    this.ball = { kind: 'held', by: this.indexOf(half) };
    const left = this.scripted!.edge === 'left';
    this.man(left ? 1 : 2).body.pos = { x: 50, y: 40 + (left ? -metres : metres) };
    this.at('away', 3).body.pos = { x: 50, y: 40 + (left ? -3 : 3) };
    this.stepPlay();
    return this.scripted?.step === 2;
  }
  interceptedOnRight() {
    this.man(2).traits = [];
    this.releaseAt(12, 0);
    const flight = this.ball;
    if (flight.kind !== 'flight' || flight.receiver === null) throw new Error('Expected the intercepted scripted throw');
    const defender = this.players[flight.receiver]!;
    expect(defender.side).toBe('away');
    this.tick = flight.t0 + flight.ticks;
    this.landings();
    this.resolvePairings();
    expect(this.events.some(e => e.kind === 'intercept' && e.player === defender.name)).toBe(true);
    return this.events.flatMap(e => e.cardWeekPlay ? [e.cardWeekPlay] : []);
  }

  retarget() { this.assignTargets(); }
  moveOnce() { this.move(); }
  bin(slot: number) { this.man(slot).binUntilS = 30; this.refreshOnField(); }
}

describe('Card Week preparation for a called Cut-out (#944)', () => {
  it.each([{ y: 44, wing: 1, other: 2 }, { y: 24, wing: 2, other: 1 }])('moves the open winger from slot $wing onto the scripted receiving line during the ruck', ({ y, wing, other }) => {
    // The pair's own set-up, without the closing up every side with plays does.
    onTestFinished(applyTuning({ 'plays.closeUp': 0 }));
    const ordinary = new CutOutRuck(y, false);
    ordinary.prepare();
    const called = new CutOutRuck(y);
    const from = { ...called.man(wing).body.pos };
    called.prepare();
    const wingTarget = called.man(wing).target;
    expect(Math.sign(wingTarget.y - called.man(5).body.pos.y)).toBe(wing === 1 ? -1 : 1);
    expect(dist(wingTarget, called.man(5).body.pos)).toBeLessThan(22);
    expect(wingTarget).not.toEqual(ordinary.man(wing).target);
    expect(called.man(other).target).toEqual(ordinary.man(other).target);
    expect(called.man(wing).body.pos).toEqual(from);
    called.moveOnce();
    expect(dist(called.man(wing).body.pos, from)).toBeLessThan(1);
    expect(dist(called.man(wing).body.pos, wingTarget)).toBeLessThan(dist(from, wingTarget));
  });

  it('lines up the pair ahead of the general close-up: the half moves too', () => {
    const unpaired = new CutOutRuck(44, false);
    unpaired.prepare();
    const pair = new CutOutRuck(44);
    pair.prepare();
    expect(pair.man(1).target).toEqual(unpaired.man(1).target);
    expect(pair.man(5).target).not.toEqual(unpaired.man(5).target);
  });

  it('records the defender who intercepts an unpaired right cut-out without crediting the left winger', () => {
    const sim = new CutOutRuck(24);
    expect(sim.interceptedOnRight()).toMatchObject([{ play: 'cut-out-winger', edge: 'right', matched: false,
      passer: { key: sim.man(5).key }, target: { key: sim.man(2).key }, receiver: { slot: 3, name: 'A centre 3' },
      outcome: 'intercept', turnover: true }]);
  });

  it('keeps the normal 22 m scripted reach at the actual pass', () => {
    expect(new CutOutRuck(44).releaseAt(22)).toBe(true);
    expect(new CutOutRuck(44).releaseAt(22.1)).toBe(false);
  });

  it('requires the coach call, a Playmaker half and the eligible open winger', () => {
    const ordinary = new CutOutRuck(44, false);
    ordinary.prepare();
    const withoutCall = new CutOutRuck(44);
    withoutCall.retarget();
    expect(withoutCall.man(1).target).toEqual(ordinary.man(1).target);
    for (const slot of [1, 5]) {
      const missing = new CutOutRuck(44);
      missing.man(slot).traits = [];
      missing.prepare();
      expect(missing.man(1).target).toEqual(ordinary.man(1).target);
    }
    const binned = new CutOutRuck(44);
    binned.bin(1);
    binned.prepare();
    expect(binned.man(1).target).toEqual(binned.man(1).binSpot);
  });
});
