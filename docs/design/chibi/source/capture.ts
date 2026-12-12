// Offline capture only. The studio receives a fixed sample of the existing
// deterministic Nines game, never the ability to read or write a career.
import { Runner, TICK_MS } from '../../src/match/core/engine';
import { toFieldPt } from '../../src/match/core/field';
import type { Side, PlayerSnap, Snapshot } from '../../src/match/core/snapshot';
import { LiveSim } from '../../src/match/league/live';
import { DEFAULT_ROTATION } from '../../src/match/league/bench';
import { LEGS_ENERGY } from '../../src/match/league/fatigue';
import { labSheet, DEFAULT_HOME, DEFAULT_AWAY } from '../../src/match/lab/sheets';
import { LiveView, type ActorView, type BallMotion } from '../../src/match/view/liveView';
import { STRIDE_METRES, type PlayerPicture } from '../../src/match/view/playerPicture';
import { liveRingPixels, drawRingPixels, RING_SCALE } from '../../src/match/view/ringTexture';
import { resolveKits } from '../../src/art/match/kitClash';
import { castLooks, ballPixels } from '../../src/art/prototype/player';
import { drawPlayerShadow } from '../../src/art/match/props';
import { fieldOffsetX, fieldToWorldPoint } from '../../src/scenes/matchField';
import { PlayerFrameCache } from '../../src/scenes/matchPlayers';
import { paintBackground, paintForeground } from '../../src/art/match/stadium';
import { pitchPlayer, pitchAnchor } from './pitch-player';
import { PixelBuffer } from './ink';
import { portrait } from './cards';
import { ball } from './ball';
import { reduce } from './scales';
import type { Player, Strip } from './identity';

const seed = 1,
  first = 6903,
  last = 7049;
const home = { ...labSheet(DEFAULT_HOME), rotation: DEFAULT_ROTATION };
const away = { ...labSheet(DEFAULT_AWAY), rotation: DEFAULT_ROTATION };
const newRunner = () =>
  new Runner(n => new LiveSim(home, away, n, { weather: 'clear', energy: LEGS_ENERGY.fresh, calls: [] }), seed);
const looks = castLooks([home, away]);
const offset = fieldOffsetX();
const fixture = resolveKits(home, away);
const strip = (side: Side): Strip => ({
  kit: fixture[side],
  name: side === 'home' ? home.name : away.name,
  piping: 0xf7f2df,
  shorts: fixture[side].shorts,
});
const teams = { home: strip('home'), away: strip('away') };
const players = new Map<string, Player>();
for (const sheet of [home, away])
  for (const person of [...(sheet.roster ?? []), ...(sheet.bench ?? [])]) {
    const id = person.id ?? person.name;
    players.set(id, { id, label: person.name, position: person.position, look: looks(id) });
  }
function player(who: string) {
  const p = players.get(who);
  if (!p) throw new Error('Unrecognised player ' + who);
  return p;
}
const world = (fx: number, fy: number) => fieldToWorldPoint(fx, fy, offset);
const substep = (c: PlayerSnap) =>
  c.odometer === undefined ? 0 : Math.floor((c.odometer / STRIDE_METRES + c.slot * 0.37) * 12) % 2;

