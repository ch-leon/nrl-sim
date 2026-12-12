// One small device-local record per slot. A continuation without its opening
// has unknown history and can contribute fixture totals, never new-career firsts.
import { coachMilestonesKey } from '../core/storageKeys';
import type { StorageLike } from '../core/storage/local';
import type { KickoffDelay } from './events';

interface Milestones {
  seed: number | null;
  openedAt: number;
  enrolled: boolean;
  firstFixture: string | null;
  secondStarted: boolean;
  seen: string[];
  season: number;
  fixtureMarks: string[];
}

function read(raw: string | null): Milestones | null {
  if (!raw) return null;
  try {
    const m = JSON.parse(raw);
    return m && (m.seed === null || Number.isFinite(m.seed)) && Number.isFinite(m.openedAt)
      && typeof m.enrolled === 'boolean' && (m.firstFixture === null || typeof m.firstFixture === 'string')
      && typeof m.secondStarted === 'boolean' && Number.isInteger(m.season)
      && Array.isArray(m.seen) && Array.isArray(m.fixtureMarks) ? m : null;
  } catch { return null; }
}

export function kickoffDelay(ms: number): KickoffDelay {
  const minutes = ms / 60_000;
  if (minutes < 1) return 'under_1m';
  if (minutes < 5) return '1_to_5m';
  if (minutes < 15) return '5_to_15m';
  return minutes < 60 ? '15_to_60m' : '1h_plus';
}

export function localDay(time: number): number {
  const d = new Date(time);
  return d.getFullYear() * 10_000 + (d.getMonth() + 1) * 100 + d.getDate();
}

export function openMilestones(storage: StorageLike | null, slot: number, seed: number | null, fresh: boolean, now: number) {
  const key = coachMilestonesKey(slot);
  const blank: Milestones = { seed, openedAt: now, enrolled: fresh, firstFixture: null, secondStarted: false,
    seen: [], season: 0, fixtureMarks: [] };
  let stored: Milestones | null = null;
  try { stored = read(storage?.getItem(key) ?? null); } catch { storage = null; }
  let record = !fresh && stored?.seed === seed ? stored : blank;
  if (record === blank) {
    try { storage?.setItem(key, JSON.stringify(record)); } catch { storage = null; }
  }
  function stillOwnsSlot(): boolean {
    if (!storage) return true;
    try {
      const latest = read(storage.getItem(key));
      if (!latest || latest.seed !== seed || latest.openedAt !== record.openedAt || latest.enrolled !== record.enrolled) return false;
      record = latest;
      return true;
    } catch { return false; }
  }
  function update(change: (m: Milestones) => boolean): boolean {
    try {
      if (!stillOwnsSlot()) return false;
      if (!change(record)) return false;
      try { storage?.setItem(key, JSON.stringify(record)); } catch { storage = null; }
      return true;
    } catch { return false; }
  }
  return {
    openedAt: record.openedAt,
    stillOwnsSlot,
    startFixture(id: string): 0 | 1 | 2 {
      let ordinal: 0 | 1 | 2 = 0;
      update(m => {
        if (!m.enrolled || m.secondStarted || m.firstFixture === id) return false;
        if (m.firstFixture === null) { m.firstFixture = id; ordinal = 1; }
        else { m.secondStarted = true; ordinal = 2; }
        return true;
      });
      return ordinal;
    },
    first(name: string): boolean {
      return update(m => {
        if (!m.enrolled || m.seen.includes(name)) return false;
        m.seen.push(name);
        return true;
      });
    },
    fixtureOnce(season: number, id: string, action: string): boolean {
      return update(m => {
        if (season < m.season) return false;
        if (m.season !== season) { m.season = season; m.fixtureMarks = []; }
        const mark = action + ':' + id;
        if (m.fixtureMarks.includes(mark)) return false;
        m.fixtureMarks.push(mark);
        return true;
      });
    },
  };
}
