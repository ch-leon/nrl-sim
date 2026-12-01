// #541: fixed-workload player development measurement, with no career/store writes.
import { PROGRESSION } from '../config';
import { AU_CAREER_PROFILE } from '../content/career/au';
import type { PlacedFacility, Player } from '../core/state';
import { FACILITY_CATALOG, type FacilityDefId } from '../data/facility';
import { generatePlayerAround, overallRating, shownStats } from '../data/player';
import { runMatch } from '../match/league/match';
import { STANDARD_POSITIONS, teamSheetFromSquad } from '../match/league/sheets';
import type { MatchResult, TeamSheet } from '../sim/events';
import { agePlayer } from '../systems/aging';
import { createCeilings, potentialStars } from '../systems/potential';
import { foldEvents, playerOfTheMatch } from '../systems/stats';
import { applyMatchXp, facilityXpMultiplier, spendByFocus, trainWeek } from '../systems/training';
import { makeRng } from '../utils/rng';

export const DEFAULT_PROGRESSION_REPORT_SEED = 541;
const YEARS = 3;
const AGE_GROUPS = [{ label: 'young', age: 19 }, { label: 'peak', age: 25 }, { label: 'veteran', age: 31 }] as const;
const POTENTIAL_GROUPS = [{ label: 'low', fraction: 1 / 8 }, { label: 'mid', fraction: 1 / 2 }, { label: 'high', fraction: 7 / 8 }] as const;
const HEADROOM_SAMPLE = 64;
const FOCAL_NAME = 'Progression Prospect';

type Setup = 'none' | 'good' | 'maxed';
type Age = typeof AGE_GROUPS[number]['label'];
type Potential = typeof POTENTIAL_GROUPS[number]['label'];

function place(defIds: readonly FacilityDefId[], level: PlacedFacility['level']): PlacedFacility[] {
  return defIds.map((defId, i) => ({ defId, level, id: `qa-${defId}`, x: i % 3 * 3, y: Math.floor(i / 3) * 3 }));
}

const facilitiesBySetup = () => [
  { setup: 'none', facilities: [] },
  { setup: 'good', facilities: place(['trainingPaddock', 'weightsRoom'], 2) },
  { setup: 'maxed', facilities: place(Object.values(FACILITY_CATALOG).filter(def => def.training).map(def => def.id), 3) },
] satisfies { setup: Setup; facilities: PlacedFacility[] }[];

interface MatchReceipt {
  slot: number;
  kind: 'trial' | 'regular';
  seed: number;
  tries: number;
  lineBreaks: number;
  playerOfMatch: boolean;
}

interface PlayedMatch {
  receipt: MatchReceipt;
  result: MatchResult;
}

interface Year {
  season: number;
  age: number;
  level: number;
  gained: number;
  xpTowardNextLevel: number;
  unspentPoints: number;
  stats: Player['stats'];
  overall: number;
  overallChange: number;
}

interface ProgressionRow {
  ageGroup: Age;
  potential: Potential;
  setup: Setup;
  playerId: string;
  initialAge: number;
  initialStats: Player['stats'];
  statCeilings: Player['ceilings'];
  initialOverall: number;
  ceilingOverall: number;
  potentialStars: number;
  weeksToFirstLevel: number | null;
  years: Year[];
  overallChange: number;
}

export interface ProgressionReport {
  schema: 1;
  seed: number;
  profile: string;
  position: Player['position'];
  weeksPerSeason: number;
  trialStartsPerSeason: number;
  regularStartsPerSeason: number;
  facilities: { setup: Setup; training: { defId: FacilityDefId; level: PlacedFacility['level'] }[]; xpMultiplier: number }[];
  workload: { season: number; matches: MatchReceipt[] }[];
  rows: ProgressionRow[];
}

const ceilingOverall = (p: Player): number => shownStats(p.position).reduce((sum, stat) => sum + p.ceilings[stat]!, 0) / 4;

