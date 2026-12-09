// Finite exact Auto coach. All inputs to this module are public at a checkpoint.

import {
  CHALLENGE_CALL_COST, CHALLENGE_OUTCOME_COUNT, DUEL_OUTCOME_COUNT,
  type ChallengeActor, type ChallengeCall, type ChallengeCheckpoint, type ChallengeClash,
  type ChallengeEdition, type ChallengeProgress, type ChallengeScore,
} from '../data/individualChallengeRules';
import {
  advanceChallengeProgress, challengeCalls, challengeCheckpoint, duelRivalCalls, duelRivalEnergy, previewChallengeAction, resolveDuelAction,
} from './individualChallengeEngine';

export const LEGACY_CHALLENGE_POLICY_VERSION = 1;
export const DUEL_CHALLENGE_POLICY_VERSION = 2;
export type ChallengePolicyVersion = typeof LEGACY_CHALLENGE_POLICY_VERSION | typeof DUEL_CHALLENGE_POLICY_VERSION;
const EQUALITY_TOLERANCE = 1e-12;
const SCORES = [0, 1, 2] as const satisfies readonly ChallengeScore[];

export interface ChallengePolicyValue {
  readonly titleProbability: number;
  readonly expectedMargin: number;
}

export interface ChallengePolicyDecision extends ChallengePolicyValue {
  readonly call: ChallengeCall;
}

type Forecast = Pick<ChallengeClash, 'score' | 'playerEnergyAfter' | 'opponentEnergyAfter'> & { count: number };

function isBetter(candidate: ChallengePolicyDecision, best: ChallengePolicyDecision): boolean {
  const probabilityGain = candidate.titleProbability - best.titleProbability;
  if (Math.abs(probabilityGain) > EQUALITY_TOLERANCE) return probabilityGain > 0;
  const marginGain = candidate.expectedMargin - best.expectedMargin;
  if (Math.abs(marginGain) > EQUALITY_TOLERANCE) return marginGain > 0;
  return CHALLENGE_CALL_COST[candidate.call] < CHALLENGE_CALL_COST[best.call];
}

/** Recreate when the edition, rules or frozen actor changes. Reuse within one contest. */
export function createChallengePolicy(
  edition: ChallengeEdition, actor: ChallengeActor, version: ChallengePolicyVersion = LEGACY_CHALLENGE_POLICY_VERSION,
) {
  const duel = version === DUEL_CHALLENGE_POLICY_VERSION;
  const total = duel ? DUEL_OUTCOME_COUNT : CHALLENGE_OUTCOME_COUNT;
  const decisions = new Map<string, ChallengePolicyDecision>();
  const previews = new Map<string, readonly Forecast[]>();

  const preview = (checkpoint: ChallengeCheckpoint, call: ChallengeCall): readonly Forecast[] => {
    const key = `${checkpoint.clashIndex}/${checkpoint.playerEnergy}/${checkpoint.opponentEnergy}/${call}`;
    const cached = previews.get(key);
    if (cached) return cached;
    const forecast: Forecast[] = [];
    if (duel) {
      for (const rivalCall of duelRivalCalls(checkpoint)) {
        const { score, playerEnergyAfter, opponentEnergyAfter } = resolveDuelAction(checkpoint, call, rivalCall);
        forecast.push({ score, playerEnergyAfter, opponentEnergyAfter, count: 1 });
      }
    } else {
      const { counts, playerEnergyAfter, opponentEnergyAfter } = previewChallengeAction(checkpoint, call);
      for (const score of SCORES) {
        if (counts[score]) forecast.push({ score, playerEnergyAfter, opponentEnergyAfter, count: counts[score] });
      }
    }
    previews.set(key, forecast);
    return forecast;
  };

  const evaluate = (progress: ChallengeProgress, rivalEnergy?: number): ChallengePolicyValue => {
    const decision = choose(progress, rivalEnergy);
    return decision ?? {
      titleProbability: Number(progress.result === 'won'),
      expectedMargin: progress.playerScore - progress.crewScore,
    };
  };

  const valueOf = (progress: ChallengeProgress, checkpoint: ChallengeCheckpoint, call: ChallengeCall): ChallengePolicyValue => {
    let titleCount = 0;
    let marginCount = 0;
    for (const outcome of preview(checkpoint, call)) {
      const { count } = outcome;
      const after = advanceChallengeProgress(progress, { ...outcome, role: checkpoint.role, bonus: checkpoint.bonus });
      const next = evaluate(after, duel ? duelRivalEnergy(after, outcome) : undefined);
      titleCount += next.titleProbability * count;
      marginCount += next.expectedMargin * count;
    }
    return { titleProbability: titleCount / total, expectedMargin: marginCount / total };
  };

  const choose = (progress: ChallengeProgress, rivalEnergy?: number): ChallengePolicyDecision | null => {
    if (progress.result !== null) return null;
    const scoreDifference = progress.playerScore - progress.crewScore;
    const knownEnergy = duel ? rivalEnergy : undefined;
    const key = `${progress.clashIndex}/${progress.playerEnergy}/${scoreDifference}/${knownEnergy ?? ''}`;
    const cached = decisions.get(key);
    if (cached) return cached;
    const checkpoint = challengeCheckpoint(edition, actor, progress, knownEnergy);
    if (!checkpoint) return null;

    let best: ChallengePolicyDecision | null = null;
    for (const call of challengeCalls(checkpoint)) {
      const candidate = { call, ...valueOf(progress, checkpoint, call) };
      // Equal candidates keep the first call in the edition's fixed action order.
      if (!best || isBetter(candidate, best)) best = candidate;
    }

    if (best) decisions.set(key, best);
    return best;
  };

  return {
    choose, evaluate,
    evaluateAction(progress: ChallengeProgress, call: ChallengeCall, rivalEnergy?: number): ChallengePolicyValue | null {
      const checkpoint = challengeCheckpoint(edition, actor, progress, duel ? rivalEnergy : undefined);
      return checkpoint && challengeCalls(checkpoint).includes(call) ? valueOf(progress, checkpoint, call) : null;
    },
    metrics: () => ({ valueStates: decisions.size, classifications: previews.size * total }),
  };
}
