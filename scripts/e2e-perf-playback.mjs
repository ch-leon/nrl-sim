// The game clock can stop during a prompt even while Chromium is painting frames.
function clockSeconds(clock) {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(clock ?? '');
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

export function playbackSample({ startSpeed, endSpeed, startClock, endClock, elapsedMs, peakRunnerSpeed, paused }) {
  const start = clockSeconds(startClock), end = clockSeconds(endClock);
  const delta = start === null || end === null ? null : end - start;
  // The opening fixture runs dead time at up to twice the selected rate.
  // A real 4× sample must exceed that 1× ceiling and reach 4× in the runner.
  // Do not demand a constant 4× during tackles, stoppages or key moments.
  const progressed = Number.isFinite(elapsedMs) && elapsedMs > 0 && delta !== null && delta > 2 * elapsedMs / 1000;
  const ranAtSpeed = Number.isFinite(peakRunnerSpeed) && peakRunnerSpeed >= 4;
  return {
    requestedSpeed: 4, startSpeed: Number(startSpeed), speed: Number(endSpeed),
    startClock, endClock, clockSeconds: delta, elapsedMs, peakRunnerSpeed, paused,
    valid: startSpeed === '4' && endSpeed === '4' && !paused && progressed && ranAtSpeed,
  };
}
