import { careerActionClock } from '../core/season';
import { discoveredFreeAgents } from '../systems/playerCareer';
// UI-only recruitment advice (docs/specs/recruit-redesign.md): who would make the side
// better, and who the club can sign now. No pool changes, state writes or dice.
import type { GameState, Player, Position } from '../core/state';
import { SQUAD_CAP } from '../config';
import { overallRating, playerStars, positionLabel } from '../data/player';
import { signingFee } from '../systems/freeagency';
import { capRoomFor, salaryDemand } from '../systems/cap';
import { potentialStars } from '../systems/potential';
import { LINEUP_SLOTS, POSITION_SHORT, positionFit, effectiveRating, resolveLineup } from '../systems/lineup';
import { awayPlayerIds } from '../systems/playerAssignments';
import { ordinal } from '../utils/ordinal';

/** Cash for the fee and room under this season's cap, with a squad place free. */
export function recruitAffordable(state: GameState, p: Player): boolean {
  return state.squad.length < SQUAD_CAP
    && signingFee(state, p) <= state.money
    && capRoomFor(state.squad, state.capAccount, careerActionClock(state).season, salaryDemand(p));
}

/**
 * What a young man's line says he grows to (SuperCOOKED 34): "Grows to ★★★★½" when his
 * ceilings are at least a star above where he is now and he is 23 or under; else null. Pure.
 */
export function growsToText(p: Player): string | null {
  if (p.age > 23 || !p.ceilings) return null;
  const to = potentialStars(p);
  if (to < playerStars(p) + 1) return null;
  return `Grows to ${'★'.repeat(Math.floor(to))}${Number.isInteger(to) ? '' : '½'}`;
}

/** Today's starting side, worked out once for a whole list of fit lines. */
export interface FitContext { squad: readonly Player[]; starters: readonly (Player | null)[] }

export function recruitFitContext(state: GameState): FitContext {
  return { squad: state.squad, starters: resolveLineup(state.lineup, state.squad, awayPlayerIds(state)).starters };
}

/**
 * A free agent's place in your side (the card's fit line):
 * - `starts`: he beats today's starter at his best-fit slot (green).
 * - `grows`: 23 or under with a star to grow, and would not start (gold).
 * - `depth`: would not start, and ranks ahead of someone at his position (plain).
 * - `bench`: would not start and ranks last at his position (muted): he adds nothing there.
 */
export interface RecruitFit {
  kind: 'starts' | 'grows' | 'depth' | 'bench';
  /** "Starts: +7 on Brady at CE", "Grows to ★★★★ · depth now", "Depth: 4th prop", "Wouldn't start: 3rd winger". */
  text: string;
  /** His rating at his best-fit slot less the starter's there; at or below 0 he would not start. */
  gain: number;
  slot: Position;
  /** The starter he would beat there (null for an empty slot). */
  over: Player | null;
  /** His effective rating at the slot, and the starter's (0 for an empty slot). */
  his: number;
  theirs: number;
}

const surname = (p: Player): string => p.name.split(' ').pop() ?? p.name;
/** "centre", "five-eighth": a position as a sentence says it. */
export const positionWord = (pos: Position): string => positionLabel(pos).toLowerCase();

/**
 * The fit line (docs/specs/recruit-redesign.md §3), from the same gain the Coach's pick
 * has always used: his rating at his best-fit starting slot (`positionFit`, `effectiveRating`)
 * against today's starter there (`resolveLineup`). Of a pair of slots (the wingers) he is
 * set against the weaker man; a tie is no gain, and goes to the first slot in lineup order.
 * His rank at his position counts the squad as it is: a squad man rated the same stays ahead. Pure.
 */
export function recruitFit(state: GameState, p: Player, ctx: FitContext = recruitFitContext(state)): RecruitFit {
  const best = Math.max(...LINEUP_SLOTS.map((pos) => positionFit(p.position, pos)));
  type At = { gain: number; slot: Position; over: Player | null; his: number; theirs: number };
  let at: At | undefined;
  for (const [i, pos] of LINEUP_SLOTS.entries()) {
    if (positionFit(p.position, pos) !== best) continue;
    const over = ctx.starters[i] ?? null;
    const his = effectiveRating(p, pos);
    const theirs = over ? effectiveRating(over, pos) : 0;
    if (!at || his - theirs > at.gain) at = { gain: his - theirs, slot: pos, over, his, theirs };
  }
  if (!at) throw new Error('no lineup slot'); // a best fit always matches a slot
  if (at.gain > 0) {
    const text = at.over ? `Starts: +${at.gain} on ${surname(at.over)} at ${POSITION_SHORT[at.slot]}` : `Starts: fills ${POSITION_SHORT[at.slot]}`;
    return { kind: 'starts', text, ...at };
  }
  const grows = growsToText(p);
  if (grows) return { kind: 'grows', text: `${grows} · depth now`, ...at };
  const ovr = overallRating(p);
  const mates = ctx.squad.filter((m) => m.position === p.position);
  const rank = 1 + mates.filter((m) => overallRating(m) >= ovr).length;
  const place = `${ordinal(rank)} ${positionWord(p.position)}`;
  return mates.length === 0 || rank <= mates.length
    ? { kind: 'depth', text: `Depth: ${place}`, ...at }
    : { kind: 'bench', text: `Wouldn't start: ${place}`, ...at };
}

/** The sign bar's second line: "Starts ahead of Brady: 62 vs 55 at centre", or the fit line. */
export function fitBarText(fit: RecruitFit): string {
  if (fit.kind !== 'starts') return fit.text;
  return fit.over
    ? `Starts ahead of ${surname(fit.over)}: ${fit.his} vs ${fit.theirs} at ${positionWord(fit.slot)}`
    : `Starts at ${positionWord(fit.slot)}: nobody there now`;
}

/** Which players the Recruit screen lists (§2). */
export type RecruitView = 'upgrades' | 'canSign' | 'all';

export interface RecruitPools {
  /** Signable now and would start ahead of someone: biggest gain first. */
  upgrades: Player[];
  /** Everyone the club can sign now: biggest gain first. */
  canSign: Player[];
  /** The whole discovered pool, best first. */
  all: Player[];
  fits: ReadonlyMap<string, RecruitFit>;
  /** The Coach's pick: the biggest affordable gain (then the cheaper fee, then the id). Null when nobody would start. */
  pickId: string | null;
}

const cmpId = (a: Player, b: Player): number => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;

/** The three lists and their fit lines. Deterministic; never writes the state. */
export function recruitPools(state: GameState): RecruitPools {
  const ctx = recruitFitContext(state);
  const all = discoveredFreeAgents(state).sort((a, b) => overallRating(b) - overallRating(a) || cmpId(a, b));
  const fits = new Map(all.map((p) => [p.id, recruitFit(state, p, ctx)] as const));
  const gain = (p: Player): number => fits.get(p.id)!.gain;
  const fee = new Map(all.map((p) => [p.id, signingFee(state, p)] as const));
  const canSign = all.filter((p) => recruitAffordable(state, p))
    .sort((a, b) => gain(b) - gain(a) || fee.get(a.id)! - fee.get(b.id)! || cmpId(a, b));
  const upgrades = canSign.filter((p) => gain(p) > 0);
  return { upgrades, canSign, all, fits, pickId: upgrades[0]?.id ?? null };
}
