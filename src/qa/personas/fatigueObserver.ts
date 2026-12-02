// Opt-in QA observation. None of this feeds the persona policy or the game RNG.
import type { Events } from '../../core/events';
import type { GameState } from '../../core/state';
import { leagueSeasonView } from '../../systems/leagueSeasonView';
import { resolveLineup } from '../../systems/lineup';
import { clubReservations, reservationCovers } from '../../systems/playerAvailability';
import { injuryRecoveryPerWeek } from '../../systems/training';
import { recoverWeeklyFatigue, weeklyFatigueOf } from '../../systems/weeklyFatigue';

export const FATIGUE_STAGES = ['beforeOffers', 'afterOffers', 'beforeRotation', 'afterRotation', 'final'] as const;
type Stage = typeof FATIGUE_STAGES[number];
export const RECOVERY_IDS = ['fatigueWipe', 'iceBaths', 'injuryRepair'] as const;
export type RecoveryId = typeof RECOVERY_IDS[number];
export function isRecoveryId(id: string): id is RecoveryId {
  return (RECOVERY_IDS as readonly string[]).includes(id);
}
type Role = 'starter' | 'bench';
interface Fielded {
  id: string;
  role: Role;
  at: number;
  fatigue: number;
}

export interface FatigueProjection {
  /** Null if there is no scheduled fixture yet at this stage (e.g. a Cup awaiting its draw). */
  fixtureId: string | null;
  players: (Fielded & {storedFatigue:number})[];
}
interface RecoveryStep {
  id: RecoveryId;
  changes: {
    playerId:string;
    roleBefore:Role | null;
    roleAfter:Role | null;
    storedBefore:number;
    storedAfter:number;
    projectedBefore:number;
    projectedAfter:number;
    injuredWeeksBefore:number;
    injuredWeeksAfter:number;
  }[];
}
interface IntervalObservation {
  season: number;
  week: number;
  projections: Partial<Record<Stage,FatigueProjection>>;
  recovery: RecoveryStep[];
  match: {
    fixtureId: string;
    actual: Fielded[];
    /** Same person and role as at the final detached projection. */
    sameRole: number;
    roleDifferences: {id:string;projected:Role | null;actual:Role | null}[];
    /** No coalescing to an earlier or different fixture when it actually was scheduled. */
    inferredAtKickoff: boolean;
    fixtureMismatch: boolean;
    fatigueMismatches: {id:string;projected:number;actual:number}[];
  } | null;
}

/** The real same-interval weekly recovery rule, with the saved side, cover and treatment. No invented future match. */
function project(state: GameState) {
  const fatigue = recoverWeeklyFatigue(state);
  const injuryRecovery = injuryRecoveryPerWeek(state.facilities);
  // At a decision point a booking is a projected absence, not yet a fact.
  const away = new Set(clubReservations(state).filter(r => r.away || reservationCovers(r, state.week)).map(r => r.playerId));
  const squad = state.squad.map(p => ({...p, injuredWeeks:Math.max(0,p.injuredWeeks-injuryRecovery)}));
  const chosen = resolveLineup(state.lineup,squad,away);
  const attach = (ids: (string | null)[], role: Role) => ids.flatMap((id,at) => id ? [{
    id,role,at,storedFatigue:weeklyFatigueOf(state,id),fatigue:weeklyFatigueOf(fatigue,id),
  }] : []);
  const next = leagueSeasonView(state)?.next;
  const fixtureId = next?.slot === state.week ? next.fixture.id : null;
  const fielded = [...attach(chosen.starters.map(p => p?.id ?? null),'starter'),...attach(chosen.bench.map(p => p.id),'bench')];
  return {fatigue, output:{fixtureId,players:fielded}};
}

