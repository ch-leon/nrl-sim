import { describe, expect, it } from 'vitest';
import { sideSheet } from '../../../src/match/balance/measure';
import type { Side } from '../../../src/match/core/snapshot';
import { LiveSim } from '../../../src/match/league/live';
import { FULLBACK, KICKER, PROP } from '../../../src/match/league/roles';
import { supportSpots } from '../../../src/match/league/tactics';

class CalledOffload extends LiveSim {
  constructor(side: Side = 'home', enabled = true) {
    const home = sideSheet('H', { rating: 60 }), away = sideSheet('A', { rating: 60 });
    const own = side === 'home' ? home : away;
    if (enabled) own.cardWeekPairings = true;
    own.bench = [{ name: 'Replacement', position: 'fullback' }];
    super(home, away, 543);
    this.attacking = side;
    this.dir = side === 'home' ? 1 : -1;
    this.phase = { kind: 'play' };
    this.ball = { kind: 'held', by: this.indexOf(this.prop) };
    this.callState[side].attack = 'offload';
    for (const p of this.players) p.body.pos = { x: 90, y: 60 };
    this.prop.body.pos = { x: 50, y: 34 };
    this.prop.traits = [{ id: 'offloadKing', level: 1 }];
    this.runner.traits = [{ id: 'jets', level: 1 }];
    this.runner.body.pos = { x: 50 - 5 * this.dir, y: 31 };
    // The usual pass score prefers the half's shallow, wide line.
    this.at(side, KICKER).body.pos = { x: 50 - this.dir, y: 40 };
  }
  get prop() { return this.at(this.attacking, PROP); }
  get runner() { return this.at(this.attacking, FULLBACK); }

  targets() {
    this.runner.body.pos = { x: 50 - 12 * this.dir, y: 20 };
    this.at(this.attacking, 3).body.pos = { x: 50 - 5 * this.dir, y: 34 };
    this.assignTargets();
    return {
      fb: this.runner.target, expected: supportSpots(this.prop.body.pos, this.dir)[0],
      other: this.at(this.attacking, 3).target, second: supportSpots(this.prop.body.pos, this.dir)[1],
    };
  }
  targetAtRelease() {
    const { receiver: i } = this.offloadTarget(this.prop);
    return i === null ? null : this.players[i]!.slot;
  }
  noLegalTarget() {
    // Leave only the fullback close enough for the ordinary emergency outlet.
    this.at(this.attacking, KICKER).body.pos = { x: 80, y: 60 };
    this.runner.body.pos = { x: 51, y: 34 };
    return this.offloadTarget(this.prop);
  }
  endCall() { this.callState[this.attacking].attack = null; }
  binFullback() { this.runner.binUntilS = 90; this.refreshOnField(); }
  replaceFullback() { this.swapIn(this.runner, 0); }
}

describe('Card Week called offload (#944)', () => {
  it.each(['home', 'away'] as const)('sends the %s Jets fullback onto an existing support line alongside the closest other runner', side => {
    const { fb, expected, other, second } = new CalledOffload(side).targets();
    expect(fb).toEqual(expected);
    expect(other).toEqual(second);
    expect(new CalledOffload(side, false).targets().fb).not.toEqual(expected);
  });
  it.each(['home', 'away'] as const)('prefers the legal %s fullback only at a called contact', side => {
    const sim = new CalledOffload(side);
    expect(sim.targetAtRelease()).toBe(FULLBACK);
    sim.endCall();
    expect(sim.targetAtRelease()).toBe(KICKER);
    expect(new CalledOffload(side, false).targetAtRelease()).toBe(KICKER);
  });
  it('distinguishes an ordinary emergency pass to the Jets fullback from a legal preferred offload', () => {
    expect(new CalledOffload().noLegalTarget()).toEqual({ receiver: FULLBACK, preferred: false });
  });
  it.each([
    ['out of range', (s: CalledOffload) => { s.runner.body.pos.x = 38; }],
    ['ahead of the prop', (s: CalledOffload) => { s.runner.body.pos.x = 51; }],
    ['busy', (s: CalledOffload) => { s.runner.busyUntil = 10; }],
    ['heading for interchange', (s: CalledOffload) => { s.runner.subFor = 0; }],
    ['in the bin', (s: CalledOffload) => { s.binFullback(); }],
    ['replaced', (s: CalledOffload) => { s.replaceFullback(); }],
    ['fullback without Jets', (s: CalledOffload) => { s.runner.traits = [{ id: 'lastLine', level: 1 }]; }],
    ['prop without Offload King', (s: CalledOffload) => { s.prop.traits = []; }],
  ] as const)('uses ordinary selection when %s', (_, change) => {
    const sim = new CalledOffload();
    change(sim);
    expect(sim.targetAtRelease()).toBe(KICKER);
  });
});
