import { spawn } from 'node:child_process';
import { connect } from 'node:net';

const taken = (port, how) => new Error(`${how}; is port ${port} taken? Set E2E_PORT.`);

/**
 * Throw if anything listens on `port` (#1773). Call it before building: another run in this
 * checkout serves the same output folder, and a build would replace it under that run.
 */
export async function requireFreePort(port) {
  // Both: vite takes whichever `localhost` means here, and can start beside a server on the other.
  for (const host of ['127.0.0.1', '::1']) {
    const answered = await new Promise((res) => {
      const s = connect({ port, host });
      s.once('connect', () => { s.destroy(); res(true); });
      s.once('error', () => res(false));
    });
    if (answered) throw taken(port, `another server is on ${host}`);
  }
}

/**
 * Serve the build in `dist` with `vite preview`. `ready` resolves once this preview says it has
 * `port`, and rejects if it exits. Don't ask the port instead: another session's server can
 * answer before --strictPort makes ours exit. Stop `server` by its process group (it is detached).
 */
export function startPreview({ dist, port }) {
  const server = spawn('npx', ['vite', 'preview', '--outDir', dist, '--port', String(port), '--strictPort'], { stdio: ['ignore', 'pipe', 'ignore'], detached: true });
  const ready = new Promise((res, rej) => {
    const timer = setTimeout(() => rej(new Error('preview server did not start')), 30_000);
    let out = '';
    server.stdout.on('data', (chunk) => {
      out += chunk;
      // "Local: http://localhost:4198/", printed once it listens; colour codes can sit between.
      if (new RegExp(`Local.*localhost:.*${port}`).test(out)) { clearTimeout(timer); res(); }
    });
    server.once('error', (err) => { clearTimeout(timer); rej(err); });
    server.once('exit', (code) => { clearTimeout(timer); rej(taken(port, `vite preview exited (${code})`)); });
  });
  return { server, ready };
}
