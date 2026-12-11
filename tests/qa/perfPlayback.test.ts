import { describe, expect, it } from 'vitest';
import { playbackSample } from '../../scripts/e2e-perf-playback.mjs';

describe('phone performance match sample', () => {
  const window = {startSpeed: '4', endSpeed: '4', startClock: '00:54', endClock: '01:59', paused: false};
  it('records the actual rate and elapsed match time', () => {
    expect(playbackSample(window)).toMatchObject({valid: true, requestedSpeed: 4, speed: 4, clockSeconds: 65});
  });

  it.each([
    { startSpeed: '1' }, { endSpeed: '8' }, { paused: true },
    { startClock: '00:99' }, { endClock: '' }, { endClock: '00:53' }, { endClock: '00:54' },
  ])('rejects an invalid window %o', change => {
    expect(playbackSample({ ...window, ...change })).toMatchObject({valid: false});
  });
});
