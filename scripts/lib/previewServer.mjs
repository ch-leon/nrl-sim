import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';

const MARKER = 'e2e-build-id.txt';

/**
 * Serve the build in `dist` with `vite preview`. `ready` resolves once that build answers on
 * `port`, and rejects if anything else does (#1773): another session's server can answer
 * before --strictPort makes ours exit. So the build carries an id only this run knows, and the
 * server has to give it back. Stop `server` by its process group (it is detached).
 */
export function startPreview({ dist, port }) {
  const id = randomUUID();
  writeFileSync(join(dist, MARKER), id);
  const server = spawn('npx', ['vite', 'preview', '--outDir', dist, '--port', String(port), '--strictPort'], { stdio: 'ignore', detached: true });
  return { server, ready: servesBuild(server, port, id) };
}

async function servesBuild(server, port, id) {
  for (let i = 0; i < 60; i++) {
    if (server.exitCode !== null) throw new Error(`vite preview exited (${server.exitCode}); is port ${port} taken? Set E2E_PORT.`);
    let answer = null;
    try {
      const r = await fetch(`http://localhost:${port}/${MARKER}`, { signal: AbortSignal.timeout(5000) });
      answer = await r.text();
    } catch { /* not up yet */ }
    if (answer === id) return;
    if (answer !== null) throw new Error(`another server is answering on port ${port}, not this build. Set E2E_PORT.`);
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('preview server did not start');
}
