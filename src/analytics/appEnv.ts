// src/analytics/appEnv.ts — which deployment sent an event, so test traffic can be filtered out.
//
// Pure. Every analytics build is stamped with `VITE_APP_ENV` by the workflow that builds it
// (docs/deployment.md); an event carries it as `app_env`. In PostHog, real players are
// `app_env = prod` (the website) and `app_env = android-play` (the Play Store app); everything
// else is testing. A build with no stamp (a local build with a key) says `local`; a value this
// list does not know also says `local`, so a typo can never put test traffic under `prod`.

export const APP_ENVS = ['prod', 'dev', 'pages', 'android-test', 'android-play', 'local'] as const;
export type AppEnv = (typeof APP_ENVS)[number];

/** The stamp on this build, or 'local'. */
export function appEnvFrom(env: { VITE_APP_ENV?: string }): AppEnv {
  const v = (env.VITE_APP_ENV ?? '').trim().toLowerCase();
  return (APP_ENVS as readonly string[]).includes(v) ? (v as AppEnv) : 'local';
}
