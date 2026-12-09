import type { Player } from '../core/state';
import { validCatalogueId } from './playerCareer';

export type PlayerAppearanceIdentity = Pick<Player, 'id' | 'appearanceKey'>;

export const PROFILE_APPEARANCE_V1 = 'profile-art-v1:';

/** Old players keep the key that originally drew their face. New fixed profiles
 * share a versioned art key across careers without changing their gameplay ID. */
export function profileAppearanceKey(catalogueId: string): string {
  return PROFILE_APPEARANCE_V1 + catalogueId;
}

export function validAppearanceKey(key: unknown): boolean {
  return typeof key === 'string' && key.startsWith(PROFILE_APPEARANCE_V1)
    && validCatalogueId(key.slice(PROFILE_APPEARANCE_V1.length));
}
