import { expect } from 'vitest';
import { bus, type Events } from '../../src/core/events';
import { getState, setState } from '../../src/core/state';
import { advanceWeek, failedIntervalProblem } from '../../src/core/time';
import type { FeaturedPlay } from '../../src/sim/events';
import { signingFee } from '../../src/systems/freeagency';
import { commitLineup, placeAt } from '../../src/systems/lineup';
import { captureMiniMissionPreview, confirmMiniMission } from '../../src/systems/miniMissionCommit';
import { miniMissionView } from '../../src/systems/miniMissions/view';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { leagueCareer, playSlot } from './clubLoopCareer';
import { limitMissionDraws } from './miniMissionDraw';
import { reload } from './miniMissionMentoring';

const find = (id: string, s = getState()) => s.squad.find(p => p.catalogueId === id)!;
export const beau = (s = getState()) => find('v1-local-002',s);
export const rafe = (s = getState()) => find('v1-local-078',s);
export const zane = (s = getState()) => find('v1-local-006',s);
export const reece = (s = getState()) => find('v1-local-165',s);
export const active = (s = getState()) => miniMissionView(s,s.miniMissions.active!);

/** Seed 9 starts Reece Rewiti at fullback. Sign three kids who can't get a run,
 * then keep the original nine until the cameras turn up. */
export async function drawVotes() {
  await leagueCareer(9);
  limitMissionDraws(20,['tvFeature']);
  for (const id of ['v1-local-002','v1-local-078','v1-local-006']) {
    const s = getState();
    const seller = s.league.clubs.find(c => c.squad?.some(p => p.catalogueId === id))!;
    const kid = seller.squad!.find(p => p.catalogueId === id)!;
    const move = transferBetweenClubs(s,seller.id,s.clubId,kid.id,signingFee(s,kid));
    if (!move.ok) throw Error(move.message);
    setState(move.state);
  }
  while (!getState().miniMissions.invitation && getState().week < 20) playSlot();
  const saved = reload();
  expect(saved.miniMissions.invitation?.terms.kind).toBe('tvFeature');
  return saved;
}

export function votesQuote() {
  const q = captureMiniMissionPreview(getState().miniMissions.invitation!.terms.eventId);
  if (!q.ok) throw Error(q.message);
  return q.preview;
}
export function terms() {
  const m = getState().miniMissions;
  const t = (m.active ?? m.invitation ?? m.results[0]).terms;
  if (t.kind !== 'tvFeature') throw Error('Expected the TV crew');
  return t;
}
export function acceptVotes() {
  const q = votesQuote();
  expect(confirmMiniMission(q).ok).toBe(true);
  expect(confirmMiniMission(q).ok).toBe(false);
  return reload();
}

/** Put this week's fan pick in his voted spot. */
export function honour() {
  const run = getState().miniMissions.active!;
  const vote = terms().votes[run.used];
  commitLineup(placeAt(getState().lineup,{kind:'starter',slot:vote.slot},vote.reserveId));
}
/** Give the displaced starter his spot back. */
export function veto() {
  const run = getState().miniMissions.active!;
  const vote = terms().votes[run.used];
  if (getState().lineup.starters[vote.slot] !== vote.starterId)
    commitLineup(placeAt(getState().lineup,{kind:'starter',slot:vote.slot},vote.starterId));
}
export function nextGame() {
  const week = active().dates[0].week;
  while (getState().week < week) playSlot();
}

export const ownSheet = (m: Events['match:started']) => m.home.clubId === getState().clubId ? m.home : m.away;
type Shown = Partial<FeaturedPlay> | null;
/** Settle the next game. A featured man's first act is a tackle unless told otherwise. */
export function game(us = 6, them = 30, shown: Shown = {}) {
  nextGame();
  let match: Events['match:started'] | undefined;
  const off = bus.on('match:started', m => { match = m; });
  advanceWeek();
  off();
  if (!match) throw Error('Expected a watched game');
  const own = ownSheet(match);
  const watched = own.mission;
  const home = own === match.home;
  const {featuredId,lessons,coverId,walls,...fixture} = watched ?? {lessons:[]};
  const featuredPlay = featuredId && shown ? {...fixture,actorId:featuredId,kind:'tackle',tick:1800,minute:1,second:12,...shown} as FeaturedPlay : undefined;
  bus.emit('match:finished',{fixture:match.fixture,result:{homeScore:home ? us : them,awayScore:home ? them : us,events:[],injuries:[],weather:'clear',
    momentumTimeline:[],stats:{possession:[50,50],tackles:[0,0],errors:[0,0],tries:[0,0]},...(featuredPlay ? {featuredPlay} : {})}});
  expect(failedIntervalProblem()).toBeNull();
  return Object.assign(reload(),{featuredId});
}
