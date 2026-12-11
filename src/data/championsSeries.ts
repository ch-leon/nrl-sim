import {
  competitionFixtureId, createCompetitionInstance, type CompetitionDefinition, type CompetitionInstance,
} from './competition';

export const CHAMPIONS_SERIES_NAME = 'Champions Series';
export const CHAMPIONS_SERIES_WEEKS = [1, 3, 4] as const;
export const DEFERRED_TRIAL_PAY_WEEK = CHAMPIONS_SERIES_WEEKS[2];

export const championsSeriesDefinitionId = (profileId: string): string => `${profileId}:champions-series`;
export const isChampionsSeries = (instance: CompetitionInstance | undefined): boolean =>
  instance?.definition.format.kind === 'series' && instance.definition.id.endsWith(':champions-series');

export function buildChampionsSeries(premier: CompetitionInstance, champion: string, rival: string, rivalWinsDraw: boolean): CompetitionInstance {
  const profileId = premier.definition.id.slice(0, premier.definition.id.lastIndexOf(':'));
  const definition: CompetitionDefinition = {
    id: championsSeriesDefinitionId(profileId), version: 1, pack: premier.definition.pack, name: CHAMPIONS_SERIES_NAME,
    format: { kind: 'series', winsRequired: 2 }, minEntrants: 2, maxEntrants: 2, slotCount: premier.definition.slotCount,
    stages: [{ id: 'series', name: CHAMPIONS_SERIES_NAME, kind: 'series', rounds: 3, slotIds: [...CHAMPIONS_SERIES_WEEKS] }],
    matchRules: premier.definition.matchRules, lineup: premier.definition.lineup, eligibility: { kind: 'open' },
    venues: { rounds: 'alternating', final: 'same-as-rounds' }, drawnKnockout: 'seeded-draw', rewards: [],
  };
  const instance = createCompetitionInstance(definition, premier.season, 0, [champion, rival]);
  instance.status = 'scheduled';
  instance.stageId = 'series';
  if (rivalWinsDraw) instance.tieOrder.reverse();
  instance.fixtures = CHAMPIONS_SERIES_WEEKS.map((slot, index) => ({
    id: competitionFixtureId(instance.id, index), competitionId: instance.id, stageId: 'series',
    round: index + 1, slot, homeId: index === 1 ? rival : champion, awayId: index === 1 ? champion : rival,
    neutral: false, status: 'scheduled',
  }));
  return instance;
}

export interface ChampionsSeriesResult {
  rivalId: string;
  wins: number;
  losses: number;
}

export function championsSeriesResult(instance: CompetitionInstance | undefined, clubId: string): ChampionsSeriesResult | undefined {
  const rivalId = instance?.entrantIds.find(id => id !== clubId);
  if (!instance || instance.status !== 'completed' || !instance.entrantIds.includes(clubId) || !rivalId) return undefined;
  return {
    rivalId,
    wins: instance.fixtures.filter(f => f.result?.winnerId === clubId).length,
    losses: instance.fixtures.filter(f => f.result?.winnerId === rivalId).length,
  };
}

export const championsSeriesDrawSeed = (scheduleSeed: number, season: number): boolean =>
  ((Math.imul(scheduleSeed ^ season, 0x9e3779b1) >>> 16) & 1) === 1;
