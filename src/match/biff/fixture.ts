import { resolveKits } from '../../art/match/kitClash';
import { appearanceFor } from '../../art/prototype/player';
import { overallRating, starsForOverall } from '../../data/player';
import { chibiLook } from '../../labs/art/chibi/identity';
import type { ClubCast } from '../../labs/art/trial/frame';
import type { TeamSheet } from '../../sim/events';
import type { Side } from '../core/snapshot';
import type { Scuffle, ScuffleWinner } from '../league/scuffle';
import { createFight, profile, type Result } from './fight';

export interface Fixture {
  home: TeamSheet;
  away: TeamSheet;
  side: Side;
  prompt: Scuffle;
  club?: ClubCast;
  /** The launch demo: a first-time coach meets a middling rival, however good the player is. */
  demo?: boolean;
}

/** Better players are harder to read (#1803): 2★ gives the most away, 4½★ the least. */
export function rivalSkill(overall: number): number {
  return Math.min(1, Math.max(0, (overall - 38) / 34));
}

/** The rival's card: his stars, and what they mean for the coach. */
export function readLabel(overall: number): string {
  const stars = starsForOverall(overall);
  const read = stars < 3 ? 'Easy to read' : stars < 4 ? 'Gives a bit away' : 'Hard to read';
  return `${Math.floor(stars) || ''}${stars % 1 ? '½' : ''}★ ${read}`;
}

// Match the live view's natural build and appearance, including interchange players.
// Lab sheets can contain only aggregate ratings, with no squad IDs.
export function bout(opts: Fixture) {
  const {home, away, side, prompt, club, demo} = opts;
  const kits = resolveKits(home, away);
  const rival = side === 'home' ? 'away' : 'home';
  function onSheet(team: Side) {
    const {key} = prompt[team];
    return [...opts[team].roster ?? [], ...opts[team].bench ?? []].find(p => (p.id ?? p.name) === key);
  }
  function player(team: Side, skill?: number) {
    const {key, name} = prompt[team];
    const squad = club?.clubId === opts[team].clubId ? club.squad : [];
    const entry = squad.find(p => p.id === key) ?? onSheet(team);
    return profile(name, entry ? chibiLook(entry) : appearanceFor(key), skill);
  }
  const them = demo ? undefined : onSheet(rival);
  const overall = them?.stats && overallRating({stats:them.stats, position:them.position});
  const winner = (result: Result): ScuffleWinner => result === 'draw' ? 'draw' : result === 'win' ? side : rival;
  const result = (team: ScuffleWinner): Result => team === 'draw' ? 'draw' : team === side ? 'win' : 'loss';
  return {fight:createFight(player(side), player(rival, overall === undefined ? undefined : rivalSkill(overall))),
    read:overall === undefined ? '' : readLabel(overall), kits:[kits[side], kits[rival]], winner, result};
}

/** What set it off, for the intro. Short, with no names, so it fits between the two cards. */
export function spark({cause, offender}: Scuffle, side: Side): string {
  const mine = offender === side;
  if (cause === 'ruck') return (mine ? 'You' : 'They') + ' started it at the ruck';
  return (mine ? 'Your ' : 'Their ') + (cause === 'high' ? 'high shot' : 'big hit') + ' set it off';
}
