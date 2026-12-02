// Stage 2's saved supporter milestones and outreach markers (#984,
// docs/specs/club-loop-stage-2.md, Save section and Milestones): new careers, the v59
// migration, the ladder as data, and every shape the save boundary refuses on load and
// on import. Nothing reads them in play yet (#985, #986, #987).
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { __setStorage, exportSave, importSave, installImportedSave, loadSlot, migrateState, MIGRATIONS, writeSlot } from '../../src/core/save';
import { validateInput } from '../../src/core/saveValidation';
import { GEAR_SAVE_VERSION, MISSIONS_SAVE_VERSION, SPONSORS_SAVE_VERSION, SUPPORTERS_SAVE_VERSION } from '../../src/core/saveVersions';
import { createNewGame, getState, openClubLoop, openOutreach, openSupporters, SAVE_VERSION, setState, type GameState, type OutreachState, type SupportersState } from '../../src/core/state';
import { setCareerNamespace } from '../../src/core/storage/local';
import { slotKey } from '../../src/core/storageKeys';
import { bus } from '../../src/core/events';
import { clearHeldWeek, clearSeasonHooks, clearTickHooks } from '../../src/core/time';
import { selectPack } from '../../src/content';
import { SPONSORS } from '../../src/data/sponsors';
import { SUPPORTER_MILESTONE, SUPPORTER_MILESTONES, SUPPORTER_MILESTONE_IDS } from '../../src/data/supporters';
import { OUTREACH_IDS } from '../../src/data/outreach';
import { supporterCount, supporterMilestoneReached, supporterMilestonesPassed } from '../../src/systems/supporters';
import { leagueCareer, playSlot } from '../helpers/clubLoopCareer';
import { withStage1ClubLoop, withStage3bClubLoop, withStage3aClubLoop, withStage4ClubLoop } from '../helpers/clubLoop';
import { acceptEntry, closeSeason, initialLeague } from '../helpers/leagueRollover';
import { bytes, installCupTestHooks } from '../helpers/openCupCareer';
import { leagueSlotState } from '../helpers/leagueSlot';

installCupTestHooks();
beforeEach(() => setCareerNamespace(null));

const clone = <T>(v: T): T => JSON.parse(JSON.stringify(v));
type Loose = Record<string, unknown>;

/** A career written as v58: the club loop as Stage 3b's sponsors left it. */
const asV58 = (s: GameState): Loose => ({ ...clone(withStage3bClubLoop(s)), version: SPONSORS_SAVE_VERSION });

/** A career written as v57: no sponsors yet either. */
const asV57 = (s: GameState): Loose => ({ ...clone(withStage4ClubLoop(s)), version: GEAR_SAVE_VERSION });

/** A career written as v56. */
const asV56 = (s: GameState): Loose => ({ ...clone(withStage3aClubLoop(s)), version: MISSIONS_SAVE_VERSION });

const empty = { supporters: { reached: [], seasonStart: 1200 }, outreach: { lastRun: {} } };

/** The reputation that is `count` supporters. */
const repFor = (count: number): number => (count - 300) / 30;

describe('the milestone ladder', () => {
  it('has the spec\'s five milestones: ids, counts, names and gifts', () => {
    expect(SUPPORTER_MILESTONES.map(m => [m.id, m.supporters, m.name, m.gift])).toEqual([
      ['regulars', 1350, 'The Hill Has Regulars', 20],
      ['standingRoom', 1500, 'Standing Room Only', 20],
      ['gotASong', 1800, 'They\'ve Got a Song Now', 30],
      ['awayBus', 2400, 'The Away Bus Is Full', 40],
      ['wholeTown', 3000, 'The Whole Town\'s Here', 50],
    ]);
  });

  it('is in ladder order, with ids that match and counts a reputation can make', () => {
    expect(SUPPORTER_MILESTONES.map(m => m.id)).toEqual([...SUPPORTER_MILESTONE_IDS]);
    const counts = SUPPORTER_MILESTONES.map(m => m.supporters);
    expect(counts).toEqual([...counts].sort((a, b) => a - b));
    for (const m of SUPPORTER_MILESTONES) {
      expect(SUPPORTER_MILESTONE[m.id]).toBe(m);
      expect(Number.isInteger(repFor(m.supporters))).toBe(true);
      expect(supporterCount(repFor(m.supporters))).toBe(m.supporters);
    }
  });

  it('is the ladder every supporter sponsor unlock names, with the same count', () => {
    const unlocks = Object.values(SPONSORS).flatMap(s => s.unlock.kind === 'supporters' ? [s.unlock] : []);
    expect(unlocks.length).toBeGreaterThan(0);
    for (const u of unlocks) {
      const rung = SUPPORTER_MILESTONES.find(m => m.id === u.milestone);
      expect(rung, `${u.milestone} is on the ladder`).toBeDefined();
      expect(rung!.supporters, `${u.milestone} count`).toBe(u.supporters);
    }
  });

  it('names the five outreach days the save keeps markers for', () => {
    expect(OUTREACH_IDS).toHaveLength(5);
    expect(new Set(OUTREACH_IDS).size).toBe(5);
  });
});

