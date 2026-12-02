// Preview and save a gear change through the active slot (Stage 4, #1007).
import { getActiveSlot, saveIfChanged } from '../core/save';
import { getState, loadState, stateInstallation, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import type { GearId } from '../data/gear';
import { drillHeldProblem } from './drillCommit';
import { applyGear, previewGear, type GearPreview, type GearPreviewResult } from './gear';

type Owner = { slot: number; namespace: string | null; installation: number };
const owners = new WeakMap<GearPreview, Owner & { snapshot: string }>();
const owner = (): Owner => ({ slot: getActiveSlot(), namespace: careerNamespace(), installation: stateInstallation() });

function remember(preview: GearPreview, current = owner()): void {
  owners.set(preview, { ...current, snapshot: JSON.stringify(preview) });
}

export type GearConfirmResult =
  | { ok: true; state: GameState; preview: GearPreview }
  | { ok: false; reason: 'changed'; message: string; preview: GearPreviewResult }
  | { ok: false; reason: 'held' | 'storage' | 'no-change'; message: string };

/** Capture a live preview. A null player takes the item off. */
export function captureGearPreview(gearId: GearId, playerId: string | null): GearPreviewResult {
  const result = previewGear(getState(), gearId, playerId);
  if (result.ok) remember(result.preview);
  return result;
}

export function confirmGear(preview: GearPreview): GearConfirmResult {
  const source = getState();
  const held = drillHeldProblem(source);
  if (held) return { ok: false, ...held, message: held.reason === 'held'
    ? 'Finish the current match and week before changing gear.' : held.message };
  const fresh = previewGear(source, preview.item.id, preview.playerId);
  const captured = owners.get(preview);
  const current = owner();
  if (!fresh.ok || !captured || captured.slot !== current.slot || captured.namespace !== current.namespace
    || captured.installation !== current.installation || JSON.stringify(fresh.preview) !== captured.snapshot || JSON.stringify(preview) !== captured.snapshot) {
    if (fresh.ok) remember(fresh.preview, current);
    return { ok: false, reason: 'changed', message: fresh.ok ? 'The gear or squad changed. Check the new preview.' : fresh.message, preview: fresh };
  }
  if (!fresh.preview.moves.length) return { ok: false, reason: 'no-change', message: 'The item is already there.' };
  const candidate = applyGear(source, fresh.preview);
  if (!saveIfChanged(candidate, true))
    return { ok: false, reason: 'storage', message: 'The gear change could not be saved. The kit bag is unchanged.' };
  owners.delete(preview);
  loadState(candidate);
  return { ok: true, state: candidate, preview: fresh.preview };
}
