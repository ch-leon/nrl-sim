import { describe, expect, it, vi } from 'vitest';
import { LiveSim } from '../../../src/match/league/live';
import { FIELD_LENGTH, FIELD_WIDTH } from '../../../src/match/core/field';
import { TICK_S } from '../../../src/match/core/engine';
import { scrumStealChance } from '../../../src/match/league/scrum';
import type { Vec } from '../../../src/match/core/vec';
import type { Side } from '../../../src/match/core/snapshot';
import type { TeamSheet } from '../../../src/sim/events';

const sheet = (clubId: string): TeamSheet => ({
  clubId, name: clubId, colors: ['#123', '#abc'], attack: 60, defense: 60, kicking: 60, fitness: 60,
});

class ScrumMatch extends LiveSim {
  award(side: Side = 'home', spot: Vec = { x: FIELD_LENGTH - 3, y: 2 }): void {
    this.startScrum(side, spot, 'knock-on');
  }
  player(side: Side, slot: number) { return this.at(side, slot); }
  bin(side: Side, slot: number): void {
    this.at(side, slot).binUntilS = this.matchSeconds + 90;
    this.refreshOnField();
  }
  get scrum() {
    if (this.phase.kind !== 'scrum') throw new Error('Expected a scrum');
    return this.phase;
  }
  get matchTicks() { return this.clockTicks; }
  tenTicksToSiren(): void { this.clockTicks = Math.round(this.length.halfMinutes * 60 / TICK_S) - 10; }
  formOnMark(): void {
    for (const p of this.players) p.body.pos = { ...p.target };
  }
  playOut(shoveRoll: number): void {
    this.formOnMark();
    vi.spyOn(this.rng, 'next').mockReturnValueOnce(shoveRoll).mockReturnValue(0.99);
    while (this.phaseKind === 'scrum' && this.tick < 200) this.step();
  }
}

const match = (seed = 2) => new ScrumMatch(sheet('Home'), sheet('Away'), seed);

