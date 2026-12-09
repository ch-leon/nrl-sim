// One annual edition has one durable record. Rebooking replaces a pre-departure cancellation.
import type { ChallengeActor, ChallengeClash, ChallengeEdition, ChallengeEditionId, ChallengeProgress, ChallengeRuleVersion } from './individualChallengeRules';
import { CHALLENGE_EDITIONS, DUEL_CHALLENGE_RULE_VERSION, LEGACY_CHALLENGE_RULE_VERSION } from './individualChallengeRules';
import type { CompetitionCareerState } from './competition';
import type { CampAwardBasis } from './playerAssignments';
import type { CampAwardReceipt } from '../systems/assignmentTraining';
import { challengeCheckpoint, duelRivalEnergy, replayChallenge } from '../systems/individualChallengeEngine';
import { DUEL_CHALLENGE_POLICY_VERSION, LEGACY_CHALLENGE_POLICY_VERSION, type ChallengePolicyVersion } from '../systems/individualChallengePolicy';

export type ChallengeCommandStamp = { kind: 'set-auto'; at: number; enabled: boolean }
  | { kind: 'call' | 'auto-clash' | 'finish'; at: number };
export interface ChallengeContest {
  actor: ChallengeActor;
  edition: ChallengeEdition;
  engineVersion: number;
  policyVersion: number;
  eventSeed: number;
  titleProbability: number;
  autoCoach: boolean;
  clashes: ChallengeClash[];
  commands: ChallengeCommandStamp[];
  progress: ChallengeProgress;
}
export interface IndividualChallengeRecord {
  id: string;
  editionId: ChallengeEditionId;
  season: number;
  clubId: string;
  pack: string;
  instanceId: string;
  fixtureId: string;
  opponentId: string;
  revision: number;
  bookingRevision: number;
  status: 'booked' | 'coaching' | 'ready-for-interval' | 'completed' | 'cancelled' | 'interrupted';
  /** A personal invitation earned through the preset's completed camp. */
  campInvitation?: true;
  participantId: string;
  participantName: string;
  bookedWeek: number;
  reason: string | null;
  contest: ChallengeContest | null;
  awardBasis: CampAwardBasis | null;
  award: { xp: CampAwardReceipt; cash: number; honour: string | null } | null;
}

export const challengeId = (season: number, clubId: string, edition: ChallengeEditionId) => `break-the-line:${edition}:s${season}:${clubId}`;
export const challengeRound = (edition: ChallengeEditionId) => edition === 'showground' ? 2 : 7;

/** Keep a version's replay proof even when later builds retire its coaching commands. */
export interface ChallengeEngineVersion {
  readonly version: ChallengeRuleVersion;
  readonly policyVersion: ChallengePolicyVersion;
  readonly status: 'active' | 'retired';
  readonly editions: typeof CHALLENGE_EDITIONS;
  readonly replay: typeof replayChallenge;
}
export const challengeEngines: Readonly<Record<number, ChallengeEngineVersion>> = {
  [LEGACY_CHALLENGE_RULE_VERSION]: {
    version: LEGACY_CHALLENGE_RULE_VERSION, policyVersion: LEGACY_CHALLENGE_POLICY_VERSION,
    status: 'active', editions: CHALLENGE_EDITIONS, replay: replayChallenge,
  },
  [DUEL_CHALLENGE_RULE_VERSION]: {
    version: DUEL_CHALLENGE_RULE_VERSION, policyVersion: DUEL_CHALLENGE_POLICY_VERSION,
    status: 'active', editions: CHALLENGE_EDITIONS,
    replay: (edition, actor, seed, clashes) => replayChallenge(edition, actor, seed, clashes, DUEL_CHALLENGE_RULE_VERSION),
  },
};

/** The next public decision can use energy from the clash already revealed. */
export function contestCheckpoint(contest: ChallengeContest) {
  const { edition, actor, progress, engineVersion, clashes } = contest;
  const energy = engineVersion === DUEL_CHALLENGE_RULE_VERSION ? duelRivalEnergy(progress, clashes[progress.clashIndex - 1]) : undefined;
  return challengeCheckpoint(edition, actor, progress, energy);
}

export function challengeFixture(c: CompetitionCareerState, season: number, clubId: string, edition: ChallengeEditionId) {
  const league = c.instances.find(i => i.season === season && i.definition.format.kind === 'league' && i.entrantIds.includes(clubId));
  const fixture = league?.fixtures.find(f => f.stageId === league.definition.stages[0]?.id && f.round === challengeRound(edition)
    && f.slot === CHALLENGE_EDITIONS[edition].eventWeek && (f.homeId === clubId || f.awayId === clubId));
  return league && fixture ? {league,fixture} : null;
}
