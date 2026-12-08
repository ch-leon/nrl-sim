// Geometry is frozen for a page/worker lifetime. Applying a field choice reloads
// between matches, before any simulation constants or stadium textures exist.
import { browserStorage } from '../core/storage/local';
import { LABS_KEY } from '../core/storageKeys';
import { devSettingsBuildOn, readLabs, releaseBuild } from '../labs/flags';
import { DEFAULT_FIELD_LENGTH, fieldFromWorkerName, type FieldLength } from '../labs/fieldLength';

export function resolveBootField(input: { worker: boolean; workerName?: unknown; stored?: unknown }): FieldLength {
  if (input.worker) return fieldFromWorkerName(input.workerName);
  // A release build (VITE_RELEASE) always plays the normal field, whatever is stored.
  if (releaseBuild()) return DEFAULT_FIELD_LENGTH;
  const settings = readLabs(input.stored);
  // The build switch shows the page, so a stored length counts. With it off, a hidden page stays on the default field.
  return (settings.visible || settings.testCareer !== undefined || devSettingsBuildOn()) ? settings.fieldLength ?? DEFAULT_FIELD_LENGTH : DEFAULT_FIELD_LENGTH;
}
export function bootFieldLength(): FieldLength {
  if (typeof window === 'undefined') return resolveBootField({ worker: true, workerName: (globalThis as { name?: unknown }).name });
  let stored: string | null = null;
  try { stored = browserStorage()?.getItem(LABS_KEY) ?? null; } catch { /* Blocked storage uses the normal field. */ }
  return resolveBootField({ worker: false, stored });
}
