import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readFileSync } from 'node:fs';
import { __setStorage, importSave, inspectSlots, retireClassicSaves, SLOT_COUNT, writeSlot } from '../../src/core/save';
import { SAVE_VERSION } from '../../src/core/state';
import { slotKey, saveMetaKey } from '../../src/core/storageKeys';
import { LocalSaveStore, type StorageLike } from '../../src/core/storage/local';
import { metaFor } from '../../src/core/storage/meta';

function fakeStorage(): StorageLike & { map: Map<string, string> } {
  const map = new Map<string, string>();
  return { map, getItem: (key) => map.get(key) ?? null, setItem: (key, value) => { map.set(key, value); }, removeItem: (key) => { map.delete(key); } };
}

let storage: ReturnType<typeof fakeStorage>;
let payloads: string[];

function seedThree(matchingMeta: boolean): void {
  payloads = [];
  const fixtures = ['v32-au-week-19', 'v32-uk-week-7', 'v32-au-active'];
  for (let slot = 1; slot <= SLOT_COUNT; slot++) {
    const imported = importSave(readFileSync(`tests/fixtures/saves/league-career/${fixtures[slot - 1]}.json`, 'utf8'));
    if (!imported.ok) throw new Error(imported.message);
    const payload = JSON.stringify(imported.state);
    payloads.push(payload);
    storage.map.set(slotKey(slot), payload);
    if (matchingMeta) {
      // Let the normal writer make a matching sidecar without changing the payload bytes.
      const store = new LocalSaveStore(storage, SLOT_COUNT);
      store.write(slot, payload, metaFor(payload, null, 'test-device'), undefined, false);
      store.flush();
      expect(storage.map.has(saveMetaKey(slot))).toBe(true);
    }
  }
}

function countPayloadParses(run: () => void): number {
  const real = JSON.parse;
  let count = 0;
  vi.spyOn(JSON, 'parse').mockImplementation(function (text: string, reviver?: (this: unknown, key: string, value: unknown) => unknown) {
    if (payloads.includes(text)) count++;
    return real.call(JSON, text, reviver as never);
  });
  try { run(); } finally { vi.restoreAllMocks(); }
  return count;
}

beforeEach(() => {
  storage = fakeStorage();
  __setStorage(storage);
});

afterEach(() => {
  __setStorage(null);
  vi.restoreAllMocks();
});

describe('title slot inspection (#1248)', () => {
  it.each([false, true])('shares migrated slot classification and metadata in one inspection (matching meta: %s)', (matchingMeta) => {
    seedThree(matchingMeta);
    const reads = countPayloadParses(() => {
      let ranked = 0;
      const inspection = inspectSlots(() => ++ranked);
      expect(inspection.summaries.map((slot) => slot.status)).toEqual(['ok', 'ok', 'ok']);
      expect(inspection.summaries.every((slot) => slot.clubName)).toBe(true);
      expect(inspection.summaries.map((slot) => slot.ladder)).toEqual([1, 2, 3]);
      expect(inspection.listings.map((slot) => slot.meta?.saveVersion)).toEqual(Array(SLOT_COUNT).fill(SAVE_VERSION));
    });
    expect(reads).toBeLessThanOrEqual(SLOT_COUNT);
    expect(payloads.map((_, i) => storage.map.get(slotKey(i + 1))).every((raw, i) => raw === payloads[i])).toBe(true);
  });

  it('a new inspection rechecks changed slots and does not authorize a write', () => {
    seedThree(false);
    const first = inspectSlots();
    expect(first.summaries[0]?.status).toBe('ok');
    const before = storage.map.get(slotKey(1));
    const candidate = importSave(readFileSync('tests/fixtures/saves/league-career/v32-au-week-19.json', 'utf8'));
    if (!candidate.ok) throw new Error(candidate.message);
    expect(writeSlot(1, candidate.state)).toBe(false);
    expect(storage.map.get(slotKey(1))).toBe(before);

    storage.map.set(slotKey(2), '{');
    const after = inspectSlots();
    expect(first.summaries[1]?.status).toBe('ok');
    expect(after.summaries[1]?.status).toBe('corrupt');
  });

  it.each([false, true])('bounds full-save parsing across retirement and a whole paint (matching meta: %s)', matchingMeta => {
    seedThree(matchingMeta);
    // 58d53aca took 27 parses without stored metadata, 24 with it. Retirement
    // needs a separate look for Classic saves before drawing each slot.
    const reads = countPayloadParses(() => {
      retireClassicSaves();
      expect(inspectSlots().summaries).toHaveLength(SLOT_COUNT);
    });
    expect(reads).toBeLessThanOrEqual(2 * SLOT_COUNT);
  });

  it('never authorizes deleting a replacement that arrived during inspection', () => {
    seedThree(false);
    const get = storage.getItem;
    let changed = false;
    storage.getItem = key => {
      const raw = get(key);
      if (!changed && key === slotKey(2)) {
        changed = true;
        storage.map.set(key, payloads[0]!);
      }
      return raw;
    };
    const view = inspectSlots();
    expect(view.summaries[1]?.week).toBe(7);
    expect(view.listings[1]?.meta?.week).toBe(7);
    expect(view.deleteTargets.get(2)).toBeNull();
    expect(inspectSlots().summaries[1]?.week).toBe(19);
  });
});
