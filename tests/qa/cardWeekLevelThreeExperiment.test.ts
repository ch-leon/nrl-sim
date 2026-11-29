import { afterEach, expect, it } from 'vitest';
import type { GameState } from '../../src/core/state';
import { traitLevel, withTrait } from '../../src/data/traits';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { acceptLeagueEntry, previewLeagueEntry } from '../../src/systems/leagueEntry';
import { activeCard, cardOfferView, plantCard, playCard, playPickCard, takeCard } from '../../src/systems/cardWeek';
import { beginLevelThreeExperiment, endLevelThreeExperiment, hasLevelThreeOverlay, levelThreeExperimentSample, recordLevelThreeExperimentAction, type CopyArm } from '../../src/qa/personas/levelThreeExperiment';

async function career():Promise<GameState> {
  const d=await prepareLeagueCareer({clubName:'QA copy progression',seed:7919,cardWeek:true});
  const quote=previewLeagueEntry(d,d.competitions!.world!.profile.startingDivisionId);
  if (!quote.ok) throw new Error(quote.message);
  const accepted=acceptLeagueEntry(d,quote.preview);
  if (!accepted.ok) throw new Error(accepted.message);
  return accepted.state;
}
function offer(state:GameState,id:string):GameState {
  const prepared=plantCard(state,id);
  if (typeof prepared==='string') throw new Error(prepared);
  return prepared;
}
function picked(state:GameState,id:string,target?:string) {
  const prepared=offer(state,id);
  const viewed=[cardOfferView(prepared),cardOfferView(prepared)];
  expect(viewed[0]).toEqual(viewed[1]);
  const a=playPickCard(prepared,0,target),b=playPickCard(prepared,0,target);
  if (typeof a==='string') throw new Error(a);
  expect(a).toEqual(b);
  recordLevelThreeExperimentAction(prepared,a.state);
  return a;
}
const pick=(state:GameState,id:string,target?:string)=>picked(state,id,target).state;
afterEach(()=>endLevelThreeExperiment());
const experiment=it.skipIf(!hasLevelThreeOverlay());

experiment('banks the third eligible copy without money, replay, extra pick, RNG, or another effect',async()=>{
  beginLevelThreeExperiment('four');
  const base=await career();
  const first=picked(base,'cashInjection');
  const second=picked(first.state,'cashInjection');
  const two=second.state;
  const beforeThird=offer(two,'cashInjection');
  const result=playPickCard(beforeThird,0);
  if(typeof result==='string') throw new Error(result);
  recordLevelThreeExperimentAction(beforeThird,result.state);
  const three=result.state;
  expect(first.money.map(m=>m.amount)).toEqual([15000]);
  expect(second.money.map(m=>m.amount)).toEqual([22500]);
  expect(three.money).toBe(two.money);
  expect(result.money).toEqual([]);
  expect(result.joined).toBeUndefined();
  const {cardWeek:after,...unrelated}=three;
  const {cardWeek:before,...unrelatedBefore}=beforeThird;
  expect(unrelated).toEqual(unrelatedBefore);
  const worth=before!.starterLeft+before!.owed;
  expect(after!.starterLeft+after!.owed).toBe(worth-1);
  expect(after!.history.slice(before!.history.length)).toEqual([{action:'take',cardId:'cashInjection',season:three.season,week:three.week}]);
  expect(after!.rng).toBe(before!.rng);
  expect(after!.hand).toEqual(before!.hand);
  expect(after!.active).toEqual(before!.active);
  const fourth=picked(three,'cashInjection');
  expect(fourth.money.map(m=>m.amount)).toEqual([30000]);
  expect(activeCard(fourth.state,'cashInjection')?.level).toBe(3);
  expect(levelThreeExperimentSample()?.map(e=>[e.eligibleAfter,e.activeAfter,e.banked,e.reachedIII])).toEqual(
    [[1,1,false,null],[2,2,false,null],[3,2,true,null],[4,3,false,'repeat']]);
});

