import '../../helpers/stagedReplay';
import { replayBeforeRunningLines } from '../../helpers/runningLines';
import { describe, expect, it, vi } from 'vitest';
vi.mock('phaser', () => ({ default: { Scenes: { Events: { SHUTDOWN: 'shutdown' } } } }));
import { LiveSim } from '../../../src/match/league/live';
import { labSheet } from '../../../src/match/lab/sheets';
import { sideSheet } from '../../../src/match/balance/measure';
import type { Snapshot, Side } from '../../../src/match/core/snapshot';
import type { MatchScene } from '../../../src/scenes/MatchScene';
import { TrialView } from '../../../src/labs/art/trial/view';
import { BALL_CENTRE_Y } from '../../../src/match/view/aerialBall';
import type { ActorView, BallMotion } from '../../../src/match/view/liveView';
import { PlayerFrameCache } from '../../../src/scenes/matchPlayers';
import { buildKit } from '../../../src/art/match/kit';
import { fieldOffsetX, fieldToWorldPoint } from '../../../src/scenes/matchField';
import type { PlayerPicture } from '../../../src/match/view/playerPicture';

interface Sprite {
  texture: { key: string };
  x: number; y: number; depth: number; visible: boolean;
  width: number; height: number; originX: number; originY: number; scaleX: number; scaleY: number; flipX: boolean;
  setTexture(key: string): this; setScale(v: number): this; setOrigin(x: number, y: number): this;
  setFlipX(v: boolean): this; setY(v: number): this; setPosition(x: number, y: number): this;
  setDepth(v: number): this; setVisible(v: boolean): this;
}

function sprite(key = 'live-player'): Sprite {
  const s: Sprite = {
    texture: { key }, x: 0, y: 0, depth: 0, visible: true,
    width: 44, height: 40, originX: 0, originY: 0, scaleX: 1, scaleY: 1, flipX: false,
    setTexture(k) { s.texture.key = k; return s; }, setScale(v) { s.scaleX = s.scaleY = v; return s; },
    setOrigin(x, y) { s.originX = x; s.originY = y; return s; }, setFlipX(v) { s.flipX = v; return s; },
    setY(v) { s.y = v; return s; }, setPosition(x, y) { s.x = x; s.y = y; return s; },
    setDepth(v) { s.depth = v; return s; }, setVisible(v) { s.visible = v; return s; },
  };
  return s;
}

function scene() {
  const textures = new Map<string, unknown>();
  const manager = {
    exists: (key: string) => textures.has(key),
    remove: (key: string) => void textures.delete(key),
    get: (key: string) => textures.get(key),
    createCanvas: (key: string) => {
      const context = {
        createImageData: (width: number, height: number) => ({ width, height, data: new Uint8ClampedArray(width * height * 4) }),
        putImageData: () => {},
      };
      const texture = { getContext: () => context, refresh: () => {} };
      textures.set(key, texture);
      return texture;
    },
  };
  const actors = new Map<string, { sprite: Sprite }>();
  const makeSide = (side: Side): (ActorView & { sprite: Sprite })[] => Array.from({ length: 9 }, (_, slot) => {
    const body = sprite(`${side}-${slot}`);
    const entry = { sprite: body, ground: 0 };
    const actor: ActorView & { sprite: Sprite } = {
      sprite: body,
      place(x: number, y: number, depth: number) { entry.ground = y; body.setPosition(x, y).setDepth(depth); },
      play() {}, paint() {}, wear() {}, fade() {}, setSpriteVisible(visible: boolean) { body.setVisible(visible); }, setAbsent() {},
      ballAnchor(p: PlayerPicture) { return cache.ballAnchor(p); },
      get groundY() { return entry.ground; },
    };
    actors.set(`${side}/${slot}`, entry);
    return actor;
  });
  const kit = buildKit(0x165b91, 0xf2c230, 'v');
  const cache = new PlayerFrameCache({ home: kit, away: kit });
  const ballSprite = sprite('ball');
  const ball = {
    sprite: ballSprite,
    place(x: number, y: number, lift: number, depth: number, motion?: BallMotion) {
      ballSprite.setPosition(x + (motion?.offsetX ?? 0), y - lift + BALL_CENTRE_Y + (motion?.offsetY ?? 0)).setDepth(depth);
    },
    setRendered(visible: boolean) { ballSprite.setVisible(visible); },
  };
  const fieldToWorld = (x: number, y: number) => fieldToWorldPoint(x, y, fieldOffsetX());
  const surface = {
    players: { home: makeSide('home'), away: makeSide('away') }, ball,
    fieldToWorld, cut() {}, focus: { carrier() {} },
    textures: manager,
    events: { once() {} },
  };
  return { surface, actors, ballSprite };
}

/** Retain only the plant through the first loose samples. */
function landingWindow(sim: LiveSim, test: (now: Snapshot, previous: Snapshot) => boolean) {
  const frames = new Map<number, Snapshot>([[sim.tick, sim.snapshot()]]);
  const at = (tick: number) => {
    const snap = frames.get(tick);
    if (!snap) throw new Error(`Missing aerial snapshot ${tick}`);
    return snap;
  };
  while (!sim.finished && sim.tick < 5000) {
    sim.step();
    const snap = sim.snapshot();
    frames.set(snap.tick, snap);
    frames.delete(snap.tick - 5);
    if (test(snap, at(snap.tick - 1))) {
      for (let i = 0; i < 2; i++) {
        sim.step();
        frames.set(sim.tick, sim.snapshot());
      }
      return { at, landing: snap.tick };
    }
  }
  throw new Error('No contested landing for the recorded fixture');
}