describe('supporterMilestonesPassed', () => {
  it('marks a milestone at its count and not one supporter short', () => {
    for (const m of SUPPORTER_MILESTONES) {
      expect(supporterMilestonesPassed(m.supporters)).toContain(m.id);
      expect(supporterMilestonesPassed(m.supporters - 1)).not.toContain(m.id);
    }
  });

  it('reaches none at the bottom and all five at the top, in ladder order', () => {
    expect(supporterMilestonesPassed(supporterCount(1))).toEqual([]);
    expect(supporterMilestonesPassed(supporterCount(30))).toEqual([]);
    expect(supporterMilestonesPassed(supporterCount(100))).toEqual([...SUPPORTER_MILESTONE_IDS]);
  });
});

describe('a new career', () => {
  it('starts with no milestone reached, the season at 1,200 and no outreach run', () => {
    expect(SAVE_VERSION).toBe(SUPPORTERS_SAVE_VERSION);
    expect(SUPPORTERS_SAVE_VERSION).toBeGreaterThan(SPONSORS_SAVE_VERSION);
    expect(openSupporters()).toEqual(empty.supporters);
    expect(openOutreach()).toEqual(empty.outreach);
    expect(createNewGame('Loop FC', 7).clubLoop).toMatchObject(empty);
    expect(openClubLoop(3)).toMatchObject(empty);
  });

  it('starts the season on the count the new club has', () => {
    const s = createNewGame('Loop FC', 7);
    expect(openSupporters().seasonStart).toBe(supporterCount(s.reputation));
  });

  it('gives each career its own markers', () => {
    const a = openSupporters();
    a.reached.push('regulars');
    const o = openOutreach();
    o.lastRun.karaokeNight = { season: 1, elapsedIntervals: 2 };
    expect(openSupporters()).toEqual(empty.supporters);
    expect(openOutreach()).toEqual(empty.outreach);
  });

  it('starts a League career the same way', async () => {
    const s = await leagueSlotState();
    expect(s.clubLoop).toMatchObject(empty);
  });
});

describe('supporterMilestoneReached', () => {
  it('reads the saved list, so a milestone the count has passed is not reached until it is marked', () => {
    const s = createNewGame('Loop FC', 7);
    const up = { ...s, reputation: 100 };
    for (const id of SUPPORTER_MILESTONE_IDS) expect(supporterMilestoneReached(up, id)).toBe(false);
    const marked = { ...up, clubLoop: { ...up.clubLoop, supporters: { reached: ['regulars', 'gotASong'] as SupportersState['reached'], seasonStart: 1200 } } };
    expect(SUPPORTER_MILESTONE_IDS.map(id => supporterMilestoneReached(marked, id))).toEqual([true, false, true, false, false]);
  });

  it('stays reached when the count has fallen below it', () => {
    const s = createNewGame('Loop FC', 7);
    const kept = { ...s, reputation: 1, clubLoop: { ...s.clubLoop, supporters: { reached: ['regulars'] as SupportersState['reached'], seasonStart: 1200 } } };
    expect(supporterCount(kept.reputation)).toBeLessThan(SUPPORTER_MILESTONE.regulars.supporters);
    expect(supporterMilestoneReached(kept, 'regulars')).toBe(true);
  });
});

