// Match poses using the approved character proportions and persistent appearance.
import type { PixelBuffer } from '../pixel';
import type { Kit } from './kit';
import type { PlayerAnim } from './players';
import { drawPrototypePlayer, type Appearance, type Action, type ReactAction, type Facing, type Movement } from '../prototype/player';
import { drawRuckPlayer, type ScrumAction } from './ruck';
import { MOMENT_ACTIONS, momentHandoff, drawMomentPlayer, type MomentAction } from './moments';

/** `ready`: a defender set for the play-the-ball (#665). The reactions (#667): standing or on the run. */
export type Reaction = 'handsOnHead' | 'handsOnHips' | 'armsFolded';
export type LivePlayerAction = PlayerAnim | ScrumAction | 'carry' | 'ready' | 'call' | 'receive' | 'guard' | 'dummyPass' | 'intercept' | 'wrongFoot' | Reaction | MomentAction;
const BASIC: Partial<Record<LivePlayerAction, Action | ReactAction>> = {
  idle: 'idle', run: 'run', carry: 'carry', pass: 'pass', catch: 'catch', call: 'call', receive: 'receive', guard: 'guard', intercept: 'intercept',
  tackle: 'wrap', tackled: 'brace', down: 'ground', dive: 'ground', ptb: 'ptb', fend: 'fend',
  wrongFoot: 'wrongFoot', dummyPass: 'dummyPass',
  handsOnHead: 'headHands', handsOnHips: 'hips', armsFolded: 'fold',
};

export function drawLivePlayer(look: Appearance, kit: Kit, action: LivePlayerAction, frame: number, facing: Facing, possession: boolean, strideFrame?: number, tired = 0, lookUp = 0, movement?: Movement, teeFlip = false): PixelBuffer {
  // Direction, fatigue and distance-linked feet survive the landing/follow-through handoff.
  const end = momentHandoff(action as MomentAction, frame, possession, strideFrame);
  if (end && action === 'teeKick') return drawMomentPlayer(look, kit, 'teeKick', frame, facing, possession, strideFrame, tired, movement, teeFlip);
  if (end) return drawPrototypePlayer(look, kit, end, 0, facing, possession, strideFrame, tired, movement);
  if (action === 'highReach' || action === 'airCatch') return drawMomentPlayer(look, kit, action, frame, facing, possession, strideFrame, tired, movement);
  // Pickup ends on the same two-hand carry that precedes a pass or dart.
  if (action === 'dummyHalf' && possession && frame === 5) return drawPrototypePlayer(look, kit, 'carry', 0, facing === 'side' ? 'front' : facing, true, -1);
  const sharedFacing = facing === 'side' ? 'front' : facing;
  if (action === 'ptb' || action === 'dummyHalf' || action === 'ready' || action === 'scrumBind' || action === 'scrumHook') return drawRuckPlayer(look, kit, action, frame, sharedFacing, possession);
  if (MOMENT_ACTIONS.includes(action as MomentAction)) return drawMomentPlayer(look, kit, action as MomentAction, frame, sharedFacing, possession, strideFrame, tired, movement, teeFlip);
  let basic = BASIC[action];
  if (possession && (basic === 'wrap' || basic === 'idle')) basic = 'carry';
  // Every pose maps to a painter; a fend keeps the run cycle's legs under the straight arm.
  const bodyFacing = basic === 'ground' || basic === 'wrap' || basic === 'brace' || basic === 'ptb' ? sharedFacing : facing;
  const motion = ['idle', 'run', 'carry', 'catch', 'intercept', 'pass', 'dummyPass', 'call', 'receive', 'guard', 'fend'].includes(basic ?? '') ? movement : undefined;
  const gaze = !possession && (action === 'idle' || action === 'run') ? lookUp : 0;
  return drawPrototypePlayer(look, kit, basic ?? 'idle', frame, bodyFacing, possession, strideFrame, tired, motion, undefined, gaze);
}
