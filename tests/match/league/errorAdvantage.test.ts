import { describe, expect, it } from 'vitest';
import { SET_TACKLES } from '../../../src/config';
import { sideSheet } from '../../../src/match/balance/measure';
import { kickFlight, passFlight } from '../../../src/match/core/ball';
import { FIELD_LENGTH, MID_X, MID_Y } from '../../../src/match/core/field';
import type { Side } from '../../../src/match/core/snapshot';
import { LiveSim } from '../../../src/match/league/live';
import { SCRUM } from '../../../src/match/league/scrum';

const centre = { x: MID_X, y: MID_Y };

/** The arranged players stay at their spots. Releases, landings, contacts, whistles and the clock use the live match. */
class RefereeMatch extends LiveSim {
  constructor(ends: 1 | -1 = 1) {
    super(sideSheet('Home', { bench: 0 }), sideSheet('Away', { bench: 0 }), 17);
    this.tick = 100;
    this.ends = ends;
    this.attacking = 'home';
    this.dir = this.dirOf('home');
    this.phase = { kind: 'play' };
    this.callAtk = 'home';
    this.rng.next = () => .99;
    for (const p of this.players) this.park(p.side, p.slot);
  }

  protected override assignTargets(): void {}
  protected override move(): void {}

  private park(side: Side, slot: number) {
    const p = this.at(side, slot);
    p.body.pos = { x: MID_X - this.dirOf(side) * 24, y: 4 + slot * 6 };
    p.body.vel = { x: 0, y: 0 };
    p.body.heading = { x: this.dirOf(side), y: 0 };
  }

  private rolls(...values: number[]) { this.rng.next = () => values.shift() ?? .99; }

  private arrive() {
    if (this.ball.kind !== 'flight') throw Error('Expected a flight');
    this.ball.t0 = this.tick - this.ball.ticks;
    this.landings();
    this.expireCalls();
  }

  spillPass(at = centre, lateral = .5) {
    const r = this.at('home', 3);
    r.body.pos = { ...at };
    this.ball = passFlight({ x: at.x + this.dir * 3, y: at.y + 4 }, at, this.tick, this.indexOf(r));
    this.rolls(0, lateral); // receiver loses the pass, then the bounce takes this direction
    this.arrive();
  }

  dropArrivingKick(side: Side, forward: boolean, kickoff = false) {
    this.attacking = 'away'; this.dir = this.dirOf('away');
    const r = this.at(side, 3);
    r.body.pos = { ...centre };
    this.kickInAir = 'long';
    this.kickoffUp = kickoff;
    this.lastKicker = this.indexOf(this.at('home', 5));
    this.ball = kickFlight({ x: MID_X - 16, y: MID_Y }, centre, this.tick, this.indexOf(r));
    const x = this.dirOf(side) * (forward ? 1 : -1);
    this.rolls(0, x > 0 ? .9 : .1, .5); // drop, then forward/backward in the fielder’s own direction
    this.arrive();
  }

  carryIntoContact(at = centre) {
    const c = this.at('home', 3), d = this.at('away', 3);
    c.body.pos = { ...at }; d.body.pos = { x: at.x + this.dir * .3, y: at.y };
    this.ball = { kind: 'held', by: this.indexOf(c) };
    this.rolls(.99, .99, 0, .5); // held tackle, no high shot, loses the ball, straight bounce
    this.contest(c, d, [d]);
  }

  release(depth: number, options: { pressure?: boolean; lane?: boolean; drift?: boolean; fumble?: boolean } = {}) {
    const from = this.at('home', 5), to = this.at('home', 3);
    from.body.pos = { ...centre };
    to.body.pos = { x: MID_X - this.dir * depth, y: MID_Y + 9 };
    if (options.drift) from.body.vel.x = to.body.vel.x = this.dir * 7;
    if (options.pressure) this.at('away', 6).body.pos = { x: MID_X + this.dir * .3, y: MID_Y - 1 };
    if (options.lane) this.at('away', 1).body.pos = { x: MID_X + this.dir * .15, y: MID_Y + 4.5 };
    this.ball = { kind: 'held', by: this.indexOf(from) };
    this.rolls(0, 0, options.fumble ? 0 : .99); // risky release, lane read, then the hands at the catch
    this.pass(from, to, 0, options.lane ? undefined : 0);
  }

  landPass(receiver: 'beyond-release' | 'absent') {
    if (this.ball.kind !== 'flight' || this.ball.receiver === null) throw Error('Expected a pass to a runner');
    const r = this.players[this.ball.receiver]!;
    if (receiver === 'beyond-release') r.body.pos = { x: this.ball.from.x + this.dir * .2, y: this.ball.to.y };
    else this.park(r.side, r.slot);
    this.rolls(.99);
    this.arrive();
  }

