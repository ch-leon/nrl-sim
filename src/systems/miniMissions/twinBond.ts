// The twins (a player's brother who turns up for a trial). The brother himself,
// rebuilt from the signed terms, and the boost the pair earn. Nothing extra is
// saved: a completed run from this season is the bond, so it ends at rollover
// and goes quiet the moment one of them is dropped or leaves.
import type { GameState, Player } from '../../core/state';
import type { MiniMissionTerms, TwinTerms } from '../../data/miniMissions';
import { marketWage } from '../../data/player';
import type { TeamSheet } from '../../sim/events';

/** Added to each man's four shown stats, in the match only, while both start. */
export const TWIN_BOOST = 6;

const TWIN = 'twin:';
export const isTwin = (id: string) => id.startsWith(TWIN);
/** One brother each, so the ID needs no counter and the same man never turns up twice. */
export const twinId = (id: string) => TWIN + id;

/** The man on the trial, before he signs. He shares his brother's face. */
export function twinPlayer(s: GameState, t: TwinTerms): Player {
  const [brother,who] = t.people;
  const {age,position,stats,ceilings} = t.twin;
  const face = s.squad.find(p => p.id === brother.id)?.appearanceKey;
  return {...who,...(face ? {appearanceKey:face} : {}),age,position,stats:{...stats},ceilings:{...ceilings},xp:0,level:1,unspentPoints:0,
    morale:75,injuryRisk:20,injuredWeeks:0,suspendedWeeks:0,traits:[],wage:marketWage({stats,position}),contractWeeks:0};
}

export function twinRoster(s: GameState, t: MiniMissionTerms): readonly Player[] {
  return t.kind !== 'twinTrial' || s.squad.some(p => p.id === t.people[1].id) ? s.squad : [twinPlayer(s,t)];
}

/** The pair who have earned it this season, while both are still at the club. */
export function twinBond(s: Pick<GameState,'miniMissions' | 'season' | 'clubId' | 'squad'>): [Player,Player] | undefined {
  const t = s.miniMissions?.results.find(r => r.phase === 'complete' && r.terms.kind === 'twinTrial'
    && r.terms.season === s.season && r.terms.clubId === s.clubId)?.terms;
  const [a,b] = t?.people.map(who => s.squad.find(p => p.id === who.id)) ?? [];
  return a && b ? [a,b] : undefined;
}

/** Both have to be in the starting nine. It goes beside their stats, and the match adds it. */
export function withTwinBoost(s: Parameters<typeof twinBond>[0], sheet: TeamSheet): TeamSheet {
  const ids = twinBond(s)?.map(p => p.id);
  if (!ids || !ids.every(id => sheet.roster?.some(p => p.id === id))) return sheet;
  return {...sheet,roster:sheet.roster!.map(p => ids.includes(p.id!) ? {...p,boost:TWIN_BOOST} : p)};
}
