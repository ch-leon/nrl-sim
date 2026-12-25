// What a cup tie, final, mission or mini mission just paid, or what the club missed, and why.
// Reads saved receipts only: no DOM, nothing granted, nothing saved.
// ui/rewardMoment.ts draws it.
import type { Fixture, GameState, MissionReceipt } from '../core/state';
import { competitionRewardPromiseId, type CompetitionRewardRecord } from '../data/competitionRewards';
import type { CompetitionFixture, CompetitionInstance } from '../data/competition';
import type { ClubCurrency } from '../data/facility';
import { gearDef, type GearId, type GearSource } from '../data/gear';
import { leagueTitlePrize } from '../data/leagueCareer';
import { MINI_MISSIONS, type MiniMissionResult } from '../data/miniMissions';
import { MISSIONS } from '../data/missions';
import { CAMP_RULES } from '../data/playerAssignmentRules';
import { SPONSORS } from '../data/sponsors';
import { traitLabel } from '../data/traits';
import { fmtMoney } from '../utils/money';
import { clubLoopOn, milestonesNewlyReached } from './clubLoop';
import { CHALLENGE_GEAR } from './individualChallenges';
import { fixtureMatchBase } from './matchIncome';
import { curfewLabels } from './miniMissions/curfew';
import { miniMissionReason } from './miniMissions/progress';
import { TWIN_BOOST, twinBond } from './miniMissions/twinBond';
import { programmeReward } from './miniMissions/television';
import { missionGearBrought, missionReturnText } from './missions';
import { isOpenCupInstance } from './openCup';
import { currentSkillsCamp } from './playerAssignments';
import { sponsorSigned } from './sponsors';
import { bidLeavingWhy, refusedBid } from './starBid';
import { fmtSupporters, supporterDelta } from './supporters';
import { xpText } from './training';

export type RewardArt = { kind: 'cash' | 'supporters' | 'trophy' | 'sponsor' | 'player' | 'skill' }
  | { kind: 'currency'; currency: ClubCurrency } | { kind: 'gear'; id: GearId };
export interface RewardPrize { art: RewardArt; value: string; label: string }
export interface RewardMoment {
  id: string;
  outcome: 'won' | 'missed';
  /** What it came from: "Open Cup · Quarter-final". */
  kicker: string;
  title: string;
  why: string;
  /** Won, or missed out on, by `outcome`. */
  prizes: RewardPrize[];
  /** What happens now. */
  next?: string;
  /** The title itself, for the trophy artwork. */
  trophy?: true;
  go?: { label: string; screen: string };
}

const cashPrize = (amount: number, label = 'cash'): RewardPrize => ({ art: { kind: 'cash' }, value: fmtMoney(amount), label });
const supporterPrize = (amount: number): RewardPrize => ({ art: { kind: 'supporters' }, value: `+${fmtSupporters(amount)}`, label: 'supporters' });
const gearPrize = (id: GearId): RewardPrize => ({ art: { kind: 'gear', id }, value: gearDef(id).name, label: 'in the kit bag' });

/** "Final", "Semi-final", "Quarter-final", then "Round 2" for the rounds before them. */
export function cupRoundName(round: number, rounds: number): string {
  return ['Final', 'Semi-final', 'Quarter-final'][rounds - round] ?? `Round ${round}`;
}
const inSentence = (name: string): string => name.startsWith('Round') ? name : `the ${name.toLowerCase()}`;

function clubTie(state: GameState, instance: CompetitionInstance | undefined, fixture: CompetitionFixture | undefined): boolean {
  return !!instance && !!fixture && isOpenCupInstance(instance) && [fixture.homeId, fixture.awayId].includes(state.clubId);
}