describe('v59 migration', () => {
  it('follows v58', () => {
    expect(MIGRATIONS.find(m => m.to === SUPPORTERS_SAVE_VERSION)?.from).toBe(SPONSORS_SAVE_VERSION);
  });

  it('gives a v58 League career at the starting count the same data as a new one, and changes nothing else', async () => {
    await leagueCareer();
    for (let i = 0; i < 3; i++) playSlot();
    const s = getState();
    const old = asV58(s);
    const original = JSON.stringify(old);
    const result = migrateState(old);
    if (!result.ok) throw Error(result.message);
    expect(result.state).toEqual(s);
    expect(result.state.clubLoop).toMatchObject(empty);
    expect(JSON.stringify(old)).toBe(original);
  });

  it('marks regulars and standingRoom for a career at 1,560 supporters, pays no Snags, and sets the season to 1,560', async () => {
    await leagueCareer();
    for (let i = 0; i < 3; i++) playSlot();
    const s = getState();
    expect(repFor(1560)).toBe(42);
    const old = { ...asV58(s), reputation: 42, clubLoop: { ...(asV58(s).clubLoop as Loose), snags: 7, electrolytes: 12, smarts: 5 } };
    const original = JSON.stringify(old);
    const result = migrateState(old);
    if (!result.ok) throw Error(result.message);
    expect(supporterCount(result.state.reputation)).toBe(1560);
    expect(result.state.clubLoop.supporters).toEqual({ reached: ['regulars', 'standingRoom'], seasonStart: 1560 });
    expect(result.state.clubLoop.outreach).toEqual({ lastRun: {} });
    // No gift: the balances stay as saved.
    expect(result.state.clubLoop).toMatchObject({ snags: 7, electrolytes: 12, smarts: 5 });
    expect(JSON.stringify(old)).toBe(original);
  });

  it.each([
    [1, 330, []],
    [30, 1200, []],
    [34, 1320, []],
    [35, 1350, ['regulars']],
    [40, 1500, ['regulars', 'standingRoom']],
    [49, 1770, ['regulars', 'standingRoom']],
    [50, 1800, ['regulars', 'standingRoom', 'gotASong']],
    [70, 2400, ['regulars', 'standingRoom', 'gotASong', 'awayBus']],
    [90, 3000, [...SUPPORTER_MILESTONE_IDS]],
    [100, 3300, [...SUPPORTER_MILESTONE_IDS]],
  ])('marks every milestone a count already passes, at reputation %i (%i supporters)', (reputation, count, reached) => {
    const s = createNewGame('Old', 5);
    const old = { ...clone(withStage3bClubLoop(s)), version: SPONSORS_SAVE_VERSION, reputation };
    const result = migrateState(old);
    if (!result.ok) throw Error(result.message);
    expect(supporterCount(reputation)).toBe(count);
    expect(result.state.clubLoop.supporters).toEqual({ reached, seasonStart: count });
    expect(result.state.clubLoop.snags).toBe(0);
  });

  it('gives a v57 League career the same on the way through', async () => {
    await leagueCareer();
    for (let i = 0; i < 3; i++) playSlot();
    const s = getState();
    const result = migrateState(asV57(s));
    if (!result.ok) throw Error(result.message);
    expect(result.state).toEqual(s);
    expect(result.state.clubLoop).toMatchObject(empty);
  });

  it('gives a v56 League career the same on the way through', async () => {
    await leagueCareer();
    for (let i = 0; i < 3; i++) playSlot();
    const s = getState();
    const result = migrateState(asV56(s));
    if (!result.ok) throw Error(result.message);
    expect(result.state).toEqual(s);
  });

  it('migrates a v50 save through every step, from the reputation it had', () => {
    const { clubLoop: _loop, ...old } = { ...clone(createNewGame('Old', 9)), version: 50, season: 4, reputation: 42 };
    const result = migrateState(old);
    if (!result.ok) throw Error(result.message);
    expect(result.state.clubLoop.supporters).toEqual({ reached: ['regulars', 'standingRoom'], seasonStart: 1560 });
    expect(result.state.clubLoop.outreach).toEqual({ lastRun: {} });
    expect(result.state.clubLoop).toEqual({ ...openClubLoop(4, 0), supporters: result.state.clubLoop.supporters });
  });

  it('plays on from a migrated save exactly as from the career it came from', async () => {
    await leagueCareer(44);
    for (let i = 0; i < 2; i++) playSlot();
    const s = clone(getState());
    const migrated = migrateState(asV58(s));
    if (!migrated.ok) throw Error(migrated.message);
    expect(migrated.state).toEqual(s);
    const play = (from: GameState): GameState => {
      setState(clone(from));
      for (let i = 0; i < 4; i++) playSlot();
      return clone(getState());
    };
    const fromOriginal = play(s);
    const fromMigrated = play(migrated.state);
    expect(fromMigrated).toEqual(fromOriginal);
    // Nothing changes during play: no milestone is marked and no outreach day runs.
    expect(fromMigrated.clubLoop.supporters.reached).toEqual(s.clubLoop.supporters.reached);
    expect(fromMigrated.clubLoop.supporters.seasonStart).toBe(s.clubLoop.supporters.seasonStart);
    expect(fromMigrated.clubLoop.outreach).toEqual({ lastRun: {} });
    expect(fromMigrated.rngSeed).toBe(fromOriginal.rngSeed);
  });

  it('refuses supporters or outreach in a save that claims an older format', () => {
    const s = clone(createNewGame('Forged', 9));
    const forged = { ...asV58(s), clubLoop: s.clubLoop };
    for (const version of [SPONSORS_SAVE_VERSION, GEAR_SAVE_VERSION, MISSIONS_SAVE_VERSION, 55, 53]) {
      expect(migrateState({ ...forged, version }), `v${version}`).toMatchObject({ ok: false, reason: 'corrupt' });
    }
    // At v58 the sponsors are right, so the refusal is the supporters themselves.
    expect(migrateState({ ...forged, version: SPONSORS_SAVE_VERSION }))
      .toMatchObject({ message: expect.stringMatching(/supporter milestones or outreach markers from a later format/) });
    expect(validateInput({ ...forged, version: SPONSORS_SAVE_VERSION }, SPONSORS_SAVE_VERSION)).toBe('Invalid save data: club loop.');
    // Either part alone is enough.
    for (const only of ['supporters', 'outreach'] as const) {
      const loop = { ...(asV58(s).clubLoop as Loose), [only]: s.clubLoop[only] };
      expect(migrateState({ ...asV58(s), clubLoop: loop }), only)
        .toMatchObject({ ok: false, reason: 'corrupt', message: expect.stringMatching(/later format/) });
    }
  });
});

