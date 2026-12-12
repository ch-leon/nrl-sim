import { bus } from '../../src/core/events';
import { getSlotSummaries, importSave } from '../../src/core/save';
import { SAVE_VERSION, type GameState } from '../../src/core/state';
import { describe, expect, it } from 'vitest';
import { generateLeagueCareerUIFixtures, runLeagueCareerQA } from '../../src/qa/leagueCareer';

describe('production League career QA', () => {
  it.each(['au', 'uk'] as const)('%s plays and reloads real years one and two before entering year three', async pack => {
    const result = await runLeagueCareerQA({ pack, seed: 573, seasons: 2 });
    expect(result.problems).toEqual([]);
    expect(result.namespace).toBeNull();
    expect(result.initialUnsigned).toBe(12);
    expect(result.seasons.map(s => s.season)).toEqual([1, 2]);
    expect(result.finalSeason).toBe(3);
    expect(result.roundTrips).toBeGreaterThanOrEqual(6);
    expect(result.intervals).toBe(50);
    expect(result.matches).toBeGreaterThan(0);
    expect(result.seasons.every(s => s.receipts > 0 && s.annualSurvivors > 0)).toBe(true);
    expect(result.seasons.every(s => s.leagueId === result.initialLeagueId)).toBe(true);
  }, 180_000);
});

// Synthetic sporting scores only: these assertions do not claim real season wins.
it('creates normal annual UI saves for earned access, staying, moving down and returning after a losing year', async () => {
  const snapshots = new Map<string, GameState>();
  const result = await generateLeagueCareerUIFixtures({ pack: 'au', seed: 573,
    snapshot: (name, state) => { snapshots.set(name, state); } });
  expect(result.problems).toEqual([]);
  expect(result.evidence).toBe('controlled-sporting-results');
  expect(result.finalSeason).toBe(5);
  expect(result.seasons.map(s => s.premiership)).toEqual([true, true, true, false]);
  const beforeFinal = snapshots.get('season-1-before-final')!;
  expect(beforeFinal).toBeDefined();
  expect(beforeFinal.week).toBe(beforeFinal.competitions!.calendar!.slots.length);
  expect(beforeFinal.competitions!.leagueCareer!.phase).toBe('active');
  expect(beforeFinal.history).toHaveLength(0);
  const final = beforeFinal.competitions!.instances.flatMap(i => i.fixtures).find(f => f.slot === beforeFinal.week
    && (f.homeId === beforeFinal.clubId || f.awayId === beforeFinal.clubId));
  expect(final?.status).toBe('scheduled');
  expect(final?.result).toBeUndefined();
  const lost = snapshots.get('season-4-closed')!;
  expect(lost.history[3]).toMatchObject({ wins: 0, losses: 14, premiership: false });
  expect(lost.competitions!.leagueCareer!.access.map(a => a.leagueId)).toContain('au-championship');
  expect(snapshots.get('season-4-accepted')!.capAccount.tier).toBe('championship');
  expect(snapshots.get('season-5-accepted')!.competitions!.leagueCareer!.accepted!.leagueId).toBe('au-championship');
}, 180_000);


// The match hooks, week settlement, receipt validation and save loader are real.
// Controlled scores exercise both branches of the best-of-three.
it('settles and reloads both a sweep and a 2–1 Champions Series on the standard calendar', async () => {
  const snapshots = new Map<string, GameState>();
  const completions: GameState['careerCompletion'][] = [];
  const result = await generateLeagueCareerUIFixtures({
    pack: 'au', seed: 573, seasons: 5, titleRewards: true, snapshot: (name, state) => {
      if (name === 'initial-gate') bus.on('career:completed', result => completions.push(result));
      if (name === 'season-6-accepted') expect(getSlotSummaries()[0]?.careerScore).toBe(9740);
      snapshots.set(name, state);
    },
  });
  expect(result.problems).toEqual([]);
  expect(result.intervals).toBe(125);
  const beforeDecider = snapshots.get('season-5-series-week-3')!;
  const afterDecider = snapshots.get('season-5-series-week-4')!;
  expect(beforeDecider.week).toBe(4);
  expect(afterDecider.week).toBe(5);
  const accepted = snapshots.get('season-6-accepted')!;
  const completion = { season: 4, score: 9740 };
  expect(completions).toEqual([completion]);
  expect(snapshots.get('season-4-series-week-3')?.careerCompletion).toEqual(completion);
  expect(accepted.careerCompletion).toEqual(completion);
  const old = importSave(JSON.stringify({ ...accepted, version: 62, careerCompletion: undefined }));
  expect(old).toMatchObject({ ok: true, state: { version: SAVE_VERSION } });
  expect(old.ok && old.state.careerCompletion).toBeUndefined();
  expect(importSave(JSON.stringify({ ...accepted, careerCompletion: { ...completion, score: 1 } })).ok).toBe(false);
  expect(accepted.history[3]?.league?.championsSeries).toMatchObject({ wins: 2, losses: 0 });
  expect(accepted.history[4]?.league?.championsSeries).toMatchObject({ wins: 2, losses: 1 });
  expect(accepted.competitions?.instances.every(i => i.season >= 5)).toBe(true);
}, 180_000);

it('carries a lost Champions Series into the next season without completing', async () => {
  const snapshots = new Map<string, GameState>();
  const result = await generateLeagueCareerUIFixtures({ pack: 'au', seed: 573, titleRewards: true,
    snapshot: (name, state) => { snapshots.set(name, state); } });
  expect(result.problems).toEqual([]);
  const continued = snapshots.get('season-5-accepted')!;
  expect(continued.history[3].league?.championsSeries).toMatchObject({ wins: 0, losses: 2 });
  expect(continued.careerCompletion).toBeUndefined();
}, 180_000);
