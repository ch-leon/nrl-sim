// Send the scouts (#993): preview, then confirm against the live career, as a drill
// session is run (drillCommit.ts). The debit, the count, the new faces and the
// shortlist save together through the active slot before they are installed, so a
// refused or failed save spends nothing and changes nothing.
import { getActiveSlot, saveIfChanged } from '../core/save';
import { getState, loadState, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import { drillHeldProblem } from './drillCommit';
import { applyRefresh, previewRefresh, sameRefreshPreview, type RefreshPreview, type RefreshRefusal } from './recruitRefresh';

export type RefreshConfirmResult =
  | { ok: true; state: GameState; preview: RefreshPreview }
  /** The balance, count, buildings or pool moved since the preview: nothing was applied. */
  | { ok: false; reason: 'changed'; message: string; preview: RefreshPreview }
  | { ok: false; reason: 'held' | 'storage'; message: string }
  | RefreshRefusal;

interface Owner { slot: number; namespace: string | null }
const owners = new WeakMap<RefreshPreview, Owner>();
const owner = (): Owner => ({ slot: getActiveSlot(), namespace: careerNamespace() });

/** Preview a refresh on the live career. Only a preview taken here can be confirmed. */
export function captureRefreshPreview(): { ok: true; preview: RefreshPreview } | RefreshRefusal {
  const result = previewRefresh(getState());
  if (result.ok) owners.set(result.preview, owner());
  return result;
}

/** The drill holds: a settling slot, a parked match or an unsaved settlement. */
export function refreshHeldProblem(state: GameState = getState()): { reason: 'held' | 'storage'; message: string } | null {
  const held = drillHeldProblem(state);
  return held?.reason === 'held' ? { ...held, message: 'Finish the current match and week before sending the scouts.' } : held;
}

/**
 * Recheck the preview against the live career and apply it only when nothing
 * moved; otherwise hand back the new preview. A second confirm of the same
 * preview finds the count already moved and gets the new, dearer preview.
 */
export function confirmRefresh(preview: RefreshPreview): RefreshConfirmResult {
  const held = refreshHeldProblem();
  if (held) return { ok: false, ...held };
  const source = getState();
  const fresh = previewRefresh(source);
  if (!fresh.ok) return fresh;
  const o = owners.get(preview);
  if (!o || o.slot !== getActiveSlot() || o.namespace !== careerNamespace() || !sameRefreshPreview(fresh.preview, preview)) {
    owners.set(fresh.preview, owner());
    return { ok: false, reason: 'changed', message: 'The Electrolytes, buildings or Recruit list changed. Check the new preview.', preview: fresh.preview };
  }
  const candidate = applyRefresh(source, fresh.preview);
  // The save refuses if the live career moves while it writes, and restores the slot.
  if (!saveIfChanged(candidate, true))
    return { ok: false, reason: 'storage', message: 'The scouts could not be saved. Nothing was spent.' };
  owners.delete(preview);
  loadState(candidate);
  return { ok: true, state: candidate, preview: fresh.preview };
}
