import type { Runner } from '../../../match/core/engine';
import type { BallFlightSnap, PlayerSnap, Snapshot } from '../../../match/core/snapshot';
import { callingPass, flightPlayer } from '../../../match/view/handling';
import { strideFor, tiredLevel, type PlayerPicture } from '../../../match/view/playerPicture';
import { screenHeading, screenPlayerFacing } from '../../../match/view/screenFacing';
import { hand, type Uniform } from './frame';
import { travelView } from './plant';
import { substep, type PitchPicture } from './pose';

/**
 * The pass a man has just taken, for the few ticks he is still tucking it away. Neither
 * snapshot has the flight by then. Noted as the runner steps, so a seek into the catch
 * knows it too, and keyed by the snapshot itself like the heel (heel.ts).
 */
const takes = new WeakMap<Snapshot, BallFlightSnap>();
/** The catch picture's length (playerPicture.ts). */
const TAKE_TICKS = 4;

export function watchTake({ prev, cur }: Pick<Runner, 'prev' | 'cur'>) {
  if (!cur.ball.holder || prev.tick + 1 !== cur.tick) return;
  const flight = prev.ball.flight ?? takes.get(prev);
  if (flight?.via === 'pass' && cur.tick - flight.arrivesTick < TAKE_TICKS) takes.set(cur, flight);
}

/** The same release sample LiveView asks for, from the recorded launch rather than today's runner. */
function launch(person: Uniform, f: BallFlightSnap, dir: number) {
  const start = f.source!;
  const player: PlayerSnap = { ...start.player, ...f.from, pose: 'run', speed: start.speed, headX: start.headX,
    headY: start.headY, odometer: start.odometer, legs: start.legs, blown: start.blown };
  const tired = tiredLevel(player);
  const carry: PlayerPicture = {
    who: start.player.who, action: 'carry', frame: 0, possession: true,
    ...screenPlayerFacing(start, start, dir), strideFrame: strideFor(player, player, f.startedTick),
    ...(tired ? { tired } : {}),
  };
  return hand(person, travelView(carry, player), substep(player, carry));
}

/** A pass must already exist. Arrival can use the last real flight, even on a cold seek. */
export function aim(p: PlayerPicture, person: Uniform, prev: Snapshot, cur: Snapshot, dir: number): PitchPicture {
  // The dummy picture faces its target. Flip the actor back to its travel
  // side and turn only the upper body for the actual show of the ball.
  if (p.action === 'dummyPass' && p.frame >= 3) {
    return { ...p, left: !p.left, ...(p.frame === 4 ? { turn: true } : {}) };
  }
  // The take picture already faces the return. The last beat has tucked
  // the ball into that side, after reaching across it on the first two.
  if (p.action === 'intercept' && (p.frame === 3 || p.frame === 4)) return { ...p, turn: true };
  // Face the actual dummy half while asking for the ball. The turn
  // mirrors the upper body only, just as it does during the incoming pass.
  if (p.action === 'call') {
    const call = callingPass(cur);
    if (!call || call.player.who !== p.who) return p;
    const target = flightPlayer(cur, call.player);
    const from = flightPlayer(cur, cur.passCall?.from);
    if (!from || !target) return p;
    const dx = screenHeading(from.x - target.x, from.y - target.y, dir).x;
    return dx && p.left !== (dx < 0) ? { ...p, turn: true } : p;
  }
  if (p.action !== 'receive' && p.action !== 'pass' && p.action !== 'catch') return p;
  const arriving = prev.tick + 1 === cur.tick && prev.ball.flight?.arrivesTick === cur.tick ? prev.ball.flight : undefined;
  // A dropped pass is already a bounce by its arrival. His hands were still out for the pass.
  const f = p.action !== 'pass' && arriving?.via === 'pass' && arriving.receiver?.who === p.who ? arriving
    : cur.ball.flight ?? arriving
    // He brings it across his body as he tucks it (the last frame): turning back sooner throws it from hip to hip.
    ?? (p.action === 'catch' && p.frame < 5 ? takes.get(cur) : undefined);
  if (f?.via !== 'pass') return p;
  const passing = p.action === 'pass';
  if ((passing ? f.source?.player : f.receiver)?.who !== p.who) return p;
  const dx = screenHeading(f.to.x - f.from.x, f.to.y - f.from.y, dir).x;
  if (!dx) return p;
  const turn = p.left !== (passing ? dx < 0 : dx > 0);
  return {
    ...p, ...(turn ? { turn: true } : {}),
    ...(passing && f.startedTick === cur.tick ? { release: launch(person, f, dir) } : {}),
  };
}
