import { describe, expect, it } from 'vitest';
import { APP_ENVS, appEnvFrom } from '../../src/analytics/appEnv';
import { sanitize } from '../../src/analytics/events';

// Which deployment sent an event, so test traffic can be filtered out in PostHog (#450).

describe('app_env (appEnv.ts)', () => {
  it('reads the stamp the workflow gave the build', () => {
    for (const e of APP_ENVS) expect(appEnvFrom({ VITE_APP_ENV: e })).toBe(e);
    expect(appEnvFrom({ VITE_APP_ENV: ' Prod ' })).toBe('prod');
  });

  it('says local when the build has no stamp, or one it does not know (never prod by accident)', () => {
    expect(appEnvFrom({})).toBe('local');
    expect(appEnvFrom({ VITE_APP_ENV: '' })).toBe('local');
    expect(appEnvFrom({ VITE_APP_ENV: 'production' })).toBe('local');
    expect(appEnvFrom({ VITE_APP_ENV: 'Leon <leon@example.com>' })).toBe('local');
  });

  it('is a required, checked property of every event', () => {
    const ctx = { app_build: '2026-12-11 abc1234', platform: 'web' };
    expect(sanitize('season_finished', { ...ctx, app_env: 'prod' })).toEqual({ ...ctx, app_env: 'prod' });
    expect(sanitize('season_finished', ctx)).toBeNull();
    expect(sanitize('season_finished', { ...ctx, app_env: 'staging' })).toBeNull();
  });
});