// Choose natural headroom tiers *within* each age's creation bands using equal
// starting stats. No synthetic ceilings and no accidental Workhorse/Young Gun
// XP multiplier; agePlayer keeps the age-linked veteran trait.
function potentialPlayers(base: Player, age: number, ids: readonly string[]) {
  const aged = agePlayer({ ...base, age: age - 1, traits: [] });
  const pool = ids.map(id => {
    const player = { ...aged, id };
    return { ...player, ceilings: createCeilings(player) };
  }).sort((a, b) => ceilingOverall(a) - ceilingOverall(b));
  return POTENTIAL_GROUPS.map(({ label, fraction }) => ({
    potential: label, player: pool[Math.floor(pool.length * fraction)]!,
  }));
}

function checkCeilings(p: Player, initial: Player): void {
  const keys = shownStats(p.position);
  for (const key of keys) {
    if (!Number.isFinite(p.stats[key]) || p.ceilings[key] !== initial.ceilings[key] || p.stats[key] > p.ceilings[key]!) {
      throw new Error(`Ceiling invariant failed for ${p.id}: ${key}`);
    }
  }
}

function commonWorkload(seed: number, base: Player): {
  home: TeamSheet; away: TeamSheet;
  schedule: typeof AU_CAREER_PROFILE.calendarSlots;
  seasons: Map<number, PlayedMatch>[];
  trials: number;
  regular: number;
} {
  const rng = makeRng(seed);
  const squad = (prefix: string, protagonist?: Player) => STANDARD_POSITIONS.map((position, i) =>
    protagonist?.position === position ? protagonist : {
      ...generatePlayerAround(rng, 55, { age: 25, position }),
      name: `${prefix} ${i + 1}`,
    });
  const home = teamSheetFromSquad(squad('QA Home', base), 'qa-progression-home', 'QA Home', ['#285157', '#eee']);
  const away = teamSheetFromSquad(squad('QA Away'), 'qa-progression-away', 'QA Away', ['#903136', '#eee']);
  if (home.roster?.filter(p => p.id === base.id).length !== 1) throw new Error('Fixed workload player did not start');
  const profile = AU_CAREER_PROFILE;
  const division = profile.divisions.find(entry => entry.id === profile.startingDivisionId);
  if (!division) throw new Error('No starting division for the AU progression calendar');
  const trialSlots = new Set(profile.trialSlots);
  const regularSlots = new Set(division.regularSlots);
  const seasons = Array.from({ length: YEARS }, () => {
    const played = new Map<number, PlayedMatch>();
    for (const { id: slot } of profile.calendarSlots) {
      if (!trialSlots.has(slot) && !regularSlots.has(slot)) continue;
      const matchSeed = rng.int(0, 0xffffffff);
      // A controlled healthy starter load. Results are real, but replayed
      // across all cells so development doesn't rewrite match opportunities.
      const result = runMatch(home, away, { seed: matchSeed, injuryRate: 0 });
      const tally = foldEvents(result.events, home.clubId).get(base.name);
      const potm = playerOfTheMatch(result, home.clubId, away.clubId);
      played.set(slot, {
        result,
        receipt: {
          slot, seed: matchSeed, kind: trialSlots.has(slot) ? 'trial' : 'regular',
          tries: tally?.tries ?? 0, lineBreaks: tally?.lineBreaks ?? 0,
          playerOfMatch: potm?.teamId === home.clubId && potm.name === base.name,
        },
      });
    }
    return played;
  });
  return { home, away, schedule: profile.calendarSlots, seasons, trials: trialSlots.size, regular: regularSlots.size };
}

