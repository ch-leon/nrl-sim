// Run an outreach day (#985): preview, then confirm against the live career, as a
// drill session is run (drillCommit.ts). The Snags, the supporters, any milestone
// and its gift, and the day's marker save together through the active slot before
// they are installed, so a refused or failed save spends nothing and changes nothing.
import { bus } from '../core/events';
import { getActiveSlot, saveIfChanged } from '../core/save';
import { getState, loadState, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import type { OutreachDayId } from '../data/outreach';
import { milestoneNotices } from './clubLoop';
import { drillHeldProblem } from './drillCommit';
import { sponsorUnlockNotices } from './sponsors';
import { applyOutreach, previewOutreach, sameOutreachPreview, type OutreachPreview, type OutreachRefusal } from './outreach';

export type OutreachConfirmResult =
  | { ok: true; state: GameState; preview: OutreachPreview }
  /** The Snags, supporters, buildings or calendar moved since the preview: nothing was applied. */
  | { ok: false; reason: 'changed'; message: string; preview: OutreachPreview }
  | { ok: false; reason: 'held' | 'storage'; message: string }
  | OutreachRefusal;

interface Owner { slot: number; namespace: string | null }
const owners = new WeakMap<OutreachPreview, Owner>();
const owner = (): Owner => ({ slot: getActiveSlot(), namespace: careerNamespace() });

/** Preview a day on the live career. Only a preview taken here can be confirmed. */
export function captureOutreachPreview(dayId: OutreachDayId): { ok: true; preview: OutreachPreview } | OutreachRefusal {
  const result = previewOutreach(getState(), dayId);
  if (result.ok) owners.set(result.preview, owner());
  return result;
}

/** The drill holds: a settling slot, a parked match or an unsaved settlement. */
export function outreachHeldProblem(state: GameState = getState()): { reason: 'held' | 'storage'; message: string } | null {
  const held = drillHeldProblem(state);
  return held?.reason === 'held' ? { ...held, message: 'Finish the current match and week before running an outreach day.' } : held;
}

/**
 * Recheck the preview against the live career and apply it only when nothing
 * moved; otherwise hand back the new preview. A second confirm of the same preview
 * finds the day already run and is refused (too soon).
 */
export function confirmOutreach(preview: OutreachPreview): OutreachConfirmResult {
  const held = outreachHeldProblem();
  if (held) return { ok: false, ...held };
  const source = getState();
  const fresh = previewOutreach(source, preview.dayId);
  if (!fresh.ok) return fresh;
  const o = owners.get(preview);
  if (!o || o.slot !== getActiveSlot() || o.namespace !== careerNamespace() || !sameOutreachPreview(fresh.preview, preview)) {
    owners.set(fresh.preview, owner());
    return { ok: false, reason: 'changed', message: 'The Snags, supporters or week changed. Check the new preview.', preview: fresh.preview };
  }
  const candidate = applyOutreach(source, fresh.preview);
  // The save refuses if the live career moves while it writes, and restores the slot.
  if (!saveIfChanged(candidate, true))
    return { ok: false, reason: 'storage', message: 'The outreach day could not be saved. Nothing was spent.' };
  owners.delete(preview);
  loadState(candidate);
  // A milestone the day reached: a News line and a toast, as the weekly payout posts (#987).
  for (const notice of milestoneNotices(source, candidate)) bus.emit('ui:notify', notice);
  // A sponsor the day unlocked: its milestone, or the radio's third outreach day (#1023).
  for (const notice of sponsorUnlockNotices(source, candidate)) bus.emit('ui:notify', notice);
  return { ok: true, state: candidate, preview: fresh.preview };
}
