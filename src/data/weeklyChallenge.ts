// #1280. The shared opening uses the original 55-card catalogue, irrespective
// of the current personal Roguelite release. New rules require a new version.
import type { GameState } from '../core/state';
import { cyrb53 } from '../utils/hash';
import { canonicalLeagueJson } from './leagueCareer';
import { OPENING_PACK_SIZE } from './roguelite';

export const WEEKLY_VERSIONS = { rules: 1, catalogue: 1, deck: 0 } as const;
export const WEEKLY_EMPTY_SLOT = 'Choose an empty slot for a weekly challenge. Your existing club stays here.';

export interface WeeklyChallenge {
  /** Monday in UTC. A resumed game never consults the device clock. */
  week: string;
  rules: number;
  catalogue: number;
  deck: number;
  /** A short comparison code for the actual opening, before any coach decisions. */
  openingId: string;
}

export function weeklyKey(now: Date): string {
  const monday = new Date(now.getTime());
  monday.setUTCDate(monday.getUTCDate() - (monday.getUTCDay() + 6) % 7);
  return monday.toISOString().slice(0, 10);
}

export function weeklySeed(week: string): number {
  return parseInt(cyrb53(`weekly-league:${week}`).slice(-8), 16);
}

export function weeklyOpeningId(state: GameState): string {
  const fixtures = state.competitions!.instances.flatMap(i => i.fixtures.map(f => [f.slot, f.homeId, f.awayId]));
  const players = state.squad.map(p => [p.catalogueId, p.position, p.stats, p.deal]);
  const pack = state.roguelite!.opening.pack.map(c => [c.cardId, c.kind === 'player' && c.player.catalogueId]);
  const facts = [WEEKLY_VERSIONS, players, fixtures, state.money, state.capAccount, state.settings.difficulty, pack];
  return cyrb53(canonicalLeagueJson(facts)).slice(-8).toUpperCase();
}

export function weeklyCode(challenge: WeeklyChallenge): string {
  return `${challenge.week} · ${challenge.openingId}`;
}

/** Unknown versions can resume for local play, but never join a comparison. */
export function validWeeklyCareer(state: GameState): boolean {
  const career = state.roguelite;
  const challenge = career?.weeklyChallenge;
  if (!career || !challenge || !state.cardWeek || career.mick || career.deckVersion !== undefined
    || career.startingClub !== 'local' || (state.pack ?? 'au') !== 'au'
    || career.libraryEarned || career.opening?.library.length || career.opening?.picks.length
    || career.opening?.pack.length !== OPENING_PACK_SIZE || state.settings?.difficulty !== 'normal') return false;
  const { week, rules, catalogue, deck, openingId } = challenge;
  if (typeof week !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(week)
    || typeof openingId !== 'string' || !/^[A-F0-9]{8}$/.test(openingId)
    || ![rules, catalogue, deck].every(Number.isSafeInteger) || rules < 1 || catalogue < 1 || deck < 0) return false;
  const monday = new Date(week + 'T00:00:00Z');
  if (!Number.isFinite(monday.getTime()) || weeklyKey(monday) !== week) return false;
  if (!career.opening.confirmed && rules === WEEKLY_VERSIONS.rules && catalogue === WEEKLY_VERSIONS.catalogue
    && deck === WEEKLY_VERSIONS.deck && openingId !== weeklyOpeningId(state)) return false;
  const seed = weeklySeed(week);
  return state.competitions?.leagueCareer?.scheduleSeed === seed && state.playerPopulation?.catalogue?.openingSeed === seed;
}

export function comparableWeek(state: GameState): boolean {
  const challenge = state.roguelite?.weeklyChallenge;
  return !!challenge && validWeeklyCareer(state)
    && challenge.rules === WEEKLY_VERSIONS.rules && challenge.deck === WEEKLY_VERSIONS.deck
    && challenge.catalogue === WEEKLY_VERSIONS.catalogue && challenge.catalogue === state.playerPopulation.catalogue?.openingVersion;
}
