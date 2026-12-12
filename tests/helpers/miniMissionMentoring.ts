import { expect } from 'vitest';
import { loadSlot } from '../../src/core/save';
import { getState, loadState, setState } from '../../src/core/state';
import { signingFee } from '../../src/systems/freeagency';
import { commitLineup, placeAt } from '../../src/systems/lineup';
import { captureMiniMissionPreview, confirmMiniMission } from '../../src/systems/miniMissionCommit';
import { transferBetweenClubs } from '../../src/systems/playerTransfers';
import { leagueCareer, playSlot } from './clubLoopCareer';

export const pupil = (s = getState()) => s.squad.find(p => p.catalogueId === 'v1-local-094')!;
export const teacher = (s = getState()) => s.squad.find(p => p.catalogueId === 'v1-local-074')!;
export const eventId = 'veteranMentor-s1w1';

export function reload() {
  const loaded = loadSlot(1);
  if (loaded.status !== 'ok') throw Error('Expected a saved season');
  loadState(loaded.state);
  return loaded.state;
}

export async function drawLesson() {
  await leagueCareer(1);
  for (const [catalogueId,price] of [['v1-local-074',12500],['v1-local-094',14500]] as const) {
    const s = getState();
    const club = s.league.clubs.find(c => c.squad?.some(p => p.catalogueId === catalogueId))!;
    const target = club.squad!.find(p => p.catalogueId === catalogueId)!;
    expect(signingFee(s,target)).toBe(price);
    const transfer = transferBetweenClubs(s,club.id,s.clubId,target.id,price);
    if (!transfer.ok) throw Error(transfer.message);
    setState(transfer.state);
  }
  if (!getState().lineup.bench.includes(teacher().id))
    commitLineup(placeAt(getState().lineup,{kind:'bench',index:0},teacher().id));
  commitLineup(placeAt(getState().lineup,{kind:'starter',slot:7},pupil().id));
  expect(getState().money).toBe(33000);
  playSlot();
  const saved = reload();
  expect(pupil()).toMatchObject({name:'Toby Wexbury',xp:75,age:19,level:1});
  expect(teacher().name).toBe('Sully Muddock');
  expect(saved.money).toBe(35000);
  return saved;
}

export function previewLesson() {
  const invitation = getState().miniMissions.invitation!;
  const index = [invitation.terms,...(invitation.alternatives ?? [])].findIndex(t => t.people[1]?.id === pupil()?.id);
  const quote = captureMiniMissionPreview(eventId,Math.max(0,index));
  if (!quote.ok) throw Error(quote.message);
  return quote.preview;
}

export function startLesson() {
  const preview = previewLesson();
  expect(confirmMiniMission(preview).ok).toBe(true);
  expect(confirmMiniMission(preview).ok).toBe(false);
  return reload();
}
