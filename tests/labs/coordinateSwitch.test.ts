import { expect, it, vi } from 'vitest';
import { DEV_TEST_PREFIX } from '../../src/core/storageKeys';
import {
  acquireSlotWriterSession, canWriteSlot, slotWriterLockName,
} from '../../src/core/storage/writerSession';
import { withCareerSwitch } from '../../src/labs/coordinateSwitch';
import { installLocks } from '../helpers/writerLocks';

it.each([null, DEV_TEST_PREFIX])('does not touch a busy slot during a developer switch (%s)', async namespace => {
  const { held } = installLocks();
  const busy = slotWriterLockName(3, namespace);
  held.add(busy);
  const switchCareer = vi.fn(() => ({ ok: true as const }));
  const result = await withCareerSwitch(switchCareer, () => true);
  expect(result).toMatchObject({ ok: false, why: expect.stringMatching(/another tab/) });
  expect(switchCareer).not.toHaveBeenCalled();
  expect(held).toEqual(new Set([busy]));
});

it('holds all affected slots during the switch and retains the existing active session', async () => {
  const { held } = installLocks();
  await acquireSlotWriterSession(2, null);
  const result = await withCareerSwitch(() => {
    for (const namespace of [null, DEV_TEST_PREFIX]) {
      for (const slot of [1, 2, 3]) expect(canWriteSlot(slot, namespace)).toBe(true);
    }
    return { ok: true };
  }, () => true);
  expect(result).toEqual({ ok: true });
  expect(held).toEqual(new Set([slotWriterLockName(2, null)]));
});

it('rechecks the confirmation after acquiring the slots', async () => {
  const { held } = installLocks();
  let connected = true;
  const switchCareer = vi.fn(() => ({ ok: true as const }));
  const pending = withCareerSwitch(switchCareer, () => connected);
  connected = false;
  expect((await pending).ok).toBe(false);
  expect(switchCareer).not.toHaveBeenCalled();
  expect(held.size).toBe(0);
});