describe('a new season', () => {
  afterEach(() => { __setStorage(null); bus.clear(); clearHeldWeek(); clearTickHooks(); clearSeasonHooks(); selectPack('au'); setCareerNamespace(null); });

  it('sets the count it starts on, and keeps the milestones and outreach markers', async () => {
    const first = acceptEntry(await initialLeague());
    expect(first.clubLoop).toMatchObject(empty);
    const closed = closeSeason(first);
    // The close has moved reputation (results and the off-season drift). The season has not started: the start count is last season's.
    expect(closed.clubLoop.supporters.seasonStart).toBe(1200);
    const marked: GameState = { ...closed, reputation: 42, clubLoop: { ...closed.clubLoop,
      supporters: { reached: ['regulars'], seasonStart: 1200 },
      outreach: { lastRun: { karaokeNight: { season: 1, elapsedIntervals: 20 } } } } };
    const next = acceptEntry(marked);
    expect(next.season).toBe(2);
    expect(next.clubLoop.supporters).toEqual({ reached: ['regulars'], seasonStart: 1560 });
    expect(next.clubLoop.outreach).toEqual({ lastRun: { karaokeNight: { season: 1, elapsedIntervals: 20 } } });
    expect(validateInput(clone(next) as unknown as Loose, SAVE_VERSION)).toBeNull();
  });

  it('starts on the count after the close\'s results and drift', async () => {
    const closed = closeSeason(acceptEntry(await initialLeague()));
    const next = acceptEntry(closed);
    expect(next.clubLoop.supporters.seasonStart).toBe(supporterCount(closed.reputation));
    expect(next.reputation).toBe(closed.reputation);
  });
});

