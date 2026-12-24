// Scout fog (#544): what the club can see of a player's potential.
import { beforeEach, describe, expect, it } from 'vitest';
import { createNewGame, getState, type GameState, type Player } from '../../src/core/state';
import { initLeague } from '../../src/systems/fixtures';
import { potentialKnown, potentialView, potentialViewText } from '../../src/systems/scouting';
import { potentialStars } from '../../src/systems/potential';
import { playerStars } from '../../src/data/player';
import { growsToText } from '../../src/ui/recruitShortlist';
import { playerPageModel } from '../../src/ui/screens/player';

const flat = (n: number): Player['stats'] => ({ speed: n, strength: n, stamina: n, handling: n, kicking: n, footyIQ: n });
const LEVELS = [0, 1, 2, 3] as const;
const at = (level: number, s: GameState = getState()): GameState =>
  ({ ...s, facilities: level === 0 ? [] : [{ id: 'so', defId: 'scoutOffice', level, gx: 0, gy: 0 }] as unknown as GameState['facilities'] });
let base: Player;
/** Somebody else's player: `now` and `ceiling` are flat ratings. */
const other = (id: string, now: number, ceiling: number, over: Partial<Player> = {}): Player =>
  ({ ...base, id, age: 20, stats: flat(now), ceilings: flat(ceiling), junior: false, clubHistory: undefined, ...over }) as Player;
const ids = Array.from({ length: 400 }, (_, i) => `person_${i}`);

beforeEach(() => { const s = createNewGame('Fog', 544); initLeague(s); base = getState().squad[0]!; });