experiment('leaves the third-copy control and held-to-play path intact',async()=>{
  beginLevelThreeExperiment('three');
  let s=await career();
  for (let round=0;round<3;round++) {
    const offered=offer(s,'cashInjection');
    const inHand=takeCard(offered,0);
    if(typeof inHand==='string') throw new Error(inHand);
    recordLevelThreeExperimentAction(offered,inHand);
    const played=playCard(inHand,0);
    if(typeof played==='string') throw new Error(played);
    recordLevelThreeExperimentAction(inHand,played.state);
    s=played.state;
  }
  expect(activeCard(s,'cashInjection')?.level).toBe(3);
  expect(levelThreeExperimentSample()?.find(e=>e.reachedIII)).toMatchObject({eligibleAfter:3,heldBefore:3,activeBefore:2,activeAfter:3,reachedIII:'repeat'});
});

experiment.each([1,2] as const)('keeps ordinary trait tier %s additive in both arms',async(initial)=>{
  const base=await career();
  const id=base.squad[0]!.id;
  const patch:GameState={...base,squad:base.squad.map(p=>p.id===id?{...p,traits:withTrait(p.traits,'lastLine',initial)}:p)};
  function across(arm:CopyArm) {
    beginLevelThreeExperiment(arm);
    let s=pick(patch,'lastLine',id);
    if(initial===1) s=pick(s,'lastLine',id);
    const diag=levelThreeExperimentSample();
    endLevelThreeExperiment();
    return {s,diag};
  }
  const three=across('three'),four=across('four');
  expect(four).toEqual(three);
  expect(traitLevel(four.s.squad.find(p=>p.id===id)!.traits,'lastLine')).toBe(3);
  expect(four.diag?.find(e=>e.reachedIII)).toMatchObject({eligibleAfter:3-initial,inheritedTraitCredit:initial,reachedIII:'trait-origin',banked:false});
});

experiment('a match bank spends one of the two keeps, neither skips nor consumes the other', async()=>{
  beginLevelThreeExperiment('four');
  const s=pick(pick(await career(),'cashInjection'),'cashInjection');
  const prepared=offer(s,'cashInjection');
  const original=prepared.cardWeek!.offers[0]!;
  const state:GameState={...prepared,cardWeek:{...prepared.cardWeek!,starterLeft:0,owed:1,
    offers:[{...original,kind:'match',keptCardIds:[]}]}};
  const first=playPickCard(state,0);
  if(typeof first==='string') throw new Error(first);
  recordLevelThreeExperimentAction(state,first.state);
  expect(first.state.cardWeek!.owed).toBe(1);
  expect(first.state.cardWeek!.offers[0]!.keptCardIds).toEqual(['cashInjection']);
  expect(first.state.cardWeek!.offers[0]!.cards).toHaveLength(original.cards.length-1);
  expect(first.state.cardWeek!.offers[0]!.cards).not.toContainEqual(original.cards[0]);
  expect(levelThreeExperimentSample()?.filter(e=>e.banked)).toHaveLength(1);
});

experiment('retains the bank through hold III, save-neutral previews, and playing it later', async()=>{
  beginLevelThreeExperiment('four');
  let s=await career();
  for(let n=0;n<4;n++) {
    const before=offer(s,'centreSigning');
    expect(cardOfferView(before)).toEqual(cardOfferView(before));
    const after=takeCard(before,0);
    if(typeof after==='string') throw new Error(after);
    recordLevelThreeExperimentAction(before,after);
    s=after;
    expect(s.cardWeek!.hand[0]?.level).toBe([1,2,2,3][n]);
  }
  const upgraded=playCard(s,0);
  if(typeof upgraded==='string') throw new Error(upgraded);
  recordLevelThreeExperimentAction(s,upgraded.state);
  expect(levelThreeExperimentSample()?.filter(e=>e.reachedIII)).toEqual([expect.objectContaining({
    reachedIII:'repeat',eligibleBefore:4,eligibleAfter:4,heldBefore:3,activeAfter:3,acceptedNow:0,
  })]);
});
