import type { LiveMatchData } from '../core/events';
import { careerNamespace } from '../core/storage/local';
import type { Fixture, GameState } from '../core/state';
import type { Side, SimEvent } from '../match/core/snapshot';
import type { Commentator, Said } from '../match/view/commentary';
import { matchActors, type MatchSide } from '../sim/matchActors';
import { calendarFixtureContext } from '../systems/competitionCalendar';

export type CallerName = 'marlow' | 'barrow' | 'sampson' | 'rocket' | 'chook' | 'big-red';
export interface CallerCue {
  name?: CallerName;
  milestone?: 'first' | 'hundred' | 'hat';
  story?: 'former';
  payoff?: boolean;
}

export interface CallerContext {
  names: readonly CallerName[];
  cue(event: SimEvent, commentator: Commentator, said: readonly Said[]): CallerCue | undefined;
}

const approved = new Map<string, CallerName>([
  ['Finn Marlow', 'marlow'], ['Mick Barrow', 'barrow'], ['John Sampson', 'sampson'],
]);

function scorerOn(sheet: MatchSide) {
  const resolve = matchActors(sheet);
  const players = [...(sheet.roster ?? []), ...(sheet.bench ?? [])];
  const ids = new Set<string>();
  const ambiguous = new Set<string>();
  for (const { id } of players) {
    if (!id) continue;
    if (ids.has(id)) ambiguous.add(id);
    ids.add(id);
  }
  return ({ player, playerId }: SimEvent) => {
    const actor = resolve({ teamId: sheet.clubId, player, playerId });
    return actor?.id && !ambiguous.has(actor.id) ? actor : undefined;
  };
}

/** Snapshot once at kick-off or resume, before matchday applies any result. */
export function callerContext(
  state: GameState, fixture: Fixture | undefined, live: Pick<LiveMatchData, 'planSide' | 'coachSide'>,
  sheets: Record<Side, MatchSide>,
): CallerContext | undefined {
  const mine = live.planSide;
  const career = state.competitions?.leagueCareer;
  const entry = career?.accepted;
  if (careerNamespace() !== null || !mine || (live.coachSide && live.coachSide !== mine) || !fixture || fixture.result || fixture.unplayed
    || (state.pack ?? 'au') !== 'au' || state.cardWeek || state.roguelite
    || career?.phase !== 'active' || career.clubId !== state.clubId || entry?.season !== state.season
    || sheets[mine].clubId !== state.clubId || fixture.homeId === fixture.awayId
    || sheets.home.clubId !== fixture.homeId || sheets.away.clubId !== fixture.awayId) return;

  const division = state.competitions?.world?.divisions.find(d => d.id === entry.leagueId);
  if (!division || division.instanceId !== fixture.competitionId
    || (fixture.stageId !== 'regular' && fixture.stageId !== 'finals')) return;
  const current = calendarFixtureContext(state, fixture);
  if (!current || current.fixture.result || current.instance.definition.format.kind !== 'league') return;

  const resolve = { home: scorerOn(sheets.home), away: scorerOn(sheets.away) };
  const starters = new Set(sheets[mine].roster?.map(p => p.id));
  const history = new Map<string, { games: number | undefined; tries: number | undefined } | undefined>();
  for (const { id, career, seasonStats } of state.squad) {
    // Season and career tallies are validated separately in a save.
    history.set(id, history.has(id) || !career ? undefined : {
      games: career.games >= (seasonStats?.games ?? 0) ? career.games : undefined,
      tries: career.tries >= (seasonStats?.tries ?? 0) ? career.tries : undefined,
    });
  }
  const players = Object.values(sheets).flatMap(s => [...(s.roster ?? []), ...(s.bench ?? [])]);
  const names = new Map<string, CallerName>();
  for (const [full, name] of approved) {
    if (players.some(p => p.id && p.name === full)
      && players.filter(p => p.name.trim().toLowerCase().split(/\s+/).pop() === name).length === 1) {
      names.set(full, name);
    }
  }

  return {
    names: [...names.values()],
    // Called only after said() has counted this event, never on the silent seek.
    cue(event, commentator, said) {
      const side = event.side;
      if (event.kind !== 'try' || !side) return;
      const actor = resolve[side](event);
      if (!actor?.id) return;
      const tries = commentator.triesFor(side, actor.id);
      const before = side === mine ? history.get(actor.id) : undefined;
      const milestone = tries === 3 ? 'hat'
        : tries === 1 && before?.tries === 0 ? 'first'
        : tries === 1 && before?.games === 99 && starters.has(actor.id) ? 'hundred'
        : undefined;
      if (milestone) {
        const name = event.player === undefined || event.player === actor.name ? names.get(actor.name) : undefined;
        return name ? { name, milestone } : { milestone };
      }
      return side === mine && said.some(line => line.playHit === 'try') ? { payoff: true } : undefined;
    },
  };
}
