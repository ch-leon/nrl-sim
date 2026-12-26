import type { LiveMatchData } from '../core/events';
import { careerNamespace } from '../core/storage/local';
import type { Fixture, GameState, Player } from '../core/state';
import type { CareerDate } from '../data/playerCareer';
import { commentaryNicknames, spokenName, type CommentaryNickname } from '../data/commentaryNames';
import { lastSpell } from '../systems/formerPlayers';
import type { Side, SimEvent } from '../match/core/snapshot';
import type { Commentator, Said } from '../match/view/commentary';
import { matchActors, type MatchSide } from '../sim/matchActors';
import { calendarFixtureContext } from '../systems/competitionCalendar';

export type CallerName = CommentaryNickname;
export interface CallerCue {
  name?: CallerName;
  milestone?: 'first' | 'hundred' | 'hat';
  story?: 'former';
  payoff?: boolean;
  front?: boolean;
  one?: boolean;
}

export function callerReplay(cue?: CallerCue) {
  if (cue?.story === 'former') return 'Against his old club!';
  const key = cue?.name;
  if (key === 'rocket' || key === 'chook' || key === 'big-red') return commentaryNicknames[key] + ' is in!';
  return;
}

export interface CallerContext {
  names: readonly CallerName[];
  former: boolean;
  cue(event: SimEvent, commentator: Commentator, said: readonly Said[]): CallerCue | undefined;
}

function formerOpponent(player: Player, opponent: string, now: GameState) {
  const spells = player.clubHistory?.spells;
  const current = spells?.[spells.length - 1];
  if (!current || current.end || current.departure || current.clubId !== now.clubId) return false;
  const old = lastSpell(player, opponent);
  if (!old || !old.departure || old.departure === 'retirement') return false;
  const by = (a: CareerDate, b: CareerDate) => a.season < b.season || (a.season === b.season && a.week <= b.week);
  return by(old.start, old.end) && by(old.end, current.start) && by(current.start, now);
}

function byPlayer(squad: readonly Player[]) {
  const lookup = new Map<string, Player | undefined>();
  for (const p of squad) lookup.set(p.id, lookup.has(p.id) ? undefined : p);
  return lookup;
}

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
  const rival = mine === 'home' ? 'away' : 'home';
  const opponent = sheets[rival].clubId;
  const own = byPlayer(state.squad);
  const other = byPlayer(state.league.clubs.find(c => c.id === opponent)?.squad ?? []);
  const former = new Set<string>();
  const selected = new Set<CallerName>();
  const names = { home: new Map<string, CallerName>(), away: new Map<string, CallerName>() };
  const heard = new Set<string>(), ambiguous = new Set<string>();
  for (const side of [mine, rival] as const) {
    const sheet = sheets[side];
    for (const actor of [...(sheet.roster ?? []), ...(sheet.bench ?? [])]) {
      const squad = side === mine ? own : other;
      const person = actor.id ? squad.get(actor.id) : undefined;
      if (person && side === mine && formerOpponent(person, opponent, state)) former.add(person.id);
      const stale = actor.id && squad.has(actor.id) && person?.name !== actor.name;
      const key = stale ? undefined : spokenName(actor.name, person?.commentaryName);
      if (key && person?.commentaryName === key) selected.add(key);
      if (key && actor.id) names[side].set(actor.id, key);
      // Even an unrecorded player called "Other Marlow" makes "Marlow!" ambiguous.
      const words = actor.name.trim().toLowerCase().split(/\s+/);
      for (const word of new Set([words[words.length - 1], words.join('-'), key])) {
        if (!word) continue;
        if (heard.has(word)) ambiguous.add(word);
        heard.add(word);
      }
    }
  }
  const unique = [...names.home.values(), ...names.away.values()].filter(k => !ambiguous.has(k));
  let storyUsed = false;
  return {
    names: unique, former: former.size > 0,
    // Reconstruct the one story slot on resume even when audio is silent.
    cue(event, commentator, said) {
      const side = event.side;
      if (event.kind === 'line-break' && event.detail !== 'half' && side === mine && said.some(line => line.playHit === 'break')) {
        return { payoff: true };
      }
      const cleanBreak = event.kind === 'line-break' && event.detail !== 'half';
      if (!side || (event.kind !== 'try' && !cleanBreak)) return;
      const actor = resolve[side](event);
      if (!actor?.id) return;
      const key = names[side].get(actor.id);
      const named = key && !ambiguous.has(key) && (event.player === undefined || event.player === actor.name)
        ? { name: key } : {};
      const nickname = named.name && selected.has(named.name) ? named : undefined;
      if (cleanBreak) return nickname;
      const tries = commentator.triesFor(side, actor.id);
      const before = side === mine ? history.get(actor.id) : undefined;
      const milestone = tries === 3 ? 'hat'
        : tries === 1 && before?.tries === 0 ? 'first'
        : tries === 1 && before?.games === 99 && starters.has(actor.id) ? 'hundred'
        : undefined;
      if (milestone) return { ...named, milestone };
      if (side === mine && tries === 1 && !storyUsed && former.has(actor.id)) {
        storyUsed = true;
        return { ...named, story: 'former' };
      }
      if (nickname) return nickname;
      return side === mine && said.some(line => line.playHit === 'try') ? { payoff: true } : undefined;
    },
  };
}
