import type { GameState } from '../core/state';

/** Current policy: runway is not estimated because weekly costs do not leave the bank. */
export function runwayWeeks(_state: GameState): null {
  return null;
}
