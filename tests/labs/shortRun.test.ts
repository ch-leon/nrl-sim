// tests/labs/shortRun.test.ts — the rough short Roguelite run (docs/specs/short-roguelite-run.md):
// how it starts, what a card and a stop do, lives, the grand final and the end.
import { beforeAll, describe, expect, it } from 'vitest';
import type { MatchResult } from '../../src/sim/events';
import { validateCurrent } from '../../src/core/saveValidation';
import { cardFor } from '../../src/data/rogueliteDeck';
import { runMatch } from '../../src/match/league/match';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import {
  chooseStop, dealDecree, finishRunMatch, keepsLeft, leaveCards, newRun, runKickoff, runOffer, RUN_MATCHES, SHORT_RUN,
  sheetRating, startersTired, suitsRun, takeRunCard, type RunKickoff, type RunStep,
} from '../../src/labs/shortRun/rules';

let start: RunStep;
let sample: MatchResult;

function kickoff(step: RunStep): RunKickoff {
  const match = runKickoff(step.state, step.run);
  if (typeof match === 'string') throw new Error(match);
  return match;
}
/** Full time with the score we want; the rest of the result is a real match's. */
function play(step: RunStep, us: number, them: number): RunStep {
  const match = kickoff(step);
  const atHome = match.fixture.homeId === step.state.clubId;
  return finishRunMatch(step.state, step.run, match, { ...sample, homeScore: atHome ? us : them, awayScore: atHome ? them : us });
}
/** On to the next kick-off, resting at the stop and leaving any Decree. */
function onward(step: RunStep): RunStep {
  if (step.run.phase === 'decree') { const dealt = dealDecree(step.state, step.run); step = leaveCards(dealt.state, dealt.run); }
  return step.run.phase === 'stop' ? chooseStop(step.state, step.run, 'ice') : step;
}
const onRoad = (): RunStep => leaveCards(start.state, start.run);

beforeAll(async () => {
  start = newRun(await prepareLeagueCareer({ clubName: 'Short Run XIII', coachName: 'Coach', seed: 41, roguelite: true }), 41);
  const { home, away, live } = kickoff(onRoad());
  sample = runMatch(home, away, { seed: live.seed, ratingSpread: SHORT_RUN.ratingSpread });
});

describe('the start', () => {
  it('has nine different clubs, three lives, no money and five cards that suit a run', () => {
    const { state, run } = start;
    expect(new Set(run.opponents).size).toBe(RUN_MATCHES);
    expect(run).toMatchObject({ phase: 'opening', stop: 0, lives: SHORT_RUN.lives, record: { runs: 1 } });
    expect(state.money).toBe(0);
    expect(keepsLeft(state, run)).toBe(5);
    for (const card of state.cardWeek!.offers[0]!.cards) expect(suitsRun(cardFor(state, card.cardId)!)).toBe(true);
  });
  it('keeps all five opening cards, one at a time, and a card never leaves the club owing money', () => {
    let step = start;
    const seen: number[] = [];
    while (step.run.phase === 'opening') {
      seen.push(keepsLeft(step.state, step.run));
      const face = runOffer(step.state).find(f => !f.refusal);
      const target = face?.targets?.[0] && 'playerId' in face.targets[0] ? face.targets[0].playerId : face?.drillPairs?.[0]?.key;
      const next = face ? takeRunCard(step.state, step.run, face.index, target) : leaveCards(step.state, step.run);
      if (typeof next === 'string') throw new Error(next);
      expect(next.news ?? '').not.toContain('$');
      expect(next.state.money).toBe(0);
      step = next;
    }
    expect(seen).toEqual([5, 4, 3, 2, 1]);
    expect(step.run.phase).toBe('road');
  });
  it('is a save the game accepts back', () => {
    expect(validateCurrent(JSON.parse(JSON.stringify(start.state)) as Record<string, unknown>)).toMatchObject({ ok: true });
  });
});

describe('a match', () => {
  it('plays with the run’s own strength rule against a side set to this match’s strength', () => {
    const match = kickoff(onRoad());
    expect(match.live.ratingSpread).toBe(SHORT_RUN.ratingSpread);
    const them = match.fixture.homeId === start.state.clubId ? match.away : match.home;
    expect(sheetRating(them)).toBeCloseTo(SHORT_RUN.opponents[0], 0);
  });
  it('picks a parked match up with the same seed', () => {
    const road = onRoad();
    const { seed } = kickoff(road).live;
    const parked = { ...road, run: { ...road.run, match: { seed, tick: 900, calls: [], plans: [] } } };
    expect(kickoff(parked).live).toMatchObject({ seed, resumeAt: 900 });
  });
});

describe('lives and stops', () => {
  it('a win or a draw costs nothing and a loss costs a life; all three move on', () => {
    for (const [us, them, lives] of [[20, 10, 3], [12, 12, 3], [6, 18, 2]] as const) {
      const { run } = play(onRoad(), us, them);
      expect(run).toMatchObject({ lives, stop: 1, phase: 'stop' });
      expect(run.match).toBeUndefined();
    }
  });
  it('the third loss ends it', () => {
    let step = onRoad();
    for (let i = 0; i < 3; i++) step = onward(play(step, 0, 10));
    expect(step.run).toMatchObject({ phase: 'over', lives: 0 });
    expect(step.run.won).toBeFalsy();
  });
  it('ice baths take 30 off, card night keeps two and trial day signs one better player', () => {
    const stop = play(onward(play(onRoad(), 10, 0)), 10, 0);
    const ice = chooseStop(stop.state, stop.run, 'ice');
    expect(startersTired(ice.state)).toBeLessThan(startersTired(stop.state));
    const night = chooseStop(stop.state, stop.run, 'cards');
    expect(runOffer(night.state)).toHaveLength(SHORT_RUN.cardNight.show);
    expect(keepsLeft(night.state, night.run)).toBe(2);
    const trial = chooseStop(stop.state, stop.run, 'trial');
    expect(keepsLeft(trial.state, trial.run)).toBe(1);
    for (const face of runOffer(trial.state)) {
      const def = cardFor(trial.state, face.cardId)!;
      expect(def.kind).toBe('player');
      expect(def.tier).not.toBe('common');
    }
  });
});

describe('the finals', () => {
  it('a leg final won offers up to three Decrees, none of them idle in a run', () => {
    let step = onRoad();
    for (let i = 0; i < 3; i++) step = i < 2 ? onward(play(step, 10, 0)) : play(step, 10, 0);
    expect(step.run.phase).toBe('decree');
    const faces = runOffer(dealDecree(step.state, step.run).state);
    expect(faces.length).toBeGreaterThan(0);
    expect(faces.length).toBeLessThanOrEqual(SHORT_RUN.decrees);
    for (const face of faces) expect(['tightShip', 'youthFirst', 'freshLegs']).not.toContain(face.cardId);
  });
  it('the grand final is replayed while a life is left, as a new match, and winning it wins the run', () => {
    let step = onRoad();
    while (step.run.stop < RUN_MATCHES - 1) step = onward(play(step, 10, 0));
    const first = kickoff(step).live.seed;
    step = onward(play(step, 0, 10));
    expect(step.run).toMatchObject({ stop: RUN_MATCHES - 1, lives: 2, phase: 'road' });
    expect(kickoff(step).live.seed).not.toBe(first);
    step = play(step, 14, 10);
    expect(step.run).toMatchObject({ phase: 'over', won: true, record: { runs: 1, best: 9, titles: 1 } });
  });
});