describe('scout fog on potential (#544)', () => {
  it('always holds the real potential, never starts under his stars, and each level sits inside the last', () => {
    for (const id of ids.slice(0, 60)) for (const now of [5, 40, 55, 70, 85]) for (const ceiling of [5, 40, 55, 70, 85, 100]) {
      if (ceiling < now) continue;
      const p = other(id, now, ceiling);
      const views = LEVELS.map((l) => potentialView(at(l), p));
      views.forEach((v, l) => {
        expect(v.low).toBeLessThanOrEqual(potentialStars(p));
        expect(v.high).toBeGreaterThanOrEqual(potentialStars(p));
        expect(v.low).toBeGreaterThanOrEqual(playerStars(p));
        expect(v.high).toBeLessThanOrEqual(5);
        // As wide as the level says, unless his own stars leave less room under five.
        expect(v.high - v.low).toBe(Math.min([1.5, 1, 0.5, 0][l]!, 5 - playerStars(p)));
        if (l > 0) {
          expect(v.low).toBeGreaterThanOrEqual(views[l - 1]!.low);
          expect(v.high).toBeLessThanOrEqual(views[l - 1]!.high);
        }
      });
      expect(views[3]).toEqual({ low: potentialStars(p), high: potentialStars(p), exact: true });
    }
  });

  it('from 31 the range is half a star at most, inside the one he had at 30, and only level 3 changes it', () => {
    for (const id of ids.slice(0, 60)) {
      const old = other(id, 48, 54, { age: 31 });
      for (const l of [0, 1, 2] as const) {
        const v = potentialView(at(l), old);
        const before = potentialView(at(l), { ...old, age: 30 });
        expect(v.high - v.low).toBe(0.5);
        expect(v.low).toBeGreaterThanOrEqual(before.low);
        expect(v.high).toBeLessThanOrEqual(before.high);
        expect(v.low <= potentialStars(old) && v.high >= potentialStars(old)).toBe(true);
      }
      expect(potentialViewText(at(0), old)).toMatch(/ · a level 3 Scout Office shows it exactly$/);
      expect(potentialView(at(3), old).exact).toBe(true);
    }
  });

  it('favours no place in the range when it is free to slide', () => {
    for (const [level, places] of [[0, 4], [1, 3], [2, 2]] as const) {
      const seen = new Map<number, number>();
      for (const id of ids) {
        const p = other(id, 5, 55); // room above and below, so the range never slides
        const place = (potentialStars(p) - potentialView(at(level), p).low) * 2;
        seen.set(place, (seen.get(place) ?? 0) + 1);
      }
      expect([...seen.keys()].sort()).toEqual(Array.from({ length: places }, (_, i) => i));
      for (const n of seen.values()) expect(n / ids.length).toBeGreaterThan(0.7 / places);
    }
  });

  it('shows the same range every time, whatever the week, and learns nothing new as he improves', () => {
    const nextYear: GameState = { ...at(0), week: 9, season: 3, rngSeed: 7 };
    for (const id of ids.slice(0, 100)) {
      const p = other(id, 40, 72);
      const first = potentialView(at(0), p);
      expect(potentialView(nextYear, structuredClone(p))).toEqual(first);
      const later = potentialView(at(0), other(id, 62, 72));
      expect(later.low).toBe(Math.max(first.low, playerStars(other(id, 62, 72))));
      expect(later.high).toBeGreaterThanOrEqual(first.high);
    }
  });

  it('your squad, former players and Academy prospects are exact with no Scout Office', () => {
    const s = at(0);
    for (const p of s.squad) expect(potentialView(s, p)).toEqual({ low: potentialStars(p), high: potentialStars(p), exact: true });
    const spell = { clubId: s.clubId } as NonNullable<Player['clubHistory']>['spells'][number];
    expect(potentialKnown(s, other('x', 40, 72, { clubHistory: { academyDiscountUsed: true, spells: [spell] } as unknown as NonNullable<Player['clubHistory']> }))).toBe(true);
    // He left before careers kept club histories: no spells, only the mark his release made.
    expect(potentialKnown(s, other('x', 40, 72, { departed: true, clubHistory: { spells: [], academyDiscountUsed: true } }))).toBe(true);
    expect(potentialKnown(s, other('x', 40, 72, { junior: true }))).toBe(true);
    expect(potentialKnown(s, other('x', 40, 72))).toBe(false);
  });

  it("the player page hides a rival's stat ceilings with his potential, and level 3 shows both", () => {
    const club = getState().league.clubs.find((c) => c.squad?.length)!;
    const p = other('rival', 40, 72);
    for (const ctx of [{ kind: 'freeAgent' }, { kind: 'rival', club }] as const) {
      const fogged = playerPageModel(p, ctx, at(0));
      expect(fogged.potential).toMatch(/^Potential: ★+½? to ★+½? · a Scout Office narrows it$/);
      expect(fogged.stats.every((st) => st.ceiling === undefined)).toBe(true);
      expect(playerPageModel(p, ctx, at(1)).potential).toMatch(/ · a better Scout Office narrows it$/);
      const known = playerPageModel(p, ctx, at(3));
      expect(known.potential).toBe('Potential: ★★★★½');
      expect(known.stats.map((st) => st.ceiling)).toEqual([72, 72, 72, 72]);
    }
    const own = getState().squad[0]!;
    expect(playerPageModel(own, { kind: 'squad' }, at(0)).stats.every((st) => st.ceiling !== undefined)).toBe(true);
  });

  it('two men with the same range read the same, whatever their real potential', () => {
    const byText = new Map<string, Set<number>>();
    for (const id of ids) for (const ceiling of [48, 54, 60, 66, 72]) {
      const p = other(id, 40, ceiling);
      const { low, high } = potentialView(at(0), p);
      const key = `${low}-${high}`;
      const words = `${growsToText(at(0), p)}|${potentialViewText(at(0), p)}`;
      const seen = byText.get(key) ?? new Set<number>();
      seen.add(potentialStars(p));
      byText.set(key, seen);
      expect(words).toContain(growsToText(at(0), p) ? `–${high === 5 ? 5 : Math.floor(high)}` : 'null');
    }
    expect([...byText.values()].some((reals) => reals.size > 1)).toBe(true);
  });
});
