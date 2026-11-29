// #900, QA only. Nothing is stored in GameState or in the save payload.
import type { ActiveCard, CardWeekState, GameState } from '../../core/state';
import { cardDefById } from '../../data/cards';
import { traitLevel } from '../../data/traits';
import type { CardTake } from '../../systems/cardWeek';

export type CopyArm = 'three' | 'four';
interface Copies {
  active: number;
  held: number;
  bank: number;
  naturalCredit: number;
}
interface CopyEvent {
  id: string;
  kind: string;
  week: number;
  regularRoundsPlayed: number;
  eligibleBefore: number;
  eligibleAfter: number;
  heldBefore: number;
  heldAfter: number;
  activeBefore: number;
  activeAfter: number;
  ordinaryTraitBefore: number;
  inheritedTraitCredit: number;
  acceptedNow: number;
  banked: boolean;
  reachedIII: 'repeat' | 'trait-origin' | null;
}
const zero = (): Copies => ({active:0,held:0,bank:0,naturalCredit:0});
let current: {arm:CopyArm; ledger:Map<string,Copies>; events:CopyEvent[]} | null = null;
const speculativeBanks = new WeakSet<CardWeekState>();
let installed = false;

// Transformed module sets this only when the dedicated Vite QA loader runs.
export function markLevelThreeOverlayInstalled(): void { installed = true; }
export function hasLevelThreeOverlay(): boolean { return installed; }
export function beginLevelThreeExperiment(arm: CopyArm): void {
  if (!installed) throw new Error('#900 requires its dedicated Vite QA overlay');
  if (current) throw new Error('#900 must run fresh sequential careers');
  current = {arm,ledger:new Map(),events:[]};
}
export function endLevelThreeExperiment(): void { current = null; }
export function levelThreeExperimentSample() { return current ? structuredClone(current.events) : null; }

function liveActive(state: GameState, id: string): ActiveCard | undefined {
  return state.cardWeek?.active.find(c=>c.cardId===id && (c.kind==='player' || c.kind==='trait' || c.kind==='dilemma'
    ? state.squad.some(p=>p.id===c.playerId) : c.kind==='staff'
      ? c.member.cardHireId!==undefined && state.staff.some(h=>h.cardHireId===c.member.cardHireId) : c.kind==='setPlay'
        ? state.playbook.owned.includes(c.playId) : c.kind==='cash'));
}
function heldLevel(state: GameState,id: string) {
  return state.cardWeek?.hand.find(h=>h.cardId===id)?.level ?? 0;
}
function credit(state:GameState,id:string,target:string|undefined): number {
  const d=cardDefById(id);
  return d?.kind==='trait' && target ? traitLevel(state.squad.find(p=>p.id===target)?.traits ?? [],d.trait) : 0;
}
function available(state: GameState,id: string): Copies {
  const heard=current?.ledger.get(id);
  const a=liveActive(state,id), h=heldLevel(state,id);
  if (!heard || (!a && !h)) return zero();
  // A legally banked third copy still belongs to a held Level III
  // until that hand is played; it cannot be lost between take and play.
  const bank=((a?.level ?? 0)>=2 || h>=2) ? heard.bank : 0;
  return {active:a ? heard.active : 0,held:h ? heard.held : 0,bank,naturalCredit:a ? heard.naturalCredit : 0};
}
const total=(c:Copies)=>c.active+c.held+c.bank;

/**
 * Preserve a legal third pick's native take receipt, but do not replay
 * Level II to pay cash or patience, give XP, or grant another effect.
 * Offer previews inspect this same rule. They never add a committed receipt.
 */
