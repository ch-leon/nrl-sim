// src/core/classicRecord.ts — whether this device ever held a Classic career (#835).
//
// Leon, 26 Nov 2026: anyone who had a Classic career keeps the full game for new League
// careers. That is one record for the device, not a slot and club name, and it is written
// when a Classic save is retired whether or not the commercial flag is on: a public build
// retires the save long before a commercial one runs. commercial/demo.ts reads it.
//
// The record is never part of a save, and writing it never throws, so a full or blocked
// storage can't get in the way of archiving the save itself. Until it lands, what retirement
// left on the device says the same thing, and the next title screen tries again.

import { isClassicSave } from './classicSave';
import { careerNamespace, type StorageLike } from './storage/local';
import {
  CLASSIC_PLAYER_KEY, CORRUPT_SAVE_KEY, LEGACY_SAVE_KEY, recoveryKey, retiredNoticeKey, retiredSaveKey, slotKey,
} from './storageKeys';

const SLOTS = [1, 2, 3] as const;

/** isClassicSave, without parsing a League career first: these run on saves of hundreds of KB. */
function isClassicText(raw: string | null): boolean {
  return raw !== null && !raw.includes('"leagueCareer":{') && isClassicSave(raw);
}

/** The originals kept before a save was upgraded or replaced (LocalSaveStore.keepCorrupt). */
function keptOriginals(storage: StorageLike, slot: number): unknown[] {
  try {
    const kept: unknown = JSON.parse(storage.getItem(recoveryKey(slot)) ?? '[]');
    return Array.isArray(kept) ? kept : [];
  } catch { return []; }
}

/**
 * What a Classic career leaves behind once retired: its archive or its notice (only
 * retirement writes either, and only for a Classic save), or a Classic original kept for
 * recovery. The last finds some careers replaced before archives existed (#928).
 */
function retiredTraces(storage: StorageLike): boolean {
  return SLOTS.some((slot) => storage.getItem(retiredSaveKey(slot)) !== null || storage.getItem(retiredNoticeKey(slot)) !== null)
    || isClassicText(storage.getItem(CORRUPT_SAVE_KEY))
    || SLOTS.some((slot) => keptOriginals(storage, slot).some((raw) => typeof raw === 'string' && isClassicText(raw)));
}

/**
 * Write the record. True once it is on the device; false when storage refused it. A
 * developer's playtest career is nobody's Classic career, so it records nothing.
 */
export function recordClassicPlayer(storage: StorageLike): boolean {
  if (careerNamespace()) return true;
  try {
    if (storage.getItem(CLASSIC_PLAYER_KEY) !== null) return true;
    storage.setItem(CLASSIC_PLAYER_KEY, '1');
    return storage.getItem(CLASSIC_PLAYER_KEY) !== null;
  } catch { return false; }
}

/** On the title: record a player whose Classic save was retired before the record existed, or whose write failed. */
export function recordEarlierClassicPlayer(storage: StorageLike): void {
  if (careerNamespace()) return;
  try {
    if (storage.getItem(CLASSIC_PLAYER_KEY) === null && retiredTraces(storage)) recordClassicPlayer(storage);
  } catch { /* unreadable now: the next title screen looks again */ }
}

/** Whether this device ever held a Classic career: the record, or a Classic save or its traces. Throws if storage does. */
export function hadClassicCareer(storage: StorageLike): boolean {
  return storage.getItem(CLASSIC_PLAYER_KEY) !== null
    || retiredTraces(storage)
    || [LEGACY_SAVE_KEY, ...SLOTS.map(slotKey)].some((key) => isClassicText(storage.getItem(key)));
}