/** The club's own settled Open Cup tie: through, champions or out. Undefined for any other fixture. */
export function cupMoment(state: GameState, competitionId: string | undefined, fixtureId: string | undefined): RewardMoment | undefined {
  const instance = state.competitions?.instances.find(i => i.id === competitionId);
  const fixture = instance?.fixtures.find(f => f.id === fixtureId);
  const result = fixture?.result;
  if (!instance || !fixture || !result?.winnerId || fixture.status !== 'completed' || !clubTie(state, instance, fixture)) return;
  const stage = instance.definition.stages[0]!;
  const round = cupRoundName(fixture.round, stage.rounds);
  const final = fixture.round === stage.rounds;
  const won = result.winnerId === state.clubId;
  const home = fixture.homeId === state.clubId;
  const rivalId = home ? fixture.awayId : fixture.homeId;
  const rival = state.league.clubs.find(c => c.id === rivalId)?.name ?? rivalId;
  const margin = Math.abs(result.homeScore - result.awayScore);
  const by = margin ? ` by ${margin}` : ' on the tie-breaker';
  const forfeit = result.decider === 'forfeit';
  const base = { id: fixture.id, kicker: `Open Cup · ${round}` };
  const record = state.competitionRewards.find(r => r.id === competitionRewardPromiseId(instance.season, instance.id, fixture.id));

  if (won) {
    const date = stage.slotIds?.[fixture.round];
    return { ...base, outcome: 'won', ...(final ? { trophy: true as const } : {}),
      title: final ? 'Open Cup champions!' : `Through to ${inSentence(cupRoundName(fixture.round + 1, stage.rounds))}`,
      why: forfeit ? `${rival} forfeited. A walkover pays no prize.` : `You beat ${rival}${by}.`,
      prizes: forfeit ? [] : [...wonPrizes(state, record), ...cupGear(state, fixture.slot, final)],
      ...(final ? {} : { next: `${date ? `Next tie in Week ${date}. ` : ''}Still a knockout: lose once and you’re out.` }) };
  }
  const banked = state.competitionRewards.filter(r => r.instanceId === instance.id).reduce((sum, r) => sum + receiptCash(state, r), 0);
  return { ...base, outcome: 'missed',
    title: final ? 'Runners-up in the Open Cup' : 'Out of the Open Cup',
    why: forfeit ? 'The tie went down as a forfeit. It’s a knockout, so that’s your cup run done.'
      : `You lost to ${rival}${by}. It’s a knockout: lose once and you’re out.`,
    prizes: [...offeredPrizes(record), ...(record ? [{ art: { kind: 'trophy' as const }, value: 'Open Cup', label: 'trophy' }] : [])],
    next: `${banked ? `You keep the ${fmtMoney(banked)} won on the way. ` : ''}Another crack next season.` };
}

function receiptCash(state: GameState, record: CompetitionRewardRecord): number {
  return record.status !== 'settled' ? 0
    : record.receipts.reduce((sum, r) => sum + (r.kind === 'cash' && r.clubId === state.clubId ? r.delta : 0), 0);
}

function wonPrizes(state: GameState, record: CompetitionRewardRecord | undefined): RewardPrize[] {
  if (record?.status !== 'settled') return [];
  const mine = record.receipts.filter(r => r.clubId === state.clubId);
  const cash = receiptCash(state, record);
  const fans = supporterDelta(mine.reduce((sum, r) => sum + (r.kind === 'reputation' ? r.delta : 0), 0));
  return [...(cash ? [cashPrize(cash, 'cup prize')] : []), ...(fans > 0 ? [supporterPrize(fans)] : []),
    ...mine.flatMap(r => r.kind === 'honour' ? [{ art: { kind: 'trophy' as const }, value: r.title, label: 'trophy' }] : [])];
}

function offeredPrizes(record: CompetitionRewardRecord | undefined): RewardPrize[] {
  if (!record) return [];
  const cash = record.policies.reduce((sum, p) => sum + (p.cash ?? 0), 0);
  const fans = supporterDelta(record.policies.reduce((sum, { policy }) => sum + (policy.kind === 'reputation' ? policy.amount : 0), 0));
  return [...(cash ? [cashPrize(cash, 'cup prize')] : []), ...(fans > 0 ? [supporterPrize(fans)] : [])];
}

/** The gear this very tie put in the kit bag: stamped with the slots finished before it. */
function cupGear(state: GameState, slot: number | undefined, final: boolean): RewardPrize[] {
  const ids: GearId[] = final ? ['nogginBucket', 'goFasters'] : ['nogginBucket'];
  return ids.filter(id => state.clubLoop.gear.owned.some(o => o.gearId === id && o.season === state.season && o.elapsedIntervals + 1 === slot))
    .map(gearPrize);
}

