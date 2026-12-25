import { describe, expect, it } from 'vitest';
import { DEFAULT_AWAY, DEFAULT_HOME, labSheet } from '../../../src/match/lab/sheets';
import { LiveSim } from '../../../src/match/league/live';
import type { TeamSheet } from '../../../src/sim/events';

/** The sheet with or without squad ids: the player's club has them, some sheets don't. */
const withIds = (sheet: TeamSheet, on: boolean): TeamSheet => {
  const men = (list: TeamSheet['roster']) => list?.map(({ id: _id, ...man }, i) => on ? { ...man, id: `${sheet.clubId}-${man.name}-${i}` } : man);
  const roster = men(sheet.roster), bench = men(sheet.bench);
  return { ...sheet, ...(roster ? { roster } : {}), ...(bench ? { bench } : {}) };
};

// Speed, not rules. The JS engine runs the sim fast only while every match, and every player, has the same fields in
// the same order. A field first set partway through a match (or deleted) splits them: in December 2026 ten such
// fields made a headless match take nearly twice as long. Give a new field a value where it is declared.
describe('the sim keeps one object shape', () => {
  it('a match ends with exactly the fields it started with, on the sim and on every player', () => {
    for (let seed = 1; seed <= 4; seed++) {
      const sim = new LiveSim(withIds(labSheet(DEFAULT_HOME, 'stars'), true), withIds(labSheet(DEFAULT_AWAY, 'stars'), false), seed);
      const players = (sim as unknown as { players: object[] }).players;
      const simFields = Object.keys(sim);
      const playerFields = Object.keys(players[0]!);
      for (const p of players) expect(Object.keys(p)).toEqual(playerFields);
      while (!sim.finished) sim.step();
      expect(Object.keys(sim)).toEqual(simFields);
      for (const p of players) expect(Object.keys(p)).toEqual(playerFields);
    }
  }, 60_000); // Whole matches: a busy CI runner takes longer than the default 5 s.
});
