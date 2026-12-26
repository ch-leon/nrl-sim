import type { GameState } from '../core/state';
import type { RepGame, RepPick, RepSeries } from '../data/repFooty';

export type RepDuty = ReadonlyMap<string, ReadonlySet<string>>;

// The call screen can preview a different answer without touching the booking.
// A symbol follows state spreads for previews but never travels in a save.
const preview = Symbol('rep preview');
type Week = Partial<Pick<GameState, 'season' | 'week' | 'competitions'>> & {
  [preview]?: { season: number; week: number; travellers: readonly RepPick[] | null };
};

export function currentRepSeries(state: Week): RepSeries | undefined {
  const series = state.competitions?.repFooty;
  const last = series?.[series.length - 1];
  return last && last.season === state.season ? last : undefined;
}

export function currentRepGame(state: Week): RepGame | undefined {
  return currentRepSeries(state)?.games.find(g => g.week === state.week);
}

export function withRepDuty(state: GameState, travellers: readonly RepPick[] | null): GameState & Week {
  return { ...state, [preview]: { season: state.season, week: state.week, travellers } };
}

/** No call, stale week or cancelled game leaves every club as it was. */
export function repDuty(state: Week): RepDuty | undefined {
  const projection = state[preview];
  const game = currentRepGame(state);
  const travellers = projection && projection.season === state.season && projection.week === state.week
    ? projection.travellers : game?.status === 'confirmed' ? game.travellers : undefined;
  if (!travellers?.length) return;
  const clubs = new Map<string, Set<string>>();
  for (const { clubId, playerId } of travellers) {
    if (!clubs.has(clubId)) clubs.set(clubId, new Set());
    clubs.get(clubId)!.add(playerId);
  }
  return clubs;
}

export function repCallPending(state: Week, id: string): boolean {
  const game = currentRepGame(state);
  return game?.status === 'confirmed' ? game.withdrawn.includes(id)
    : game?.status === 'called' && game.named.some(p => p.playerId === id);
}

export function parkedRep(state: Week): boolean {
  const game = currentRepGame(state);
  return game?.status === 'confirmed' && !!game.live;
}

export function repAdvanceProblem(state: Week): string | null {
  const game = currentRepGame(state);
  if (game?.status === 'confirmed' && game.live) return 'Finish the rep match before playing for the club.';
  return game?.status === 'called' ? 'Answer the selectors before playing this week.' : null;
}