/** What the coming cup tie is worth, before it is played. Undefined for any other match. */
export function cupStakes(state: GameState, bridge: Fixture | undefined): { cash: number; line: string } | undefined {
  const instance = state.competitions?.instances.find(i => i.id === bridge?.competitionId);
  const fixture = instance?.fixtures.find(f => f.id === bridge?.id);
  if (!bridge || !instance || !fixture || !clubTie(state, instance, fixture)) return;
  const base = fixtureMatchBase(state, bridge, fixture.neutral);
  const cash = instance.definition.rewards.reduce((sum, p) =>
    sum + (p.kind === 'cash' && p.round === fixture.round && 'execution' in p ? base * p.matchBaseMultiplier : 0), 0);
  const final = fixture.round === instance.definition.stages[0]!.rounds;
  const prize = [cash ? fmtMoney(cash) : '', final ? 'the trophy' : ''].filter(Boolean).join(' and ');
  return { cash, line: `${prize ? `Win for ${prize}. ` : ''}Lose and you’re out.` };
}

/** The title and cash still on offer to a club knocked out of its league finals. */
export function missedTitlePrizes(state: GameState, competitionId: string | undefined): RewardPrize[] {
  const world = state.competitions?.world;
  const league = world?.divisions.find(d => d.instanceId === competitionId);
  if (!world || !league) return [];
  const prior = state.history.flatMap(h => h.season < state.season && h.premiership && h.league ? [h.league.leagueId] : []);
  const cash = leagueTitlePrize(world, prior, league.id)?.amount;
  return [...(cash ? [cashPrize(cash, 'title prize')] : []), { art: { kind: 'trophy' }, value: league.name, label: 'title' }];
}

function missionMoment(state: GameState, receipt: MissionReceipt): RewardMoment | undefined {
  const reward = receipt.reward;
  if (receipt.calledHome || !reward) return;
  const name = MISSIONS[receipt.missionId].name;
  const gear = missionGearBrought(state, receipt);
  const moment = (prizes: RewardPrize[], go?: RewardMoment['go']): RewardMoment => ({
    id: `mission:${receipt.season}:${receipt.leftAt}:${receipt.missionId}`, outcome: 'won', kicker: `Mission · ${name}`,
    title: 'Mission complete!', why: missionReturnText(receipt, state).slice(name.length + 2), prizes, ...(go ? { go } : {}) });
  switch (reward.kind) {
    case 'cash': return moment([cashPrize(reward.amount)]);
    case 'supporters': return moment([supporterPrize(reward.amount), ...(gear ? [gearPrize(gear)] : [])],
      gear ? { label: 'Open Kit bag', screen: 'kitbag' } : undefined);
    case 'gear': return moment([gearPrize(reward.gearId)], { label: 'Open Kit bag', screen: 'kitbag' });
    case 'recruit': return moment([{ art: { kind: 'player' }, value: reward.playerName, label: 'on the Recruit list' }],
      { label: 'Open Recruit', screen: 'recruit' });
    case 'sponsorProgress': {
      const signed = sponsorSigned(state, reward.sponsorId);
      if (reward.steps < 1 && !signed) return { ...moment([]), title: 'Back from lunch' };
      return moment([{ art: { kind: 'sponsor' }, value: SPONSORS[reward.sponsorId].name,
        label: signed ? 'signed' : `${reward.steps} step${reward.steps === 1 ? '' : 's'} closer` }]);
    }
  }
}

/** "$5,000 · +180 supporters" as tiles. The supporters drop off when the club is at the limit. */
function programmePrizes(text: string): RewardPrize[] {
  const [cash, supporters] = text.split(' · ');
  const count = /^(\+[\d,]+) supporters$/.exec(supporters ?? '')?.[1];
  return [{ art: { kind: 'cash' }, value: cash!, label: 'programme fee' },
    ...(count ? [{ art: { kind: 'supporters' }, value: count, label: 'supporters' } as const] : [])];
}

/** The prize a mini mission was for, in a tile's few words. The promise missions have none. */
function miniPrize(terms: MiniMissionResult['terms']): RewardPrize[] {
  const tile = (value: string, label: string): RewardPrize[] => [{ art: { kind: 'skill' }, value, label }];
  switch (terms.kind) {
    case 'veteranMentor': return tile(traitLabel({ id: terms.skill, level: 1 }), `for ${terms.people[1].name}`);
    case 'specialistCoach': return tile('Workhorse and Stamina', `for ${terms.people[0].name}`);
    case 'rivalUnsettled': return tile('Prop', `new position for ${terms.people[0].name}`);
    case 'twinTrial': return tile(`+${TWIN_BOOST} each`, 'when both twins start');
    case 'unhappyTalk': return tile('Ability and potential', `up for good for ${terms.people[0].name}`);
    case 'missedCurfew': return tile(curfewLabels(terms).to, `if you swap ${curfewLabels(terms).from}`);
    default: return [];
  }
}

