import { afterEach, expect, it, vi } from 'vitest';
import { bus } from '../../src/core/events';
import { openingLibrary, reconcileRogueliteLibrary } from '../../src/core/rogueliteProfile';
import { __setStorage, __unlockSaves, importSave, deleteSlot, loadSlot, setActiveSlot, writeSlot } from '../../src/core/save';
import { getState, loadState, type GameState } from '../../src/core/state';
import { clearHeldWeek, clearSeasonHooks, clearTickHooks } from '../../src/core/time';
import { MICK_CARD, MICK_NAME, mickCardEarned, type MickPreset } from '../../src/data/mickDerby';
import { challengeFixture, type IndividualChallengeRecord } from '../../src/data/individualChallenges';
import { advanceWeekAsTapped, registerAllSystems } from '../../src/qa/soak';
import { openingCardAction } from '../../src/systems/cardWeek';
import { derbyRival } from '../../src/systems/derby';
import { changeChallenge, challengeCover, challengeEntryPreview, challengeQualified, currentIndividualChallenge, type ChallengeAction } from '../../src/systems/individualChallenges';
import { challengeAdvanceProblem } from '../../src/systems/individualChallengeCommit';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';

function profile() {
  const map = new Map<string,string>();
  const storage = {
    getItem: (key:string) => map.get(key) ?? null,
    setItem: (key:string,value:string) => { map.set(key,value); },
    removeItem: (key:string) => { map.delete(key); },
  };
  vi.stubGlobal('localStorage',storage);
  __setStorage(storage);
  __unlockSaves();
  setActiveSlot(1);
  return storage;
}
afterEach(() => {
  bus.clear();
  clearHeldWeek();
  clearTickHooks();
  clearSeasonHooks();
  __setStorage(null);
  vi.unstubAllGlobals();
});
async function start(preset?: MickPreset) {
  const state = await prepareLeagueCareer({clubName:'Local',seed:15,roguelite:true,mickPreset:preset});
  state.roguelite!.opening.confirmed = true;
  const preview = previewLeagueEntry(state,'au-local');
  if (!preview.ok) throw Error(preview.message);
  const entry = acceptLeagueEntry(state,{leagueId:'au-local',previewKey:preview.preview.previewKey});
  if (!entry.ok) throw Error(entry.message);
  return entry.state;
}
function command(state:GameState, edition:'showground'|'invitational', action: ChallengeAction) {
  const result = changeChallenge(state,edition,action);
  if (!result.ok) throw Error(result.message);
  return result.state;
}
function through(week:number) {
  while (getState().week < week) {
    const before = getState().week;
    advanceWeekAsTapped();
    expect(getState().week).toBe(before + 1);
  }
}
it('starts both clubs with identical offers and different legal derby cover', async () => {
  profile();
  const thin = await start('thin');
  const ready = await start('ready');
  expect(thin.roguelite!.opening.pack).toEqual(ready.roguelite!.opening.pack);
  for (const state of [thin,ready]) {
    const branch = state.roguelite!.mick!;
    const fixture = challengeFixture(state.competitions!,1,state.clubId,'showground')!.fixture;
    expect(derbyRival(state)).toBe(fixture.homeId === state.clubId ? fixture.awayId : fixture.homeId);
    expect(state.squad.find(p => p.id === branch.participantId)).toMatchObject({name:MICK_NAME,age:18,position:'halfback'});
    expect(challengeCover(state,'showground',branch.participantId)).toMatchObject({role:'starter',reason:null,
      cover: {position: branch.preset === 'ready' ? 'halfback' : 'hooker'}});
    const kept = command(state,'showground',{kind:'keep'});
    expect(importSave(JSON.stringify(kept))).toMatchObject({ok:true});
    expect(challengeEntryPreview(kept,'showground',branch.participantId).ok).toBe(false);
    expect(changeChallenge(kept,'showground',{kind:'keep'}).ok).toBe(false);
    expect(kept.lineup).toEqual(state.lineup);
    expect(challengeAdvanceProblem({...state,week:5})).toContain('derby');
    expect(challengeAdvanceProblem({...kept,week:5})).toBeNull();
  }
  const prior = await start();
  expect(importSave(JSON.stringify({...prior,version:51}))).toMatchObject({ok:true,state:prior});
  expect(prior.roguelite?.mick).toBeUndefined();
  expect(importSave(JSON.stringify({...thin,version:51})).ok).toBe(false);
});
it('books the same half, returns him once and runs his personal invitation through a real career', async () => {
  const storage = profile();
  const startState = await start('ready');
  expect(writeSlot(1,startState,null)).toBe(true);
  loadState(startState);
  registerAllSystems();
  const branch = startState.roguelite!.mick!;
  const book = {kind:'book' as const, participantId:branch.participantId};
  loadState(command(getState(),'showground',book));
  through(6);
  loadState(command(getState(),'showground',{kind:'start'}));
  for (const call of ['controlled','wrap','controlled','wrap','controlled','wrap'] as const)
    loadState(command(getState(),'showground',{kind:'call',call}));
  expect(currentIndividualChallenge(getState(),'showground')?.award).toBeNull();
  through(9);
  const camp = currentIndividualChallenge(getState(),'showground')!;
  expect(camp.status).toBe('completed');
  expect(camp.contest!.progress.result).toBe('lost');
  expect(camp.award!.xp.effectiveXp).toBeGreaterThan(0);
  expect(challengeQualified(getState())).toBe(true);
  expect(changeChallenge(getState(),'invitational',{kind:'book',participantId:'somebody-else'}).ok).toBe(false);
  loadState(command(getState(),'invitational',book));
  expect(importSave(JSON.stringify(getState())).ok).toBe(true);
  through(14);
  loadState(command(getState(),'invitational',{kind:'start'}));
  for (const call of ['controlled','wrap','angle','wrap','angle','wrap'] as const)
    loadState(command(getState(),'invitational',{kind:'call',call}));
  if (!currentIndividualChallenge(getState(),'invitational')!.contest!.progress.result)
    loadState(command(getState(),'invitational',{kind:'finish'}));
  through(15);
  const invitational = currentIndividualChallenge(getState(),'invitational')!;
  expect(invitational).toMatchObject({status:'completed',campInvitation:true,participantId:branch.participantId});
  expect(importSave(JSON.stringify(getState())).ok).toBe(true);
  const result = (won:boolean,points:number): IndividualChallengeRecord => ({...invitational, contest:{...invitational.contest!,
    progress:{...invitational.contest!.progress,playerScore:points,result:won?'won':'lost'}}});
  const earned = result(false,4);
  for (const [won,points,award] of [[true,1,true],[false,3,false],[false,4,true],[false,5,true]] as const)
    expect(mickCardEarned(getState().roguelite!.mick,[result(won,points)])).toBe(award);
  expect(mickCardEarned(getState().roguelite!.mick,[{...earned,status:'ready-for-interval'}])).toBe(false);
  expect(mickCardEarned(getState().roguelite!.mick,[{...earned,participantId:'wrong'}])).toBe(false);
  const career = getState().roguelite!;
  expect(mickCardEarned(career.mick,[invitational])).toBe(true);
  const oldSlot=loadSlot(1);
  expect(oldSlot.status).toBe('ok');
  storage.removeItem('nrl-sim-roguelite-card:' + MICK_CARD);
  const write = vi.spyOn(storage,'setItem').mockImplementationOnce(()=>{throw Error('quota');});
  expect(reconcileRogueliteLibrary(career,storage,[earned])).toBe(false);
  expect(reconcileRogueliteLibrary(career,storage,[earned])).toBe(true);
  expect(reconcileRogueliteLibrary(career,storage,[earned])).toBe(true);
  expect(write).toHaveBeenCalledTimes(2);
  deleteSlot(1);
  expect(loadSlot(1).status).toBe('empty');
  expect(openingLibrary()).toContain(MICK_CARD);
  const future = await start();
  const opening = future.roguelite!.opening;
  expect(opening.pack.some(c=>c.cardId===MICK_CARD)).toBe(false);
  const face = opening.library.find(c=>c.cardId===MICK_CARD);
  expect(face).toMatchObject({kind:'player',player:{name:MICK_NAME,age:18,xp:0}});
  opening.picks=[MICK_CARD]; opening.remaining=[MICK_CARD];
  const signed = openingCardAction(future,MICK_CARD,'play');
  if (typeof signed === 'string') throw Error(signed);
  expect(signed.state.squad.find(p=>p.name===MICK_NAME)?.id).not.toBe(branch.participantId);
  expect(importSave(JSON.stringify(signed.state)).ok).toBe(true);
}, 90000);