/** The default full run measures 3 age bands × 3 potential tiers × 3 XP setups. */
export function runProgressionReport(seed = DEFAULT_PROGRESSION_REPORT_SEED): ProgressionReport {
  if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw new Error('Seed must be a 32-bit unsigned integer');
  const rng = makeRng(seed);
  const base = { ...generatePlayerAround(rng, 55, { age: 25, position: 'prop' }), traits: [], name: FOCAL_NAME };
  const ids = Array.from({ length: HEADROOM_SAMPLE }, (_, i) => `qa-progression-${rng.int(0, 0xffffffff)}-${i}`);
  const fixture = commonWorkload(rng.int(0, 0xffffffff), base);
  const setups = facilitiesBySetup();
  const initialOverall = overallRating(base);
  const rows: ProgressionRow[] = [];
  for (const age of AGE_GROUPS) for (const { potential, player: initial } of potentialPlayers(base, age.age, ids)) {
    // Match XP keys appearance on id and moments on name. Only the focal id
    // differs in this replay; the result's match names remain a perfect match.
    const ownSheet = { ...fixture.home, roster: fixture.home.roster!.map(p => p.id === base.id ? { ...p, id: initial.id } : p) };
    for (const { setup, facilities } of setups) {
      let player = initial;
      let weeks = 0;
      let weeksToFirstLevel: number | null = null;
      const years = fixture.seasons.map((matches, index): Year => {
        if (index > 0) player = agePlayer(player);
        const startingLevel = player.level ?? 1;
        const startingOverall = overallRating(player);
        for (const { id: slot } of fixture.schedule) {
          weeks++;
          // Bank then spend with the production rule regardless of any ambient
          // QA/global auto-spend setting. Weekly training precedes the match.
          player = spendByFocus(trainWeek(player, facilities, 'balanced', true));
          checkCeilings(player, initial);
          const played = matches.get(slot);
          if (played) {
            player = spendByFocus(applyMatchXp([player], ownSheet, played.result,
              ownSheet.clubId, fixture.away.clubId, facilities, 'balanced', true)[0]!);
            checkCeilings(player, initial);
          }
          if (weeksToFirstLevel === null && (player.level ?? 1) > 1) weeksToFirstLevel = weeks;
        }
        const level = player.level ?? 1;
        const overall = overallRating(player);
        return {
          season: index + 1, age: player.age, level, gained: level - startingLevel,
          xpTowardNextLevel: player.xp ?? 0, unspentPoints: player.unspentPoints ?? 0,
          stats: player.stats, overall, overallChange: overall - startingOverall,
        };
      });
      rows.push({
        ageGroup: age.label, potential, setup, playerId: initial.id, initialAge: age.age,
        initialStats: initial.stats, statCeilings: initial.ceilings, initialOverall,
        ceilingOverall: ceilingOverall(initial), potentialStars: potentialStars(initial),
        weeksToFirstLevel, years, overallChange: overallRating(player) - initialOverall,
      });
    }
  }
  return {
    schema: 1, seed, profile: AU_CAREER_PROFILE.id, position: base.position,
    weeksPerSeason: fixture.schedule.length, trialStartsPerSeason: fixture.trials, regularStartsPerSeason: fixture.regular,
    facilities: setups.map(({ setup, facilities }) => ({
      setup, training: facilities.map(({ defId, level }) => ({ defId, level })), xpMultiplier: facilityXpMultiplier(facilities),
    })),
    workload: fixture.seasons.map((matches, i) => ({ season: i + 1, matches: [...matches.values()].map(m => m.receipt) })),
    rows,
  };
}

export function progressionReportMarkdown(report: ProgressionReport): string {
  const signed = (n: number): string => `${n < -0.0005 ? '−' : '+'}${Math.abs(n).toFixed(2)}`;
  return [
    '# Three-season XP progression',
    '',
    `Seed ${report.seed}, ${report.profile}, healthy starting ${report.position}: ${report.weeksPerSeason} training weeks, ${report.trialStartsPerSeason} trials and ${report.regularStartsPerSeason} regular starts per season. No finals or optional events.`,
    'The same match results are replayed for every cell. Potential is the starting headroom rank within this age, not an absolute star tier.',
    `Levels start at 1 (${PROGRESSION.XP_PER_LEVEL} XP per level). Each season cell is end level (+levels gained) / overall change. Overall uses the unrounded four-stat mean.`,
    '',
    `Facility XP multipliers: ${report.facilities.map(s => `${s.setup} ×${s.xpMultiplier.toFixed(2)}`).join(', ')}.`,
    '',
    '| Age | Potential | Facilities | Starting overall | Overall ceiling (stars) | Weeks to first level | Season 1 | Season 2 | Season 3 | Overall change |',
    '| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...report.rows.map(r => `| ${r.ageGroup} (${r.initialAge}) | ${r.potential} | ${r.setup} | ${r.initialOverall.toFixed(2)} | ${r.ceilingOverall.toFixed(2)} (${r.potentialStars}★) | ${r.weeksToFirstLevel ?? 'not reached'} | ${r.years.map(y => `L${y.level} (+${y.gained}) / ${signed(y.overallChange)}`).join(' | ')} | ${signed(r.overallChange)} |`),
    '',
  ].join('\n');
}
