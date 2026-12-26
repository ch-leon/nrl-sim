// A watched Hotplate game happens before the club interval starts. It cannot
// finish a club fixture, own a club live slot or grant anything on its own.
import type { LiveMatchData } from '../core/events';
import { getActiveSlot, saveRepClock } from '../core/save';
import { getState, stateInstallation, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import type { RepBooking } from '../data/repFooty';
import { repHalfMinutes } from '../match/repFooty';
import type { MatchResult, TeamSheet } from '../sim/events';
import type { LiveMatchRecord } from './liveMatchRecord';
import { matchEngineIdentity } from './matchEngineIdentity';
import { commitRepStep } from './repCommit';
import { currentRepGame, currentRepSeries } from './repDuty';
import { repMatchJob } from './repFooty';
import { prepareRepDeparture, recordRepGame, repResult, type RepDecision } from './repSeries';

export interface RepLiveSession {
  home: TeamSheet;
  away: TeamSheet;
  live: LiveMatchData;
  finish: (result: MatchResult) => RepDecision;
  close: () => void;
}

export function sameRepRules(record: LiveMatchRecord) {
  // Rep sheets have no weekly fatigue. The ordinary sidecar uses the
  // presence of sheets for Card week, so its compatibility check differs.
  return record.halfMinutes === repHalfMinutes() && record.engineId === matchEngineIdentity();
}

function kickOff(state: GameState, game: RepBooking): LiveMatchRecord {
  const id = { season: state.season, week: state.week, round: currentRepSeries(state)!.games.length,
    homeId: 'bush', awayId: 'beach', halfMinutes: repHalfMinutes(), engineId: matchEngineIdentity() };
  if (game.live) {
    if (sameRepRules(game.live)) return structuredClone(game.live);
    return { ...id, sheets: game.live.sheets!, seed: game.live.seed, calls: [], tick: 0 };
  }
  const { home, away, opts } = repMatchJob(state, game.travellers);
  return { ...id, sheets: { home, away }, seed: opts.seed, calls: [], tick: 0 };
}

type Start = { ok: false; message: string } | { ok: true; session: RepLiveSession };
const stale = { ok: false, message: 'That rep match is no longer open.' } as const;

/** Save the exact departure and the kick-off before handing over to the scene. */
export function startRepLive(source: GameState): Start {
  const slot = getActiveSlot(), namespace = careerNamespace(), installation = stateInstallation();
  const start = commitRepStep(source, () => {
    const original = currentRepGame(source);
    if (original?.status !== 'confirmed' || original.pending) return stale;
    const state = prepareRepDeparture(source, true);
    const game = currentRepGame(state);
    if (game?.status !== 'confirmed') return { ok: true, state };
    return { ok: true, state: recordRepGame(state, { ...game, live: kickOff(state, game) }) };
  });
  if (!start.ok) return start;
  const state = start.state;
  const game = currentRepGame(state);
  if (game?.status !== 'confirmed' || !game.live)
    return { ok: false, message: 'Match off. Everyone stays with their club.' };
  const series = currentRepSeries(state)!;
  const record = structuredClone(game.live);
  const { home, away } = record.sheets!;
  const weather = state.weather ?? 'clear';
  const side = series.support === 'bush' ? 'home' : 'away';
  let booking: RepBooking = game;
  let closed = false;
  let lastTick = record.tick;
  function ownsGame() {
    return !closed && stateInstallation() === installation && getActiveSlot() === slot
      && careerNamespace() === namespace && currentRepGame(getState()) === booking;
  }
  function update(next: RepBooking): RepDecision {
    if (!ownsGame()) return stale;
    const current = getState();
    const result = commitRepStep(current, () => ({ ok: true, state: recordRepGame(current, next) }));
    if (!result.ok) return result;
    booking = next;
    return ownsGame() ? result : stale;
  }
  const live: LiveMatchData = {
    seed: record.seed, weather, goldenPoint: true, calls: record.calls,
    plans: record.plans ?? [], controls: record.controls ?? [], resumeAt: record.tick,
    ...(record.playbackSpeed ? { playbackSpeed: record.playbackSpeed } : {}),
    ...(series.job ? { planSide: side, coachSide: side } : {}),
    onClock(calls, tick, plans, controls = [], playbackSpeed) {
      if (!ownsGame() || tick < lastTick) return false;
      const saved = booking.live!;
      // Never move the clock past an input whose full write did not land.
      if (saved.playbackSpeed !== playbackSpeed ||
        JSON.stringify([calls, plans, controls]) !== JSON.stringify([saved.calls, saved.plans ?? [], saved.controls ?? []]))
        return live.onProgress!(calls, tick, plans, controls, playbackSpeed);
      if (!saveRepClock(tick)) return false;
      lastTick = tick;
      return true;
    },
    onProgress(calls, tick, plans, controls = [], playbackSpeed) {
      if (!ownsGame() || tick < lastTick) return false;
      const progress = structuredClone({ ...booking.live!, tick, calls: [...calls], plans: [...plans], controls: [...controls],
        ...(playbackSpeed ? { playbackSpeed } : {}) });
      if (!update({ ...booking, live: progress }).ok) return false;
      lastTick = tick;
      return true;
    },
  };
  function finish(result: MatchResult): RepDecision {
    if (!ownsGame()) return stale;
    const { live: parked, ...confirmed } = booking;
    const job = { ...parked!.sheets!, opts: { seed: record.seed, weather, goldenPoint: true } };
    const pending = repResult(getState(), booking, job, result);
    const written = update({ ...confirmed, pending });
    if (written.ok) closed = true;
    return written;
  }
  return { ok: true, session: { home, away, live, finish, close() { closed = true; } } };
}
