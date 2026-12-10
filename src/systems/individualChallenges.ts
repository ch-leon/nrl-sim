import { derbyBranch, MICK_NAME } from '../data/mickDerby';
import { addBonusEventFatigue } from './weeklyFatigue';
import type { GameState, Player } from '../core/state';
import { CHALLENGE_EDITIONS, CHALLENGE_RULE_VERSION, type ChallengeCall, type ChallengeEditionId } from '../data/individualChallengeRules';
import { challengeEngines, challengeFixture, challengeId, contestCheckpoint, type ChallengeContest, type IndividualChallengeRecord } from '../data/individualChallenges';
import { shownStats } from '../data/player';
import { supportedCampCalendar } from '../data/playerAssignments';
import { applyAssignmentAward } from './assignmentTraining';
import { creditPlayerPrize } from './competitionRewards';
import { grantClubGear } from './gear';
import { advanceChallengeProgress, challengeCalls, challengeEventSeed,
  freezeChallengeActor, initialChallengeProgress, resolveSeededChallengeAction } from './individualChallengeEngine';
import { createChallengePolicy } from './individualChallengePolicy';
import { projectCampDeparture } from './playerAssignments';
import { spendsPointsMyself, levelPointSpendMode } from './training';

export type ChallengeAction = { kind: 'book'; participantId: string } | { kind: 'call'; call: ChallengeCall }
  | { kind: 'set-auto'; enabled: boolean } | { kind: 'keep' | 'start' | 'cancel' | 'withdraw' | 'auto-clash' | 'finish' | 'interrupt' };
export type ChallengeRefusal = {ok:false;reason:string;message:string};
export type ChallengeResult = {ok:true;state:GameState} | ChallengeRefusal;
export const refuseChallenge = (reason:string,message:string): ChallengeRefusal => ({ok:false,reason,message});
const newContestEngine = challengeEngines[CHALLENGE_RULE_VERSION]!;

export const CHALLENGE_GEAR = { showground: 'quietMouthguard', invitational: 'whiteBoots' } as const;

export function currentIndividualChallenge(state: GameState, edition: ChallengeEditionId): IndividualChallengeRecord | null {
  return state.competitions?.individualChallenges?.find(r=>r.editionId===edition && r.clubId===state.clubId && r.season===state.season) ?? null;
}
export function dueIndividualChallenge(state: GameState): IndividualChallengeRecord | null {
  return state.competitions?.individualChallenges?.find(r=>r.clubId===state.clubId && r.season===state.season
    && CHALLENGE_EDITIONS[r.editionId].eventWeek===state.week && ['booked','coaching','ready-for-interval'].includes(r.status)) ?? null;
}
export function challengeQualified(state: GameState): boolean {
  const branch = derbyBranch(state);
  if (branch) return branch.decision === 'send' && currentIndividualChallenge(state,'showground')?.status === 'completed'
    && currentIndividualChallenge(state,'showground')?.participantId === branch.participantId;
  return !!state.competitions?.individualChallenges?.some(r=>r.clubId===state.clubId && r.editionId==='showground' && r.status==='completed' && r.contest?.progress.result==='won');
}
export function challengeHonours(state: GameState, playerId: string): IndividualChallengeRecord[] {
  return state.competitions?.individualChallenges?.filter(r=>r.participantId===playerId && r.status==='completed' && r.award?.honour) ?? [];
}
export function challengeCover(state: GameState, editionId: ChallengeEditionId, participantId: string) {
  const ed = CHALLENGE_EDITIONS[editionId];
  return projectCampDeparture(state,{participantId},ed.eventWeek,undefined,challengeId(state.season,state.clubId,editionId),ed.name);
}

function participantSnapshot(player: Player) {
  // Older player records can contain inert trait metadata. Persist only the
  // published identity and level in a versioned event snapshot.
  return freezeChallengeActor({...player,traits:player.traits.map(({id,level})=>({id,level}))});
}