/** A finished run can still teach nothing, such as when the player has left. Only a saved grant counts. */
function miniGranted(state: GameState, run: MiniMissionResult): boolean {
  const { lessons, conditioning, discoveries } = state.miniMissions;
  const mine = (record: { runKey: string } | undefined): boolean => record?.runKey === run.terms.runKey;
  return !!lessons?.some(mine) || !!conditioning?.some(mine) || !!discoveries?.some(mine)
    || state.squad.some(p => mine(p.learnedProp)) || run.curfew?.decision === 'pending'
    || twinBond(state)?.[1].id === run.terms.people[1]?.id;
}

function miniMoment(after: GameState, run: MiniMissionResult): RewardMoment {
  const { title } = MINI_MISSIONS[run.terms.kind];
  const complete = run.phase === 'complete';
  // The documentary saves what it paid in its reason; a missed one names what was on offer.
  const [aired, ...paid] = run.reason.split(' · ');
  const programme = run.terms.kind === 'tvFeature'
    ? programmePrizes(complete ? paid.join(' · ') : programmeReward(after.reputation).text) : undefined;
  return { id: `mini:${run.terms.runKey}`, outcome: complete ? 'won' : 'missed', kicker: `Goal · ${title}`,
    title: complete ? 'Goal reached!' : 'Goal missed', why: programme && complete ? `${aired}.` : miniMissionReason(run.reason),
    prizes: programme ?? (!complete || miniGranted(after, run) ? miniPrize(run.terms) : []) };
}

/** Gear whose own card already shows it: a cup tie's, a mission's, a contest's or the minor premiership's. */
const GEAR_SHOWN_ELSEWHERE: readonly GearSource[] = ['openCupTie', 'openCupTitle', 'showAndTell', 'kevSession', 'breakTheLine', 'micksInvitational', 'minorPremiership'];

function gearWhy(source: GearSource): string {
  switch (source) {
    case 'longInjury': return 'One of your players is out for three weeks or more, so Mick dug this out of the shed.';
    case 'leagueTitle': return 'You won the League title. Mick reckons you’ve earned it.';
    case 'sportsStoreSponsor': return `${SPONSORS.studsAndDuds.name} signed, and this came with them.`;
    case 'physioClinicSponsor': return `${SPONSORS.crackinBacks.name} signed, and this came with them.`;
    default: return 'Mick put it in the kit bag.';
  }
}

function gearMoments(before: GameState, after: GameState): RewardMoment[] {
  const had = before.clubLoop.gear.owned;
  return after.clubLoop.gear.owned.filter(o => !had.some(old => old.gearId === o.gearId) && !GEAR_SHOWN_ELSEWHERE.includes(o.source))
    .map(({ gearId, source }) => ({ id: `gear:${gearId}`, outcome: 'won', kicker: 'Kit bag', title: 'New gear!', why: gearWhy(source),
      prizes: [gearPrize(gearId)], next: gearDef(gearId).effect, go: { label: 'Open Kit bag', screen: 'kitbag' } }));
}

function milestoneMoments(before: GameState, after: GameState): RewardMoment[] {
  return milestonesNewlyReached(before, after).map(m => ({ id: `milestone:${m.id}`, outcome: 'won', kicker: `${fmtSupporters(m.supporters)} supporters`,
    title: m.name, why: `The club reached ${fmtSupporters(m.supporters)} supporters, so the supporters’ club passed the hat.`,
    prizes: [{ art: { kind: 'currency', currency: 'snags' }, value: `+${m.giftSnags}`, label: 'Snags' }] }));
}

const xpPrize = (xp: number, name: string): RewardPrize => ({ art: { kind: 'skill' }, value: `+${xpText(xp)} XP`, label: `for ${name}` });

/** The Skills Camp came back, or never left because the player couldn't go. */
function campMoments(before: GameState, after: GameState): RewardMoment[] {
  const was = currentSkillsCamp(before), now = currentSkillsCamp(after);
  const name = now?.booking?.participantName ?? was?.booking?.participantName;
  if (!now || !name || !was || was.status === now.status) return [];
  const base = { id: now.id, kicker: CAMP_RULES.title };
  if (now.status === 'completed' && now.award) {
    const { effectiveXp, newPoints } = now.award;
    return [{ ...base, outcome: 'won', title: 'Back from camp!', why: `${name} finished the camp.`, prizes: [xpPrize(effectiveXp, name),
      ...(newPoints ? [{ art: { kind: 'skill' as const }, value: `+${newPoints}`, label: newPoints === 1 ? 'stat point' : 'stat points' }] : [])] }];
  }
  if (now.status === 'cancelled') return [{ ...base, outcome: 'missed', title: 'Skills Camp is off', why: now.reason ?? `${name} couldn’t go.`,
    prizes: [xpPrize(CAMP_RULES.baseXp, name)] }];
  return [];
}

