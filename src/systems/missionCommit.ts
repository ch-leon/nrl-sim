// Send a player on a mission, or call him home (#997,
// docs/specs/club-loop-stage-3a.md: Send and return): preview, then confirm against
// the live career, as a drill session is run (drillCommit.ts). The debit, the
// mission out and the used-up offer save together through the active slot before
// they are installed, so a refused or failed save spends nothing and sends nobody.
// The return is not here: time.ts settles it with the League slot.
import { bus } from '../core/events';
import { getActiveSlot, saveIfChanged } from '../core/save';
import { getState, loadState, type GameState } from '../core/state';
import { careerNamespace } from '../core/storage/local';
import { MISSIONS, type MissionId } from '../data/missions';
import type { PositionGroup } from '../data/player';
import { drillHeldProblem } from './drillCommit';
import {
  applyMission, callMissionHome, missionCalledHomeText, previewCallHome, previewMission,
  type CallHomePreview, type MissionPreview, type MissionRefusal,
} from './missions';

export type MissionConfirmResult =
  | { ok: true; state: GameState; preview: MissionPreview }
  /** The offer, the squad, the balance or the calendar moved since the preview: nothing was applied. */
  | { ok: false; reason: 'changed'; message: string; preview: MissionPreview }
  | { ok: false; reason: 'held' | 'storage' | 'not-built'; message: string }
  | MissionRefusal;

export type CallHomeResult =
  | { ok: true; state: GameState; preview: CallHomePreview }
  | { ok: false; reason: 'changed'; message: string; preview: CallHomePreview }
  | { ok: false; reason: 'held' | 'storage' | 'none'; message: string };

interface Owner { slot: number; namespace: string | null }
const owners = new WeakMap<MissionPreview | CallHomePreview, Owner>();
const owner = (): Owner => ({ slot: getActiveSlot(), namespace: careerNamespace() });
const owns = (preview: MissionPreview | CallHomePreview): boolean => {
  const o = owners.get(preview);
  return !!o && o.slot === getActiveSlot() && o.namespace === careerNamespace();
};
const same = (a: unknown, b: unknown): boolean => JSON.stringify(a) === JSON.stringify(b);

/** The drill holds: a settling slot, a parked match or an unsaved settlement. */
export function missionHeldProblem(state: GameState = getState()): { reason: 'held' | 'storage'; message: string } | null {
  const held = drillHeldProblem(state);
  return held?.reason === 'held' ? { ...held, message: 'Finish the current match and week before sending anyone away.' } : held;
}

/** Preview a mission on the live career. Only a preview taken here can be confirmed. */
export function captureMissionPreview(missionId: MissionId, playerId: string,
  ask: PositionGroup | null = null): { ok: true; preview: MissionPreview } | MissionRefusal {
  const result = previewMission(getState(), missionId, playerId, ask);
  if (result.ok) owners.set(result.preview, owner());
  return result;
}

/**
 * Recheck the preview against the live career (`previewMission`, the one
 * calculation) and send him only when nothing moved; otherwise hand back the new
 * preview. He is away from the moment this saves. A second confirm of the same
 * preview finds the offer used up and is refused.
 */
export function confirmMission(preview: MissionPreview): MissionConfirmResult {
  const held = missionHeldProblem();
  if (held) return { ok: false, ...held };
  // The Bush Bus comes home with a recruit, and the recruit is #998's.
  if (MISSIONS[preview.missionId]?.reward.kind !== 'cash')
    return { ok: false, reason: 'not-built', message: `${MISSIONS[preview.missionId]?.name ?? 'That job'} isn't running yet.` };
  const source = getState();
  const fresh = previewMission(source, preview.missionId, preview.playerId, preview.ask);
  if (!fresh.ok) return fresh;
  if (!owns(preview) || !same(fresh.preview, preview)) {
    owners.set(fresh.preview, owner());
    return { ok: false, reason: 'changed', message: 'The job, the squad or the Smarts changed. Check the new preview.', preview: fresh.preview };
  }
  const candidate = applyMission(source, fresh.preview);
  // The save refuses if the live career moves while it writes, and restores the slot.
  if (!saveIfChanged(candidate, true))
    return { ok: false, reason: 'storage', message: 'The trip could not be saved. Nothing was spent and nobody left.' };
  owners.delete(preview);
  loadState(candidate);
  return { ok: true, state: candidate, preview: fresh.preview };
}

/** Preview calling home the mission out now. Only a preview taken here can be confirmed. */
export function captureCallHomePreview(): ReturnType<typeof previewCallHome> {
  const result = previewCallHome(getState());
  if (result.ok) owners.set(result.preview, owner());
  return result;
}

/**
 * Call him home (decision 10), under the same holds: back for the next match with
 * nothing, and the Smarts are not refunded. The receipt and his return save
 * together before they are installed; a failed save leaves him away.
 */
export function confirmCallHome(preview: CallHomePreview): CallHomeResult {
  const held = missionHeldProblem();
  if (held) return { ok: false, ...held };
  const source = getState();
  const fresh = previewCallHome(source);
  if (!fresh.ok) return fresh;
  if (!owns(preview) || !same(fresh.preview, preview)) {
    owners.set(fresh.preview, owner());
    return { ok: false, reason: 'changed', message: 'The trip changed. Check it again.', preview: fresh.preview };
  }
  const candidate = callMissionHome(source);
  if (!saveIfChanged(candidate, true))
    return { ok: false, reason: 'storage', message: 'The call home could not be saved. He is still away.' };
  owners.delete(preview);
  loadState(candidate);
  bus.emit('ui:notify', { text: missionCalledHomeText(fresh.preview), kind: 'info', from: 'coach' });
  return { ok: true, state: candidate, preview: fresh.preview };
}

/**
 * The developer hook (`?e2e` builds expose it as `window.__nrlMissions`): send
 * `playerId` on the open `missionId` offer in one step, or call the mission home.
 * The Missions screen (#999) replaces it with preview, then confirm.
 */
export const missionDevHook = {
  send(missionId: MissionId, playerId: string, ask: PositionGroup | null = null): MissionConfirmResult {
    const preview = captureMissionPreview(missionId, playerId, ask);
    return preview.ok ? confirmMission(preview.preview) : preview;
  },
  callHome(): CallHomeResult {
    const preview = captureCallHomePreview();
    return preview.ok ? confirmCallHome(preview.preview) : preview;
  },
};