function eventContext(state: GameState, editionId: ChallengeEditionId) {
  const c = state.competitions;
  if (!c || state.sacked || c.leagueCareer?.phase !== 'active' || !supportedCampCalendar(c,state.pack ?? 'au')) return null;
  const match = challengeFixture(c,state.season,state.clubId,editionId);
  return match?.fixture.status === 'scheduled' ? match : null;
}
// Showground can only be chosen once. Its completion gives a personal invitation
// which can be rebooked during registration if an Invitational booking is cancelled.
export function closedDerbyCamp(state: GameState): string | null {
  const branch = derbyBranch(state);
  if (!branch) return null;
  if (branch.decision === 'keep') return 'Finn was kept for the derby. The camp offer is closed.';
  if (branch.decision === 'expired') return branch.expiredReason ?? 'The camp offer has expired.';
  const camp = currentIndividualChallenge(state,'showground');
  if (camp?.status === 'cancelled' || camp?.status === 'interrupted')
    return (camp.reason ?? 'The camp ended early.') + ' Finn has no personal Invitational entry.';
  return null;
}

function derbyDeadlineProblem(state: GameState): string | null {
  const branch = derbyBranch(state)!;
  if (!eventContext(state,'showground')) return 'The derby fixture is unavailable.';
  return challengeCover(state,'showground',branch.participantId).reason;
}

function derbyDeadline(state: GameState): boolean {
  return derbyBranch(state)?.decision === 'pending' && state.week === CHALLENGE_EDITIONS.showground.bookingEndWeek
    && state.competitions?.leagueCareer?.phase === 'active';
}
export function derbyDecisionDue(state: GameState): boolean {
  return derbyDeadline(state) && !derbyDeadlineProblem(state);
}

/** Remember why an unavailable half missed the deadline on the same verified interval. */
export function expireUnavailableDerbyOffer(before: GameState, next: GameState): GameState {
  if (!derbyDeadline(before)) return next;
  const reason = derbyDeadlineProblem(before);
  if (!reason || !next.roguelite?.mick) return next;
  return {...next,roguelite:{...next.roguelite,mick:{...next.roguelite.mick,decision:'expired',expiredReason:reason}}};
}

export function challengeEntryPreview(state: GameState, editionId: ChallengeEditionId, participantId: string) {
  const edition = CHALLENGE_EDITIONS[editionId];
  const match = eventContext(state,editionId);
  if (!match) return refuseChallenge('closed','This contest needs an active League career and a scheduled club fixture.');
  const branch = derbyBranch(state);
  if (branch && editionId === 'showground' && branch.decision !== 'pending') return refuseChallenge('closed','The derby camp decision is closed.');
  if (branch && participantId !== branch.participantId) return refuseChallenge('ineligible', 'This invitation belongs to ' + MICK_NAME + '.');
  if (branch && edition.requiresFirstTitle && !challengeQualified(state)) return refuseChallenge('locked','Complete the derby camp to earn this invitation.');
  if (edition.requiresFirstTitle && !challengeQualified(state)) return refuseChallenge('locked','Win Break the Line to unlock this invitation.');
  if (state.week < edition.bookingStartWeek || state.week > edition.bookingEndWeek) return refuseChallenge('closed','Registration is closed for this contest.');
  const existing = currentIndividualChallenge(state,editionId);
  if (existing && existing.status!=='cancelled') return refuseChallenge('booked','This edition already has an entry.');
  const projection = challengeCover(state,editionId,participantId);
  if (projection.reason) return refuseChallenge('ineligible',projection.reason);
  const actor = participantSnapshot(state.squad.find(p=>p.id===participantId)!);
  const {fixture,league} = match;
  return {ok:true as const, actor, cover:projection.cover, role:projection.role, fixtureId:fixture.id, instanceId:league.id,
    opponentId:fixture.homeId===state.clubId ? fixture.awayId : fixture.homeId};
}

function replace(state: GameState, record: IndividualChallengeRecord): GameState {
  const c = state.competitions!;
  const records = c.individualChallenges ?? [];
  return {...state,competitions:{...c,individualChallenges:records.some(r=>r.id===record.id)
    ? records.map(r=>r.id===record.id ? record : r) : [...records,record]}};
}