/** Mick's contests pay when the player gets home. A beaten player still brings his camp XP. */
function contestMoments(before: GameState, after: GameState): RewardMoment[] {
  const old = before.competitions?.individualChallenges ?? [];
  return (after.competitions?.individualChallenges ?? []).filter(r => r.status === 'completed' && r.award && r.contest
    && r.clubId === after.clubId && old.some(o => o.id === r.id && o.status !== 'completed')).map(r => {
    const { edition, progress } = r.contest!;
    const xp = r.award!.xp.effectiveXp;
    const name = r.participantName;
    const base = { id: r.id, kicker: edition.name };
    const gear = CHALLENGE_GEAR[r.editionId];
    const trophy: RewardPrize = { art: { kind: 'trophy' }, value: edition.honour, label: 'title' };
    if (progress.result === 'won') {
      const newGear = after.clubLoop.gear.owned.some(o => o.gearId === gear) && !before.clubLoop.gear.owned.some(o => o.gearId === gear);
      return { ...base, outcome: 'won' as const, title: `${edition.honour}!`, why: `${name} won it ${progress.playerScore}–${progress.crewScore}.`,
        prizes: [cashPrize(r.award!.cash, 'club purse'), ...(newGear ? [gearPrize(gear)] : []), xpPrize(xp, name)] };
    }
    const missedGear = clubLoopOn(after) && !after.clubLoop.gear.owned.some(o => o.gearId === gear);
    return { ...base, outcome: 'missed' as const, title: 'The crew takes the title', why: `${name} went down ${progress.playerScore}–${progress.crewScore}.`,
      prizes: [cashPrize(edition.winnerCash, 'club purse'), ...(missedGear ? [{ ...gearPrize(gear), label: 'gear' }] : []), trophy],
      next: `He still brought home ${xpText(xp)} XP.` };
  });
}

/** The star who told the club he is off, after it said no to a Big Three club's bid (#1872). */
function bidMoments(before: GameState, after: GameState): RewardMoment[] {
  const phase = (s: GameState): string | undefined => s.competitions?.leagueCareer?.phase;
  const refused = refusedBid(after);
  if (!refused?.bid.leaves || phase(before) !== 'active' || phase(after) !== 'next-season-choice') return [];
  const { bid, player } = refused;
  const club = after.league.clubs.find(c => c.id === bid.clubId)?.name ?? 'the Big Three';
  return [{ id: `bid:${bid.season}:${player.id}`, outcome: 'missed', kicker: 'Rival bid', title: 'Your star has gone',
    why: `${player.name} ran his deal down and signed with ${club}. ${bidLeavingWhy(after, player)}`,
    prizes: [{ art: { kind: 'player' }, value: player.name, label: `now at ${club}` }, cashPrize(bid.fee, 'you said no to')] }];
}

/** Everything a settled week won or lost away from the full-time card, which has the played ties. */
export function settledMoments(before: GameState, after: GameState): RewardMoment[] {
  const count = before.competitions?.calendar?.elapsedIntervals ?? 0;
  const forfeits = (after.competitions?.instances ?? []).filter(isOpenCupInstance).flatMap(instance => instance.fixtures
    .filter(f => f.result?.decider === 'forfeit'
      && !before.competitions?.instances.find(i => i.id === instance.id)?.fixtures.find(old => old.id === f.id)?.result)
    .flatMap(f => cupMoment(after, instance.id, f.id) ?? []));
  const missions = after.clubLoop.missions.log.filter(r => r.backAt > count).flatMap(r => missionMoment(after, r) ?? []);
  const minis = after.miniMissions.results.filter(r => r.closedAt > count
    && !before.miniMissions.results.some(old => old.terms.runKey === r.terms.runKey)).map(r => miniMoment(after, r));
  return [...forfeits, ...contestMoments(before, after), ...missions, ...minis, ...campMoments(before, after),
    ...bidMoments(before, after), ...gearMoments(before, after), ...milestoneMoments(before, after)];
}
