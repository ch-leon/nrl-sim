import { OPENING_CARD_DEFS, isOpeningCardId, type RogueliteCareer } from '../data/roguelite';
import { browserStorage, careerNamespace, type StorageLike } from './storage/local';
import type { GameState } from './state';
import { ACADEMY_CLUB_KEY, ACADEMY_PIN_KEY, ROGUELITE_CARD_PREFIX } from './storageKeys';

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

function profileFlag(key: string, storage = browserStorage()): boolean {
  if (careerNamespace() !== null) return false;
  try { return storage?.getItem(key) === '1'; } catch { return false; }
}

export const academyClubUnlocked = (): boolean => profileFlag(ACADEMY_CLUB_KEY);
export const academyGoalPinned = (): boolean => !academyClubUnlocked() && profileFlag(ACADEMY_PIN_KEY);

export function pinAcademyGoal(pinned: boolean): boolean {
  const storage = browserStorage();
  if (careerNamespace() !== null || !storage || academyClubUnlocked()) return false;
  try {
    if (pinned) storage.setItem(ACADEMY_PIN_KEY, '1');
    else storage.removeItem(ACADEMY_PIN_KEY);
    return profileFlag(ACADEMY_PIN_KEY, storage) === pinned;
  } catch { return false; }
}

/** Only called on accepted save bytes or a validated load. The receipt survives a profile write failure. */
export function reconcileRogueliteProfile(state: GameState, storage: StorageLike | null): boolean {
  if (!state.roguelite || careerNamespace() !== null) return true;
  const librarySaved = reconcileRogueliteLibrary(state.roguelite, storage);
  if (state.roguelite.startingClub !== 'local' || !state.history.some(row => row.review?.academy?.met)) return librarySaved;
  if (!storage) return false;
  try {
    if (storage.getItem(ACADEMY_CLUB_KEY) !== '1') storage.setItem(ACADEMY_CLUB_KEY, '1');
    if (storage.getItem(ACADEMY_CLUB_KEY) !== '1') return false;
    if (storage.getItem(ACADEMY_PIN_KEY) !== null) storage.removeItem(ACADEMY_PIN_KEY);
    return librarySaved;
  } catch { return false; }
}