describe('trial chibi aerial playback', () => {
  it('seeks into a real two-player bomb and carries one loose ball into the catcher’s painted hand', () => {
    replayBeforeRunningLines(); // The recorded contested landing comes from the pre-projected-lines runs.
    const sheets = { home: labSheet('rival-diggers'), away: labSheet('rival-scorpions') };
    const { at, landing } = landingWindow(new LiveSim(sheets.home, sheets.away, 27), (now, before) =>
      before.bombContest?.arrivesTick === now.tick && now.events.some(e => e.kind === 'set-start' && e.detail === 'caught'));
    const approach = at(landing - 3), award = at(landing);
    expect(approach.bombContest?.players).toHaveLength(2);
    expect(approach.ball.holder).toBeNull();
    expect(award.ball.holder).not.toBeNull();

    const world = scene();
    const view = new TrialView(world.surface as unknown as MatchScene, sheets);
    view.drawing.select(44);
    const pictures = new Map<string, PlayerPicture>();
    for (const side of ['home', 'away'] as const) view.drawing.players[side].forEach((actor, slot) => {
      const paint = actor.paint!;
      actor.paint = picture => { pictures.set(`${side}/${slot}`, picture); paint(picture); };
    });
    try {
      // Cold start in the flight: trial textures must reconstruct the reach from these snapshots.
      view.draw(at(landing - 4), approach, 1);
      for (const contender of approach.bombContest!.players) {
        expect(world.actors.get(`${contender.side}/${contender.slot}`)!.sprite.texture.key).toContain('lab-chibi-');
      }
      expect(view.drawing.report()).toMatchObject({ reason: 'trial', trials: 1 });
      expect(view.clearKickTrail).toBe(true);
      expect(world.ballSprite.visible).toBe(true);

      // At the crossing, LiveView first draws the airborne oval to the trial hand,
      // then awards possession to exactly the sim's catcher.
      view.draw(at(landing - 1), award, 0.999);
      const lastFree = view.kickTip!;
      expect(lastFree).toBeDefined();
      expect(world.ballSprite.visible).toBe(true);
      expect(world.ballSprite.x).toBeCloseTo(lastFree.x);
      expect(world.ballSprite.y).toBeCloseTo(lastFree.y);
      view.draw(at(landing - 1), award, 1);
      expect(world.ballSprite.visible).toBe(false);
      expect(view.drawing.report()).toMatchObject({ reason: 'trial', trials: 3 });
      const owners = [...pictures].filter(([, picture]) => picture.possession);
      expect(owners).toHaveLength(1);
      expect(owners[0]![0]).toBe(`${award.ball.holder!.side}/${award.ball.holder!.slot}`);
      const finishedHand = view.kickTip!;
      expect(Math.hypot(lastFree.x - finishedHand.x, lastFree.y - finishedHand.y)).toBeLessThanOrEqual(1);

      // A fresh view seeks straight into the catch. No earlier draw may be needed
      // to remember which participant owns the pose or where the ball should land.
      const sought = scene();
      const cold = new TrialView(sought.surface as unknown as MatchScene, sheets);
      cold.drawing.select(44);
      try {
        cold.draw(at(landing - 1), award, 1);
        expect(cold.drawing.report()).toMatchObject({ reason: 'trial', trials: 1 });
        expect([...sought.actors.values()].filter(a => a.sprite.texture.key.includes('lab-chibi-'))).toHaveLength(18);
        expect(sought.ballSprite.visible).toBe(false);
        expect(cold.kickTip).toEqual(finishedHand);
        cold.drawing.select('game');
        expect(cold.clearKickTrail).toBe(false);
        expect([...sought.actors.values()].every(a => !a.sprite.texture.key.includes('lab-chibi-'))).toBe(true);
      } finally {
        cold.drawing.dispose(false);
      }
    } finally {
      view.drawing.dispose(false);
    }
  });

  it('keeps a spilled contested ball loose after the trial landing', () => {
    replayBeforeRunningLines(); // The recorded contested landing comes from the pre-projected-lines runs.
    const sheets = {
      home: sideSheet('H', { rating: 60, tactics: { attack: 'kick-chase' } }),
      away: sideSheet('A', { rating: 60, tactics: { attack: 'kick-chase' } }),
    };
    const { at, landing } = landingWindow(new LiveSim(sheets.home, sheets.away, 34), now => !!now.ball.flight?.spill?.contested);
    const before = at(landing - 1), spill = at(landing);
    expect(before.bombContest?.players).toHaveLength(2);
    expect(spill.ball.holder).toBeNull();
    expect(spill.ball.flight?.spill).toMatchObject({ contested: true });
    const world = scene();
    const view = new TrialView(world.surface as unknown as MatchScene, sheets);
    view.drawing.select(44);
    try {
      view.draw(at(landing - 2), before, 1);
      view.draw(before, spill, 1);
      expect(view.drawing.report()).toMatchObject({ reason: 'trial' });
      expect(view.clearKickTrail).toBe(true);
      expect(world.ballSprite.visible).toBe(true);
      const spillStart = { x: world.ballSprite.x, y: world.ballSprite.y };
      view.draw(at(landing + 1), at(landing + 2), 1);
      expect(world.ballSprite.visible).toBe(true);
      expect(Math.hypot(world.ballSprite.x - spillStart.x, world.ballSprite.y - spillStart.y)).toBeGreaterThan(0);
      view.drawing.select('game');
      expect(view.clearKickTrail).toBe(false);
      expect([...world.actors.values()].every(a => !a.sprite.texture.key.includes('lab-chibi-'))).toBe(true);
    } finally {
      view.drawing.dispose(false);
    }
  });
});
