import { describe, expect, it } from 'vitest';
import { countEvents, sideSheet } from '../../../src/match/balance/measure';
import { FIELD_LENGTH, MID_Y } from '../../../src/match/core/field';
import { cornerCoverChance } from '../../../src/match/league/cornerCover';
import { LiveSim, LIVE } from '../../../src/match/league/live';
import { FULLBACK, KICKER } from '../../../src/match/league/roles';
import { Commentator, lineKey } from '../../../src/match/view/commentary';
import { advanceContactAnimation } from '../../../src/match/view/contactAnimation';
import { popupFor } from '../../../src/match/view/popups';

class Finish extends LiveSim {
  constructor() {
    super(sideSheet('H', { rating: 60 }), sideSheet('A', { rating: 60 }), 652);
    this.tick = 100;
    this.attacking = 'home';
    this.dir = this.ends = 1;
    this.phase = { kind: 'play' };
    this.retreat = null;
    for (const p of this.players) {
      p.body.pos = { x: FIELD_LENGTH / 2, y: MID_Y };
      p.lockUntil = p.cooldownUntil = 0;
    }
  }

  dive(metres: number, roll: number) {
    const c = this.at('home', 2), t = this.at('away', FULLBACK);
    this.ball = { kind: 'held', by: this.indexOf(c) };
    c.body.pos = { x: FIELD_LENGTH - metres, y: 6 };
    t.body.pos = { x: c.body.pos.x, y: 8 };
    c.body.vel = c.body.heading = { x: 1, y: 0 };
    t.body.vel = { x: 0, y: -1 };
    this.rng.next = () => roll;
    const cover = this.cornerCover(c, this.side('away'));
    if (cover) this.diveForCorner(c, cover);
    return this.snapshot();
  }

  race() {
    const d = this.at('away', FULLBACK);
    d.body.pos = { x: FIELD_LENGTH + 1, y: 24 };
    this.lastKicker = this.indexOf(this.at('home', KICKER));
    this.ball = { kind: 'loose', pos: { ...d.body.pos }, vel: { x: 0, y: 0 } };
    this.attacking = this.raceFor = 'away';
    this.dir = -1;
    this.scramble = true;
    this.landings();
    return this.phase;
  }
}

describe('desperate defence on the default field', () => {
  it('rewards good reads and a shorter reach, and keeps front-line tackles outside the dive zone', () => {
    expect(cornerCoverChance(2, 6, 6, 20)).toBeGreaterThan(cornerCoverChance(2, 6, 6, -20));
    expect(cornerCoverChance(1, 6, 6)).toBeGreaterThan(cornerCoverChance(2, 6, 6));
    expect(new Finish().dive(11, 0).events).toHaveLength(0);
    expect(new Finish().dive(1, 0).events[0]).toMatchObject({ kind: 'tackle', detail: 'try-saver' });
    expect(new Finish().dive(1, 0.55).events[0]?.kind).toBe('cover-miss');
  });

  it('shows the ankle tap and carries the runner forward into a single tackle short of the line', () => {
    const sim = new Finish();
    const snap = sim.dive(6, 0.55);
    const event = snap.events[0]!;
    expect(event).toMatchObject({ kind: 'tackle', detail: 'ankle-tap', slot: FULLBACK });
    expect(lineKey(event, false)).toBe('tackle:ankle-tap');
    expect(new Commentator(1, { home: 'H', away: 'A' }).line(event)).toMatch(/ankle|heels|short/i);
    expect(popupFor(event)?.word).toBe('ANKLE TAP!');
    expect(advanceContactAnimation(null, snap)?.variant).toBe('ankle');
    expect(countEvents(snap.events)).toMatchObject({ tackles: 1, trySavers: 1, ankleTaps: 1 });
    for (let i = 0; i < LIVE.contactTicks; i++) sim.step();
    expect(sim.phaseKind).toBe('ruck');
    expect(sim.tackleCount).toBe(1);
    expect(sim.snapshot().ball.x).toBeGreaterThan(snap.ball.x);
    expect(sim.snapshot().ball.x).toBeLessThan(FIELD_LENGTH);
    expect(sim.points.home).toBe(0);
  });

  it('awards the attack a drop-out when the defence wins a grubber race', () => {
    const sim = new Finish();
    expect(sim.race()).toMatchObject({ kind: 'restart', from: 'goal-line', kicking: 'away' });
    const forced = sim.tickEvents[sim.tickEvents.length - 1]!;
    expect(forced).toMatchObject({ kind: 'dead-ball', detail: 'drop-out' });
    expect(lineKey(forced, false)).toBe('dead-ball:forced');
    expect(new Commentator(1, { home: 'H', away: 'A' }).said(forced)[0])
      .toMatchObject({ important: true, text: expect.stringMatching(/drop-out/i) });
    expect(popupFor(forced)).toMatchObject({ word: 'DROP-OUT!', sub: 'FORCED IN-GOAL' });
    expect(lineKey({ tick: 1, kind: 'dead-ball', detail: 'drop-out', text: '' }, false)).toBe('dead-ball:drop-out');
    expect(countEvents([{ kind: 'kick', detail: 'grubber', side: 'home', tick: 1, text: '' }, ...sim.tickEvents]))
      .toMatchObject({ grubberDropouts: 1, grubberTurnovers: 0 });
    for (let i = 0; i < LIVE.restartMaxTicks + LIVE.kickContactTicks + 5; i++) {
      sim.step();
      if (sim.tickEvents.some(e => e.kind === 'drop-out' && e.side === 'away')) return;
    }
    throw new Error('The defending side never took its drop-out');
  });
});
