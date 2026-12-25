// A pass arrives in the hands without a hop (#632), as the club game draws it.
import { describe, expect, it, vi } from 'vitest';
vi.mock('phaser', () => ({ default: { Scenes: { Events: { SHUTDOWN: 'shutdown' } } } }));
import { LiveSim } from '../../../src/match/league/live';
import type { Snapshot } from '../../../src/match/core/snapshot';
import type { PlayerPicture } from '../../../src/match/view/playerPicture';
import { watchTake } from '../../../src/labs/art/trial/passing';
import { TrialView } from '../../../src/labs/art/trial/view';
import { scene, sheet } from './scene';

/** World px. The ball flies about 9 px a tick here, so a skipped tick of flight or a swap of hips is well over these. */
const MEET = 5;
const TUCK = 8;

/** Each pass caught cleanly on the run: the last free tick, the catch and the tick after. */
function catches(count: number) {
  const sheets = { home: sheet('H'), away: sheet('A') };
  const sim = new LiveSim(sheets.home, sheets.away, 14211, { length: { halves: 2, halfMinutes: 3 } });
  const found: [Snapshot, Snapshot, Snapshot][] = [];
  let before = sim.snapshot(), cur = before;
  while (!sim.finished && found.length < count) {
    sim.step();
    const next = sim.snapshot();
    watchTake({ prev: cur, cur: next });
    const h = cur.ball.holder, held = next.ball.holder;
    if (before.ball.flight?.via === 'pass' && h && held?.slot === h.slot && held.side === h.side && !cur.contact && !next.contact
      && cur.players.find(p => p.side === h.side && p.slot === h.slot)?.caughtTick === cur.tick && !cur.interception) found.push([before, cur, next]);
    before = cur;
    cur = next;
  }
  return { sheets, found };
}

describe('a pass into the hands', () => {
  it('flies its last tick, lands in the drawn hands and is tucked without changing hips', () => {
    const { sheets, found } = catches(24);
    expect(found).toHaveLength(24);
    let turned = 0;
    for (const [last, take, after] of found) {
      const world = scene({ contact: true });
      const view = new TrialView(world.surface, sheets);
      view.drawing.select(88);
      const h = take.ball.holder!;
      const actor = view.drawing.players[h.side][h.slot]!;
      const paint = actor.paint!;
      let picture!: PlayerPicture;
      actor.paint = p => { picture = p; paint(p); };
      const body = world.actors.get(`${h.side}/${h.slot}`)!.sprite;
      const ball = () => ({ x: world.ballSprite.x, y: world.ballSprite.y });
      const hands = () => {
        const at = actor.ballAnchor!({ ...picture, possession: true });
        return { x: body.x + at.x, y: body.y + at.y };
      };
      const gap = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

      view.draw(last, last, 1);
      const free = ball();
      view.draw(last, take, 0);
      expect(world.ballSprite.visible).toBe(true);
      expect(gap(ball(), free)).toBeLessThan(MEET);
      // The same frame from a fresh look, as a seek or a replay draws it.
      const first = ball();
      view.draw(last, take, 0.5);
      expect(picture.possession).toBe(false);
      view.draw(last, take, 0);
      expect(ball()).toEqual(first);

      view.draw(last, take, 0.999);
      const arrived = ball();
      expect(gap(arrived, hands())).toBeLessThan(MEET);
      view.draw(take, after, 0);
      expect(world.ballSprite.visible).toBe(false);
      expect(picture.possession).toBe(true);
      const tucked = hands();
      expect(gap(tucked, arrived)).toBeLessThan(TUCK);
      const request = (view.drawing as unknown as { requests: Map<string, { picture?: { turn?: true } }> }).requests.get(`${h.side}-${h.slot}`);
      if (request?.picture?.turn) turned++;
    }
    // Both cases are in the sample: caught on the carrying side, and reaching back across the body.
    expect(turned).toBeGreaterThan(0);
    expect(turned).toBeLessThan(found.length);
  });

  it('drops off the line to the hands instead of skipping sideways', () => {
    const sheets = { home: sheet('H'), away: sheet('A') };
    const gaps: number[] = [];
    let across = 0;
    for (const seed of [14211, 3, 11, 7]) {
      const sim = new LiveSim(sheets.home, sheets.away, seed);
      let prev = sim.snapshot();
      let older = prev;
      while (!sim.finished && (gaps.length < 6 || !across)) {
        sim.step();
        const cur = sim.snapshot();
        const pass = prev.ball.flight;
        if (pass?.via === 'pass' && pass.arrivesTick === cur.tick && cur.ball.flight?.via === 'bounce' && !prev.contact && !cur.contact) {
          const world = scene({ contact: true });
          const view = new TrialView(world.surface, sheets);
          view.drawing.select(88);
          // As it plays: the tick before, drawn to its end, so a man slowing down is already braking.
          view.draw(older, prev, 1);
          const free = { x: world.ballSprite.x, y: world.ballSprite.y };
          const r = (view.drawing as unknown as { requests: Map<string, { picture?: { turn?: true } }> }).requests.get(`${pass.receiver?.side}-${pass.receiver?.slot}`);
          if (r?.picture?.turn) across++;
          view.draw(prev, cur, 0);
          gaps.push(Math.hypot(world.ballSprite.x - free.x, world.ballSprite.y - free.y));
        }
        older = prev;
        prev = cur;
      }
    }
    // Some of these men were reaching back across the body, the side that used to skip.
    expect(across).toBeGreaterThan(0);
    expect(gaps.length).toBeGreaterThan(5);
    expect(gaps.map(g => Math.round(g)).filter(g => g > MEET)).toEqual([]);
  }, 30_000);
});
