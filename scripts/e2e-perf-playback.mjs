// The game clock can stop during a prompt even while Chromium is painting frames.
function clockSeconds(clock) {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(clock ?? '');
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

export function playbackSample({ startSpeed, endSpeed, startClock, endClock, paused }) {
  const start = clockSeconds(startClock), end = clockSeconds(endClock);
  const delta = start === null || end === null ? null : end - start;
  return {
    requestedSpeed: 4, startSpeed: Number(startSpeed), speed: Number(endSpeed),
    startClock, endClock, clockSeconds: delta, paused,
    valid: startSpeed === '4' && endSpeed === '4' && !paused && delta !== null && delta > 0,
  };
}
