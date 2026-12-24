import { afterEach, beforeEach, expect, it } from 'vitest';
import { bus } from '../../src/core/events';
import { __setStorage, __unlockSaves, captureSlot, loadCareer, saveIfChanged, setActiveSlot, writeSlot } from '../../src/core/save';
import { createNewGame, getState } from '../../src/core/state';
import { LocalSaveStore } from '../../src/core/storage/local';
import { saveJson } from '../../src/core/storage/saveJson';
import { recoveryKey, slotKey } from '../../src/core/storageKeys';
import { prepareLeagueCareer } from '../../src/systems/leagueCareerSetup';

const kept = new Map<string, string>();
let writes = 0;
const storage = {
  getItem: (key: string) => kept.get(key) ?? null,
  setItem: (key: string, value: string) => { writes++; kept.set(key, value); },
  removeItem: (key: string) => { kept.delete(key); },
};
const ASCII = /^[\u0000-\u007f]*$/;

beforeEach(() => { kept.clear(); writes = 0; bus.clear(); __setStorage(storage); __unlockSaves(); setActiveSlot(1); });
afterEach(() => { bus.clear(); __setStorage(null); });

it('leaves Latin-1 text exactly as JSON.stringify writes it', () => {
  const plain = { club: "Cook's Café", n: [1, null, true], slash: '\\u2019' };
  expect(saveJson(plain)).toBe(JSON.stringify(plain));
});

it('stores anything past Latin-1 as ASCII that reads back the same', () => {
  const value = { 'k’y': 'Cook’s 🏉 Café', macron: 'Māori', literal: '\\u2019 \\’', quote: '"“\n' };
  const text = saveJson(value);
  expect(text).toMatch(ASCII);
  expect(JSON.parse(text)).toEqual(value);
  expect(JSON.stringify(JSON.parse(text))).toBe(JSON.stringify(value));
});

it('keeps a career with a curly apostrophe and an emoji in its name, and writes it once', async () => {
  createNewGame('Cook’s 🏉 Raiders', 1);
  const state = getState();
  expect(writeSlot(1, state)).toBe(true);
  expect(kept.get(slotKey(1))).toMatch(ASCII);
  const loaded = captureSlot(1).result;
  expect(loaded.status).toBe('ok');
  if (loaded.status !== 'ok') return;
  expect(loaded.state.clubName).toBe('Cook’s 🏉 Raiders');
  expect(loaded.state).toEqual(state);
  await Promise.resolve();
  writes = 0;
  expect(saveIfChanged(loaded.state)).toBe(true);
  expect(writes).toBe(0);
});

it('reads a save stored before this change, then shrinks it on the next save', async () => {
  const old = JSON.stringify(await prepareLeagueCareer({ clubName: 'Cook’s Raiders', seed: 1 }));
  expect(old).not.toMatch(ASCII);
  kept.set(slotKey(1), old);
  const loaded = loadCareer(1);
  expect(loaded.status).toBe('ok');
  if (loaded.status !== 'ok') return;
  expect(saveIfChanged(loaded.state)).toBe(true);
  expect(kept.get(slotKey(1))).toMatch(ASCII);
  expect(JSON.parse(kept.get(slotKey(1))!)).toEqual(JSON.parse(old));
});

it('gives a recovery copy back byte for byte', () => {
  const raw = '{"clubName":"Cook’s 🏉","broken":';
  const store = new LocalSaveStore(storage, 3);
  store.keepCorrupt(raw, 2);
  expect(kept.get(recoveryKey(2))).toMatch(ASCII);
  expect(store.recovery(2)).toEqual([raw]);
});
