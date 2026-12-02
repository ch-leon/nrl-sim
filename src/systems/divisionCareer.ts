import { initialPlayerPopulation } from './playerCareer';
// Isolated developer entry and sporting-stage preparation (#573). Finance,
// promotion and a second-season setup remain owned by their later issues.
import { getState, setState, type GameState } from '../core/state';
import { weekHeld } from '../core/time';
import { activePack } from '../content';
import { DEFAULT_PLAYER_COLORS } from '../config';
import { autoPick } from './lineup';
import { buildDivisionTrialFixtures, createDivisionWorld, divisionTrialDefinitionId, type RegionalCareerProfile, type DivisionSchedule } from '../data/divisions';
import { divisionForClub } from '../data/competitionDivisions';
import { competitionFixtureId, validateCompetitions, type CompetitionDefinition, type CompetitionFixture, type CompetitionInstance } from '../data/competition';
import { activateStructuralCalendar, competitionLadder, hasStructuralCalendar, structuralRuntimeAllowed } from './competitionCalendar';
import { hashString } from './rivals';
import { freshCapAccount, tierForRank } from './cap';
import { structuralOpenCup } from './openCupCareer';

export function currentDivision(state: Pick<GameState, 'clubId' | 'competitions'>, clubId: string = state.clubId): ReturnType<typeof divisionForClub> {
  const competitions = state.competitions;
  return competitions?.world ? divisionForClub(competitions.world, competitions.instances, clubId) : undefined;
}

/** The registry can contain all 24 clubs; only an instance owns its league field. */
export function currentDivisionClubIds(state: GameState, clubId: string = state.clubId): readonly string[] {
  return state.competitions?.world ? currentDivision(state, clubId)?.instance.entrantIds ?? [] : state.league.clubs.map(c => c.id);
}

export function buildDivisionTrials(world: DivisionSchedule, profile: RegionalCareerProfile, season: number, seed: number): CompetitionInstance[] {
  if (!Number.isSafeInteger(season) || season < 1 || !Number.isSafeInteger(seed) || seed < 0 || seed > 0xffffffff || world.instances.some(i => i.season !== season)) throw new Error('Invalid trial season');
  const trials: CompetitionInstance[] = [];
  for (const division of world.divisions) {
    const league = world.instances.find(i => i.id === division.instanceId)!;
    const definitionAt = (slot: number): CompetitionDefinition => {
      const definition = { ...league.definition, id: divisionTrialDefinitionId(world.profile.id), name: 'Preseason trial',
        format: { kind: 'exhibition' as const }, minEntrants: 2, maxEntrants: 2,
        stages: [{ id: 'trial', name: 'Trial', kind: 'exhibition' as const, rounds: 1, slotIds: [slot] }],
        venues: { rounds: 'home-away' as const, final: 'same-as-rounds' as const } };
      delete definition.standings;
      return definition;
    };
    trials.push(...buildDivisionTrialFixtures(world.profile.id, division.id, league, seed, trials.length,
      [definitionAt(profile.trialSlots[0]), definitionAt(profile.trialSlots[1])]));
  }
  return trials;
}

export function scheduleDivisionLeagues(world: DivisionSchedule): CompetitionInstance[] {
  return world.instances.map(i => ({ ...i, status: 'scheduled' as const, stageId: 'regular',
    fixtures: i.fixtures.map(f => ({ ...f, status: 'scheduled' as const, slot: i.definition.stages[0]!.slotIds![f.round - 1]! })) }));
}

/** Construct and install only into a genuinely fresh isolated developer career.
 * Ordinary careers, imports and paid competition offers cannot call around this gate. */
