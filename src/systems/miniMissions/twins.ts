// Two for one (#1890). Sign the brother, start them both in two of the next
// three League games, and they lift each other for the rest of the season.
import type { GameState, Player, Position } from '../../core/state';
import type { TwinTerms } from '../../data/miniMissions';
import { FIRST_NAMES } from '../../data/names';
import { HIDDEN_STAT_BAND, overallRating, shownStats } from '../../data/player';
import { makeRng } from '../../utils/rng';
import type { Applied } from '../events';
import { signedState, signingFee } from '../freeagency';
import { isFieldable, resolveLineup } from '../lineup';
import { awayPlayerIds } from '../playerAvailability';
import { createCeilings } from '../potential';
import { hashString } from '../rivals';
import { miniMissionMember } from './participants';
import { isTwin, TWIN_BOOST, twinId, twinPlayer } from './twinBond';
import type { MiniMissionVariant } from './variants';

/** He's the one the scouts missed: this far below his brother, give or take. */
export const TWIN_GAP = 3;
const TWIN_SPREAD = 3;

/** A spot next to his brother's, so the two can start together. Only the wing has two. */
export const TWIN_POSITION: Readonly<Record<Position,Position>> = {
  fullback:'winger', winger:'winger', centre:'winger', 'five-eighth':'halfback', halfback:'five-eighth',
  hooker:'second-row', prop:'second-row', 'second-row':'prop', lock:'prop',
};
const person = ({id,name}: Player) => ({id,name});

/** Seeded on the career and the brother. Never touches the match or deck dice. */
function trialist(s: GameState, brother: Player): Pick<TwinTerms,'people' | 'twin'> {
  const rng = makeRng(hashString(`twin:${s.competitions!.leagueCareer!.scheduleSeed}:${brother.id}`));
  const [first,...rest] = brother.name.split(' ');
  // Team sheets show an initial and a surname, so the two need different initials.
  const name = [rng.pick(FIRST_NAMES.filter(n => n[0] !== first[0])),...rest].join(' ');
  const position = TWIN_POSITION[brother.position];
  const target = Math.round(overallRating(brother)) - TWIN_GAP;
  const shown = shownStats(position);
  const roll = (key: keyof Player['stats']) => shown.includes(key)
    ? Math.max(1,Math.min(100,target + rng.int(-TWIN_SPREAD,TWIN_SPREAD))) : rng.int(...HIDDEN_STAT_BAND);
  const stats = {speed:roll('speed'),strength:roll('strength'),stamina:roll('stamina'),handling:roll('handling'),
    kicking:roll('kicking'),footyIQ:roll('footyIQ')};
  const id = twinId(brother.id);
  const {age} = brother;
  return {people:[person(brother),{id,name}],twin:{age,position,stats,ceilings:createCeilings({id,age,position,stats})}};
}

export const twinFee = (s: GameState, t: TwinTerms) => signingFee(s,twinPlayer(s,t));

/** The Recruit screen's own signing: the same fee, cap, squad and contract rules. */
export function signTwin(s: GameState, t: TwinTerms): GameState | string {
  const signed = signedState({...s,freeAgents:[...s.freeAgents,twinPlayer(s,t)]},t.people[1].id);
  if (!('state' in signed)) return signed.message ?? 'He can’t sign right now.';
  return signed.fee === t.cost ? signed.state : 'The signing fee has changed.';
}

export function acceptTwin(s: GameState, t: TwinTerms): Applied {
  const state = signTwin(s,t);
  if (typeof state === 'string') return {state:s,money:[],news:[],failed:state};
  const [brother,twin] = t.people;
  return {state,money:[{amount:-t.cost,reason:`sign:${twin.id}`,booked:true}],
    news:[{text:`${twin.name} has signed. ${brother.name} says he’s the good-looking one.`,kind:'success'}]};
}

export const twins: MiniMissionVariant = {
  options(s,base) {
    if (s.cardWeek) return [];
    return resolveLineup(s.lineup,s.squad,awayPlayerIds(s)).starters.flatMap(p => {
      if (!p || p.departed || p.junior || !isFieldable(p) || isTwin(p.id) || miniMissionMember(s,twinId(p.id))) return [];
      const terms: TwinTerms = {...base,kind:'twinTrial',cost:0,...trialist(s,p)};
      return [{...terms,cost:twinFee(s,terms)}];
    });
  },
  problem(s,t) {
    if (s.cardWeek || t.kind !== 'twinTrial') return 'This trial is no longer available.';
    return miniMissionMember(s,t.people[1].id) ? `${t.people[1].name} already has a club.` : null;
  },
  reward: () => TWIN_REWARD,
};

export const TWIN_REWARD =
  `Whenever they both start, each gets +${TWIN_BOOST} to his four main stats. It lasts until the season ends.`;

export function twinOutcome(t: TwinTerms) {
  const [a,b] = t.people;
  return `${a.name} and ${b.name} have clicked. Start them both for +${TWIN_BOOST} each until the season ends.`;
}