export function createFatigueObserver() {
  let rows: IntervalObservation[] = [];
  let row: IntervalObservation | undefined;
  let finalFatigue: Readonly<Record<string,number>> = {};
  return {
    begin(state: GameState): void {
      row = {season:state.season,week:state.week,projections:{},recovery:[],match:null};
      rows.push(row);
      finalFatigue = {};
    },
    capture(stage: Stage, state: GameState): void {
      if (!row || row.season !== state.season || row.week !== state.week) throw new Error('fatigue projection lost its interval');
      const {output,fatigue} = project(state);
      row.projections[stage] = output;
      if (stage === 'final') finalFatigue = fatigue.cardWeek?.weeklyFatigue ?? {};
    },
    cardPlayed(cardId: RecoveryId, before: GameState, after: GameState): void {
      if (!row || row.season !== before.season || row.week !== before.week) throw new Error('recovery action lost its interval');
      const b = project(before), a = project(after);
      const nextPlayers = new Map(after.squad.map(p => [p.id,p]));
      const roles = (projection: FatigueProjection) => new Map(projection.players.map(p => [p.id,p.role]));
      const beforeRoles = roles(b.output), afterRoles = roles(a.output);
      const changes = before.squad.flatMap(p => {
        const next = nextPlayers.get(p.id);
        if (!next) return [];
        const storedBefore = weeklyFatigueOf(before,p.id), storedAfter = weeklyFatigueOf(after,p.id);
        if (next.injuredWeeks === p.injuredWeeks && storedBefore === storedAfter) return [];
        return [{
          playerId:p.id,roleBefore:beforeRoles.get(p.id) ?? null,roleAfter:afterRoles.get(p.id) ?? null,
          storedBefore,storedAfter,projectedBefore:weeklyFatigueOf(b.fatigue,p.id),projectedAfter:weeklyFatigueOf(a.fatigue,p.id),
          injuredWeeksBefore:p.injuredWeeks,injuredWeeksAfter:next.injuredWeeks,
        }];
      });
      row.recovery.push({id:cardId,changes});
    },
    kickoff(state: GameState, event: Events['match:started']): void {
      const projection = row?.projections.final;
      const fixtureId = event.fixture.id;
      if (!row || !projection || !fixtureId || row.match || row.season !== state.season || row.week !== (event.fixture.slot ?? state.week)) {
        throw new Error('could not align actual fatigue to its saved kickoff and interval');
      }
      const team = event.home.clubId === state.clubId ? event.home : event.away;
      if (team.clubId !== state.clubId) throw new Error('fatigue observer received a non-player match');
      const join = (players: typeof team.roster, role: Role): Fielded[] => (players ?? []).flatMap((p,at) => p.id
        ? [{id:p.id,role,at,fatigue:weeklyFatigueOf(state,p.id)}] : []);
      const actual = [...join(team.roster,'starter'),...join(team.bench,'bench')];
      const onPitch = new Map(actual.map(p => [p.id,p.role]));
      const projected = new Map(projection.players.map(p => [p.id,p.role]));
      const roleDifferences = [...new Set([...onPitch.keys(),...projected.keys()])].flatMap(id =>
        onPitch.get(id) === projected.get(id) ? [] : [{id,projected:projected.get(id) ?? null,actual:onPitch.get(id) ?? null}]);
      const fixtureMismatch = FATIGUE_STAGES.some(stage => {
        const known = row?.projections[stage]?.fixtureId;
        return known !== null && known !== undefined && known !== fixtureId;
      });
      // Use the full projection keyed by person: a late substitution can
      // legitimately change roles without changing that player's fatigue.
      const fatigueMismatches = fixtureMismatch ? [] : actual.flatMap(p => {
        const value = finalFatigue[p.id] ?? 0;
        return value === p.fatigue ? [] : [{id:p.id,projected:value,actual:p.fatigue}];
      });
      row.match = {
        fixtureId,actual,sameRole:actual.filter(p => projected.get(p.id) === p.role).length,roleDifferences,
        inferredAtKickoff:projection.fixtureId === null,fixtureMismatch,fatigueMismatches,
      };
    },
    snapshot(): IntervalObservation[] { return structuredClone(rows); },
    newSeason(): void { rows = []; row = undefined; finalFatigue = {}; },
  };
}
