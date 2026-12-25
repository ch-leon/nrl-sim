// src/systems/renewalReasons.ts — why one player's signing-on fee is above or below the
// usual rate: his morale now, what he remembers of the club, and his attitude to money.
// Pure: read from the career, nothing is rolled. It moves the fee only; his pay follows
// his ability (cap.ts renewalAsk). Every line here is shown beside the price.
import { MORALE, RENEWAL_REASONS as R } from '../config';
import type { GameState, Player } from '../core/state';
import { overallRating } from '../data/player';
import { startsPromise } from './miniMissions/promises';
import { hashString } from './rivals';

export type Attitude = 'loyal' | 'money';
export const ATTITUDE_WORDS: Record<Attitude, { name: string; blurb: string }> = {
  loyal: { name: 'Loyal', blurb: 'Takes a smaller fee to stay where he is.' },
  money: { name: 'Money first', blurb: 'Wants a bigger fee to sign again.' },
};

/** His attitude for life, from his fixed id, so every save already has one. Most players have none. */
export function attitudeOf(p: Pick<Player, 'id'>): Attitude | null {
  const roll = hashString(`attitude:${p.id}`) % 100;
  return roll < R.LOYAL_SHARE ? 'loyal' : roll < R.LOYAL_SHARE + R.MONEY_SHARE ? 'money' : null;
}

/** `pct`: what it adds to the fee, as a share of the usual one. */
export interface FeeReason { text: string; pct: number }

/** His club's first-choice match-day squad: the nine and the bench. */
const FIRST_CHOICE = 13;

function gameTime(state: Pick<GameState, 'squad' | 'season'>, p: Player): FeeReason | null {
  const mine = p.seasonStats;
  if (!mine || mine.season !== state.season) return null;
  const { games, benched = 0, leftOut = 0 } = mine;
  const available = games + benched + leftOut;
  if (available < R.MIN_GAMES) return null;
  if (games / available >= R.REGULAR_SHARE) return { text: `Started ${games} of ${available} games`, pct: R.REGULAR };
  if ((games + benched) / available >= R.FORGOTTEN_SHARE) return null;
  const better = state.squad.filter(o => !o.junior && !o.departed && overallRating(o) > overallRating(p)).length;
  if (better >= FIRST_CHOICE) return null; // a squad player does not expect a game
  const picked = games + benched;
  return { text: picked ? `Picked in only ${picked} of ${available} games` : `Not picked in ${available} games`, pct: R.FORGOTTEN };
}

/** Everything he brings up, dearest first. Empty when he just wants the usual fee. */
export function feeReasons(state: GameState, p: Player): FeeReason[] {
  const out: FeeReason[] = [];
  const morale = Math.round(Math.max(-1, Math.min(1, (MORALE.NEUTRAL - p.morale) / R.MORALE_SPAN)) * R.MORALE * 100) / 100;
  if (Math.abs(morale) >= R.MORALE_MIN) out.push({ text: morale < 0 ? 'Happy here' : 'Unhappy here', pct: morale });
  const played = gameTime(state, p);
  if (played) out.push(played);
  const promise = startsPromise(state, p.id)?.outcome;
  if (promise === 'kept') out.push({ text: 'You kept your word', pct: R.PROMISE_KEPT });
  if (promise === 'broken') out.push({ text: 'You broke your word', pct: R.PROMISE_BROKEN });
  const joined = p.joinedSeason;
  if (joined !== undefined) {
    const seasons = state.season - joined + 1;
    if (seasons >= R.LONG_SEASONS) out.push({ text: `${seasons} seasons at the club`, pct: R.LONG_SERVICE });
    if (state.history.some(h => h.premiership && h.season >= joined)) out.push({ text: 'Won a title with you', pct: R.TITLE });
  }
  const attitude = attitudeOf(p);
  if (attitude) out.push({ text: ATTITUDE_WORDS[attitude].name, pct: attitude === 'loyal' ? R.LOYAL : R.MONEY });
  return out.sort((a, b) => b.pct - a.pct);
}

/** The reasons together, held between the two limits. */
export function feeSwing(reasons: readonly FeeReason[]): number {
  const total = reasons.reduce((sum, r) => sum + Math.round(r.pct * 100), 0) / 100;
  return Math.max(R.MIN, Math.min(R.MAX, total));
}

/** "−10%", "+15%". */
export const swingText = (pct: number): string => `${pct < 0 ? '−' : '+'}${Math.abs(Math.round(pct * 100))}%`;