/** A League career three slots in. */
async function career(): Promise<GameState> {
  await leagueCareer();
  for (let i = 0; i < 3; i++) playSlot();
  return clone(getState());
}

function withSupporters(s: GameState, patch: Partial<SupportersState> | Loose): Loose {
  return { ...clone(s), clubLoop: { ...s.clubLoop, supporters: { ...s.clubLoop.supporters, ...patch } } };
}

function withOutreach(s: GameState, lastRun: unknown): Loose {
  return { ...clone(s), clubLoop: { ...s.clubLoop, outreach: { ...s.clubLoop.outreach, lastRun } } };
}

describe('save validation', () => {
  it('accepts a new career, every milestone, and every outreach day', async () => {
    const s = await career();
    expect(validateInput(clone(s) as unknown as Loose, SAVE_VERSION)).toBeNull();
    expect(validateInput(withSupporters(s, { reached: [...SUPPORTER_MILESTONE_IDS], seasonStart: 3300 }), SAVE_VERSION)).toBeNull();
    const now = s.competitions!.calendar!.elapsedIntervals;
    const all = Object.fromEntries(OUTREACH_IDS.map((id, i) => [id, { season: 1, elapsedIntervals: Math.min(i, now) }]));
    expect(validateInput(withOutreach(s, all), SAVE_VERSION)).toBeNull();
  });

  it('accepts any ladder-ordered subset, including a gap', async () => {
    const s = await career();
    for (const reached of [[], ['regulars'], ['standingRoom'], ['regulars', 'gotASong', 'wholeTown'], ['awayBus']])
      expect(validateInput(withSupporters(s, { reached }), SAVE_VERSION), reached.join()).toBeNull();
  });

  it('accepts a count that has passed a milestone not yet marked, and a milestone kept below its count', async () => {
    const s = await career();
    // Reputation 100 with nothing marked: milestones are marked when a slot settles.
    expect(validateInput({ ...clone(s), reputation: 100 }, SAVE_VERSION)).toBeNull();
    // Reputation 1 with a high milestone kept.
    expect(validateInput({ ...withSupporters(s, { reached: ['wholeTown'] }), reputation: 1 }, SAVE_VERSION)).toBeNull();
  });

  it('accepts every possible season start, 330 to 3,300 in steps of 30', async () => {
    const s = await career();
    for (let rep = 1; rep <= 100; rep++)
      expect(validateInput(withSupporters(s, { seasonStart: supporterCount(rep) }), SAVE_VERSION), `${rep}`).toBeNull();
  });

  it('accepts a day that ran in this slot or an earlier one', async () => {
    const s = await career();
    const now = s.competitions!.calendar!.elapsedIntervals;
    for (const slot of [{ season: 1, elapsedIntervals: 0 }, { season: 1, elapsedIntervals: now - 1 }, { season: 1, elapsedIntervals: now }])
      expect(validateInput(withOutreach(s, { karaokeNight: slot }), SAVE_VERSION)).toBeNull();
  });

  it('needs both parts at v59', async () => {
    const s = await career();
    const { supporters: _s, ...noSupporters } = s.clubLoop;
    expect(validateInput({ ...s, clubLoop: noSupporters }, SAVE_VERSION)).toBe('Invalid save data: club loop.');
    const { outreach: _o, ...noOutreach } = s.clubLoop;
    expect(validateInput({ ...s, clubLoop: noOutreach }, SAVE_VERSION)).toBe('Invalid save data: club loop.');
  });

  type Case = [string, (s: GameState) => Loose, string];
  const cases: Case[] = [
    ['an unknown milestone id', s => withSupporters(s, { reached: ['theWholeShed'] }), 'supporter milestones'],
    ['a milestone id of the wrong type', s => withSupporters(s, { reached: [1350] }), 'supporter milestones'],
    ['a repeated milestone', s => withSupporters(s, { reached: ['regulars', 'regulars'] }), 'supporter milestones'],
    ['a repeated milestone apart', s => withSupporters(s, { reached: ['regulars', 'gotASong', 'regulars'] }), 'supporter milestones'],
    ['milestones out of ladder order', s => withSupporters(s, { reached: ['standingRoom', 'regulars'] }), 'supporter milestones'],
    ['milestones in reverse', s => withSupporters(s, { reached: [...SUPPORTER_MILESTONE_IDS].reverse() }), 'supporter milestones'],
    ['reached that is not a list', s => withSupporters(s, { reached: 'regulars' }), 'supporter milestones'],
    ['a season start below the lowest count', s => withSupporters(s, { seasonStart: 300 }), 'supporter season start'],
    ['a season start of 0', s => withSupporters(s, { seasonStart: 0 }), 'supporter season start'],
    ['a season start above the top', s => withSupporters(s, { seasonStart: 3330 }), 'supporter season start'],
    ['a season start off the 30 steps', s => withSupporters(s, { seasonStart: 1201 }), 'supporter season start'],
    ['a season start that is a reputation, not a count', s => withSupporters(s, { seasonStart: 30 }), 'supporter season start'],
    ['a fractional season start', s => withSupporters(s, { seasonStart: 1200.5 }), 'supporter season start'],
    ['a negative season start', s => withSupporters(s, { seasonStart: -1200 }), 'supporter season start'],
    ['a season start that is text', s => withSupporters(s, { seasonStart: '1200' }), 'supporter season start'],
    ['a missing season start', s => {
      const { seasonStart: _x, ...rest } = s.clubLoop.supporters;
      return { ...clone(s), clubLoop: { ...s.clubLoop, supporters: rest } };
    }, 'supporters'],
    ['an unknown key on supporters', s => withSupporters(s, { count: 1200 }), 'supporters'],
    ['supporters that is not a record', s => ({ ...clone(s), clubLoop: { ...s.clubLoop, supporters: [] } }), 'supporters'],
    ['an unknown outreach day', s => withOutreach(s, { bingoNight: { season: 1, elapsedIntervals: 1 } }), 'outreach last run'],
    ['a negative last-run count', s => withOutreach(s, { karaokeNight: { season: 1, elapsedIntervals: -1 } }), 'outreach last run'],
    ['a fractional last-run count', s => withOutreach(s, { karaokeNight: { season: 1, elapsedIntervals: 1.5 } }), 'outreach last run'],
    ['a last run later than the career\'s calendar', s => withOutreach(s, { karaokeNight: { season: 1, elapsedIntervals: 99 } }), 'outreach last run'],
    ['a last run from a later season', s => withOutreach(s, { karaokeNight: { season: 2, elapsedIntervals: 0 } }), 'outreach last run'],
    ['a last run in season 0', s => withOutreach(s, { karaokeNight: { season: 0, elapsedIntervals: 0 } }), 'outreach last run'],
    ['a last run that is a bare calendar count', s => withOutreach(s, { karaokeNight: 2 }), 'outreach last run'],
    ['a last run with an extra key', s => withOutreach(s, { karaokeNight: { season: 1, elapsedIntervals: 1, week: 2 } }), 'outreach last run'],
    ['a last run that is null', s => withOutreach(s, { karaokeNight: null }), 'outreach last run'],
    ['lastRun that is a list', s => withOutreach(s, []), 'outreach'],
    ['an unknown key on outreach', s => ({ ...clone(s), clubLoop: { ...s.clubLoop, outreach: { ...s.clubLoop.outreach, cooldown: 3 } } }), 'outreach'],
    ['outreach with lastRun missing', s => ({ ...clone(s), clubLoop: { ...s.clubLoop, outreach: {} } }), 'outreach'],
    ['outreach that is not a record', s => ({ ...clone(s), clubLoop: { ...s.clubLoop, outreach: [] } }), 'outreach'],
  ];

  it.each(cases)('refuses %s', async (_name, make, label) => {
    const s = await career();
    expect(validateInput(make(s), SAVE_VERSION)).toBe(`Invalid save data: ${label}.`);
  });

  it('refuses each bad shape on load and on import, and leaves the career in the slot untouched', async () => {
    const s = await career();
    expect(writeSlot(1, s)).toBe(true);
    const kept = bytes.get(slotKey(1))!;
    for (const [name, make] of cases) {
      const text = JSON.stringify(make(s));
      expect(importSave(text).ok, name).toBe(false);
      expect(installImportedSave(text, 1).ok, name).toBe(false);
      expect(bytes.get(slotKey(1)), name).toBe(kept);
      bytes.set(slotKey(2), text);
      expect(loadSlot(2).status, name).toBe('corrupt');
      expect(bytes.get(slotKey(2)), name).toBe(text);
    }
    const loaded = loadSlot(1);
    if (loaded.status !== 'ok') throw Error(JSON.stringify(loaded));
    expect(loaded.state).toEqual(s);
  });
});

