// Run a drill session (#964): preview, then confirm against the live career. The
// debit and the squad changes save together through the active slot before they
// are installed, so a refused or failed save spends nothing and changes nothing.
import { bus } from '../core/events';
import { getActiveSlot, pendingLeagueSaveProblem, saveIfChanged } from '../core/save';
import { getState, loadState, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import { failedIntervalProblem, leagueIntervalInProgress, weekHeld } from '../core/time';
import type { DrillId } from '../data/drills';
import { gearDef } from '../data/gear';
import { applyDrill, drillClub, previewDrill, samePreview, type DrillPreview, type DrillRefusal } from './drills';
import { parkedLeagueFixture } from './parkedLeagueFixture';

export type DrillConfirmResult =
  | { ok: true; state: GameState; preview: DrillPreview }
  /** The squad, balance, buildings or gains moved since the preview: nothing was applied. */
  | { ok: false; reason: 'changed'; message: string; preview: DrillPreview }
  | { ok: false; reason: 'held' | 'storage'; message: string }
  | DrillRefusal;

interface Owner { slot: number; namespace: string | null }
const owners = new WeakMap<DrillPreview, Owner>();
const owner = (): Owner => ({ slot: getActiveSlot(), namespace: careerNamespace() });

/** Preview a session on the live career. Only a preview taken here can be confirmed. */
export function captureDrillPreview(drillId: DrillId, playerIds: readonly string[]): { ok: true; preview: DrillPreview } | DrillRefusal {
  const result = previewDrill(drillClub(getState()), drillId, playerIds);
  if (result.ok) owners.set(result.preview, owner());
  return result;
}

/** A settling slot or a parked match owns the career, or the last settlement hasn't saved. */
export function drillHeldProblem(state: GameState = getState()): { reason: 'held' | 'storage'; message: string } | null {
  if (weekHeld() || leagueIntervalInProgress() || parkedLeagueFixture(state))
    return { reason: 'held', message: 'Finish the current match and week before running a drill.' };
  const storage = failedIntervalProblem() ?? pendingLeagueSaveProblem();
  return storage ? { reason: 'storage', message: storage } : null;
}

/**
 * Recheck the preview against the live career and apply it only when nothing
 * moved; otherwise hand back the new preview. A second confirm of the same
 * preview finds the balance already spent and gets the new preview too.
 */
export function confirmDrill(preview: DrillPreview): DrillConfirmResult {
  const held = drillHeldProblem();
  if (held) return { ok: false, ...held };
  const source = getState();
  const fresh = previewDrill(drillClub(source), preview.drillId, preview.players.map(p => p.playerId));
  if (!fresh.ok) return fresh;
  const o = owners.get(preview);
  if (!o || o.slot !== getActiveSlot() || o.namespace !== careerNamespace() || !samePreview(fresh.preview, preview)) {
    owners.set(fresh.preview, owner());
    return { ok: false, reason: 'changed', message: 'The squad, balance or buildings changed. Check the new preview.', preview: fresh.preview };
  }
  const candidate = applyDrill(source, fresh.preview);
  // The save refuses if the live career moves while it writes, and restores the slot.
  if (!saveIfChanged(candidate, true))
    return { ok: false, reason: 'storage', message: 'The drill could not be saved. Nothing was spent.' };
  owners.delete(preview);
  loadState(candidate);
  const wearer = fresh.preview.players.find(p => p.moonBoot);
  if (wearer && getState() === candidate) {
    bus.emit('ui:notify', { text: `${gearDef('moonBoot').name} got ${wearer.name} through the drill while injured.`, kind: 'info', from: 'coach' });
  }
  return { ok: true, state: candidate, preview: fresh.preview };
}