/** Inspect a deliberate command without sampling the seeded contest. */
export function challengeActionProblem(state: GameState, editionId: ChallengeEditionId, action: ChallengeAction): ChallengeRefusal | null {
  if (action.kind === 'keep') {
    const ed = CHALLENGE_EDITIONS.showground;
    return editionId === 'showground' && derbyBranch(state)?.decision === 'pending' && eventContext(state,editionId)
      && state.week >= ed.bookingStartWeek && state.week <= ed.bookingEndWeek ? null : refuseChallenge('closed','The derby camp decision is closed.');
  }
  if (action.kind === 'book') {
    const p = challengeEntryPreview(state,editionId,action.participantId);
    return p.ok ? null : p;
  }
  const r = currentIndividualChallenge(state,editionId);
  if (!r || !eventContext(state,editionId)) return refuseChallenge('closed','This contest is closed.');
  const due = CHALLENGE_EDITIONS[editionId].eventWeek === state.week;
  if (r.status==='booked' && (due ? action.kind==='start' || action.kind==='withdraw' : action.kind==='cancel')) return null;
  if (!due || !r.contest || r.status!=='coaching') return refuseChallenge('closed','This action is unavailable at this checkpoint.');
  const engine = challengeEngines[r.contest.engineVersion];
  if (!engine) return refuseChallenge('unsupported','The saved contest uses an unknown engine.');
  if (engine.status==='retired') return action.kind==='interrupt' ? null : refuseChallenge('retired','Resolve the interrupted contest to return the player.');
  const {autoCoach} = r.contest;
  switch(action.kind) {
    case 'set-auto': if (typeof action.enabled==='boolean' && action.enabled!==autoCoach) return null; break;
    case 'call': {
      const checkpoint = contestCheckpoint(r.contest);
      if (checkpoint && challengeCalls(checkpoint).includes(action.call)) return null;
      break;
    }
    case 'auto-clash': if (autoCoach) return null; break;
    case 'finish': return null;
  }
  return refuseChallenge('closed','Review the current coaching choice.');
}

