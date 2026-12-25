import { expect } from 'vitest';
import { getState } from '../../src/core/state';
import type { TwinTerms } from '../../src/data/miniMissions';
import { commitLineup, LINEUP_SLOTS, placeAt, playerFit } from '../../src/systems/lineup';
import { captureMiniMissionPreview, confirmMiniMission } from '../../src/systems/miniMissionCommit';
import { miniMissionView } from '../../src/systems/miniMissions/view';
import { leagueCareer, playSlot } from './clubLoopCareer';
import { dealClubStory } from './clubStories';
import { limitMissionDraws } from './miniMissionDraw';
import { reload } from './miniMissionMentoring';

/** Seed 9 has cash and cap for the brother when he turns up. */
export async function drawTwins(seed = 9) {
  await leagueCareer(seed);
  dealClubStory('twinTrial');
  limitMissionDraws(20,['twinTrial']);
  while (!getState().miniMissions.invitation && getState().week < 14) playSlot();
  const saved = reload();
  expect(saved.miniMissions.invitation?.terms.kind).toBe('twinTrial');
  return saved;
}
export function terms(): TwinTerms {
  const m = getState().miniMissions;
  const t = (m.active ?? m.invitation ?? m.results[0]).terms;
  if (t.kind !== 'twinTrial') throw Error('Expected the twins');
  return t;
}
export function twinQuote() {
  const q = captureMiniMissionPreview(getState().miniMissions.invitation!.terms.eventId);
  if (!q.ok) throw Error(q.message);
  return q.preview;
}
export function signBrother() {
  const q = twinQuote();
  expect(confirmMiniMission(q).ok).toBe(true);
  expect(confirmMiniMission(q).ok).toBe(false);
  return reload();
}
export const active = () => miniMissionView(getState(),getState().miniMissions.active!);
export const pair = (s = getState()) => terms().people.map(who => s.squad.find(p => p.id === who.id)!);

/** Both in the nine, each in the best open spot for him. */
export function startBoth() {
  const [brother,twin] = pair();
  if (!getState().lineup.starters.includes(brother.id)) place(brother.id);
  if (!getState().lineup.starters.includes(twin.id)) place(twin.id,getState().lineup.starters.indexOf(brother.id));
}
function place(id: string, taken = -1) {
  const p = getState().squad.find(p => p.id === id)!;
  const fits = LINEUP_SLOTS.map((position,slot) => slot === taken ? -1 : playerFit(p,position));
  commitLineup(placeAt(getState().lineup,{kind:'starter',slot:fits.indexOf(Math.max(...fits))},id));
}
/** Give the twin's spot to somebody else. */
export function dropTwin() {
  const s = getState();
  const id = terms().people[1].id;
  const slot = s.lineup.starters.indexOf(id);
  if (slot < 0) return;
  const cover = s.squad.find(p => ![...s.lineup.starters].includes(p.id) && p.injuredWeeks <= 0 && !p.suspendedWeeks && !p.junior)!;
  commitLineup(placeAt(s.lineup,{kind:'starter',slot},cover.id));
}
export function nextGame() {
  const week = active().dates[0].week;
  while (getState().week < week) playSlot();
}
export function game() {
  nextGame();
  playSlot();
  return reload();
}
