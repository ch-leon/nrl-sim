import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  __setStorage, __unlockSaves, captureDeleteSlotTarget, capturePlayerSlot, CLASSIC_ARCHIVE_UNCONFIRMED, deleteSlotForPlayer, flushSaveMeta,
  getSlotSummaries, installImportedSave, installImportedSaveForPlayer, listRetiredClassicSaves, loadCareer,
  retireClassicSaves, setActiveSlot, writeSlot,
} from '../../src/core/save';
import { createNewGame } from '../../src/core/state';
import { setMirroredStorage, type StorageLike } from '../../src/core/storage/local';
import { fileForKey, startNativeMirror, type NativeFiles } from '../../src/core/storage/nativeMirror';
import { LEGACY_SAVE_KEY, liveMatchKey, retiredSaveKey, saveMetaKey, slotKey } from '../../src/core/storageKeys';
import { initLeague } from '../../src/systems/fixtures';
import { startLeagueCareer } from '../../src/systems/leagueCareerSetup';
import { beginNativeCheckpointBoot } from '../../src/core/storage/nativeCheckpoint';
import { leagueSlotState } from '../helpers/leagueSlot';

const slot = 2;
const slotFile = fileForKey(slotKey(slot));

function memWeb() {
  const map = new Map<string, string>();
  const storage: StorageLike = {
    getItem: k => map.get(k) ?? null,
    setItem: (k, v) => { map.set(k, v); },
    removeItem: k => { map.delete(k); },
  };
  return { map, storage };
}

function deferred() {
  let go!: () => void;
  const done = new Promise<void>(r => { go = r; });
  return { go, done };
}

function memNative(data: Map<string, string>, mode: 'paused' | 'rejected' | 'good', destSlot = slot) {
  const archiveFile = fileForKey(retiredSaveKey(destSlot)), slotFile = fileForKey(slotKey(destSlot));
  const archiveStarted = deferred(), archiveRelease = deferred(), replacementDurable = deferred();
  const writes: string[] = [];
  const api: NativeFiles = {
    async list() { return [...data.keys()]; },
    async read(key) { const raw = data.get(key); if (raw == null) throw new Error('missing ' + key); return raw; },
    async exists(key) { return data.has(key); },
    async write(key, raw) {
      writes.push('write ' + key);
      if (key === archiveFile + '.tmp') {
        archiveStarted.go();
        if (mode === 'rejected') throw new Error('Injected native archive write failure (test only)');
        if (mode === 'paused') await archiveRelease.done;
      }
      data.set(key, raw);
    },
    async rename(from, to) {
      writes.push('rename ' + from + ' -> ' + to);
      const raw = data.get(from);
      if (raw == null) throw new Error('missing ' + from);
      data.set(to, raw); data.delete(from);
      if (to === slotFile) replacementDurable.go();
    },
    async remove(key) { writes.push('remove ' + key); data.delete(key); },
  };
  return { api, data, archiveStarted, archiveRelease, replacementDurable, writes };
}

async function boot(web: ReturnType<typeof memWeb>, native: ReturnType<typeof memNative>) {
  const logs: string[] = [];
  const attach = beginNativeCheckpointBoot(true);
  let wrapper: StorageLike | undefined;
  const res = await startNativeMirror({
    ios: true, storage: web.storage, keys: () => [...web.map.keys()], loadFiles: async () => native.api,
    install: (storage, mirror) => {
      if (!attach(storage, mirror)) return false;
      wrapper = storage;
      setMirroredStorage(storage);
      __setStorage(storage);
      return true;
    },
    log: (msg, error) => logs.push(msg + (error === undefined ? '' : ': ' + String(error))),
  });
  expect(res.start).toBe('active');
  const confirmation = deferred();
  const confirm = res.mirror!.confirm.bind(res.mirror!);
  vi.spyOn(res.mirror!, 'confirm').mockImplementation((key, raw, current, signal) => {
    confirmation.go();
    return confirm(key, raw, current, signal);
  });
  return { mirror: res.mirror!, logs, confirmation, wrapper: wrapper! };
}

afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); beginNativeCheckpointBoot(false); setMirroredStorage(null); __setStorage(null); });

function classicRaw(name = 'Generated Classic Only') {
  const classic = createNewGame(name, 3628);
  classic.league = initLeague(classic);
  return JSON.stringify(classic);
}

const start = (dest: number, expectedOriginal: string) => startLeagueCareer({
  clubName: 'Generated Replacement League', seed: 36281,
}, { slot: dest, expectedOriginal });

