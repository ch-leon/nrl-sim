import type { GameState } from '../core/state';
import type { RepPick } from './repFooty';

export type RepDuty = ReadonlyMap<string, ReadonlySet<string>>;

// Stage 2 projects the confirmed travellers onto a single week. The symbol
// survives state spreads but cannot introduce a field into a JSON save.
// Stage 3 will read the saved series in repDuty instead.
const duty = Symbol('rep duty');
type Week = Partial<Pick<GameState, 'season' | 'week'>> & {
  [duty]?: { season: number; week: number; clubs: RepDuty };
};

export function withRepDuty(state: GameState, travellers: readonly RepPick[] | null): GameState & Week {
  const clubs = new Map<string, Set<string>>();
  for (const { clubId, playerId } of travellers ?? []) {
    if (!clubs.has(clubId)) clubs.set(clubId, new Set());
    clubs.get(clubId)!.add(playerId);
  }
  return { ...state, [duty]: { season: state.season, week: state.week, clubs } };
}

/** No call, stale week or cancelled game leaves every club as it was. */
export function repDuty(state: Week): RepDuty | undefined {
  const current = state[duty];
  return current && current.season === state.season && current.week === state.week && current.clubs.size
    ? current.clubs : undefined;
}
