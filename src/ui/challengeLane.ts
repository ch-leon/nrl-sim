// The dialog owns the lifetime of a viewport in the existing game canvas.
// Keeping Phaser at the scene binding lets the club screens open independently.
import type { Position } from '../core/state';
import type { ChallengeClash, ChallengeEditionId, ChallengeRole } from '../data/individualChallengeRules';

export interface ChallengeLane {
  element: HTMLElement;
  editionId: ChallengeEditionId;
  clubId: string;
  colors: readonly [string, string];
  playerId: string;
  appearanceKey?: string;
  position?: Position;
  opponentId: string;
  role: ChallengeRole;
  defence: ChallengeClash['defence'];
  clash?: ChallengeClash;
  onOutcome?: () => void;
  onFinish: () => void;
}
export interface LaneControls { pause(paused: boolean): void; close(): void }
let mount: ((options: ChallengeLane) => LaneControls) | null = null;
export function bindChallengeLane(factory: typeof mount): void { mount = factory; }
export function mountChallengeLane(options: ChallengeLane): LaneControls | null { return mount?.(options) ?? null; }
