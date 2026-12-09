import { describe, expect, it, vi } from 'vitest';
import { sideSheet } from '../../../src/match/balance/measure';
import { FIELD_LENGTH } from '../../../src/match/core/field';
import type { Side } from '../../../src/match/core/snapshot';
import { LiveSim } from '../../../src/match/league/live';
import type { PlayId } from '../../../src/data/plays';

class ScrumPlaySim extends LiveSim {
  start(side: Side, toLine = 20): void {
    const x = this.dirOf(side) === 1 ? FIELD_LENGTH - toLine : toLine;
    this.startScrum(side, { x, y: 10 }, 'knock-on');
  }

  bind(): void {
    const ph = this.phase;
    if (ph.kind !== 'scrum') throw Error('Expected a scrum');
    ph.stage = 'bound';
    ph.boundAt = this.tick;
    // The decision belongs to the new mark even when the loose ball and count
    // are still where the previous set ended.
    this.tackles = 4;
    this.ball = { kind: 'loose', pos: { x: this.dirOf(ph.side) === 1 ? 2 : FIELD_LENGTH - 2, y: 60 }, vel: { x: 0, y: 0 } };
  }

  setIQ(side: Side, slot: number, iq: number): void {
    this.at(side, slot).stats.footyIQ = iq;
  }

  bin(side: Side, slot: number, strongestBack = 3): void {
    for (const p of this.side(side)) {
      p.stats.footyIQ = 99;
      p.stats.strength = p.slot === strongestBack ? 99 : 50;
      p.energy = 1;
    }
    this.at(side, slot).binUntilS = 100;
    this.refreshOnField();
  }

  lockWing(side: Side, slot: number): void {
    this.lock(this.at(side, slot), 'tackled', 100);
  }

  retain(roll = 0.45): boolean {
    const ph = this.phase;
    if (ph.kind !== 'scrum') throw Error('Expected a scrum');
    ph.stage = 'fed';
    ph.winner = ph.side;
    const half = this.at(ph.side, ph.packs[ph.side].half);
    this.ball = { kind: 'held', by: this.indexOf(half) };
    vi.spyOn(this.rng, 'next').mockReturnValueOnce(roll);
    return this.launchPlay('scrum', half);
  }

  get script() { return this.scripted; }
  lane(side: Side, slot: number): number { return this.at(side, slot).body.pos.y; }
  keepFeedAndComplete(): void { vi.spyOn(this.rng, 'next').mockReturnValue(0.99); }
  get receiver() { return this.ball.kind === 'flight' && this.ball.receiver !== null ? this.players[this.ball.receiver] : null; }
}

function withPlays(plays: PlayId[]): ScrumPlaySim {
  return new ScrumPlaySim(sideSheet('H', { rating: 60, plays }), sideSheet('A', { rating: 60, plays }), 42);
}