async function setup(mode: 'paused' | 'rejected' | 'good', destSlot = slot, sourceKey = slotKey(destSlot)) {
  const original = classicRaw();
  const sourceFile = fileForKey(sourceKey);
  const native = memNative(new Map([[sourceFile, original]]), mode, destSlot);
  const web = memWeb();
  const booted = await boot(web, native);
  await booted.mirror.idle();
  expect(web.storage.getItem(sourceKey)).toBe(original);
  expect(getSlotSummaries()[destSlot - 1]?.status).toBe('empty');
  expect(retireClassicSaves()).toBe(true);
  await native.archiveStarted.done;
  expect(listRetiredClassicSaves()).toEqual([expect.objectContaining({ slot: destSlot, raw: original })]);
  expect(capturePlayerSlot(destSlot).raw).toBe(original);
  __unlockSaves();
  setActiveSlot(destSlot);
  return { original, native, web, sourceFile, ...booted };
}

describe('durable native Classic retirement before replacement', () => {
  it('never queues replacement while the archive is paused; a cold boot recovers the native-only original', async () => {
    const { original, native, web, mirror, confirmation } = await setup('paused');
    try {
      const replacement = start(slot, original);
      await confirmation.done;
      expect(native.data.get(slotFile)).toBe(original);
      expect(web.storage.getItem(slotKey(slot))).toBe(original);
      expect(native.writes).not.toContain('write ' + slotFile + '.tmp');

      // Snapshot the durable files without allowing the old process work to drain.
      const rebooted = await boot(memWeb(), memNative(new Map(native.data), 'good'));
      expect(capturePlayerSlot(slot).raw).toBe(original);
      expect(retireClassicSaves()).toBe(true); // the missing archive is rebuilt from the original
      expect(listRetiredClassicSaves().find(a => a.slot === slot)?.raw).toBe(original);
      expect(await replacement).toEqual({ ok: false, message: CLASSIC_ARCHIVE_UNCONFIRMED });
      await rebooted.mirror.idle();
    } finally {
      native.archiveRelease.go();
      await mirror.idle();
    }
  });

  it('commits only after confirmed archive and restores both exact copies', async () => {
    const { original, native, web, mirror, confirmation } = await setup('paused');
    try {
      const replacement = start(slot, original);
      await confirmation.done;
      expect(native.writes).not.toContain('write ' + slotFile + '.tmp');
      native.archiveRelease.go();
      const result = await replacement;
      expect(result.ok).toBe(true);
      if (!result.ok) return;
      flushSaveMeta();
      await native.replacementDurable.done;
      await mirror.idle();
      expect(web.storage.getItem(slotKey(slot))).toBe(JSON.stringify(result.state));
      const archive = fileForKey(retiredSaveKey(slot));
      expect(native.writes.indexOf('rename ' + archive + '.ready -> ' + archive)).toBeLessThan(native.writes.indexOf('write ' + slotFile + '.tmp'));
      await boot(memWeb(), memNative(new Map(native.data), 'good'));
      expect(loadCareer(slot).status).toBe('ok');
      expect(listRetiredClassicSaves()[0]?.raw).toBe(original);
    } finally {
      native.archiveRelease.go();
      await mirror.idle();
    }
  });

  it.each([[2, slotKey(2)], [1, LEGACY_SAVE_KEY]] as const)('rejects an unconfirmed native write for slot %i and keeps the old file', async (destSlot, key) => {
    const { original, native, web, mirror, sourceFile } = await setup('rejected', destSlot, key);
    expect(await start(destSlot, original)).toEqual({ ok: false, message: CLASSIC_ARCHIVE_UNCONFIRMED });
    await mirror.idle();
    expect(web.storage.getItem(key)).toBe(original);
    expect(native.data.get(sourceFile)).toBe(original);
    expect(native.writes).not.toContain('write ' + fileForKey(slotKey(destSlot)) + '.tmp');
    expect(native.writes).not.toContain('write ' + sourceFile + '.gone');
  });

  it('fails closed on a stalled archive timeout and does not queue a replacement later', async () => {
    const { original, native, mirror, confirmation } = await setup('paused');
    vi.useFakeTimers();
    try {
      const replacement = start(slot, original);
      await confirmation.done;
      await vi.advanceTimersByTimeAsync(5001);
      expect(await replacement).toEqual({ ok: false, message: CLASSIC_ARCHIVE_UNCONFIRMED });
    } finally {
      vi.useRealTimers();
      native.archiveRelease.go();
      await mirror.idle();
    }
    expect(native.data.get(slotFile)).toBe(original);
    expect(native.writes).not.toContain('write ' + slotFile + '.tmp');
  });

  it('fails closed when the exact archive being confirmed is superseded', async () => {
    const { original, native, mirror, confirmation, wrapper } = await setup('paused');
    try {
      const replacement = start(slot, original);
      await confirmation.done;
      wrapper.setItem(retiredSaveKey(slot), JSON.stringify([classicRaw('Competing Archive')]));
      expect(await replacement).toEqual({ ok: false, message: CLASSIC_ARCHIVE_UNCONFIRMED });
      expect(native.data.get(slotFile)).toBe(original);
      expect(native.writes).not.toContain('write ' + slotFile + '.tmp');
    } finally {
      native.archiveRelease.go();
      await mirror.idle();
    }
  });

  it('does not bypass the archive permit through synchronous numbered slot writes or imports', async () => {
    const { original, native, web, mirror } = await setup('rejected');
    const league = await leagueSlotState('Synchronous overwrite should fail');
    expect(writeSlot(slot, league, original)).toBe(false);
    expect(installImportedSave(JSON.stringify(league), slot).ok).toBe(false);
    await mirror.idle();
    expect(web.storage.getItem(slotKey(slot))).toBe(original);
    expect(native.data.get(slotFile)).toBe(original);
  });

  it.each(['good', 'rejected'] as const)('imports over the old slot-1 legacy source only if its archive is %s', async mode => {
    const { original, native, mirror, sourceFile } = await setup(mode, 1, LEGACY_SAVE_KEY);
    const res = await installImportedSaveForPlayer(JSON.stringify(await leagueSlotState('Generated Imported League')), 1);
    await mirror.idle();
    if (mode === 'rejected') {
      expect(res).toEqual({ ok: false, message: CLASSIC_ARCHIVE_UNCONFIRMED });
      expect(native.data.get(sourceFile)).toBe(original);
      expect(native.data.has(fileForKey(slotKey(1)))).toBe(false);
    } else {
      expect(res.ok).toBe(true);
      expect(native.data.has(sourceFile)).toBe(false);
      await boot(memWeb(), memNative(new Map(native.data), 'good', 1));
      expect(loadCareer(1).status).toBe('ok');
      expect(listRetiredClassicSaves()[0]?.raw).toBe(original);
    }
  });

  it('keeps independently retired numbered and legacy Classic bytes sharing slot 1', async () => {
    const numbered = classicRaw('Numbered Classic'), legacy = classicRaw('Different legacy Classic');
    const native = memNative(new Map([[fileForKey(slotKey(1)), numbered], [fileForKey(LEGACY_SAVE_KEY), legacy]]), 'good', 1);
    const { mirror } = await boot(memWeb(), native);
    setActiveSlot(1);
    const replacement = await start(1, numbered);
    await mirror.idle();
    expect(replacement.ok).toBe(true);
    expect(native.data.get(fileForKey(LEGACY_SAVE_KEY))).toBe(legacy);
    await boot(memWeb(), memNative(new Map(native.data), 'good', 1));
    expect(listRetiredClassicSaves().map(a => a.raw)).toEqual([numbered, legacy]);
  });

  it('ordinary League writes do not check an archive', async () => {
    const league = await leagueSlotState('Already League');
    const native = memNative(new Map([[slotFile, JSON.stringify(league)]]), 'rejected');
    const { mirror } = await boot(memWeb(), native);
    expect(loadCareer(slot).status).toBe('ok');
    const next = { ...league, money: league.money + 1 };
    expect(writeSlot(slot, next)).toBe(true);
    await mirror.idle();
    expect(mirror.confirm).not.toHaveBeenCalled();
    expect(native.data.get(slotFile)).toBe(JSON.stringify(next));
  });

  it('does not delete a Classic physical source through general slot Delete when its native archive fails', async () => {
    const { original, native, mirror } = await setup('rejected');
    await expect(deleteSlotForPlayer(slot)).rejects.toThrow(CLASSIC_ARCHIVE_UNCONFIRMED);
    await mirror.idle();
    expect(native.data.get(slotFile)).toBe(original);
    expect(native.writes).not.toContain('write ' + slotFile + '.gone');
  });

  it('cancels native delete when the rendered target changes during archive confirmation', async () => {
    const { original, native, web, mirror, confirmation } = await setup('paused');
    const targetMeta = 'captured metadata';
    const targetMatch = 'captured parked match';
    web.storage.setItem(saveMetaKey(slot), targetMeta);
    web.storage.setItem(liveMatchKey(slot), targetMatch);
    const target = captureDeleteSlotTarget(slot)!;
    const removing = deleteSlotForPlayer(slot, target);
    await confirmation.done;

    const replacement = JSON.stringify(await leagueSlotState('Replacement during wait'));
    const replacementMeta = 'replacement metadata';
    const replacementMatch = 'replacement parked match';
    web.storage.setItem(slotKey(slot), replacement);
    web.storage.setItem(saveMetaKey(slot), replacementMeta);
    web.storage.setItem(liveMatchKey(slot), replacementMatch);
    native.archiveRelease.go();

    await expect(removing).rejects.toThrow();
    await mirror.idle();
    expect(web.storage.getItem(slotKey(slot))).toBe(replacement);
    expect(web.storage.getItem(saveMetaKey(slot))).toBe(replacementMeta);
    expect(web.storage.getItem(liveMatchKey(slot))).toBe(replacementMatch);
    expect(web.storage.getItem(slotKey(slot))).not.toBe(original);
  });
});
