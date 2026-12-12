import { afterEach, vi } from 'vitest';
import { releaseAllSlotWriterLeases } from '../../src/core/storage/writerSession';

export function installLocks() {
  const held = new Set<string>();
  const request = vi.fn(async (name: string, options: LockOptions, callback: (lock: { name: string } | null) => unknown) => {
    if (!options.ifAvailable || options.mode !== 'exclusive') throw Error('Expected an immediate exclusive lock');
    if (held.has(name)) return callback(null);
    held.add(name);
    try { return await callback({ name }); } finally { held.delete(name); }
  });
  vi.stubGlobal('navigator', { locks: { request } });
  return { held, request };
}

afterEach(() => {
  releaseAllSlotWriterLeases();
  vi.unstubAllGlobals();
});
