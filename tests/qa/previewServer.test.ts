import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer, type RequestListener, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { startPreview } from '../../scripts/lib/previewServer.mjs';

/** Another session's server: on a free port, or on `port`. */
const listen = (handler: RequestListener, host: string, port = 0) => new Promise<Server>((res, rej) => {
  const s = createServer(handler).once('error', rej);
  s.listen(port, host, () => res(s));
});
const portOf = (s: Server) => (s.address() as AddressInfo).port;
const close = (s: Server) => new Promise((res) => { s.close(res); s.closeAllConnections(); });

describe('the browser checks’ preview server (#1773)', () => {
  let dist: string;
  let other: Server | undefined;
  let started: ReturnType<typeof startPreview> | undefined;
  beforeEach(() => {
    dist = mkdtempSync(join(tmpdir(), 'nrl-preview-'));
    writeFileSync(join(dist, 'index.html'), 'this build');
  });
  afterEach(async () => {
    if (started?.server.pid) try { process.kill(-started.server.pid); } catch { /* gone */ }
    if (other) await close(other);
    started = other = undefined;
    rmSync(dist, { recursive: true, force: true });
  });

  it('serves this build when the port is free', async () => {
    const s = await listen(() => {}, 'localhost');
    const port = portOf(s);
    await close(s);
    started = startPreview({ dist, port });
    await started.ready;
    expect(await (await fetch(`http://localhost:${port}/`)).text()).toBe('this build');
  }, 40_000);

  // `vite preview` answers any path with its page, so another session's server says 200 to everything.
  // 127.0.0.1: preview can listen on ::1 beside it, so preview never exits.
  it.each(['localhost', '127.0.0.1'])('refuses another server on the port (%s)', async (host) => {
    other = await listen((_req, res) => res.end('another build'), host);
    const port = portOf(other);
    started = startPreview({ dist, port });
    await expect(started.ready).rejects.toThrow(new RegExp(`port ${port}.*E2E_PORT`));
  }, 40_000);

  it('refuses another server that never answers', async () => {
    other = await listen(() => {}, 'localhost');
    const port = portOf(other);
    started = startPreview({ dist, port });
    await expect(started.ready).rejects.toThrow(new RegExp(`port ${port}.*E2E_PORT`));
  }, 40_000);
});
