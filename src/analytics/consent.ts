// src/analytics/consent.ts — the player's own answer to "share play stats?" (#455).
//
// Nothing is sent until they say yes: no answer and no both mean off (config.ts's guard).
// It belongs to the device, not a career, so it is never in a save or an export.

import { browserStorage } from '../core/storage/local';
import { SHARE_STATS_KEY } from '../core/storageKeys';

export type ShareChoice = 'yes' | 'no';

/** This page's answer when storage would not keep it (private mode): asked again next time. */
let unsaved: ShareChoice | null = null;

/** Their answer, or null when they have not been asked yet. */
export function shareChoice(): ShareChoice | null {
  if (unsaved) return unsaved;
  try {
    const kept = browserStorage()?.getItem(SHARE_STATS_KEY);
    return kept === 'yes' || kept === 'no' ? kept : null;
  } catch {
    return null; // can't tell: not a yes
  }
}

export function keepShareChoice(choice: ShareChoice): void {
  unsaved = choice;
  try {
    const storage = browserStorage();
    if (!storage) return;
    // The old answer goes first: a no that cannot be written (storage full) must not leave a yes behind.
    storage.removeItem(SHARE_STATS_KEY);
    storage.setItem(SHARE_STATS_KEY, choice);
    unsaved = null;
  } catch { /* storage full or blocked: the answer holds until the page goes, then they are asked again */ }
}
