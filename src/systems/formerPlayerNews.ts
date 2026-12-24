// News lines about the club's old players (#578). Each one reads something the career already
// recorded: a try against us, a title with another club, a new club, a retirement. Nothing here
// rolls a dice, changes a result or is saved.
import type { Events } from '../core/events';
import type { GameState, Player } from '../core/state';
import type { PlayerCareerHistory } from '../data/playerCareer';
import type { MatchEvent } from '../sim/events';
import type { MatchSide } from '../sim/matchActors';
import { formerPlayers, lastSpell, type FormerPlayer } from './formerPlayers';
import { foldEvents } from './matchEventStats';

/** Straight to the inbox: the week's end has enough toasts. */
const story = (text: string): Events['ui:notify'] => ({ text, kind: 'info', quiet: true });

const LEFT = { transfer: 'You sold him', release: 'You let him go', expiry: 'His deal with you ran out', retirement: 'He retired' } as const;
const howHeLeft = ({ left }: Pick<FormerPlayer, 'left'>): string => `${LEFT[left.departure ?? 'release']} in Season ${left.end.season}.`;
const others = (n: number, one: string, many: string): string => n === 0 ? '' : ` ${n} more of your old players ${n === 1 ? one : many}.`;

/** Turned over by the week, so a man who keeps doing it doesn't read the same every time. */
const OPENERS = ['Of course he did.', 'It had to be him.', 'You know who.'] as const;

/** The old player who scored most against us, or undefined. `rival` is the other club's sheet. */
export function oldBoyTryStory(state: Pick<GameState, 'clubId' | 'league' | 'freeAgents' | 'week'>, rival: MatchSide, events: readonly MatchEvent[]): Events['ui:notify'] | undefined {
  const tallies = foldEvents(events, rival);
  const tries = (p: Player): number => tallies.get(p.id)?.tries ?? 0;
  const best = formerPlayers(state).filter(f => f.club?.id === rival.clubId && tries(f.player) > 0)
    .sort((a, b) => tries(b.player) - tries(a.player))[0];
  if (!best) return;
  const n = tries(best.player);
  return story(`${OPENERS[state.week % OPENERS.length]} ${best.player.name} scored ${n === 1 ? 'a try' : `${n} tries`} for ${best.club!.name} against his old club. ${howHeLeft(best)}`);
}

/** A title won elsewhere with old players of ours on the books: our own league first, then the highest. */
function titleStory(before: GameState, after: GameState): Events['ui:notify'] | undefined {
  const close = after.competitions?.leagueCareer?.close;
  if (!close || close.id === before.competitions?.leagueCareer?.close?.id) return;
  const world = after.competitions!.world!;
  const own = after.competitions!.leagueCareer!.accepted?.leagueId;
  const division = (id: string) => world.divisions.find(d => d.id === id);
  const old = formerPlayers(after);
  const leagues = [...close.leagues].sort((a, b) => Number(b.leagueId === own) - Number(a.leagueId === own)
    || (division(b.leagueId)?.rank ?? 0) - (division(a.leagueId)?.rank ?? 0));
  for (const league of leagues) {
    const winners = old.filter(f => f.club && f.club.id === league.championId);
    const [first, ...rest] = winners;
    if (!first) continue;
    return story(`${first.player.name} won the ${division(league.leagueId)?.name ?? 'title'} with ${first.club!.name}. ${howHeLeft(first)}${others(rest.length, 'was in that squad', 'were in that squad')}`);
  }
  return;
}

/** Old players who have joined another club since `before`. */
function newClubStory(before: GameState, after: GameState): Events['ui:notify'] | undefined {
  const was = new Map(before.league.clubs.flatMap(c => (c.squad ?? []).map(p => [p.id, c.id] as const)));
  // A man who has just left us has had his own notice.
  const ours = new Set(before.squad.map(p => p.id));
  const [first, ...rest] = formerPlayers(after).filter(f => f.club && was.get(f.player.id) !== f.club.id && !ours.has(f.player.id));
  return first && story(`${first.player.name} has found a new home at ${first.club!.name}. ${howHeLeft(first)}${others(rest.length, 'has a new club too', 'have new clubs too')}`);
}

/** Old players who have retired from somewhere else since `before`. */
function retirementStory(before: GameState, after: GameState): Events['ui:notify'] | undefined {
  const known = new Set(before.playerPopulation.retired.map(p => p.id));
  const games = (p: { career?: { games: number } }): number => p.career?.games ?? 0;
  const [first, ...rest] = after.playerPopulation.retired
    .filter(p => !known.has(p.id) && leftBeforeRetiring(p, after.clubId))
    .sort((a, b) => games(b) - games(a) || a.name.localeCompare(b.name));
  if (!first) return;
  // Only our own matches go on a player's career tally.
  const n = games(first);
  return story(`${first.name} has hung up the boots at ${first.age}. ${n ? `He played ${n} ${n === 1 ? 'game' : 'games'} for you.` : 'He was on your books once.'}${others(rest.length, 'retired too', 'retired too')}`);
}

function leftBeforeRetiring(p: { clubHistory: PlayerCareerHistory }, clubId: string): boolean {
  const spell = lastSpell(p, clubId);
  return !!spell && spell.departure !== 'retirement';
}

/**
 * At most one line about old players for a settled week or a new season, the biggest news first.
 * `after` is the career once it has settled.
 */
export function formerPlayerNews(before: GameState, after: GameState): Events['ui:notify'] | undefined {
  return titleStory(before, after) ?? newClubStory(before, after) ?? retirementStory(before, after);
}