describe('the data survives the save boundary', () => {
  const full = (s: GameState): GameState => ({ ...s, clubLoop: { ...s.clubLoop,
    supporters: { reached: ['regulars', 'standingRoom', 'gotASong'], seasonStart: 1560 } satisfies SupportersState,
    outreach: { lastRun: { under9sChaosHour: { season: 1, elapsedIntervals: 1 }, karaokeNight: { season: 1, elapsedIntervals: 3 } } } satisfies OutreachState } });

  it('through save, reload, export and import', async () => {
    const s = full(await career());
    expect(writeSlot(1, s)).toBe(true);
    const loaded = loadSlot(1);
    if (loaded.status !== 'ok') throw Error(JSON.stringify(loaded));
    expect(loaded.state).toEqual(s);
    const text = exportSave(loaded.state);
    const imported = importSave(text);
    if (!imported.ok) throw Error(imported.message);
    expect(imported.state.clubLoop).toEqual(s.clubLoop);
    const installed = installImportedSave(text, 2);
    if (!installed.ok) throw Error(installed.message);
    const reloaded = loadSlot(2);
    if (reloaded.status !== 'ok') throw Error(JSON.stringify(reloaded));
    expect(reloaded.state.clubLoop).toEqual(s.clubLoop);
  });

  it('through the same four steps for a new career', async () => {
    const s = await career();
    expect(writeSlot(1, s)).toBe(true);
    const loaded = loadSlot(1);
    if (loaded.status !== 'ok') throw Error(JSON.stringify(loaded));
    expect(loaded.state.clubLoop).toMatchObject(empty);
    const imported = importSave(exportSave(loaded.state));
    if (!imported.ok) throw Error(imported.message);
    expect(imported.state.clubLoop).toMatchObject(empty);
  });

  it('through the same four steps for a migrated career', async () => {
    const s = await career();
    const old = { ...asV58(s), reputation: 42 };
    const migrated = migrateState(old);
    if (!migrated.ok) throw Error(migrated.message);
    expect(migrated.state.clubLoop.supporters).toEqual({ reached: ['regulars', 'standingRoom'], seasonStart: 1560 });
    expect(writeSlot(1, migrated.state)).toBe(true);
    const loaded = loadSlot(1);
    if (loaded.status !== 'ok') throw Error(JSON.stringify(loaded));
    expect(loaded.state.clubLoop).toEqual(migrated.state.clubLoop);
    const text = exportSave(loaded.state);
    const imported = importSave(text);
    if (!imported.ok) throw Error(imported.message);
    expect(imported.state.clubLoop).toEqual(migrated.state.clubLoop);
    // An older save imported as a file migrates the same way.
    const fromOld = importSave(JSON.stringify(old));
    if (!fromOld.ok) throw Error(fromOld.message);
    expect(fromOld.state.clubLoop.supporters).toEqual({ reached: ['regulars', 'standingRoom'], seasonStart: 1560 });
  });
});

describe('older helper shapes', () => {
  it('drops both parts when a career is written as Stage 1 left it', () => {
    const s = createNewGame('Loop FC', 7);
    const stage1 = withStage1ClubLoop(s);
    expect('supporters' in stage1.clubLoop).toBe(false);
    expect('outreach' in stage1.clubLoop).toBe(false);
  });
});
