// src/match/league/chase.ts — chasing the game late (#651, the chasing half):
// a side behind in the back end of the second half throws it about. One level
// in 0..1 from the margin, the clock and where it has the ball; the live sim
// (live/play.ts, kicks.ts, penalties.ts, restarts.ts) reads it to lean a few
// things it already does: chips mid-set, more passes, offloads and width, no
// long kick on the last, short kick-offs, a tap instead of a goal that can't
// win it. Pure: the live sim reads the match and draws the dice.

/**
 * The chase knobs (tuning reference §6). Overridable by name in balance
 * experiments (tuning.ts). `on` 0 is the match as before: nobody chases, no
 * new roll is drawn and every other knob here does nothing, every seed as
 * revision 29 played it. On since engine revision 30: over 1000 seeds a row,
 * lead changes, close finishes and last-minute deciders held within luck while
 * kicks, offloads and completion rose (run 20261210-045805-651-chasing-late-final).
 */
export const CHASE = {
  on: 1,
  /** A side behind in the second half with this many seconds or fewer left is chasing. */
  windowS: 90,
  /** A converted try: the deficit over this, rounded up, is the scores it needs. */
  scorePts: 6,
  /** Seconds one score takes. The level is scores × this over the seconds left, at most 1. */
  scoreS: 30,
  /** From deep: × up to (1 + this) at the own line, from nothing at halfway. */
  deepLean: 0.5,
  /** A half or five-eighth who has the ball chips and chases this often a catch, × the level. */
  chip: 0.3,
  /** A chasing side's chip with a defender under it: its kicker or the other half takes it this often. */
  chipRegather: 0.4,
  /** Added to the engaged carrier's pass chance, × the level. */
  pass: 0.1,
  /** Added to the plan's offload multiplier, × the level (a Tight side offloads too). */
  offload: 0.8,
  /** Added to the plan's width bias, × the level. */
  width: 0.25,
  /** Last tackle: the run and pass weights × (1 + this × the level); the kick is never long. */
  lastKeep: 1,
  /** Last tackle: a kick's chip weight + this × the level. */
  lastChip: 0.6,
  /** The kick-off after conceding: short this often, × the level (the regather is kickoff.short's). */
  shortKickoff: 1,
  /** A captain reads the defence as short with it this many metres less back, × the level. */
  quickTapM: 2,
};

/** What the chase reads. */
export interface ChaseRead {
  /** His side's points less theirs. */
  margin: number;
  /** In the match's last half (a single stretch counts). */
  finalHalf: boolean;
  /** Golden point: level by definition, nobody chases. */
  golden: boolean;
  /** Seconds left in the half (0 or less once the siren has gone). */
  leftS: number;
  /** Metres to the line his side attacks… */
  toLine: number;
  /** …on a field this long, try line to try line (60, 80 or 100 m). */
  fieldM: number;
}

/**
 * How hard a side chases, 0 (not at all) to 1 (everything): behind, in the
 * last `windowS` of the second half, scaled by the scores it needs against the
 * time left, and more from deep: nothing extra from halfway on, × (1 +
 * `deepLean`) at its own line, whatever the field's length. 2 behind with
 * 70 s left is about 0.43 at halfway (0.54 20 m from its own line on the 80 m
 * field); 10 behind with 40 s is 1.
 */
export function chaseLevel(r: ChaseRead): number {
  const c = CHASE;
  if (c.on <= 0 || r.golden || !r.finalHalf || r.margin >= 0 || r.leftS > c.windowS) return 0;
  const scores = Math.ceil(-r.margin / Math.max(1, c.scorePts));
  const need = (scores * c.scoreS) / Math.max(1, r.leftS);
  const half = r.fieldM / 2;
  const deep = half > 0 ? Math.min(1, Math.max(0, (r.toLine - half) / half)) : 0;
  return Math.min(1, need * (1 + c.deepLean * deep));
}

/** The last-tackle weights (lastTackle.ts) for a side chasing at `level`: run and pass × (1 + `lastKeep` × level). */
export function chaseLastWeights<K extends 'kick' | 'run' | 'pass'>(w: Record<K, number>, level: number): Record<K, number> {
  const keep = 1 + CHASE.lastKeep * level;
  const out = { ...w };
  for (const k of ['run', 'pass'] as K[]) out[k] = w[k] * keep;
  return out;
}

/** A penalty goal can't win or level it: still behind after the two. */
export function goalWontDo(margin: number, goalPoints: number): boolean {
  return margin + goalPoints < 0;
}
