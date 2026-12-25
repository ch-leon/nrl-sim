// Rivals bring set plays by difficulty (#1821): against the player's club only, never to another rival.
import { beforeEach, describe, expect, it } from 'vitest';
import { createNewGame, getState, setState, type GameState } from '../../src/core/state';
import type { Difficulty } from '../../src/config';
import { PLAYS_BY_ID } from '../../src/data/plays';
import { STYLE_FAMILY } from '../../src/match/league/plays';
import { initLeague } from '../../src/systems/fixtures';
import { playerRivalContext, rivalJobs, rivalSheet } from '../../src/systems/rivalRound';
import { rivalMatchSheet } from '../../src/systems/matchday';
import { makeRng } from '../../src/utils/rng';

const on = (difficulty: Difficulty): GameState => {
  setState({ settings: { ...getState().settings, difficulty } });
  return getState();
};
const rivals = (s: GameState) => s.league.clubs.filter((c) => c.id !== s.clubId);

beforeEach(() => {
  createNewGame('Rival plays', 5);
  initLeague(getState());
});

describe('rivals run set plays by difficulty (#1821)', () => {
  it('brings none on Easy, one on Normal and up to three on Hard, from the family of the style', () => {
    for (const [difficulty, most] of [['easy', 0], ['normal', 1], ['hard', 3]] as const) {
      const s = on(difficulty);
      const context = playerRivalContext(s);
      for (const club of rivals(s)) {
        const sheet = rivalMatchSheet(club, context);
        const plays = sheet.plays ?? [];
        // Kicking and razzle have two plays each.
        const family = STYLE_FAMILY[sheet.tactics!.attack];
        expect(plays.length).toBe(Math.min(most, family === 'kicking' || family === 'razzle' ? 2 : 3));
        for (const id of plays) expect(PLAYS_BY_ID[id].family).toBe(family);
        expect(rivalSheet(club, playerRivalContext(s)).plays).toEqual(sheet.plays);
      }
    }
  });

  it('leaves a match between two rivals without any', () => {
    const jobs = rivalJobs(on('hard'), makeRng(1), getState().clubId);
    expect(jobs.length).toBeGreaterThan(0);
    for (const job of jobs) for (const sheet of [job.home, job.away]) expect(sheet).not.toHaveProperty('plays');
  });

  it('gives none in Card Week and Roguelite careers', () => {
    const s = on('hard');
    const context = playerRivalContext({ ...s, cardWeek: {} as NonNullable<GameState['cardWeek']> }, []);
    for (const club of rivals(s)) expect(rivalSheet(club, context)).not.toHaveProperty('plays');
  });
});
