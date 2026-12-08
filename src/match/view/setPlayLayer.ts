import type Phaser from 'phaser';
import { toFieldPt } from '../core/field';
import type { ContactPlayer, Snapshot } from '../core/snapshot';
import { lerp, type Vec } from '../core/vec';
import { currentPass, flightPlayer } from './handling';

/** Above the pitch shadows and below the players. */
const DEPTH = -79_995;
const BALL_RUNNER = 0xffdf83;
const SUPPORT = 0xffeed0;
const DECOY = 0xd7edff;
const OUTLINE = 0x141e24;

/** Paint the current script from the same picture as the players, including on seek and replay. */
export class SetPlayLayer {
  private readonly g: Phaser.GameObjects.Graphics;
  private painted = false;

  constructor(scene: Phaser.Scene, private readonly toWorld: (fx: number, fy: number) => Vec) {
    this.g = scene.add.graphics().setDepth(DEPTH);
  }

  update(snap: Snapshot, zoom: number, feet: (side: ContactPlayer['side'], slot: number) => Vec | null): void {
    if (this.painted) this.g.clear();
    this.painted = false;
    const play = snap.setPlay;
    if (!play) return;
    const at = (ref: ContactPlayer) => flightPlayer(snap, ref) && feet(ref.side, ref.slot);
    const runner = at(play.runner);
    if (!runner) return;
    const px = 1 / Math.max(0.25, zoom);
    this.painted = true;
    const pass = currentPass(snap);
    if (pass?.source?.player.side === play.runner.side && pass.receiver?.who === play.runner.who && pass.receiver.side === play.runner.side
      && pass.receiver.slot === play.runner.slot) {
      const from = this.project(pass.from), to = this.project(pass.to);
      // Only a released ball gets a pass line. A decoy's run is marked at his feet.
      const length = Math.hypot(to.x - from.x, to.y - from.y) / px;
      for (let d = 5; d + 4 < length && d < 120; d += 9) {
        const a = lerp(from, to, d / length), b = lerp(from, to, (d + 4) / length);
        this.g.lineStyle(2 * px, OUTLINE, 0.65).lineBetween(a.x, a.y, b.x, b.y);
        this.g.lineStyle(px, BALL_RUNNER, 0.85).lineBetween(a.x, a.y, b.x, b.y);
      }
    }
    for (const ref of play.decoys) {
      const decoy = at(ref);
      if (!decoy) continue;
      // Outside the kit ring and shoes, so the two marks stay visible in a close-up.
      for (const side of [-1, 1]) {
        const x = decoy.x + side * 16 * px, y = decoy.y + 4 * px;
        this.g.lineStyle(3 * px, OUTLINE, 0.8).lineBetween(x - 3 * px, y, x + 3 * px, y);
        this.g.lineStyle(1.5 * px, DECOY, 0.95).lineBetween(x - 3 * px, y, x + 3 * px, y);
      }
    }
    const next = play.next && at(play.next);
    if (next) this.ring(next, px, 33, SUPPORT, 0.82);
    this.ring(runner, px, 38, BALL_RUNNER, 1);
  }

  private project(at: Vec): Vec {
    const f = toFieldPt(at);
    return this.toWorld(f.fx, f.fy);
  }

  private ring(at: Vec, px: number, width: number, color: number, alpha: number): void {
    const y = at.y + 4 * px;
    this.g.lineStyle(3.5 * px, OUTLINE, 0.8 * alpha).strokeEllipse(at.x, y, width * px, 12 * px);
    this.g.lineStyle(1.7 * px, color, alpha).strokeEllipse(at.x, y, width * px, 12 * px);
  }

  destroy(): void {
    this.g.destroy();
  }
}
