import { describe, expect, it } from 'vitest';
import { LiveSim } from '../../../src/match/league/live';
import { FIELD_LENGTH, FIELD_WIDTH } from '../../../src/match/core/field';
import { TICK_S } from '../../../src/match/core/engine';
import { makeRng } from '../../../src/utils/rng';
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

  it('gives fresh equal packs a 10–15% long-run steal rate and reads shove and the acting hooker separately', () => {
    const sim = match();
    sim.award();
    const { home, away } = sim.scrum.packs;
    const chance = () => scrumStealChance(home, away, slot => sim.player('home', slot), slot => sim.player('away', slot));
    const equal = chance();
    const rng = makeRng(327);
    let stolen = 0;
    for (let i = 0; i < 4000; i++) if (rng.next() < equal) stolen++;
    expect(stolen / 4000).toBeGreaterThan(0.10);
    expect(stolen / 4000).toBeLessThan(0.15);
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