/** Pure transformation. The command owner verifies this candidate before installing it. */
export function changeChallenge(state: GameState, editionId: ChallengeEditionId, action: ChallengeAction): ChallengeResult {
  const edition = CHALLENGE_EDITIONS[editionId];
  const branch = derbyBranch(state);
  if (action.kind === 'keep') {
    const problem = challengeActionProblem(state,editionId,action);
    if (problem || !branch) return problem ?? refuseChallenge('closed','No derby camp offer.');
    return {ok:true,state:{...state,roguelite:{...state.roguelite!,mick:{...branch,decision:'keep'}}}};
  }
  const old = currentIndividualChallenge(state,editionId);
  const revision = (old?.revision ?? 0)+1;
  const done = (record:IndividualChallengeRecord): ChallengeResult => ({ok:true,state:replace(state,record)});
  if (action.kind==='book') {
    const p = challengeEntryPreview(state,editionId,action.participantId);
    if (!p.ok) return p;
    if (branch && editionId === 'showground') state = {...state,roguelite:{...state.roguelite!,mick:{...branch,decision:'send'}}};
    return done({...(branch && editionId === 'invitational' ? {campInvitation:true as const} : {}),id:challengeId(state.season,state.clubId,editionId),editionId,season:state.season,clubId:state.clubId,
      pack:state.pack ?? 'au',instanceId:p.instanceId,fixtureId:p.fixtureId,opponentId:p.opponentId,revision,bookingRevision:revision,
      participantId:p.actor.id,participantName:p.actor.name,bookedWeek:state.week,status:'booked',reason:null,contest:null,award:null,awardBasis:null});
  }
  const problem = challengeActionProblem(state,editionId,action);
  if (problem) return problem;
  const r = old!;
  if (action.kind==='cancel' || action.kind==='withdraw') return done({...r,status:'cancelled',revision,reason:'Withdrawn by the coach before departure.'});
  if (action.kind==='start') {
    const {reason} = challengeCover(state,editionId,r.participantId);
    if (reason) return done({...r,status:'cancelled',revision,reason});
    const actor = participantSnapshot(state.squad.find(p=>p.id===r.participantId)!);
    const progress = initialChallengeProgress(actor);
    const contest: ChallengeContest = {actor,edition:structuredClone(edition),engineVersion:newContestEngine.version,policyVersion:newContestEngine.policyVersion,
      titleProbability:createChallengePolicy(edition, actor, newContestEngine.policyVersion).evaluate(progress).titleProbability,
      eventSeed:challengeEventSeed(state.competitions!.leagueCareer!.scheduleSeed,r.id),autoCoach:false,clashes:[],commands:[],progress};
    return done({...r,status:'coaching',revision,participantName:actor.name,contest});
  }
  if (action.kind==='interrupt') return done({...r,status:'interrupted',revision,reason:'This contest engine has retired. The player returned without a development award or purse.'});
  const contest = r.contest!;
  const at = contest.progress.clashIndex;
  const commands = [...contest.commands];
  if (action.kind==='set-auto') {
    commands.push({kind:action.kind,at,enabled:action.enabled});
    return done({...r,revision,contest:{...contest,commands,autoCoach:action.enabled}});
  }
  // A saved Auto-coach contest resumes on the first manual pick. Record the
  // switch and the pick together so the old history still verifies on reload.
  const resumeManual = action.kind==='call' && contest.autoCoach;
  if (resumeManual) commands.push({kind:'set-auto',at,enabled:false});
  commands.push({kind:action.kind,at});
  const clashes = [...contest.clashes];
  let progress = contest.progress;
  const engine = challengeEngines[contest.engineVersion]!;
  const policy = action.kind==='call' ? null : createChallengePolicy(contest.edition, contest.actor, engine.policyVersion);
  do {
    const checkpoint = contestCheckpoint({ ...contest, progress, clashes })!;
    const call = action.kind==='call' ? action.call : policy!.choose(progress, checkpoint.opponentEnergy)!.call;
    const clash = resolveSeededChallengeAction(checkpoint, call, contest.eventSeed, engine.version);
    clashes.push(clash);
    progress = advanceChallengeProgress(progress,clash);
  } while (action.kind==='finish' && !progress.result);
  return done({...r,revision:revision+Number(resumeManual),status:progress.result ? 'ready-for-interval' : 'coaching',
    contest:{...contest,autoCoach:contest.autoCoach && !resumeManual,commands,clashes,progress}});
}

/** Called only on the detached completed club interval, after decline and before its final verified save. */
export function settleIndividualChallenge(state: GameState): GameState {
  const r = state.competitions?.individualChallenges?.find(r=>r.clubId===state.clubId && r.season===state.season
    && r.status==='ready-for-interval' && r.contest?.edition.returnWeek===state.week);
  if (!r) return state;
  const participant = state.squad.find(p=>p.id===r.participantId);
  if (!participant) throw Error('The returning challenge participant is missing.');
  const {edition,progress} = r.contest!;
  const won = progress.result==='won';
  const cash = won ? edition.winnerCash : 0;
  const awardBasis = {age:participant.age,clubFocus:state.training.focus,
    xpTraits:participant.traits.filter(t=>t.id==='youngGun'||t.id==='workhorse').map(({id,level})=>({id,level})),
    stats:Object.fromEntries(shownStats(participant.position).map(k=>[k,participant.stats[k]]))};
  const {player,receipt} = applyAssignmentAward(participant,edition.completionXp+(won ? edition.winnerXp : 0),
    {mode:levelPointSpendMode(spendsPointsMyself(state)),clubFocus:awardBasis.clubFocus});
  const credited = cash ? creditPlayerPrize(state,r.season,cash) : state;
  const rewarded = won ? grantClubGear(credited, CHALLENGE_GEAR[r.editionId]) : credited;
  return replace(addBonusEventFatigue({...rewarded,squad:state.squad.map(p=>p.id===player.id ? player : p)}, [player.id]),
    {...r,status:'completed',revision:r.revision+1,awardBasis,award:{cash,honour:won ? edition.honour : null,xp:receipt}});
}
