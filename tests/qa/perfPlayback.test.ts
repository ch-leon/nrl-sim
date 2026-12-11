import { describe, expect, it } from 'vitest';
import { playbackSample } from '../../scripts/e2e-perf-playback.mjs';

describe('phone performance match sample', () => {
  const window = {startSpeed: '4', endSpeed: '4', startClock: '00:54', endClock: '01:59', elapsedMs: 15_000, peakRunnerSpeed: 4, paused: false};
  it('records the actual rate and elapsed match time', () => {
    expect(playbackSample(window)).toMatchObject({valid: true, requestedSpeed: 4, speed: 4, clockSeconds: 65});
  });

  it.each([
    {endClock: '01:00'}, // mostly stalled
    {endClock: '01:11'}, // 17 s, the real 1× control with a misleading label
    {endClock: '01:23'}, // 29 s, the 2× control
    {endClock: '01:24'}, // even 1× can double during dead time
    {elapsedMs: 33_000}, // 65 s of game time across a longer window
    {elapsedMs: 0}, {elapsedMs: Number.NaN}, {peakRunnerSpeed: 2}, {peakRunnerSpeed: Number.NaN},
  ])('rejects a false 4× sample %o even when the clock moves', change => {
    expect(playbackSample({ ...window, ...change }).valid).toBe(false);
  });

  it.each([
    { startSpeed: '1' }, { endSpeed: '8' }, { paused: true },
    { startClock: '00:99' }, { endClock: '' }, { endClock: '00:53' }, { endClock: '00:54' },
  ])('rejects an invalid window %o', change => {
    expect(playbackSample({ ...window, ...change })).toMatchObject({valid: false});
  });
});
