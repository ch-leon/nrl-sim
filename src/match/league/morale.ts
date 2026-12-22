// src/match/league/morale.ts — what a player's head does to his match (BAK-208
// tuning §2): morale over 50 sharpens his Handling and Footy IQ for the
// afternoon, under 50 dulls them. His legs and his size are his own: a cranky
// winger is as quick as ever, he just drops it. No dice and no new rule: the
// live sim already reads those two stats for knock-ons, spilt kicks, ball lost
// in contact, dummies, intercepts and ball-watching. Overridable as `morale.*`.
import { MORALE, STAT_MAX } from '../../config';
import type { Player, PlayerStats } from '../../core/state';
import type { RosterEntry, TeamSheet } from '../../sim/events';

export const MORALE_EFFECT = {
  /** Share of Handling and Footy IQ gained at morale 100 and lost at 0; 0 turns morale off in the match. */
  swing: 0.15,
};

/** The stats morale moves. */
export const MORALE_STATS = ['handling', 'footyIQ'] as const satisfies readonly (keyof PlayerStats)[];

const clampStat = (n: number): number => Math.max(1, Math.min(STAT_MAX, n));

/** What his morale multiplies those stats by: 1 at neutral. */
export function moraleFactor(morale: number): number {
  return 1 + ((morale - MORALE.NEUTRAL) / MORALE.NEUTRAL) * MORALE_EFFECT.swing;
}

/** The whole points his morale adds to (or takes off) each stat, as the player page words it. */
export function moralePoints(p: Pick<Player, 'morale' | 'stats'>): { handling: number; footyIQ: number } {
  const points = (n: number): number => Math.round(clampStat(n * moraleFactor(p.morale)) - n);
  return { handling: points(p.stats.handling), footyIQ: points(p.stats.footyIQ) };
}

const mapMen = (sheet: TeamSheet, f: (e: RosterEntry) => RosterEntry): TeamSheet => ({
  ...sheet,
  ...(sheet.roster ? { roster: sheet.roster.map(f) } : {}),
  ...(sheet.bench ? { bench: sheet.bench.map(f) } : {}),
});

/** The sheet with each man's morale written beside his stats, which stay as they are. A neutral head is left off. */
export function withMorale(sheet: TeamSheet, moraleOf: (entry: RosterEntry) => number | undefined): TeamSheet {
  return mapMen(sheet, (e) => {
    const morale = moraleOf(e);
    return morale === undefined || morale === MORALE.NEUTRAL ? e : { ...e, morale };
  });
}

/** The same, from the squad the sheet was picked from. */
export function withSquadMorale(sheet: TeamSheet, squad: readonly Player[]): TeamSheet {
  const morale = new Map(squad.map((p) => [p.id, p.morale] as const));
  return withMorale(sheet, (e) => (e.id === undefined ? undefined : morale.get(e.id)));
}

/**
 * The two sheets with every man's morale on his Handling and Footy IQ. Applied
 * after the rating spread (spread.ts), which keeps a fifth of the gap between
 * two sides' averages and would all but cancel a whole squad's mood.
 */
export function moraleSheets(home: TeamSheet, away: TeamSheet): [TeamSheet, TeamSheet] {
  const men = (sheet: TeamSheet): readonly RosterEntry[] => [...(sheet.roster ?? []), ...(sheet.bench ?? [])];
  const play = (sheet: TeamSheet): TeamSheet => (MORALE_EFFECT.swing === 0 || men(sheet).every((e) => e.morale === undefined) ? sheet
    : mapMen(sheet, (e) => {
      if (e.morale === undefined || !e.stats) return e;
      const stats = { ...e.stats };
      for (const key of MORALE_STATS) stats[key] = clampStat(stats[key] * moraleFactor(e.morale));
      return { ...e, stats };
    }));
  return [play(home), play(away)];
}
