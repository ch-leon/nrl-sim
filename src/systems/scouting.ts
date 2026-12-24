// Scout fog (#544): how much of a player's potential the club can see. Display only:
// it never changes a ceiling, a rival's choices, a price or a dice roll, and saves nothing.
import type { GameState, Player } from '../core/state';
import { playerStars } from '../data/player';
import { POTENTIAL_FOG_HALF_STARS, POTENTIAL_FOG_VETERAN_AGE, POTENTIAL_FOG_VETERAN_HALF_STARS } from '../data/facility';
import { potentialStars, starRow } from './potential';
import { scoutOfficeLevel } from './recruitRefresh';

type FogState = Pick<GameState, 'squad' | 'clubId' | 'facilities'>;

/** Potential as the coach sees it, in stars. `low === high` when he knows it. */
export interface PotentialView { low: number; high: number; exact: boolean }

/**
 * No fog on your own players, on anyone who has played for you (you coached him, so
 * selling him does not make you forget) or on an Academy prospect.
 */
export function potentialKnown(state: FogState, p: Player): boolean {
  // `departed` is only ever set by this club's own releases and expiries; older careers have no spells for them.
  return p.junior === true || p.departed === true || state.squad.some((m) => m.id === p.id)
    || p.clubHistory?.spells.some((s) => s.clubId === state.clubId) === true;
}

/** Stable per player and step (FNV-1a). The high bits: the low ones only follow the id's letters. */
function roll(id: string, step: number, sides: number): number {
  let hash = 2166136261;
  for (const ch of `fog:${step}:${id}`) hash = Math.imul(hash ^ ch.charCodeAt(0), 16777619) >>> 0;
  return (hash >>> 12) % sides;
}

/**
 * How many half stars of a `width`-wide range sit under his real potential. Built out from
 * the exact answer one half star at a time, so a narrower range is always inside a wider
 * one, and this step favours no place in it. {@link potentialView} then slides it up to the
 * stars he has now, so a man with little left to grow (most veterans) sits near the bottom.
 */
function halfStarsUnder(id: string, width: number): number {
  let under = 0;
  for (let step = 1; step <= width; step++) if (roll(id, step, step + 1) <= under) under++;
  return under;
}

/** The width of his range in half stars: by Scout Office level, and tighter for a veteran. */
function fogWidth(level: number, age: number): number {
  const width = POTENTIAL_FOG_HALF_STARS[level as 0 | 1 | 2 | 3];
  return age >= POTENTIAL_FOG_VETERAN_AGE ? Math.min(width, POTENTIAL_FOG_VETERAN_HALF_STARS) : width;
}

/**
 * The range the Scout Office's level allows (POTENTIAL_FOG_HALF_STARS). It never starts
 * below the stars he already has or passes five; it slides along instead, so its width gives
 * nothing away. It depends only on him, his age and the level: opening a screen again, a reload or
 * another week shows the same range. Once he gets better than its bottom end it moves up with him.
 */
export function potentialView(state: FogState, p: Player): PotentialView {
  const real = potentialStars(p) * 2;
  const width = potentialKnown(state, p) ? 0 : fogWidth(scoutOfficeLevel(state), p.age);
  if (width === 0) return { low: real / 2, high: real / 2, exact: true };
  const now = Math.min(real, playerStars(p) * 2);
  const low = Math.max(now, Math.min(real - halfStarsUnder(p.id, width), 10 - width));
  return { low: low / 2, high: Math.min(10, low + width) / 2, exact: false };
}

/** The player page's line: "Potential: ★★★½", or "Potential: ★★★ to ★★★★½ · a better Scout Office narrows it". */
export function potentialViewText(state: FogState, p: Player): string {
  const { low, high, exact } = potentialView(state, p);
  if (exact || low === high) return `Potential: ${starRow(low)}`;
  const level = scoutOfficeLevel(state);
  const hint = fogWidth(level, p.age) === fogWidth(Math.min(3, level + 1), p.age) ? 'a level 3 Scout Office shows it exactly'
    : level === 0 ? 'a Scout Office narrows it' : 'a better Scout Office narrows it';
  return `Potential: ${starRow(low)} to ${starRow(high)} · ${hint}`;
}
