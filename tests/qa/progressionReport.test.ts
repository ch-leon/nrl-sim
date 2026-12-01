import { describe, expect, it } from 'vitest';
import { PROGRESSION } from '../../src/config';
import { AU_CAREER_PROFILE } from '../../src/content/career/au';
import { FACILITY_CATALOG } from '../../src/data/facility';
import { overallRating, shownStats } from '../../src/data/player';
import { progressionReportMarkdown, runProgressionReport } from '../../src/qa/progressionReport';
import { ageMod, levelPointSpendMode, setSpendMode } from '../../src/systems/training';

describe('three-season progression report (#541)', () => {
  it('replays a full seeded matrix, even with the ambient manual spending flag', () => {
    const auto = runProgressionReport(541);
    const prior = levelPointSpendMode();
    try {
      setSpendMode('manual');
      const manual = runProgressionReport(541);
      expect(manual).toEqual(auto);
      expect(progressionReportMarkdown(manual)).toBe(progressionReportMarkdown(auto));
    } finally {
      setSpendMode(prior);
    }
    const different = runProgressionReport(542);
    expect(different.workload).not.toEqual(auto.workload);
    expect(new Set(auto.rows.map(r => [r.ageGroup, r.potential, r.setup].join('/'))).size).toBe(27);
    const shown = shownStats(auto.position);
    const startingOveralls = new Set(auto.rows.map(r => r.initialOverall));
    expect(startingOveralls.size).toBe(1);
    for (const age of [19, 25, 31]) {
      const atAge = auto.rows.filter(r => r.initialAge === age);
      expect(atAge).toHaveLength(9);
      const starters = atAge.filter(r => r.setup === 'none');
      expect(starters[0]!.ceilingOverall).toBeLessThan(starters[1]!.ceilingOverall);
      expect(starters[1]!.ceilingOverall).toBeLessThan(starters[2]!.ceilingOverall);
      for (const row of starters) {
        const matched = atAge.filter(other => other.potential === row.potential);
        expect(matched.map(m => m.statCeilings)).toEqual([row.statCeilings, row.statCeilings, row.statCeilings]);
        expect(matched[0]!.years[2]!.level).toBeLessThan(matched[1]!.years[2]!.level);
        expect(matched[1]!.years[2]!.level).toBeLessThan(matched[2]!.years[2]!.level);
      }
    }
    for (const row of auto.rows) {
      expect(row.years.map(y => y.age)).toEqual([row.initialAge, row.initialAge + 1, row.initialAge + 2]);
      expect(row.overallChange).toBeCloseTo(row.years[2]!.overall - row.initialOverall);
      for (const year of row.years) {
        expect(year.overall).toBe(overallRating({ position: auto.position, stats: year.stats }));
        for (const stat of shown) expect(year.stats[stat]).toBeLessThanOrEqual(row.statCeilings[stat]!);
      }
    }
    expect(auto.rows.find(r => r.ageGroup === 'veteran')!.overallChange).toBeLessThan(0);
    expect(progressionReportMarkdown(auto)).toContain('Weeks to first level');
    expect(progressionReportMarkdown(auto)).toContain('Season 1 | Season 2 | Season 3 | Overall change');
  }, 30_000);

  it('matches the calendar and the starter XP and moment receipts without capping levels at the ceiling', () => {
    const report = runProgressionReport(541);
    const starts = report.workload.flatMap(s => s.matches);
    const { calendarSlots, trialSlots, divisions, startingDivisionId } = AU_CAREER_PROFILE;
    const division = divisions.find(d => d.id === startingDivisionId)!;
    expect(report.weeksPerSeason).toBe(calendarSlots.length);
    expect(starts).toHaveLength((trialSlots.length + division.regularSlots.length) * 3);
    expect(starts.some(m => m.tries > 0)).toBe(true);
    expect(starts.some(m => m.lineBreaks > 0)).toBe(true);
    expect(starts.some(m => m.playerOfMatch)).toBe(true);
    expect(report.facilities[2]!.training.map(f => f.defId).sort()).toEqual(
      Object.values(FACILITY_CATALOG).filter(f => f.training).map(f => f.id).sort(),
    );
    expect(report.facilities[2]!.xpMultiplier).toBe(1 + PROGRESSION.FACILITY_XP_CAP);
    for (const year of report.workload) {
      expect(year.matches.filter(m => m.kind === 'trial').map(m => m.slot)).toEqual(trialSlots);
      expect(year.matches.filter(m => m.kind === 'regular').map(m => m.slot)).toEqual(division.regularSlots);
    }
    for (const row of report.rows) {
      const factor = report.facilities.find(f => f.setup === row.setup)!.xpMultiplier;
      let earned = 0;
      let week = 0;
      let first: number | null = null;
      for (const [i, workload] of report.workload.entries()) {
        const year = row.years[i]!;
        const previousLevel = 1 + Math.floor(earned / PROGRESSION.XP_PER_LEVEL + 1e-9);
        for (const slot of calendarSlots) {
          const match = workload.matches.find(m => m.slot === slot.id);
          const matchXP = match ? PROGRESSION.STARTER_XP + PROGRESSION.TRY_XP * match.tries +
            PROGRESSION.LINE_BREAK_XP * match.lineBreaks + PROGRESSION.POTM_XP * Number(match.playerOfMatch) : 0;
          earned += (PROGRESSION.WEEKLY_XP + matchXP) * factor * ageMod(year.age);
          week++;
          if (first === null && earned >= PROGRESSION.XP_PER_LEVEL - 1e-9) first = week;
        }
        const total = (year.level - 1) * PROGRESSION.XP_PER_LEVEL + year.xpTowardNextLevel;
        expect(total).toBeCloseTo(earned, 8);
        expect(year.gained).toBe(year.level - previousLevel);
      }
      expect(row.weeksToFirstLevel).toBe(first);
    }
  }, 30_000);
});
