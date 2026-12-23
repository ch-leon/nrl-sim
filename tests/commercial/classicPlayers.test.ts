// #835 (Leon, 26 Nov 2026): anyone who had a Classic career keeps the full game for new League
// careers. Recorded once for the device when the Classic save is retired, flag on or off.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { __resetDemo, demoBlocked, isGrandfathered, recordFirstRun, setDemoSlot, slotEntitlements } from '../../src/commercial/demo';
import { __resetEntitlementService } from '../../src/commercial/entitlements';
import { __setCommercial } from '../../src/commercial/flags';
import {
  __setStorage, captureSlot, deleteRetiredClassicSave, deleteSlot, installImportedSave, listRetiredClassicSaves, loadSlot, retireClassicSaves,
  retireClassicSavesForPlayer, setActiveSlot, writeSlot,
} from '../../src/core/save';
import { createNewGame, type GameState } from '../../src/core/state';
import { setCareerNamespace, setMirroredStorage } from '../../src/core/storage/local';
import { bootNativeMirror } from '../../src/core/storage/native';
import { beginNativeCheckpointBoot } from '../../src/core/storage/nativeCheckpoint';
import { fileForKey, type NativeFiles, type NativeMirror } from '../../src/core/storage/nativeMirror';
import {
  CLASSIC_PLAYER_KEY, CORRUPT_SAVE_KEY, DEV_TEST_PREFIX, LEGACY_SAVE_KEY, recoveryKey, retiredNoticeKey, retiredSaveKey, slotKey,
} from '../../src/core/storageKeys';
import { initLeague } from '../../src/systems/fixtures';
import { startLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { leagueSlotState } from '../helpers/leagueSlot';
import { installLocks } from '../helpers/writerLocks';
import { localClub } from '../prologue/local';
import { stubLocalStorage, type MemStorage } from './memStorage';

function classicRaw(name = 'Old Club', seed = 9): string {
  const state = createNewGame(name, seed);
  state.league = initLeague(state);
  return JSON.stringify(state);
}

/** A later page load of a commercial build, playing `slot`. */
function commercialRun(slot: number): void {
  setActiveSlot(slot);
  __setCommercial(true);
  __resetDemo();
  __resetEntitlementService();
  setDemoSlot(slot);
}

async function newLeagueCareer(slot: number, clubName: string): Promise<GameState> {
  setActiveSlot(slot);
  const result = await startLeagueCareer({ clubName, seed: 835 }, { slot, expectedOriginal: captureSlot(slot).raw });
  if (!result.ok) throw new Error(result.message);
  return result.state;
}

/** `state` past the last week the demo ever allowed. */
const later = (state: GameState): GameState => ({ ...state, week: 20 });

/** Refuse writes of `key` until the returned function is called. */
function refuseWrites(storage: MemStorage, key: string, how: 'throw' | 'drop' = 'throw'): () => void {
  const write = storage.setItem;
  storage.setItem = (k, v) => {
    if (k !== key) return write(k, v);
    if (how === 'throw') throw new DOMException('full', 'QuotaExceededError');
  };
  return () => { storage.setItem = write; };
}

let storage: MemStorage;
beforeEach(() => {
  storage = stubLocalStorage();
  __setCommercial(false);
  __resetDemo();
  __resetEntitlementService();
});
afterEach(() => {
  beginNativeCheckpointBoot(false);
  setMirroredStorage(null);
  setCareerNamespace(null);
  __setStorage(null);
  __setCommercial(null);
  __resetDemo();
  __resetEntitlementService();
  vi.unstubAllGlobals();
});

describe('a former Classic player keeps the full game (#835)', () => {
  it('in a different slot, under a different club name', async () => {
    storage.setItem(slotKey(1), classicRaw());
    retireClassicSaves(); // the public build, commercial flag off
    const state = await newLeagueCareer(3, 'Brand New Club');
    deleteSlot(1);

    commercialRun(3);
    recordFirstRun([]); // nothing left for the slot-and-name rule to match
    expect(isGrandfathered(3, state)).toBe(true);
    expect(slotEntitlements(state)).toMatchObject({ tier: 'standard', source: 'grandfathered' });
    expect(demoBlocked(later(state))).toBe(false);
  });

  it('for a club started from Grand Final Week', async () => {
    storage.setItem(slotKey(3), classicRaw());
    retireClassicSaves();
    commercialRun(1);
    const state = await localClub(true);
    expect(state.prologue).toBeTruthy();
    expect(demoBlocked(state)).toBe(false);
  });

  it('but someone who never had one gets the demo, with or without Grand Final Week', async () => {
    await retireClassicSavesForPlayer();
    retireClassicSaves();
    const state = await newLeagueCareer(2, 'Newcomers');
    writeSlot(2, state); // an ordinary autosave
    retireClassicSaves();
    expect(storage.map.has(CLASSIC_PLAYER_KEY)).toBe(false);
    commercialRun(2);
    recordFirstRun([]);
    expect(isGrandfathered(2, state)).toBe(false);
    expect(demoBlocked(later(state))).toBe(true);
    commercialRun(1);
    expect(demoBlocked(await localClub())).toBe(true);
  });
});

describe('every way a Classic save is retired writes the record, commercial flag off', () => {
  const routes: Record<string, () => unknown> = {
    'entering the title': () => { storage.setItem(slotKey(2), classicRaw()); retireClassicSaves(); },
    'entering the title with slot locks': () => {
      installLocks();
      storage.setItem(slotKey(2), classicRaw());
      return retireClassicSavesForPlayer();
    },
    'a save from before slots': () => { storage.setItem(LEGACY_SAVE_KEY, classicRaw()); retireClassicSaves(); },
    'starting a League career over it': () => {
      storage.setItem(slotKey(2), classicRaw());
      return newLeagueCareer(2, 'Local');
    },
    'importing a League career over it': async () => {
      const league = JSON.stringify(await leagueSlotState('Imported'));
      storage.setItem(slotKey(2), classicRaw());
      expect(installImportedSave(league, 2).ok).toBe(true);
    },
    'deleting its slot': () => { storage.setItem(slotKey(2), classicRaw()); deleteSlot(2); },
  };
  it.each(Object.keys(routes))('%s', async (route) => {
    await routes[route]!();
    expect(storage.getItem(CLASSIC_PLAYER_KEY)).toBe('1');
    expect(listRetiredClassicSaves()).toHaveLength(1);
  });

  it('except in a developer playtest career', () => {
    setCareerNamespace(DEV_TEST_PREFIX);
    storage.setItem(DEV_TEST_PREFIX + slotKey(1), classicRaw());
    retireClassicSaves();
    expect(deleteRetiredClassicSave(listRetiredClassicSaves()[0]!)).toBe(true);
    expect([...storage.map.keys()].some((key) => key.includes(CLASSIC_PLAYER_KEY))).toBe(false);
  });
});

describe('players whose Classic save was retired before the record existed', () => {
  const league = JSON.stringify({ version: 35, competitions: { leagueCareer: { phase: 'active' } } });
  const traces: Record<string, () => void> = {
    'an archive': () => storage.setItem(retiredSaveKey(2), JSON.stringify([classicRaw()])),
    'an archive in the first, unwrapped layout': () => storage.setItem(retiredSaveKey(2), classicRaw()),
    'only the retirement notice': () => storage.setItem(retiredNoticeKey(3), '1'),
    'a Classic original kept for recovery': () => storage.setItem(recoveryKey(1), JSON.stringify([league, classicRaw()])),
    'a Classic original under the older recovery key': () => storage.setItem(CORRUPT_SAVE_KEY, classicRaw()),
  };
  it.each(Object.keys(traces))('%s is enough, and the next title screen records it', (trace) => {
    traces[trace]!();
    commercialRun(1);
    expect(isGrandfathered(1, { clubName: 'Anything' })).toBe(true); // before the record is written
    retireClassicSaves();
    expect(storage.getItem(CLASSIC_PLAYER_KEY)).toBe('1');
  });

  it('League originals kept for recovery, or unreadable ones, are not evidence', () => {
    storage.setItem(recoveryKey(1), JSON.stringify([league, '{broken']));
    storage.setItem(recoveryKey(2), '{broken');
    storage.setItem(CORRUPT_SAVE_KEY, league);
    retireClassicSaves();
    expect(storage.map.has(CLASSIC_PLAYER_KEY)).toBe(false);
    commercialRun(1);
    expect(isGrandfathered(1, { clubName: 'Anything' })).toBe(false);
  });
});

describe('deleting the archive, and storage that refuses the record', () => {
  it('keeps the full game once every trace of the Classic save is deleted', () => {
    // Archived before this change, and deleted without another title screen in between.
    storage.setItem(retiredSaveKey(1), JSON.stringify([classicRaw()]));
    storage.setItem(retiredNoticeKey(1), '1');
    expect(deleteRetiredClassicSave(listRetiredClassicSaves()[0]!)).toBe(true);
    expect([...storage.map.keys()]).toEqual([CLASSIC_PLAYER_KEY]);
    commercialRun(2);
    expect(isGrandfathered(2, { clubName: 'Next Club' })).toBe(true);
  });

  it.each(['throw', 'drop'] as const)('a refused record (%s) still archives the save, and is retried on the next title', async (how) => {
    const raw = classicRaw();
    storage.setItem(slotKey(2), raw);
    const allow = refuseWrites(storage, CLASSIC_PLAYER_KEY, how);
    const state = await newLeagueCareer(2, 'Local');
    expect(listRetiredClassicSaves().map((save) => save.raw)).toEqual([raw]);
    expect(storage.map.has(CLASSIC_PLAYER_KEY)).toBe(false);
    commercialRun(2);
    expect(isGrandfathered(2, state)).toBe(true); // the archive speaks for it meanwhile
    allow();
    retireClassicSaves();
    expect(storage.getItem(CLASSIC_PLAYER_KEY)).toBe('1');
  });

  it('Delete keeps an archive whose record cannot be written', () => {
    const raw = classicRaw();
    storage.setItem(retiredSaveKey(1), JSON.stringify([raw]));
    const allow = refuseWrites(storage, CLASSIC_PLAYER_KEY);
    const [archive] = listRetiredClassicSaves();
    expect(deleteRetiredClassicSave(archive!)).toBe(false);
    expect(listRetiredClassicSaves().map((save) => save.raw)).toEqual([raw]);
    allow();
    expect(deleteRetiredClassicSave(archive!)).toBe(true);
    expect(storage.getItem(CLASSIC_PLAYER_KEY)).toBe('1');
  });

  it('Delete works on full storage: the record goes in once the archive has made room', () => {
    storage.setItem(retiredSaveKey(1), JSON.stringify([classicRaw()]));
    const write = storage.setItem;
    storage.setItem = (k, v) => {
      if (k === CLASSIC_PLAYER_KEY && storage.map.has(retiredSaveKey(1))) throw new DOMException('full', 'QuotaExceededError');
      write(k, v);
    };
    expect(deleteRetiredClassicSave(listRetiredClassicSaves()[0]!)).toBe(true);
    expect([...storage.map.keys()]).toEqual([CLASSIC_PLAYER_KEY]);
  });

  it('an archive that cannot be written leaves the Classic save in its slot', () => {
    const raw = classicRaw();
    storage.setItem(slotKey(2), raw);
    refuseWrites(storage, retiredSaveKey(2));
    expect(retireClassicSaves()).toBe(true);
    expect(storage.getItem(slotKey(2))).toBe(raw);
    expect(loadSlot(2).status).toBe('ok');
  });
});

describe('the iPhone build', () => {
  it('keeps the record in its native copy when the web view loses everything', async () => {
    const files = new Map<string, string>();
    const native: NativeFiles = {
      list: async () => [...files.keys()],
      exists: async (name) => files.has(name),
      read: async (name) => { const text = files.get(name); if (text === undefined) throw new Error('missing'); return text; },
      write: async (name, text) => void files.set(name, text),
      rename: async (from, to) => { files.set(to, files.get(from)!); files.delete(from); },
      remove: async (name) => void files.delete(name),
    };
    const boot = async (web: MemStorage): Promise<NativeMirror> => {
      let mirror!: NativeMirror;
      await bootNativeMirror({
        ios: true, storage: web, keys: () => [...web.map.keys()], loadFiles: async () => native,
        install: (mirrored, m) => { mirror = m; setMirroredStorage(mirrored); }, log: vi.fn(),
      });
      return mirror;
    };
    storage.setItem(slotKey(2), classicRaw());
    const mirror = await boot(storage);
    retireClassicSaves();
    expect(deleteRetiredClassicSave(listRetiredClassicSaves()[0]!)).toBe(true);
    await mirror.idle();
    expect(files.get(fileForKey(CLASSIC_PLAYER_KEY))).toBe('1');

    const cleared = stubLocalStorage();
    await boot(cleared);
    expect([...cleared.map.keys()]).toEqual([CLASSIC_PLAYER_KEY]);
    commercialRun(1);
    expect(isGrandfathered(1, { clubName: 'Next Club' })).toBe(true);
  });
});