describe('named scrum launches', () => {
  it('offers only callable equipped moves at the bound mark on tackle one', () => {
    const sim = withPlays(['block-play', 'long-ball:II', 'tap-rambo']);
    expect(sim.scrumOffer).toBeNull();
    sim.start('home', 55);
    expect(sim.scrumOffer).toBeNull();
    sim.bind();
    expect(sim.scrumOffer).toEqual({ side: 'home', tick: sim.tick, plays: ['long-ball:II'] });
    expect(sim.callRefusal('away', 'set-play', 'long-ball:II')).not.toBeNull();
    expect(sim.callRefusal('home', 'set-play', 'block-play')).not.toBeNull();
    expect(sim.call('home', 'set-play', 'long-ball:II')).toBeNull();
    expect(sim.scrumOffer).toBeNull();
    expect(sim.script).toBeNull();
    expect(sim.retain()).toBe(true);
    expect(sim.script).toMatchObject({ id: 'long-ball:II', by: 'coach' });
    expect(sim.scrumOffer).toBeNull();
    expect(sim.callRefusal('home', 'set-play', 'tap-rambo')).not.toBeNull();
  });

  it.each(['home', 'away'] as const)('the %s five-eighth calls the long ball with his own IQ when the halfback is binned', side => {
    const sim = withPlays(['long-ball']);
    sim.bin(side, 5);
    sim.setIQ(side, 4, 10);
    sim.start(side);
    sim.bind();
    const fit = sim.playFitOf(side, 'long-ball');
    expect(fit.roles.map(r => [r.slot, r.iq])).toEqual([[4, 10], [2, 99], [3, 99], [8, 99]]);
    expect(fit.shortfall).toBe(60);
    expect(sim.scrumOffer?.plays).toEqual(['long-ball']);
    expect(sim.retain()).toBe(true);
    expect(sim.script).toMatchObject({ by: 'half', id: 'long-ball', edge: 'right', outcome: 'breakdown' });
    expect(sim.script!.men.map(i => i % 9)).toEqual([4, 2]);
    expect(sim.tickEvents.find(e => e.kind === 'set-play')).toMatchObject({ side, slot: 4, detail: 'long-ball' });
  });

  it('the opposite winger receives and contributes his IQ when the open winger props for the binned hooker', () => {
    const sim = withPlays(['long-ball']);
    sim.bin('away', 6, 2);
    sim.setIQ('away', 1, 23);
    sim.start('away');
    sim.bind();
    expect(sim.playFitOf('away', 'long-ball').roles[1]).toMatchObject({ slot: 1, iq: 23 });
    expect(sim.retain(0.99)).toBe(true);
    expect(sim.script!.men.map(i => i % 9)).toEqual([5, 1]);
  });

  it('forms the opposite winger wide and physically passes to him off the retained feed', () => {
    const sim = withPlays(['long-ball']);
    sim.bin('away', 6, 2);
    sim.start('away', 35);
    sim.keepFeedAndComplete();
    while (!sim.scrumOffer && sim.tick < 400) sim.step();
    expect(sim.scrumOffer?.plays).toEqual(['long-ball']);
    expect(sim.lane('away', 1)).toBeGreaterThan(sim.lane('away', 2) + 12);
    expect(sim.call('away', 'set-play', 'long-ball')).toBeNull();
    while (sim.phaseKind === 'scrum' && sim.tick < 600) sim.step();
    expect(sim.script).toMatchObject({ id: 'long-ball', by: 'coach', outcome: 'ok' });
    sim.step();
    expect(sim.receiver).toMatchObject({ side: 'away', slot: 1 });
    expect(sim.tickEvents.find(e => e.kind === 'cut-out')).toMatchObject({ side: 'away', slot: 5, toSlot: 1 });
  });

  it('prefers the long ball when the half is left to choose between two eligible moves', () => {
    const sim = withPlays(['tap-rambo', 'long-ball']);
    sim.start('home');
    sim.bind();
    expect(sim.scrumOffer?.plays).toEqual(['tap-rambo', 'long-ball']);
    expect(sim.retain(0.99)).toBe(true);
    expect(sim.script).toMatchObject({ by: 'half', id: 'long-ball' });
  });

  it('keeps the ball with the half on a called Rambo', () => {
    const sim = withPlays(['tap-rambo', 'long-ball']);
    sim.start('home');
    sim.keepFeedAndComplete();
    while (!sim.scrumOffer && sim.tick < 400) sim.step();
    expect(sim.call('home', 'set-play', 'tap-rambo')).toBeNull();
    while (sim.phaseKind === 'scrum' && sim.tick < 600) sim.step();
    expect(sim.script).toMatchObject({ id: 'tap-rambo', by: 'coach', outcome: 'ok' });
    sim.step();
    expect(sim.snapshot().ball.holder).toMatchObject({ side: 'home', slot: 5 });
  });

  it('releases the stand-in prop into the Rambo decoy line after the ball comes out', () => {
    const sim = withPlays(['tap-rambo']);
    sim.bin('home', 6, 2);
    sim.start('home');
    sim.bind();
    expect(sim.playFitOf('home', 'tap-rambo').roles.map(r => r.slot)).toEqual([5, 2, 8]);
    expect(sim.retain(0.99)).toBe(true);
    expect(sim.script).toMatchObject({ id: 'tap-rambo', men: [5], outcome: 'ok' });
    expect(sim.script!.decoys.map(d => d.idx)).toEqual([2, 8]);
  });

  it('a loose back runs the long-ball decoy when the centre has packed down', () => {
    const sim = withPlays(['long-ball']);
    sim.bin('home', 7, 3);
    sim.start('home');
    sim.bind();
    expect(sim.playFitOf('home', 'long-ball').roles.map(r => r.slot)).toEqual([5, 2, 4, 8]);
    expect(sim.retain(0.99)).toBe(true);
    expect(sim.script!.decoys.map(d => d.idx)).toEqual([4, 8]);
  });

  it('falls back to the next eligible move when neither wing can take the long ball', () => {
    const sim = withPlays(['long-ball', 'tap-rambo']);
    sim.bin('home', 1);
    sim.start('home');
    sim.bind();
    sim.lockWing('home', 2);
    expect(sim.scrumOffer?.plays).toEqual(['tap-rambo']);
    expect(sim.callRefusal('home', 'set-play', 'long-ball')).not.toBeNull();
    expect(sim.retain(0.99)).toBe(true);
    expect(sim.script).toMatchObject({ id: 'tap-rambo', men: [5], outcome: 'ok' });
  });
});
