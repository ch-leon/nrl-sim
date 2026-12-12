import { bus } from '../../src/core/events';
import { __setStorage, __unlockSaves, importSave, setActiveSlot, writeSlot } from '../../src/core/save';
import { getState, loadState, type GameState } from '../../src/core/state';
import { clearHeldWeek, clearSeasonHooks, clearTickHooks } from '../../src/core/time';
import { advanceWeekAsTapped, registerAllSystems } from '../../src/qa/soak';

/** Isolated empty library and save slot for the real calendar and matchday. */
export function resetTestCareer() {
  bus.clear();
  clearHeldWeek();
  clearTickHooks();
  clearSeasonHooks();
  const map = new Map<string, string>();
  const storage = {
    getItem: (key: string) => map.get(key) ?? null,
    setItem: (key: string, value: string) => { map.set(key, value); },
    removeItem: (key: string) => { map.delete(key); },
  };
  __setStorage(storage);
  __unlockSaves();
  setActiveSlot(1);
  return storage;
}

export function restoreCareer(state: GameState) {
  const restored = importSave(JSON.stringify(state));
  if (!restored.ok) throw Error(restored.message);
  return restored.state;
}

export function playCareer(state: GameState) {
  const restored = restoreCareer(state);
  if (!writeSlot(1, restored, null)) throw Error('Could not save the test career');
  loadState(restored);
  registerAllSystems();
}

export function throughWeek(week: number) {
  while (getState().week < week) {
    const before = getState().week;
    advanceWeekAsTapped();
    if (getState().week !== before + 1) throw Error('Career stopped in Week ' + before);
  }
}