type Tile = [x: number, y: number, actor: number, before: number, after: number, flipped: number, ownsBall: number];
type Flight = [
  x: number,
  y: number,
  depth: number,
  sx: number,
  sy: number,
  bx: number,
  by: number,
  angle: number,
  flip: number,
];
type Sample = { tick: number; tiles: Tile[]; focus: number[]; flight?: Flight };
type Pass = { start: number; end: number; from: string; to: string; actor: number };
class Actor implements ActorView {
  x = 0;
  y = 0;
  z = 0;
  pic!: PlayerPicture;
  place(x: number, y: number, depth: number) {
    this.x = x;
    this.y = y;
    this.z = depth;
  }
  paint(pic: PlayerPicture) {
    this.pic = pic;
  }
  play() {
    throw new Error('LiveView must use the live painter');
  }
  constructor(readonly ballAnchor: (p: PlayerPicture) => { x: number; y: number }) {}
}
class Oval {
  visible = false;
  position = [0, 0, 0, 0, 0, 0, 0];
  setRendered(on: boolean) {
    this.visible = on;
  }
  place(x: number, y: number, lift: number, depth: number, motion?: BallMotion) {
    // MatchBall's quantised wobble, taken from the same snapshot heading.
    const dx = motion?.dx ?? 0,
      dy = motion?.dy ?? 0,
      speed = Math.hypot(dx, dy);
    const left = dx < 0 && speed >= 0.3;
    const heading = Math.atan2(left ? -dy : dy, Math.abs(dx));
    const wobble = 0.35 * Math.sin((motion?.t ?? 0) * 1.3);
    const turn = Math.PI / 12;
    const angle = speed < 0.3 ? 0 : Math.round(((heading + wobble) * Math.min(1, speed / 2)) / turn) * turn;
    this.position = [x, y, depth, x + (motion?.offsetX ?? 0), y - lift - 1.5 + (motion?.offsetY ?? 0), angle, Number(left)];
  }
}
function surface(s: Snapshot, anchor: (p: PlayerPicture) => { x: number; y: number }) {
  const actors = (side: Side) => s.players.filter(c => c.side === side).map(() => new Actor(anchor));
  const scene = { players: { home: actors('home'), away: actors('away') }, fieldToWorld: world, ball: new Oval() };
  return { scene, live: new LiveView(scene) };
}
function crop(source: { buf: PixelBuffer; ox: number; oy: number }, x0: number, y0: number, w: number, h: number) {
  const b = new PixelBuffer(w, h);
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const px = source.buf.get(x0 + x - source.ox, y0 + y - source.oy);
      if (px.alpha) b.set(x, y, px.color, px.alpha / 255);
    }
  return b;
}
function atlas() {
  const frames: PixelBuffer[] = [],
    ids = new Map<string, number>();
  return {
    frames,
    put: (key: string, draw: () => PixelBuffer) => {
      const hit = ids.get(key);
      if (hit !== undefined) return hit;
      const n = frames.length;
      ids.set(key, n);
      frames.push(draw());
      return n;
    },
  };
}
export function capture() {
  const runner = newRunner();
  runner.seek(first - 1);
  const before = atlas(),
    after = atlas();
  const cast = runner.cur.players.map(c => {
    const p = player(c.who!);
    return { label: p.label, id: p.id, number: p.look.number, side: c.side, slot: c.slot, position: p.position };
  });
  const portraits = cast.map(a => portrait(player(a.id), teams[a.side]));
  const indexOf = (side: Side, slot: number) => cast.findIndex(a => a.side === side && a.slot === slot);
  const cache = new PlayerFrameCache(fixture, looks);
  const old = surface(runner.cur, pic => cache.ballAnchor(pic));
  const subByWho = new Map<string, number>();
  // Only a pass that has already launched tells the drawing which shoulder
  // should lead. Keep that direction for its short follow-through and catch.
  const passing = new Map<string, boolean>(),
    receiving = new Map<string, boolean>();
  const turning = (pic: PlayerPicture) => {
    const direction =
      pic.action === 'pass'
        ? passing.get(pic.who)
        : pic.action === 'receive' || pic.action === 'catch'
          ? receiving.get(pic.who)
          : undefined;
    return direction !== undefined && direction !== pic.left;
  };
  const study = surface(runner.cur, pic => pitchAnchor(player(pic.who), pic, subByWho.get(pic.who) ?? 0, turning(pic)));
  const samples: Sample[] = [],
    passes: Pass[] = [];
  const stats = { front: 0, side: 0, back: 0, carrier: 0, air: 0 };
  for (let tick = first; tick <= last; tick++) {
    runner.step();
    const cur = runner.cur;
    if (cur.tick !== tick || cur.contact || cur.phase?.kind !== 'play') throw new Error('Recheck excerpt at ' + tick);
    for (const c of cur.players) subByWho.set(c.who!, substep(c));
    const h = cur.ball.holder,
      f = cur.ball.flight;
    if (f && f.startedTick === tick && f.via === 'pass' && f.source && f.receiver) {
      const src = f.source.player,
        receiver = f.receiver;
      const from = toFieldPt(f.from),
        to = toFieldPt(f.to);
      const left = world(to.fx, to.fy).x < world(from.fx, from.fy).x;
      passing.set(src.who, left);
      receiving.set(receiver.who, !left);
      passes.push({
        start: tick,
        end: f.arrivesTick,
        from: player(src.who).label,
        to: player(receiver.who).label,
        actor: indexOf(receiver.side, receiver.slot),
      });
    }
    old.live.draw(runner.prev, cur, 1);
    study.live.draw(runner.prev, cur, 1);
    const samplesThisTick = cur.players.map(c => {
      const a = old.scene.players[c.side][c.slot],
        b = study.scene.players[c.side][c.slot];
      if (a.x !== b.x || a.y !== b.y || a.z !== b.z || JSON.stringify(a.pic) !== JSON.stringify(b.pic))
        throw new Error('The drawings disagree on the game state at ' + tick);
      const pic = b.pic,
        id = indexOf(c.side, c.slot);
      if (cast[id].id !== pic.who) throw new Error('Uncaptured substitution');
      const sub = (pic.strideFrame ?? -1) < 0 ? 0 : (subByWho.get(pic.who) ?? 0);
      const { left, lift, ...rest } = pic;
      const key = JSON.stringify([c.side, rest]);
      const normal = before.put(key, () => cache.get(c.side, pic));
      const pos = study.scene.ball.position;
      const launch: [number, number] | undefined =
        f?.startedTick === tick && f.source?.player.who === pic.who ? [pos[3] - b.x, pos[4] - b.y] : undefined;
      const trialKey =
        key +
        sub +
        (left && pic.facing === 'back' ? '/invert' : '') +
        (turning(pic) ? '/turn' : '') +
        (launch ? '/launch/' + launch.join(',') : '');
      const studyId = after.put(trialKey, () => pitchPlayer(player(pic.who), teams[c.side], pic, sub, turning(pic), launch));
      stats[pic.facing]++;
      const tile: Tile = [a.x, a.y - (lift ?? 0), id, normal, studyId, left ? 1 : 0, pic.possession ? 1 : 0];
      return { tile, z: a.z };
    });
    const tiles = samplesThisTick.sort((a, b) => a.z - b.z).map(r => r.tile);
    const held = tiles.filter(t => t[6]);
    const ob = old.scene.ball,
      sb = study.scene.ball;
    if (ob.visible !== sb.visible || held.length + Number(sb.visible) !== 1 || sb.visible === !!h)
      throw new Error('Ball count at ' + tick);
    const [gx, gy, depth, sx, sy, angle, flip] = sb.position;
    const sample: Sample = { tick, tiles, focus: held.length ? [held[0][0], held[0][1]] : [gx, gy] };
    if (sb.visible) {
      sample.flight = [gx, gy, depth, sx, sy, ob.position[3], ob.position[4], angle, flip];
      stats.air++;
    } else stats.carrier++;
    samples.push(sample);
  }
  if (passes.length !== 7) throw new Error('Lab sequence has changed. Select a fresh excerpt.');
  for (const pass of passes) {
    if (!samples[pass.end - first].tiles.some(t => t[6] && t[2] === pass.actor))
      throw new Error('Unexpected receiver at ' + pass.end);
  }
  // A smooth, fixed camera path shared by both treatments. It is for reviewing
  // recorded pictures only and has no influence over ball or animation timing.
  const camera = samples.map((_, i) => {
    let x = 0,
      y = 0,
      weight = 0;
    for (let j = -11; j <= 11; j++) {
      const point = samples[Math.min(samples.length - 1, Math.max(0, i + j))].focus;
      const w = 12 - Math.abs(j);
      x += point[0] * w;
      y += point[1] * w;
      weight += w;
    }
    return [Math.round(x / weight), Math.round(y / weight) - 12];
  });
  const x0 = Math.min(...camera.map(p => p[0])) - 325,
    y0 = Math.min(...camera.map(p => p[1])) - 155;
  const w = Math.max(...camera.map(p => p[0])) - x0 + 325,
    h = Math.max(...camera.map(p => p[1])) - y0 + 155;
  const ground = crop(paintBackground(offset, fixture.home, fixture.away), x0, y0, w, h);
  const stand = crop(paintForeground(offset, fixture.home, fixture.away), x0, y0, w, h);
  const ring = (side: Side) => liveRingPixels(fixture.ringStyles[side], fixture.rings[side]);
  const carrier = (side: Side) =>
    drawRingPixels(fixture.ringStyles[side], 22, 11, { color: fixture.rings[side], width: 2, alpha: 0.95, fillAlpha: 0.3 });
  const oval = new PixelBuffer(48, 48);
  ball(oval, [24, 24], 0);
  const stills = {
    ground,
    stand,
    shadow: drawPlayerShadow('day'),
    home: ring('home'),
    away: ring('away'),
    homeMark: carrier('home'),
    awayMark: carrier('away'),
    normalBall: ballPixels(),
    ball: reduce(oval, 2),
  };
  const meta = {
    seed,
    first,
    last,
    stepMs: TICK_MS,
    home: home.name,
    away: away.name,
    origin: [x0, y0],
    ringScale: RING_SCALE,
    camera,
    cast,
    passes,
    samples,
    stats,
  };
  return { stills, meta, before: before.frames, after: after.frames, portraits };
}

// All 18 picture decisions per tick before any contact body is hidden.
// This measures the mix of requested facings, not their on-screen pixel share.
export function pictureMix() {
  const runner = newRunner();
  runner.seek(42);
  const base = surface(runner.cur, () => ({ x: 0, y: 0 }));
  const facings = { front: 0, back: 0, side: 0 };
  const actions: Record<string, number> = {};
  for (let tick = 43; tick < 643; tick++) {
    runner.step();
    base.live.draw(runner.prev, runner.cur, 1);
    for (const side of ['home', 'away'] as const)
      for (const actor of base.scene.players[side]) {
        const p = actor.pic;
        facings[p.facing]++;
        actions[p.action] = (actions[p.action] ?? 0) + 1;
      }
  }
  return { seed, first: 43, last: 642, facings, actions };
}