export function setupStructuralDivisionCareer(profile: RegionalCareerProfile, seed: number, colors: [string, string] = DEFAULT_PLAYER_COLORS,
  options: { enterOpenCup?: boolean } = {}): GameState {
  const state = getState();
  if (!structuralRuntimeAllowed()) throw new Error('Competition prototypes require the isolated developer career.');
  if (weekHeld() || state.season !== 1 || state.week !== 1 || state.preseason !== 1 || state.history.length
    || state.competitions !== undefined || state.facilities.length || state.league.fixtures.some(f => f.result)
    || state.squad.some(p => (p.career?.games ?? 0) > 0)) throw new Error('Start a fresh developer career for regional divisions.');
  const world = createDivisionWorld(profile, activePack(), seed, { name: state.clubName, colors, difficulty: state.settings.difficulty });
  const leagues = scheduleDivisionLeagues(world);
  const local = leagues.find(i => i.entrantIds.includes(state.clubId))!;
  const instances = [...leagues, ...buildDivisionTrials(world, profile, 1, seed)];
  const cup = structuralOpenCup(profile, activePack(), seed, world.clubs.map(c => c.id), state.clubId, options.enterOpenCup);
  if (cup) instances.push(cup);
  const start = world.divisions.find(d => d.id === world.profile.startingDivisionId)!;
  const next = activateStructuralCalendar({ ...state, rngSeed: (seed ^ hashString(`${profile.id}:calendar`)) >>> 0,
    squad: world.squad, freeAgents: [], playerPopulation: initialPlayerPopulation({ ...state, squad: world.squad, freeAgents: [], league: { ...state.league, clubs: world.clubs } }), lineup: autoPick(world.squad), objectives: [],
    capAccount: freshCapAccount(tierForRank(start.rank)),
    league: { clubs: world.clubs, fixtures: [], ladder: competitionLadder(local) },
    competitions: { schemaVersion: 1, instances, world: { profile: world.profile, divisions: world.divisions, ...(world.bigThree ? { bigThree: { ...world.bigThree } } : {}) } } }, profile.calendarSlots);
  setState(next);
  return getState();
}

/** The actual finals cut, once the complete regular draw is settled. */
export function divisionFinalsSeeds(instance: CompetitionInstance): string[] | undefined {
  const format = instance.definition.format;
  const regularStage = instance.definition.stages.find(stage => stage.kind === 'league');
  if (format.kind !== 'league' || !regularStage || !format.finalsSize) return undefined;
  const regular = instance.fixtures.filter(fixture => fixture.stageId === regularStage.id);
  if (regular.length !== instance.entrantIds.length / 2 * regularStage.rounds
    || regular.some(fixture => fixture.status !== 'completed')) return undefined;
  return competitionLadder(instance).slice(0, format.finalsSize).map(row => row.clubId);
}

/** Prepare future finals only after their actual predecessor results exist.
 * Called through existing fixture hooks after held match results are committed. */
export function prepareDivisionFinals(state: GameState): GameState {
  const competitions = state.competitions;
  if (!hasStructuralCalendar(state) || !competitions?.world || competitions.calendar!.status !== 'active') return state;
  let changed = false;
  const instances = competitions.instances.map(instance => {
    if (!competitions.world!.divisions.some(d => d.instanceId === instance.id) || instance.status === 'completed') return instance;
    const format = instance.definition.format;
    const finalStage = instance.definition.stages.find(s => s.kind === 'knockout');
    if (format.kind !== 'league' || !format.finalsSize || !finalStage?.slotIds) return instance;
    const ranked = divisionFinalsSeeds(instance);
    if (!ranked) return instance;
    const finals = instance.fixtures.filter(f => f.stageId === finalStage.id);
    const round = finals.length ? Math.max(...finals.map(f => f.round)) + 1 : 1;
    if (round > finalStage.rounds) return instance;
    let field: string[];
    if (round === 1) {
      let order = [1, 2];
      while (order.length < format.finalsSize) {
        const size = order.length * 2;
        order = order.flatMap(seed => [seed, size + 1 - seed]);
      }
      field = order.map(seed => ranked[seed - 1]!);
    } else {
      const previous = finals.filter(f => f.round === round - 1);
      if (previous.length !== format.finalsSize / 2 ** (round - 1) || previous.some(f => f.status !== 'completed' || !f.result?.winnerId)) return instance;
      field = previous.map(f => f.result!.winnerId!);
    }
    const added: CompetitionFixture[] = [];
    for (let i = 0; i < field.length; i += 2) {
      const a = field[i]!; const b = field[i + 1]!;
      const homeId = ranked.indexOf(a) < ranked.indexOf(b) ? a : b;
      added.push({ id: competitionFixtureId(instance.id, instance.fixtures.length + added.length), competitionId: instance.id,
        stageId: finalStage.id, round, slot: finalStage.slotIds[round - 1]!, homeId, awayId: homeId === a ? b : a,
        neutral: round === finalStage.rounds && instance.definition.venues.final === 'neutral', status: 'scheduled' });
    }
    changed = true;
    return { ...instance, fixtures: [...instance.fixtures, ...added] };
  });
  if (!changed) return state;
  const next = { ...state, competitions: { ...competitions, instances } };
  const problem = validateCompetitions(next.competitions, { pack: next.pack ?? 'au', season: next.season, week: next.week, clubIds: next.league.clubs.map(c => c.id) });
  if (problem) throw new Error(`Invalid division finals transition: ${problem}`);
  return next;
}
