import { describe, expect, it } from 'vitest';
import { playbackSample } from '../../scripts/e2e-perf-playback.mjs';

describe('phone performance match sample', () => {
  const window = {
    startSpeed: '4', endSpeed: '4', startClock: '00:54', endClock: '01:59', startTick: 1_080, endTick: 2_380,
    elapsedMs: 15_000, peakRunnerSpeed: 4, paused: false,
  };
  it('records the actual rate, elapsed match time and simulated time', () => {
    expect(playbackSample(window)).toMatchObject({
      valid: true, requestedSpeed: 4, speed: 4, clockSeconds: 65, startTick: 1_080, endTick: 2_380, simSeconds: 65,
    });
  });

  it('counts simulation ticks during a try and conversion with the match clock stopped', () => {
    const conversion = { ...window, startClock: '00:00', endClock: '00:25', startTick: 0, endTick: 820 };
    expect(playbackSample(conversion)).toMatchObject({ valid: true, clockSeconds: 25, simSeconds: 41 });
    expect(playbackSample({ ...conversion, startClock: '00:25' })).toMatchObject({ valid: true, clockSeconds: 0 });
    expect(playbackSample({ ...conversion, endTick: 580 })).toMatchObject({ valid: false, clockSeconds: 25, simSeconds: 29 });
  });

  it.each([
    { endClock: '01:00', endTick: 1_200 }, // mostly stalled
    { endClock: '01:11', endTick: 1_420 }, // 17 s, the real 1× control with a misleading label
    { endClock: '01:23', endTick: 1_660 }, // 29 s, the 2× control
    { endClock: '01:24', endTick: 1_680 }, // exactly 2×, also possible for 1× during dead time
    { endTick: 1_080 }, // a moving scoreboard and 4× runner label alone are insufficient
    { elapsedMs: 33_000 }, // 65 s of simulation across a longer window
    { elapsedMs: 0 }, { elapsedMs: Number.NaN }, { peakRunnerSpeed: 2 }, { peakRunnerSpeed: Number.NaN },
  ])('rejects a false 4× sample %o', change => {
    expect(playbackSample({ ...window, ...change }).valid).toBe(false);
  });

  it.each([
    { startSpeed: '1' }, { endSpeed: '8' }, { paused: true },
    { startClock: '00:99' }, { endClock: '' }, { endClock: '00:53' },
    { startTick: -1 }, { endTick: 1_079 }, { endTick: 2_380.5 }, { endTick: Number.NaN },
  ])('rejects an invalid window %o', change => {
    expect(playbackSample({ ...window, ...change })).toMatchObject({valid: false});
  });
});
