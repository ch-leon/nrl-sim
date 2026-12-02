// Send a mission or call it home in one step, through the same preview and confirm the
// Missions screen uses (#999 retired `missionDevHook`, which these tests used).
import type { MissionId } from '../../src/data/missions';
import type { PositionGroup } from '../../src/data/player';
import {
  captureCallHomePreview, captureMissionPreview, confirmCallHome, confirmMission,
  type CallHomeResult, type MissionConfirmResult,
} from '../../src/systems/missionCommit';

export const missionNow = {
  send(missionId: MissionId, playerId: string, ask: PositionGroup | null = null): MissionConfirmResult {
    const preview = captureMissionPreview(missionId, playerId, ask);
    return preview.ok ? confirmMission(preview.preview) : preview;
  },
  callHome(): CallHomeResult {
    const preview = captureCallHomePreview();
    return preview.ok ? confirmCallHome(preview.preview) : preview;
  },
};
