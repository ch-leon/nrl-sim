import { describe, expect, it } from 'vitest';
import { sideSheet } from '../../../src/match/balance/measure';
import type { Side } from '../../../src/match/core/snapshot';
import { cardWeekPlayLine } from '../../../src/match/league/cardWeekPlay';
import { LiveSim } from '../../../src/match/league/live';
import { FULLBACK, KICKER, PROP } from '../../../src/match/league/roles';

// Enter a real pass flight at contact, then run the engine's landing logic. The
// scripted catch roll selects each branch without changing the ordinary sim.
class OffloadRecord extends LiveSim {
  constructor(readonly sideUnderTest: Side, enabled = true) {
    const home = sideSheet('H', { rating: 60 }), away = sideSheet('A', { rating: 60 });
    const own = sideUnderTest === 'home' ? home : away;
    if (enabled) own.cardWeekPairings = true;
    super(home, away, 42);
    this.prop.traits = [{ id: 'offloadKing', level: 1 }];
    this.at(sideUnderTest, FULLBACK).traits = [{ id: 'jets', level: 1 }];
    this.phase = { kind: 'play' };
    this.attacking = sideUnderTest;
    this.dir = this.dirOf(sideUnderTest);
    this.callState[sideUnderTest].attack = 'offload';
    this.ball = { kind: 'held', by: this.indexOf(this.prop) };
  }

  get prop() { return this.at(this.sideUnderTest, PROP); }
  get result() { return this.events.flatMap(e => e.cardWeekPlay ? [e.cardWeekPlay] : []); }

  begin() {
    this.recordPropCarry(this.prop);
    this.resolvePairings();
    this.recordPropCarry(this.prop);
  }

  land(slot: number, roll: number, preferred: boolean) {
    const target = this.at(this.sideUnderTest, slot);
    this.prop.body.pos = { x: 60, y: 32 };
    target.body.pos = { x: 60 - 2 * this.dir, y: 34 };
    this.pass(this.prop, target, 0.04, 0);
    this.recordOffloadRelease(this.prop, target, preferred);
    if (this.ball.kind !== 'flight') throw new Error('Expected a pass');
    target.body.pos = { ...this.ball.to };
    this.tick = this.ball.t0 + this.ball.ticks;
    this.rng.next = () => roll;
    this.landings();
    this.resolvePairings();
  }

  endCarry(slot: number, metres: number) {
    const runner = this.at(this.sideUnderTest, slot);
    runner.body.pos.x += this.dir * metres;
    this.resolvePairings();
    this.pass(runner, this.prop, 0, 0);
    this.resolvePairings();
  }

  endWithReset() {
    this.at(this.sideUnderTest, FULLBACK).body.pos.x += 4 * this.dir;
    this.resolvePairings();
    const atRelease = this.at(this.sideUnderTest, FULLBACK).body.pos.x;
    this.setForKickoff(this.sideUnderTest);
    expect(this.at(this.sideUnderTest, FULLBACK).body.pos.x).not.toBe(atRelease);
    this.resolvePairings();
  }

  endWithHandover() {
    const runner = this.at(this.sideUnderTest, FULLBACK);
    this.phase = { kind: 'ruck', stage: 'ptb', carrier: this.indexOf(runner), tackler: 10,
      t0: 0, heldAt: 0, down: 0, pace: null, handover: true };
    this.tick += 100;
    this.stepRuck(this.phase);
    expect(this.events.some(e => e.kind === 'handover')).toBe(true);
    this.resolvePairings();
  }

  missLanding(recall: boolean) {
    const target = this.at(this.sideUnderTest, FULLBACK);
    const defender = this.at('away', KICKER);
    this.pass(this.prop, target, 0, 0);
    this.recordOffloadRelease(this.prop, target, true);
    if (this.ball.kind !== 'flight') throw new Error('Expected a pass');
    target.body.pos = { x: 5, y: 2 };
    if (recall) this.advantage = { side: this.sideUnderTest, mark: { ...this.prop.body.pos },
      offender: defender, why: 'offside', until: this.tick + 500 };
    this.tick = this.ball.t0 + this.ball.ticks;
    this.landings();
    this.resolvePairings();
    if (recall) return;
    if (this.ball.kind !== 'flight') throw new Error('Expected a bounce');
    this.tick = this.ball.t0 + this.ball.ticks;
    this.landings();
    this.resolvePairings();
    defender.body.pos = { ...this.ballPos() };
    this.landings();
    this.resolvePairings();
  }