  leaveBallFor(side: Side | null, tackled = false) {
    if (this.ball.kind !== 'flight') throw Error('Expected a loose bounce');
    const at = { ...this.ball.to };
    for (const p of this.players) this.park(p.side, p.slot);
    if (!side) return;
    this.at(side, 1).body.pos = at;
    if (tackled) {
      const marker = this.at(side === 'home' ? 'away' : 'home', 6);
      marker.body.pos = { x: at.x + this.dirOf(side) * .4, y: at.y };
    }
  }

  advanceCarrier(metres: number) {
    const h = this.holder()!;
    h.body.pos.x += this.dirOf(h.side) * metres;
  }

  loseInContact() {
    const h = this.holder()!;
    const d = this.at(h.side === 'home' ? 'away' : 'home', 7);
    d.body.pos = { ...h.body.pos };
    this.rolls(.99, .99, 0, .5);
    this.contest(h, d, [d]);
  }

  lastTackle() { this.callTackles = this.tackles = SET_TACKLES - 1; this.lastPlay = true; }
  soundSiren() { this.siren = true; this.sirenAt = this.tick; }
  oldPenalty() {
    this.advantage = { side: 'home', mark: { x: MID_X - 7, y: MID_Y }, why: 'offside',
      offender: this.at('away', 2), until: this.tick + 40 };
  }

  get restart() { return { phase: this.phase.kind, side: this.attacking, mark: this.mark }; }
  get kinds() { return this.tickEvents.map(e => e.kind); }
  get h() { return this.holder()?.side; }
  until(check: () => boolean, limit = 120) {
    for (let i = 0; i < limit && !check(); i++) this.step();
    return check();
  }
}

