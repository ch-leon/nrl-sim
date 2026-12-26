// A regular live-play checkpoint need only move the clock. Every input,
// explicit save and full-time result still belongs to the verified career.
// A stale or torn bookmark can never change teams, inputs or a club fixture.
import { MAX_MATCH_TICKS } from '../../match/core/engine';
import { currentRepGame } from '../../systems/repDuty';
import { recordRepGame } from '../../systems/repSeries';
import type { GameState } from '../state';
import { repClockKey } from '../storageKeys';
import type { LocalSaveStore } from './local';
import { checksumOf } from './meta';
import type { SaveMeta } from './types';

const identity = (meta: SaveMeta) => [meta.deviceId, meta.revision, meta.updatedAt, meta.checksum].join(':');

export function writeRepClock(store: LocalSaveStore | null, slot: number, tick: number): boolean {
  try {
    const meta = store?.storedMeta(slot);
    if (!store || !meta || !Number.isSafeInteger(tick) || tick < 0 || tick >= MAX_MATCH_TICKS) return false;
    const key = repClockKey(slot);
    const payload = JSON.stringify({ save: identity(meta), tick });
    store.storage.setItem(key, payload);
    return store.storage.getItem(key) === payload;
  } catch { return false; }
}

export function restoreRepClock(store: LocalSaveStore | null, slot: number, state: GameState, raw?: string): GameState {
  const game = currentRepGame(state);
  if (!store || game?.status !== 'confirmed' || !game.live) return state;
  try {
    const data = store.storage.getItem(repClockKey(slot));
    const meta = store.storedMeta(slot);
    if (!data || !meta) return state;
    const clock = JSON.parse(data);
    if (clock?.save !== identity(meta) || !Number.isSafeInteger(clock.tick)
      || clock.tick <= game.live.tick || clock.tick >= MAX_MATCH_TICKS) return state;
    const payload = raw ?? store.read(slot);
    if (!payload || checksumOf(payload) !== meta.checksum) return state;
    return recordRepGame(state, { ...game, live: { ...game.live, tick: clock.tick } });
  } catch { return state; }
}
