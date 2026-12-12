import type { GameState } from '../core/state';

// Weekly training can leave a long floating-point tail. Limit phone copy only,
// keeping fractional ceilings and the full value in saves and match calculations.
export function rogueliteStat(value: number): string {
  return String(Math.round(value * 100) / 100);
}

export function cardStatChange(state: Pick<GameState, 'roguelite'>, before: number, after: number): string {
  return state.roguelite
    ? `${rogueliteStat(before)} → ${rogueliteStat(after)}`
    : `${before} → ${after}`;
}
