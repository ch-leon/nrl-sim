// Temporary paired hosted diagnostic; do not merge.
import { spawnSync } from 'node:child_process';
const root = process.env.E2E_OUT ?? 'e2e-output';
let status = 0;
for (const [kind, projection, port] of [['full', '0', '4198'], ['projection', '1', '4199']]) {
  console.log('=== Advance diagnostics: '+kind+' ===');
  const run = spawnSync(process.execPath, ['scripts/e2e-perf-trace.mjs', ...process.argv.slice(2)], {
    stdio: 'inherit',
    env: {...process.env, NRL_DIAG_PROJECTION: projection, E2E_PORT: port, E2E_OUT: root+'/perf/'+kind},
  });
  if (run.status !== 0) status = 1;
}
process.exitCode = status;
