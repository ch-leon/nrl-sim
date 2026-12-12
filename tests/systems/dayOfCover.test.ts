import { describe, expect, it } from 'vitest';
import type { Player, Position } from '../../src/core/state';
import { generatePlayerAround } from '../../src/data/player';
import { autoPick, describeFills, effectiveRating, LINEUP_SLOTS, resolveLineup } from '../../src/systems/lineup';
import { makeRng } from '../../src/utils/rng';

function player(name: string, position: Position, rating: number): Player {
  return {
    ...generatePlayerAround(makeRng(15838), rating, { position }),
    id: name, name, injuredWeeks: 0,
    stats: { speed: rating, strength: rating, stamina: rating, handling: rating, kicking: rating, footyIQ: rating },
  };
}

function side(bench: Player[], reserves: Player[] = []) {
  const nine = LINEUP_SLOTS.map((pos, i) => player(pos === 'prop' ? 'Barrow' : 'Starter' + i, pos, 75));
  const lineup = { ...autoPick(nine), bench: bench.map((p) => p.id) };
  nine[7]!.injuredWeeks = 1;
  return { lineup, squad: [...nine, ...bench, ...reserves] };
}

describe('day-of cover (#1333)', () => {
  const wolstenby = player('Wolstenby', 'five-eighth', 60);
  const bombscombe = player('Bombscombe', 'prop', 51);

  it('starts the better reserve prop, keeps the coach’s bench and names the cover', () => {
    const bench = [wolstenby, player('A', 'winger', 55), player('B', 'centre', 56), player('C', 'hooker', 59)];
    const { lineup, squad } = side(bench, [bombscombe]);
    expect(effectiveRating(wolstenby, 'prop')).toBe(48);
    expect(effectiveRating(bombscombe, 'prop')).toBe(51);
    const r = resolveLineup(lineup, squad);
    expect(r.starters[7]).toBe(bombscombe);
    expect(r.bench).toEqual(bench);
    expect(r.changed).toBe(false);
    expect(r.lineup).toBe(lineup);
    expect(r.lineup.starters[7]).toBe('Barrow');
    expect(describeFills(r.fills)).toBe('Lineup: Bombscombe fills in at prop for the injured Barrow.');
  });

  it('breaks an effective rating tie in favour of the bench even against a higher overall', () => {
    const benchProp = player('Z', 'prop', 48);
    const { lineup, squad } = side([benchProp], [wolstenby]);
    const r = resolveLineup(lineup, squad);
    expect(r.starters[7]).toBe(benchProp);
    expect(r.bench).toEqual([wolstenby]);
  });

  it('assigns the strongest pairing first but reports fills in slot order', () => {
    const prop = player('Prop', 'prop', 70);
    const fullback = player('Fullback', 'fullback', 55);
    const { lineup, squad } = side([prop, fullback]);
    squad[0]!.injuredWeeks = 1;
    // The prop would win the earlier fullback slot 56 to 55.
    const r = resolveLineup(lineup, squad);
    expect(r.starters[0]).toBe(fullback);
    expect(r.starters[7]).toBe(prop);
    expect(r.fills.map((f) => f.slot)).toEqual([0, 7]);
  });

  it('uses the best bench cover and leaves the other players in order with no reserves', () => {
    const other = player('Other', 'winger', 59);
    const { lineup, squad } = side([wolstenby, bombscombe, other]);
    const r = resolveLineup(lineup, squad);
    expect(r.starters[7]).toBe(bombscombe);
    expect(r.bench).toEqual([wolstenby, other]);
    expect(r.lineup).toBe(lineup);
  });

  it('breaks ties by overall, id and slot consistently across calls and squad order', () => {
    const { lineup, squad } = side([], [player('Z', 'centre', 60), player('A', 'centre', 60), player('B', 'winger', 55)]);
    squad[7]!.injuredWeeks = 0;
    squad[1]!.injuredWeeks = squad[2]!.injuredWeeks = 1;
    const r = resolveLineup(lineup, squad);
    expect(r.fills.map((f) => f.player.id)).toEqual(['A', 'Z']);
    expect(resolveLineup(lineup, squad)).toEqual(r);
    expect(resolveLineup(lineup, [...squad].reverse())).toEqual(r);
  });

  it('saves the reserve replacing a departed prop and tops up the bench without him', () => {
    const extra = player('Extra', 'centre', 56);
    const { lineup, squad } = side([wolstenby], [bombscombe, extra]);
    const r = resolveLineup(lineup, squad.filter((p) => p.id !== 'Barrow'));
    expect(r.fills[0]).toMatchObject({ why: 'gone', player: bombscombe });
    expect(r.changed).toBe(true);
    expect(r.lineup.starters[7]).toBe(bombscombe.id);
    expect(r.bench).toEqual([wolstenby, extra]);
    expect(r.lineup.bench).toEqual([wolstenby.id, extra.id]);
  });
});
