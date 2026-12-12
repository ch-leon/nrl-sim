// Run the production store in two real, same-origin windows. A popup lets
// the owner call the peer at an exact point inside a synchronous storage write.
import assert from 'node:assert/strict';
import { build } from 'esbuild';

export async function checkWriterBoundaries(page, report) {
  const { outputFiles } = await build({
    stdin: { resolveDir: process.cwd(), contents: `
      export * from './src/core/storage/writerSession';
      export * from './src/core/storageKeys';
      export { LocalSaveStore } from './src/core/storage/local';
      export { checksumOf, metaFor } from './src/core/storage/meta';
    ` },
    bundle: true, write: false, format: 'iife', globalName: 'writer',
  });
  const url = 'https://career.test/';
  await page.context().route(url, route => route.fulfill({ contentType: 'text/html', body: '<title>Storage test</title>' }));
  await page.goto(url);
  const popup = page.waitForEvent('popup');
  await page.evaluate(() => { window.peer = window.open('/', 'peer'); });
  const other = await popup;
  await other.waitForLoadState();
  for (const tab of [page, other]) {
    await tab.addScriptTag({ content: outputFiles[0].text });
    await tab.evaluate(() => {
      const store = new writer.LocalSaveStore(localStorage, 3);
      window.commit = club => {
        const raw = JSON.stringify({ clubName: club });
        store.write(2, raw, writer.metaFor(raw, null, club), club, true);
        store.flush();
      };
    });
  }
  report.evidence = 'production-storage';
  for (const operation of ['save', 'rollback', 'delete']) {
    const result = await page.evaluate(async operation => {
      const slot = 2;
      const key = writer.slotKey(slot);
      const recovery = writer.recoveryKey(slot);
      const read = () => {
        const raw = localStorage.getItem(key);
        const meta = JSON.parse(localStorage.getItem(writer.saveMetaKey(slot)));
        return {
          club: JSON.parse(raw)?.clubName ?? null, match: localStorage.getItem(writer.liveMatchKey(slot)),
          metadata: raw ? meta?.checksum === writer.checksumOf(raw) : meta === null,
          recovery: localStorage.getItem(recovery),
        };
      };
      if (await writer.acquireSlotWriterSession(slot, null) !== 'acquired') throw Error('Owner failed to open');
      window.commit('base');
      localStorage.setItem(recovery, '["older"]');
      const original = localStorage.getItem(key);
      const next = JSON.stringify({ clubName: 'next' });
      let attempt;
      const compete = () => {
        if (attempt) throw Error('Unexpected second injection');
        attempt = window.peer.writer.withSlotWriter(slot, null, () => window.peer.commit('peer'));
      };
      const store = new writer.LocalSaveStore({
        getItem: k => localStorage.getItem(k),
        setItem(k, value) {
          if (k === key) {
            if (operation === 'save' && value === next) compete();
            // Force verified readback to fail, then compete exactly as the original is restored.
            if (operation === 'rollback' && value === next) value = '{truncated';
            if (operation === 'rollback' && value === original) compete();
          }
          localStorage.setItem(k, value);
        },
        removeItem(k) {
          if (k === key && operation === 'delete') compete();
          localStorage.removeItem(k);
        },
      }, 3);
      const owns = () => writer.canWriteSlot(slot, null);
      if (operation === 'delete') {
        if (!owns() || store.read(slot) !== original) throw Error('Lost deletion target');
        store.remove(slot);
        store.removeLiveMatch(slot);
      } else {
        try {
          store.write(slot, next, writer.metaFor(next, null, 'owner'), 'next', true, owns, original);
          if (operation === 'rollback') throw Error('Readback should have failed');
        } catch (error) {
          if (operation !== 'rollback' || !String(error).includes('Settled career was not stored')) throw error;
        }
      }
      const blocked = (await attempt)?.status;
      const before = read();
      writer.releaseSlotWriterSession();
      // Wait for the browser to acknowledge the release before simulating a
      // new user action. The actual game requests always use ifAvailable.
      await navigator.locks.request(writer.slotWriterLockName(slot, null), () => {});
      const retry = await window.peer.writer.withSlotWriter(slot, null, () => window.peer.commit('peer'));
      return { blocked, before, retried: retry.status, after: read() };
    }, operation);
    const pair = club => ({ club, match: club, metadata: true, recovery: '["older"]' });
    assert.equal(result.blocked, 'busy', operation);
    assert.deepEqual(result.before, pair({ save: 'next', rollback: 'base', delete: null }[operation]), operation);
    assert.equal(result.retried, 'acquired', operation);
    assert.deepEqual(result.after, pair('peer'), operation);
  }
  await other.close();
}