describe('the referee plays advantage from handling errors', () => {
  it('lets the defence chase a spilled pass and returns to its original mark when the offender gets there first', () => {
    const m = new RefereeMatch();
    m.spillPass();
    expect(m.kinds).toContain('advantage');
    expect(m.restart.side).toBe('home');
    m.leaveBallFor('home');
    expect(m.until(() => m.restart.phase === 'scrum')).toBe(true);
    expect(m.restart).toEqual({ phase: 'scrum', side: 'away', mark: centre });
    expect(m.sets.home).toBe(1);
    expect(m.setsCompleted.home).toBe(0);
  });

  it('counts the immediate tackle after a clean pickup as zero and gives the normal five tackles', () => {
    const m = new RefereeMatch();
    m.spillPass();
    m.leaveBallFor('away', true);
    expect(m.until(() => m.restart.phase === 'ruck')).toBe(true);
    expect(m.h).toBe('away');
    expect(m.tackleCount).toBe(0);
    expect(m.tickEvents).toContainEqual(expect.objectContaining({ kind: 'advantage-over', detail: 'tackle-zero', side: 'away', slot: 1, player: expect.any(String) }));
  });

  it('allows the non-offender to use possession and makes a later mistake a new offence', () => {
    const m = new RefereeMatch();
    m.spillPass(); m.leaveBallFor('away');
    expect(m.until(() => m.h === 'away')).toBe(true);
    m.advanceCarrier(9); m.step();
    expect(m.kinds).toContain('advantage-over');
    const secondMark = { x: m.snapshot().ball.x, y: m.snapshot().ball.y };
    m.loseInContact(); m.leaveBallFor(null);
    expect(m.until(() => m.restart.phase === 'scrum')).toBe(true);
    expect(m.restart).toEqual({ phase: 'scrum', side: 'home', mark: secondMark });
  });

  it('recalls the original offence if the advantage runner immediately loses possession', () => {
    const m = new RefereeMatch();
    m.spillPass(); m.leaveBallFor('away');
    expect(m.until(() => m.h === 'away')).toBe(true);
    m.loseInContact();
    expect(m.restart).toEqual({ phase: 'scrum', side: 'away', mark: centre });
  });

  it('brings an untouched fifth-play error back for a scrum', () => {
    const m = new RefereeMatch();
    m.lastTackle(); m.carryIntoContact(); m.leaveBallFor(null);
    expect(m.until(() => m.restart.phase === 'scrum')).toBe(true);
    expect(m.restart).toEqual({ phase: 'scrum', side: 'away', mark: centre });
    expect(m.kinds).not.toContain('handover');
  });

  it('uses the error mark when the ball bounces straight into touch', () => {
    const m = new RefereeMatch();
    m.spillPass({ x: MID_X, y: .1 }, 0);
    expect(m.until(() => m.restart.phase !== 'play')).toBe(true);
    expect(m.restart).toEqual({ phase: 'scrum', side: 'away', mark: { x: MID_X, y: 10 } });
    expect(m.kinds).not.toContain('40-20');
  });

  it('brings an advantage runner held in his own in-goal back to the scrum without announcing a drop-out', () => {
    const m = new RefereeMatch();
    m.spillPass({ x: FIELD_LENGTH + 1, y: MID_Y });
    m.leaveBallFor('away', true);
    expect(m.until(() => m.restart.phase === 'scrum')).toBe(true);
    expect(m.restart).toEqual({ phase: 'scrum', side: 'away', mark: { x: FIELD_LENGTH - 10, y: MID_Y } });
    expect(m.kinds).not.toContain('dead-ball');
  });

  it.each(['home', 'away'] as const)('judges a spilled kick by the actual %s fielder’s direction, including at kick-off', side => {
    for (const kickoff of [false, true]) {
      const m = new RefereeMatch();
      m.dropArrivingKick(side, true, kickoff);
      const feed = side === 'away' ? 'home' : 'away';
      expect(m.tickEvents).toContainEqual(expect.objectContaining({ kind: 'drop', side, detail: 'knock-on' }));
      m.leaveBallFor(null);
      expect(m.until(() => m.restart.phase === 'scrum')).toBe(true);
      expect(m.restart.side).toBe(feed);
      const back = new RefereeMatch();
      back.dropArrivingKick(side, false, kickoff);
      expect(back.kinds).not.toContain('advantage');
      back.leaveBallFor(side);
      expect(back.until(() => back.h === side)).toBe(true);
      expect(back.restart.phase).toBe('play');
    }
  });

  it.each([1, -1] as const)('calls a flat or hurried forward pass at release in direction %i, never ordinary backward drift', ends => {
    for (const [depth, pressure] of [[.45, false], [2, true], [6, true]] as const) {
      const m = new RefereeMatch(ends);
      m.release(depth, { pressure });
      expect(m.tickEvents).toContainEqual(expect.objectContaining({ kind: 'error', detail: 'forward-pass', side: 'home', tick: 100 }));
      const flight = m.snapshot().ball.flight!;
      expect((flight.to.x - flight.from.x) * ends).toBeGreaterThan(0);
      expect(m.until(() => m.restart.phase === 'scrum')).toBe(true);
      expect(m.restart.mark).toEqual(centre);
    }
    for (const [depth, pressure] of [[6, false], [2, false], [-7, false]] as const) {
      const safe = new RefereeMatch(ends);
      safe.release(depth, { drift: true, pressure });
      expect(safe.kinds).not.toContain('error');
      expect(safe.kinds).not.toContain('advantage');
    }
  });

  it('lets the defender intercept a forward release and run rather than recalling it on the catch', () => {
    const m = new RefereeMatch();
    m.release(.45, { lane: true });
    expect(m.kinds).toContain('advantage');
    expect(m.until(() => m.h === 'away')).toBe(true);
    expect(m.kinds).toContain('intercept');
    m.advanceCarrier(9); m.step();
    expect(m.kinds).toContain('advantage-over');
    expect(m.restart.phase).toBe('play');
  });

  it('allows a legal backward release caught by a runner who has drifted ahead of the release point', () => {
    const m = new RefereeMatch();
    m.release(2.5, { drift: true });
    m.landPass('beyond-release');
    expect(m.h).toBe('home');
    expect(m.snapshot().ball.x).toBeGreaterThan(centre.x);
    expect(m.kinds).not.toContain('error');
    expect(m.kinds).not.toContain('advantage');
  });

  it('lets either side recover an untouched backward pass that has gone to ground', () => {
    for (const side of ['home', 'away'] as const) {
      const m = new RefereeMatch();
      m.release(6); m.landPass('absent');
      expect(m.kinds).toContain('loose');
      expect(m.kinds).not.toContain('advantage');
      m.leaveBallFor(side);
      expect(m.until(() => m.h === side)).toBe(true);
      expect(m.restart.phase).toBe('play');
    }
  });

  it('returns to the release mark if a defender reads the forward pass but fumbles the intercept', () => {
    const m = new RefereeMatch();
    m.release(.45, { lane: true, fumble: true });
    expect(m.kinds).toContain('advantage');
    expect(m.until(() => m.restart.phase === 'scrum')).toBe(true);
    expect(m.restart).toEqual({ phase: 'scrum', side: 'away', mark: centre });
    expect(m.kinds).not.toContain('intercept');
  });

  it('honours an earlier offside penalty and ends a dead-ball error at the siren', () => {
    const m = new RefereeMatch();
    m.oldPenalty(); m.spillPass();
    expect(m.tickEvents).toContainEqual(expect.objectContaining({ kind: 'penalty', recalled: true }));
    expect(m.restart.phase).not.toBe('scrum');
    const timed = new RefereeMatch();
    timed.soundSiren(); timed.spillPass(); timed.leaveBallFor(null);
    expect(timed.until(() => timed.restart.phase === 'half-time')).toBe(true);
    expect(timed.kinds).not.toContain('scrum');
  });

  it('can replay the previous knock-on ruling with the comparison switch off', () => {
    const saved = SCRUM.on; SCRUM.on = 0;
    try {
      const m = new RefereeMatch(); m.spillPass();
      expect(m.kinds).not.toContain('advantage');
      expect(m.restart.side).toBe('away');
      m.leaveBallFor('away');
      expect(m.until(() => m.h === 'away')).toBe(true);
    } finally { SCRUM.on = saved; }
  });
});