  cutOutStops(reason: 'out-of-range' | 'unavailable' | 'breakdown' | 'tackled') {
    const half = this.at(this.sideUnderTest, KICKER);
    const wing = this.at(this.sideUnderTest, 1);
    this.recordCutOutLaunch('cut-out-winger:II', half, wing, 'left');
    if (reason === 'tackled') {
      this.phase = { kind: 'tackle', t0: this.tick, carrier: this.indexOf(half), tackler: 10, big: true, wrestle: null, wreck: 0 };
    } else this.recordCutOutStop(half, reason);
    this.resolvePairings();
  }

  stopCall() {
    this.callState[this.sideUnderTest].attack = null;
    this.resolvePairings();
  }
}

describe('resolved Card Week outcomes', () => {
  it.each(['home', 'away'] as const)('credits signed post-catch metres toward the %s try line exactly once', side => {
    const sim = new OffloadRecord(side);
    sim.begin();
    sim.land(FULLBACK, 0.99, true);
    expect(sim.result).toEqual([]);
    sim.endCarry(FULLBACK, 8);
    expect(sim.result).toHaveLength(1);
    const play = sim.result[0]!;
    expect(play).toMatchObject({ play: 'offload', matched: true, receiver: { slot: FULLBACK }, outcome: 'carry', metres: 8, turnover: false });
    expect(cardWeekPlayLine(play)).toContain('makes 8 m');
  });

  it('finishes at the last carried position when a restart resets the field', () => {
    const sim = new OffloadRecord('home');
    sim.begin();
    sim.land(FULLBACK, 0.99, true);
    sim.endWithReset();
    expect(sim.result).toMatchObject([{ outcome: 'carry', metres: 4, turnover: false }]);
  });

  it('keeps an ordinary last-tackle handover out of turnover figures', () => {
    const sim = new OffloadRecord('home');
    sim.begin();
    sim.land(FULLBACK, 0.99, true);
    sim.endWithHandover();
    expect(sim.result).toMatchObject([{ outcome: 'carry', metres: 0, turnover: false }]);
  });

  it.each([true, false])('resolves a missed pass through the actual landing, recall=%s', recall => {
    const sim = new OffloadRecord('home');
    sim.begin();
    sim.missLanding(recall);
    expect(sim.result).toMatchObject([{ outcome: recall ? 'recalled' : 'incomplete', turnover: !recall }]);
    expect(sim.result[0]).not.toHaveProperty('receiver');
    expect(sim.result[0]).not.toHaveProperty('metres');
  });

  it('credits a contained fallback receiver, and never the absent fullback', () => {
    const sim = new OffloadRecord('home');
    sim.begin();
    sim.land(KICKER, 0.99, false);
    sim.endCarry(KICKER, 0);
    expect(sim.result[0]).toMatchObject({ matched: false, support: { slot: FULLBACK }, target: { slot: KICKER }, receiver: { slot: KICKER }, outcome: 'carry', metres: 0 });
    expect(cardWeekPlayLine(sim.result[0]!)).toContain('contained at the catch');
  });

  it('describes a spill and resulting turnover without inventing a receiver or metres', () => {
    const sim = new OffloadRecord('home');
    sim.begin();
    sim.land(FULLBACK, 0, true);
    expect(sim.result[0]).toMatchObject({ outcome: 'spill', turnover: true, target: { slot: FULLBACK }, spilledBy: { slot: FULLBACK } });
    expect(sim.result[0]).not.toHaveProperty('receiver');
    expect(sim.result[0]).not.toHaveProperty('metres');
    expect(cardWeekPlayLine(sim.result[0]!)).toContain('Opposition ball');
  });

  it.each(['out-of-range', 'unavailable', 'tackled', 'breakdown'] as const)('records a Cut-out stopped by %s with its actual cause', reason => {
    const sim = new OffloadRecord('home');
    sim.cutOutStops(reason);
    expect(sim.result).toHaveLength(1);
    const play = sim.result[0]!;
    expect(play).toMatchObject({ play: 'cut-out-winger', edge: 'left', passer: { slot: KICKER }, target: { slot: 1 },
      outcome: reason === 'breakdown' ? 'breakdown' : 'no-release' });
    if (reason !== 'breakdown') expect(play.noReleaseReason).toBe(reason);
    expect(play).not.toHaveProperty('receiver');
    expect(cardWeekPlayLine(play)).toContain(play.passer.name);
  });

  it('counts a carry with no release once and leaves ordinary careers alone', () => {
    for (const enabled of [true, false]) {
      const sim = new OffloadRecord('home', enabled);
      sim.begin();
      sim.stopCall();
      sim.stopCall();
      expect(sim.result.map(p => p.outcome)).toEqual(enabled ? ['no-release'] : []);
    }
  });
});
