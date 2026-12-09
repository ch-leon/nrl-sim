import { expect, it } from 'vitest';
import {
  ATTACK_CALLS, CHALLENGE_EDITIONS, DEFENCE_CALLS, DUEL_CHALLENGE_RULE_VERSION, type ChallengeActor,
  type ChallengeCall, type ChallengeCheckpoint, type ChallengeClash, type ChallengeProgress,
} from '../../src/data/individualChallengeRules';
import {
  advanceChallengeProgress, challengeCalls, challengeCheckpoint, duelRivalCalls, duelRivalEnergy, initialChallengeProgress,
  lockedRivalCall, replayChallenge, resolveDuelAction, resolveSeededChallengeAction,
} from '../../src/systems/individualChallengeEngine';
import { createChallengePolicy, DUEL_CHALLENGE_POLICY_VERSION } from '../../src/systems/individualChallengePolicy';

const edition = CHALLENGE_EDITIONS.showground;
const player: ChallengeActor = { id: 'entrant', name: 'Entrant', traits: [],
  ratings: { strength: 50, speed: 50, stamina: 50, footyIQ: 50 } };
const starting = initialChallengeProgress(player);

it('resolves all nine matchups from the carrier’s side even when the NPC carries', () => {
  const expected = [[null, 2, 0], [2, 0, null], [0, null, 2]];
  for (const [row, attack] of ATTACK_CALLS.entries()) {
    for (const [col, defence] of DEFENCE_CALLS.entries()) {
      const score = expected[row]![col];
      for (const clashIndex of [0, 1]) {
        const cp = challengeCheckpoint(edition, player, { ...starting, clashIndex })!;
        const clash = cp.role === 'carry' ? resolveDuelAction(cp, attack, defence) : resolveDuelAction(cp, defence, attack);
        expect(clash.reasons[0]).toEqual({ kind: 'read', edge: score === null ? 'even' : score === 2 ? 'carry' : 'defend' });
        if (score !== null) expect(clash.score).toBe(score);
        expect(clash.attackerId).toBe(cp.role === 'carry' ? player.id : cp.opponent.id);
      }
    }
  }
});

it('uses ratings and fatigue on even calls and lets a winning read beat a much stronger athlete', () => {
  const cp = challengeCheckpoint(edition, player, starting)!;
  const even = { ...cp, opponent: { ...cp.opponent, ratings: player.ratings } };
  expect(resolveDuelAction(even, 'power', 'shoot')).toMatchObject({ score: 1, j: 0, margin10: 0 });
  expect(resolveDuelAction({ ...even, playerEnergy: 0 }, 'power', 'shoot')).toMatchObject({ score: 0, margin10: -150 });
  expect(resolveDuelAction({ ...even, opponentEnergy: 0 }, 'power', 'shoot')).toMatchObject({ score: 2, margin10: 150 });
  expect(resolveDuelAction({ ...even, playerEnergy: 0 }, 'angle', 'shoot').score).toBe(2);
  expect(resolveDuelAction({ ...even, opponentEnergy: 0 }, 'power', 'wrap').score).toBe(0);
});

it('mixes Gaz’s favourite defence with both alternatives across career seeds', () => {
  const cp = challengeCheckpoint(edition, player, starting)!;
  const counts = { shoot: 0, track: 0, wrap: 0 } as Record<ChallengeCall, number>;
  const sample = 4096;
  for (let seed = 0; seed < sample; seed++) counts[lockedRivalCall(cp, seed)]++;
  expect(counts.wrap / sample).toBeCloseTo(.5, 1);
  expect(counts.shoot / sample).toBeCloseTo(.25, 1);
  expect(counts.track / sample).toBeCloseTo(.25, 1);
});

it('locks rival calls by index, charges the revealed calls and verifies the bonus after a reload', () => {
  const seed = 710;
  const clashes: ChallengeClash[] = [];
  let progress = starting;
  while (!progress.result) {
    const prior = clashes[clashes.length - 1];
    const cp = challengeCheckpoint(edition, player, progress, duelRivalEnergy(progress, prior))!;
    const rival = lockedRivalCall(cp, seed);
    const wanted = cp.bonus ? 2 : 0;
    const options = challengeCalls(cp).map(call => resolveSeededChallengeAction(cp, call, seed, DUEL_CHALLENGE_RULE_VERSION));
    expect(options.map(option => option.opponentCall)).toEqual([rival, rival, rival]);
    if (cp.role === 'defend' || cp.bonus) expect(cp.opponentEnergy).toBe(prior!.opponentEnergyAfter);
    const clash = options.find(option => option.score === wanted)!;
    clashes.push(clash);
    progress = advanceChallengeProgress(progress, clash);
  }
  expect(progress).toMatchObject({ clashIndex: 7, playerScore: 0, crewScore: 0, result: 'won' });
  const saved = JSON.parse(JSON.stringify(clashes));
  expect(replayChallenge(edition, player, seed, saved, DUEL_CHALLENGE_RULE_VERSION)).toEqual(progress);
  saved[0].opponentCall = DEFENCE_CALLS.find(call => call !== saved[0].opponentCall);
  expect(replayChallenge(edition, player, seed, saved, DUEL_CHALLENGE_RULE_VERSION)).toBeNull();
});

it('forecasts each call from public tendencies and the revealed rival energy', () => {
  const policy = createChallengePolicy(edition, player, DUEL_CHALLENGE_POLICY_VERSION);
  const bonus: ChallengeProgress = { clashIndex: 6, playerEnergy: 30, playerScore: 3, crewScore: 3, result: null };
  const expected = (cp: ChallengeCheckpoint, call: ChallengeCall) => DEFENCE_CALLS.reduce((chance, rival) =>
    chance + (rival === cp.opponent.defence ? .5 : .25) * Number(resolveDuelAction(cp, call, rival).score === 2), 0);
  for (const energy of [0, 30]) {
    const cp = challengeCheckpoint(edition, player, bonus, energy)!;
    expect(duelRivalCalls(cp)).toEqual(['shoot', 'shoot', 'track', 'wrap']);
    for (const call of ATTACK_CALLS) expect(policy.evaluateAction(bonus, call, energy)?.titleProbability).toBe(expected(cp, call));
    expect(policy.evaluate(bonus, energy).titleProbability).toBe(Math.max(...ATTACK_CALLS.map(call => expected(cp, call))));
  }
});
