import { TICK_MS } from '../src/match/core/engine.ts';

function clockSeconds(clock) {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(clock ?? '');
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

export function playbackSample({ startSpeed, endSpeed, startClock, endClock, startTick, endTick, elapsedMs, peakRunnerSpeed, paused }) {
  const start = clockSeconds(startClock), end = clockSeconds(endClock);
  const delta = start === null || end === null ? null : end - start;
  const simTicks = Number.isSafeInteger(startTick) && startTick >= 0 && Number.isSafeInteger(endTick) && endTick >= startTick
    ? endTick - startTick : null;
  const simMs = simTicks === null ? null : simTicks * TICK_MS;
  // A try and its conversion can move on screen while the scoreboard clock is
  // stopped. Compare simulated time with the measured wall time so those ticks
  // count while still requiring progress above the 2× floor and actual 4× pace.
  const progressed = Number.isFinite(elapsedMs) && elapsedMs > 0 && simMs !== null && simMs > 2 * elapsedMs;
  const ranAtSpeed = Number.isFinite(peakRunnerSpeed) && peakRunnerSpeed >= 4;
  return {
    requestedSpeed: 4, startSpeed: Number(startSpeed), speed: Number(endSpeed),
    startClock, endClock, clockSeconds: delta, startTick, endTick, simSeconds: simMs === null ? null : simMs / 1000,
    elapsedMs, peakRunnerSpeed, paused,
    valid: startSpeed === '4' && endSpeed === '4' && delta !== null && delta >= 0 && !paused && progressed && ranAtSpeed,
  };
}
