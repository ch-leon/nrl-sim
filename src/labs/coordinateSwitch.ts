import { SLOT_COUNT } from '../core/save';
import { browserStorage, careerNamespace } from '../core/storage/local';
import { readLabs, releaseBuild } from './flags';
import { DEV_TEST_PREFIX, LABS_KEY } from '../core/storageKeys';
import { canWriteSlot, slotWriterLocksSupported, withSlotWriter } from '../core/storage/writerSession';
import type { SwitchResult } from './devCareer';

// A title left open across a developer switch still has the old namespace.
export function currentCareerMode(): boolean {
  if (releaseBuild()) return true;
  try {
    const marker = readLabs(browserStorage()?.getItem(LABS_KEY)).testCareer;
    return !!marker === (careerNamespace() === DEV_TEST_PREFIX);
  } catch { return false; }
}

// A developer switch snapshots, restores or clears every slot. Take the
// affected slots just for the switch. Normal play only owns one career.
const targets = [null, DEV_TEST_PREFIX].flatMap(namespace =>
  Array.from({ length: SLOT_COUNT }, (_, i) => ({ namespace, slot: i + 1 })));

export async function withCareerSwitch(action: () => SwitchResult, current: () => boolean): Promise<SwitchResult> {
  if (!slotWriterLocksSupported()) return action();
  const take = async (index: number): Promise<SwitchResult> => {
    if (index === targets.length) {
      if (!current() || !currentCareerMode() || !targets.every(({ slot, namespace }) => canWriteSlot(slot, namespace))) {
        return { ok: false, why: 'The switch was cancelled. Try again.' };
      }
      return action();
    }
    const { slot, namespace } = targets[index];
    const result = await withSlotWriter(slot, namespace, () => take(index + 1));
    if ('value' in result) return result.value;
    return { ok: false, why: result.status === 'busy'
      ? 'A career is open in another tab. Close it and try again.'
      : 'Could not check the other careers. Try again.' };
  };
  return take(0);
}