export function maybeBankLevelThree(state:GameState,spent:CardWeekState,id:string,level:number,result:CardTake|string): CardTake|string {
  if (!current || current.arm!=='four' || level!==3 || typeof result==='string') return result;
  const d=cardDefById(id);
  if (!d || d.kind==='decree' || d.kind==='recovery') return result;
  const previous=liveActive(state,id), held=heldLevel(state,id);
  const out=liveActive(result.state,id);
  const n=available(state,id);
  if (Math.max(previous?.level ?? 0,held)!==2 || total(n)!==2 || n.naturalCredit) return result;
  if (previous?.kind==='trait' && credit(state,id,previous.playerId)>previous.level) return result;
  // A first trait activation that would reach III even from an ordinary
  // Level II card keeps its normal additive rules.
  if (!previous && out?.kind==='trait' && out.level===3 && credit(state,id,out.playerId)>0) return result;
  speculativeBanks.add(spent);
  return {state:{...state,cardWeek:spent},money:[],news:[{kind:'success',text:'Experimental repeat banked; a fourth copy unlocks Level III.'}]};
}

export function recordLevelThreeExperimentAction(before:GameState,after:GameState):void {
  if (!current || !before.cardWeek || !after.cardWeek) return;
  const actions=after.cardWeek.history.slice(before.cardWeek.history.length);
  const ids=new Set(actions.filter(x=>x.action==='take'||x.action==='play'||x.action==='discard').map(x=>x.cardId));
  for (const id of ids) {
    const d=cardDefById(id);
    if (!d || d.kind==='recovery'||d.kind==='decree') continue;
    const receipt=actions.filter(x=>x.cardId===id);
    const accepted=receipt.filter(x=>x.action==='take').length;
    if (accepted>1) throw new Error('#900 action took more than one copy');
    const played=receipt.some(x=>x.action==='play');
    const discarded=receipt.some(x=>x.action==='discard');
    const banked=speculativeBanks.has(after.cardWeek);
    const prior=liveActive(before,id), next=liveActive(after,id);
    const heldBefore=heldLevel(before,id), heldAfter=heldLevel(after,id);
    const previous=available(before,id);
    const following={...previous};
    const ordinaryPrior=next?.kind==='trait' ? credit(before,id,next.playerId) : 0;
    const innate= (!prior && played ? ordinaryPrior : prior?.kind==='trait' && ordinaryPrior>prior.level
      ? ordinaryPrior-prior.level : 0);
    if (banked) {
      if (accepted!==1 || played || discarded || total(previous)!==2 || following.bank || !prior&&!heldBefore) {
        throw new Error('#900 bank did not consume exactly one eligible offer without a play');
      }
      following.bank++;
    } else if (played) {
      following.active+=following.held+accepted+following.bank;
      following.bank=0;
      following.held=0;
      following.naturalCredit=Math.max(previous.naturalCredit,innate);
    } else if (accepted) {
      following.held+=accepted;
    }
    if (discarded || !heldAfter) following.held=0;
    if (!next) following.active=following.naturalCredit=0;
    if (!next || next.level<2) if (heldAfter<2) following.bank=0;
    const reachedIII=next?.level===3 && prior?.level!==3
      ? following.naturalCredit ? 'trait-origin' : 'repeat' : null;
    if (reachedIII==='repeat' && total(following)<(current.arm==='four'?4:3)) {
      throw new Error(`#900 ${id} reached repeat III after ${total(following)} eligible copies in ${current.arm}: ${JSON.stringify({previous,following,heldBefore,heldAfter,activeBefore:prior?.level,accepted,played,banked})}`);
    }
    if (next||heldAfter) current.ledger.set(id,following);
    else current.ledger.delete(id);
    const rounds=after.competitions?.instances.flatMap(i=>i.season===after.season&&i.definition.format.kind==='league'
      ? i.fixtures.filter(f=>f.status==='completed' && (f.homeId===after.clubId||f.awayId===after.clubId)
        && i.definition.stages.some(st=>st.id===f.stageId&&st.kind==='league')) : []).length ?? 0;
    current.events.push({id,kind:d.kind,week:after.week,regularRoundsPlayed:rounds,eligibleBefore:total(previous),eligibleAfter:total(following),
      heldBefore,heldAfter,activeBefore:prior?.level ?? 0,activeAfter:next?.level ?? 0,ordinaryTraitBefore:ordinaryPrior,
      inheritedTraitCredit:following.naturalCredit,acceptedNow:accepted,banked,reachedIII});
  }
}
