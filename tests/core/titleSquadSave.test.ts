// The squad behind each League title, recorded from save v66 (#578).
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { migrateState, MIGRATIONS } from '../../src/core/save';
import { validateInput } from '../../src/core/saveValidation';
import { ECONOMY_SINKS_SAVE_VERSION, TITLE_SQUAD_SAVE_VERSION } from '../../src/core/saveVersions';
import { loadState, SAVE_VERSION, type GameState } from '../../src/core/state';
import { generateLeagueCareerUIFixtures } from '../../src/qa/leagueCareer';
import { asOldSave } from '../../src/qa/soak';
import { closeScreen } from '../../src/ui/dom';
import { openHistoryScreen } from '../../src/ui/screens/history';
import { stubDocument, type StubNode } from '../ui/stubDom';

const saves = new Map<string, GameState>();
beforeAll(async () => {
  const run = await generateLeagueCareerUIFixtures({ pack: 'au', seed: 42, seasons: 2, titleRewards: true, snapshot: (name, s) => saves.set(name, s) });
  expect(run.problems).toEqual([]);
}, 240_000);
afterEach(() => { closeScreen(); vi.unstubAllGlobals(); });

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));
const closed = (season = 1) => clone(saves.get(`season-${season}-closed`)!);
const trophies = (s: GameState): StubNode => {
  stubDocument();
  loadState(s);
  const history = openHistoryScreen() as unknown as StubNode;
  history.querySelector('[data-seg="trophies"]')?.click();
  return history;
};

describe('recording it', () => {
  it('keeps everyone at the club in the week the title was won', () => {
    const s = closed();
    const league = s.history[0]!.league!;
    expect(s.history[0]!.premiership).toBe(true);
    expect(league.titleSquad).toEqual(s.squad.map(p => [p.id, p.name]));
    // Decided in the calendar's last week, so nobody can have come or gone since.
    expect(league.lastPlayerFinal!.fixtureId).toBe(league.final!.fixtureId);
    expect(league.lastPlayerFinal!.slot).toBe(s.competitions!.calendar!.slots.length);
  });

  it('stays as it was after the next season, and costs under 1.5 KB a title', () => {
    const first = closed().history[0]!.league!.titleSquad!;
    const later = closed(2);
    expect(later.history[0]!.league!.titleSquad).toEqual(first);
    expect(later.squad.map(p => p.id)).not.toEqual(first.map(([id]) => id));
    expect(JSON.stringify(first).length).toBeLessThan(1500);
  });
});

describe('older saves', () => {
  it('follows v65, and an old title gets no squad', () => {
    expect(SAVE_VERSION).toBeGreaterThanOrEqual(TITLE_SQUAD_SAVE_VERSION);
    expect(MIGRATIONS.find(m => m.to === TITLE_SQUAD_SAVE_VERSION)?.from).toBe(ECONOMY_SINKS_SAVE_VERSION);
    const old = clone(closed(2)) as Omit<GameState, 'version'> & { version: number };
    for (const row of old.history) delete row.league!.titleSquad;
    old.version = ECONOMY_SINKS_SAVE_VERSION;
    const loaded = migrateState(old);
    if (!loaded.ok) throw Error(loaded.message);
    expect(loaded.outcome).toBe('valid');
    expect(loaded.state).toEqual({ ...old, version: SAVE_VERSION });
    const titles = trophies(loaded.state).querySelectorAll('[data-league-title]');
    expect(titles).toHaveLength(2);
    for (const title of titles) {
      expect(title.words()).toContain('No squad on record. You won this before the game started keeping them.');
      expect(title.querySelector('[data-trophy-player-id]')).toBeNull();
    }
  });

  it('refuses a squad labelled with an older format, a squad without a title and a broken one', () => {
    const early = { ...closed(), version: ECONOMY_SINKS_SAVE_VERSION };
    expect(migrateState(early)).toMatchObject({ ok: false, reason: 'corrupt', message: expect.stringMatching(/title-winning squad from a later format/) });
    expect(asOldSave(closed(), ECONOMY_SINKS_SAVE_VERSION).history).not.toEqual(closed().history);
    for (const bad of [[], [['id']], [['id', '']], [['a', 'A'], ['a', 'B']], [['a', 'A', 1]], 'squad']) {
      const s = closed();
      (s.history[0]!.league as unknown as Record<string, unknown>).titleSquad = bad;
      expect(validateInput(s as unknown as Record<string, unknown>, SAVE_VERSION)).toBeTruthy();
    }
  });
});

it('shows each title with its squad under Trophies, newest first, and changes nothing', () => {
  const s = closed(2);
  const before = JSON.stringify(s);
  const titles = trophies(s).querySelectorAll('[data-league-title]');
  expect(titles.map(t => t.getAttribute('data-league-title'))).toEqual(['2', '1']);
  for (const [i, title] of titles.entries()) {
    const squad = s.history[1 - i]!.league!.titleSquad!;
    expect(title.words()).toContain('The squad that won it');
    expect(title.querySelectorAll('[data-trophy-player-id]').map(li => li.words().trim())).toEqual(squad.map(([, name]) => name));
  }
  expect(JSON.stringify(s)).toBe(before);
});