describe('the scrum', () => {
  it('brings a corner error in from both lines and puts three players in each pack', () => {
    const sim = match();
    sim.award();
    expect(sim.phaseKind).toBe('scrum');
    expect(sim.scrum.spot).toEqual({ x: FIELD_LENGTH - 10, y: 10 });
    expect(sim.scrum.packs.home).toMatchObject({ prop: 7, hooker: 6, secondRow: 8, half: 5 });
    expect(sim.scrum.packs.away).toEqual(sim.scrum.packs.home);
    sim.award('away', { x: 1, y: FIELD_WIDTH - 1 });
    expect(sim.scrum.spot).toEqual({ x: 10, y: FIELD_WIDTH - 10 });
  });

  it('picks the strongest available shove and moves the prop to hooker when required', () => {
    const sim = match();
    sim.bin('home', 6);
    sim.bin('away', 5);
    sim.player('home', 3).stats.strength = 90;
    sim.player('home', 3).energy = 0.05;
    sim.player('home', 2).stats.strength = 85;
    sim.award();
    expect(sim.scrum.packs.home).toMatchObject({ prop: 2, hooker: 7, secondRow: 8, half: 5 });
    expect(sim.scrum.packs.away.half).toBe(4);
  });

  it('starts the clock at the feed and releases the ball about two real seconds after binding at 2×', () => {
    const sim = match();
    sim.award();
    let bind = -1, feed = -1, out = -1;
    for (let i = 0; i < 800 && out < 0; i++) {
      const before = sim.matchTicks;
      sim.step();
      if (sim.phaseKind === 'scrum' && sim.scrum.stage === 'bound' && bind < 0) bind = sim.tick;
      if (sim.phaseKind === 'scrum' && sim.scrum.stage === 'fed' && feed < 0) feed = sim.tick;
      expect(sim.matchTicks - before).toBe(feed < 0 ? 0 : 1);
      if (sim.phaseKind === 'play') out = sim.tick;
    }
    expect(bind).toBeGreaterThan(0);
    expect(feed).toBeGreaterThan(bind);
    expect(out).toBeGreaterThan(feed);
    expect((out - bind) * TICK_S / 2).toBeCloseTo(2, 1);
    const snap = sim.snapshot();
    expect(snap.events.find(e => e.kind === 'scrum-win')?.slot).toBe(5);
    expect(snap.ball.holder?.slot ?? snap.ball.flight?.source?.player.slot).toBe(5);
  });

  it.each([7, 8])('a binned forward in slot %i leaves three bound players and five outside', slot => {
    const sim = match();
    sim.bin('home', slot);
    sim.player('home', 3).stats.strength = 99;
    sim.award();
    sim.formOnMark();
    sim.step();
    const home = sim.snapshot().players.filter(p => p.side === 'home' && !p.binned);
    const bound = home.filter(p => p.pose === 'scrumBind');
    expect(bound.map(p => p.slot)).toContain(3);
    expect(bound).toHaveLength(3);
    expect(home).toHaveLength(8);
    expect(sim.scrum.packs.home.hooker).toBe(6);
  });

  it.each([
    { side: 'home', y: 10, steal: false },
    { side: 'home', y: FIELD_WIDTH / 2, steal: false },
    { side: 'away', y: FIELD_WIDTH - 10, steal: false },
    { side: 'home', y: 10, steal: true },
    { side: 'away', y: FIELD_WIDTH - 10, steal: true },
  ] as const)('passes on the ball-out tick from a $side feed at y=$y (steal=$steal)', ({ side, y, steal }) => {
    const sim = match();
    const winner = steal ? side === 'home' ? 'away' : 'home' : side;
    sim.award(side, { x: FIELD_LENGTH / 2, y });
    const pack = sim.scrum.packs[winner];
    sim.playOut(steal ? 0 : 0.99);
    const snap = sim.snapshot();
    const flight = snap.ball.flight;
    expect(flight?.via).toBe('pass');
    expect(flight?.startedTick).toBe(snap.events.find(e => e.kind === 'scrum-win')?.tick);
    expect(flight?.source?.player).toMatchObject({ side: winner, slot: pack.half });
    expect(flight?.receiver?.side).toBe(winner);
    expect([pack.prop, pack.hooker, pack.secondRow, pack.half]).not.toContain(flight?.receiver?.slot);
    for (let i = 0; i < 50 && sim.snapshot().ball.flight; i++) sim.step();
    expect(sim.snapshot().ball.holder).toMatchObject({ side: winner, slot: flight?.receiver?.slot });
  });

  it('sets another back for the pass when the five-eighth feeds for the binned halfback', () => {
    const sim = match();
    sim.bin('home', 5);
    sim.award('home', { x: FIELD_LENGTH / 2, y: 10 });
    sim.playOut(0.99);
    expect(sim.snapshot().ball.flight?.source?.player.slot).toBe(4);
    expect(sim.snapshot().ball.flight?.receiver).toMatchObject({ side: 'home', slot: 3 });
  });

  it('carries from the base of a scrum when no back can receive the pass', () => {
    const sim = match();
    sim.award();
    for (const slot of [0, 1, 2, 3, 4]) sim.player('home', slot).busyUntil = 200;
    sim.playOut(0.99);
    expect(sim.phaseKind).toBe('play');
    expect(sim.snapshot().ball.holder).toMatchObject({ side: 'home', slot: 5 });
  });

  it('plays on when the siren sounds during the shove and ends the half at the next dead ball', () => {
    const sim = match();
    sim.award();
    sim.formOnMark();
    sim.tenTicksToSiren();
    let siren = -1, out = -1, half = -1;
    while (sim.tick < 1500 && half < 0) {
      sim.step();
      for (const event of sim.tickEvents) {
        if (event.kind === 'siren') {
          expect(sim.scrum.stage).toBe('fed');
          siren = event.tick;
        }
        if (event.kind === 'scrum-win') out = event.tick;
        if (event.kind === 'half-time') half = event.tick;
      }
    }
    expect(siren).toBeGreaterThan(0);
    expect(out).toBeGreaterThan(siren);
    expect(half).toBeGreaterThan(out);
  });

  it('uses the contest odds on actual feeds by two fresh equal packs', () => {
    let steals = 0;
    for (let seed = 1; seed <= 1200; seed++) {
      const sim = match(seed);
      sim.award();
      sim.formOnMark();
      while (sim.phaseKind === 'scrum' && sim.tick < 200) sim.step();
      const win = sim.tickEvents.find(e => e.kind === 'scrum-win');
      expect(win).toBeDefined();
      if (win!.detail === 'steal') steals++;
    }
    expect(steals / 1200).toBeGreaterThanOrEqual(0.1);
    expect(steals / 1200).toBeLessThanOrEqual(0.15);
  }, 15_000);

  it('reads each player’s shove and the acting hooker’s IQ separately', () => {
    const sim = match();
    sim.award();
    const { home, away } = sim.scrum.packs;
    const chance = () => scrumStealChance(home, away, slot => sim.player('home', slot), slot => sim.player('away', slot));
    const equal = chance();
    expect(equal).toBe(0.125);
    for (const slot of [away.prop, away.hooker, away.secondRow]) {
      const player = sim.player('away', slot);
      player.stats.strength += 10;
      expect(chance()).toBeGreaterThan(equal);
      player.stats.strength -= 10;
      player.energy = 0.3;
      expect(chance()).toBeLessThan(equal);
      player.energy = 1;
    }
    sim.player('away', away.hooker).stats.footyIQ += 20;
    expect(chance()).toBeGreaterThan(equal);
  });
});
