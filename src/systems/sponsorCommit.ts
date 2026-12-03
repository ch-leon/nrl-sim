// A sit-down with a sponsor (#1019): preview, then confirm against the live career,
// as a drill session (drillCommit.ts) and an outreach day (outreachCommit.ts) are
// run. The Snags, the bar, the signing and the week's marker save together through
// the active slot before they are installed, so a refused or failed save spends
// nothing and changes nothing.
import { bus } from '../core/events';
import { getActiveSlot, saveIfChanged } from '../core/save';
import { getState, loadState, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import type { SponsorId } from '../data/sponsors';
import { drillHeldProblem } from './drillCommit';
import { gearRewardNotices } from './gear';
import { applySitDown, previewSitDown, sameSitDownPreview, sponsorSignedNotice, type SitDownPreview, type SitDownRefusal } from './sponsors';

export type SitDownConfirmResult =
  | { ok: true; state: GameState; preview: SitDownPreview }
  /** The Snags, the bar, the board or the week moved since the preview: nothing was applied. */
  | { ok: false; reason: 'changed'; message: string; preview: SitDownPreview }
  | { ok: false; reason: 'held' | 'storage'; message: string }
  | SitDownRefusal;

interface Owner { slot: number; namespace: string | null }
const owners = new WeakMap<SitDownPreview, Owner>();
const owner = (): Owner => ({ slot: getActiveSlot(), namespace: careerNamespace() });

/** Preview a sit-down on the live career. Only a preview taken here can be confirmed. */
export function captureSitDownPreview(id: SponsorId): { ok: true; preview: SitDownPreview } | SitDownRefusal {
  const result = previewSitDown(getState(), id);
  if (result.ok) owners.set(result.preview, owner());
  return result;
}

/** The drill holds: a settling slot, a parked match or an unsaved settlement. */
export function sitDownHeldProblem(state: GameState = getState()): { reason: 'held' | 'storage'; message: string } | null {
  const held = drillHeldProblem(state);
  return held?.reason === 'held' ? { ...held, message: 'Finish the current match and week before a sponsor sit-down.' } : held;
}

/**
 * Recheck the preview against the live career and apply it only when nothing
 * moved; otherwise hand back the new preview. A second confirm of the same preview
 * finds the week's sit-down already run and is refused (too soon, or signed).
 */
export function confirmSitDown(preview: SitDownPreview): SitDownConfirmResult {
  const held = sitDownHeldProblem();
  if (held) return { ok: false, ...held };
  const source = getState();
  const fresh = previewSitDown(source, preview.sponsorId);
  if (!fresh.ok) return fresh;
  const o = owners.get(preview);
  if (!o || o.slot !== getActiveSlot() || o.namespace !== careerNamespace() || !sameSitDownPreview(fresh.preview, preview)) {
    owners.set(fresh.preview, owner());
    return { ok: false, reason: 'changed', message: 'The Snags, the bar or the week changed. Check the new preview.', preview: fresh.preview };
  }
  const candidate = applySitDown(source, fresh.preview);
  // The save refuses if the live career moves while it writes, and restores the slot.
  if (!saveIfChanged(candidate, true))
    return { ok: false, reason: 'storage', message: 'The sit-down could not be saved. Nothing was spent.' };
  owners.delete(preview);
  loadState(candidate);
  // The step that signs: a News line and a toast (#1023), once the save holds.
  if (fresh.preview.signs) bus.emit('ui:notify', sponsorSignedNotice(fresh.preview.sponsorId));
  // Its gear, as the kit bag announces any item that arrives (#1014).
  for (const notice of gearRewardNotices(source, candidate)) bus.emit('ui:notify', notice);
  return { ok: true, state: candidate, preview: fresh.preview };
}
