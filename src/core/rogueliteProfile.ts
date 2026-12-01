import { OPENING_CARD_DEFS, isOpeningCardId, type RogueliteCareer } from '../data/roguelite';
import { browserStorage, careerNamespace, type StorageLike } from './storage/local';
import { ROGUELITE_CARD_PREFIX } from './storageKeys';

export function openingLibrary(storage = browserStorage()): string[] {
  if (careerNamespace() !== null || !storage) return [];
  try {
    return OPENING_CARD_DEFS.flatMap(def => storage.getItem(ROGUELITE_CARD_PREFIX + def.id) === '1' ? [def.id] : []);
  } catch { return []; }
}

/** Each discovery has its own key, so two careers can bank without replacing each other's discoveries. */
export function reconcileRogueliteLibrary(career: RogueliteCareer | undefined, storage: StorageLike | null): boolean {
  if (!career?.libraryEarned || careerNamespace() !== null) return true;
  if (!storage) return false;
  try {
    for (const card of career.opening.pack) {
      if (!isOpeningCardId(card.cardId)) continue;
      const key = ROGUELITE_CARD_PREFIX + card.cardId;
      if (storage.getItem(key) !== '1') storage.setItem(key, '1');
      if (storage.getItem(key) !== '1') return false;
    }
    return true;
  } catch { return false; }
}
