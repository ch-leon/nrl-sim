// Presentation only. The saved session owns the picks, duration and outcome.
import { buildKit } from '../../art/match/kit';
import { appearanceFor, ballPixels } from '../../art/prototype/player';
import type { DrillId } from '../../data/drills';
import { createDrillSceneActor, type Facing, type Mark, type SceneActor } from './drillActor';
import { bin, DRILL_SCENE_HEIGHT, DRILL_SCENE_WIDTH, paddock, reboundWall, rect, room, shadow, ute, window } from './drillSet';

export { DRILL_SCENE_HEIGHT, DRILL_SCENE_WIDTH } from './drillSet';
export type { SceneActor } from './drillActor';
export const DRILL_DURATION_MS = 2100;
const WIDTH = DRILL_SCENE_WIDTH;
const HEIGHT = DRILL_SCENE_HEIGHT;

type Stage = (ctx: CanvasRenderingContext2D, actors: readonly SceneActor[], elapsed: number) => void;
const scenes: Record<DrillId, Stage> = {
  chaseTheUte, hotPotato, milkCrateMaxOut, stairwellOfRegret, pauseItThereGaz, puntItPastTheBins, iceBaths,
};

export function paintDrillScene(ctx: CanvasRenderingContext2D, drill: DrillId, actors: readonly SceneActor[], elapsed: number): void {
  scenes[drill](ctx, actors, Math.max(0, Math.min(elapsed, DRILL_DURATION_MS)));
}

const clamp = (t: number) => Math.max(0, Math.min(1, t));
function smooth(t: number): number {
  t = clamp(t);
  return t * t * (3 - 2 * t);
}
const frame = (progress: number) => Math.round(clamp(progress) * 8);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const station = (i: number, count: number, spacing = 105) => WIDTH / 2 + (i - (count - 1) / 2) * spacing;

const BALL_PIXELS = ballPixels();
const balls = new WeakMap<CanvasRenderingContext2D, HTMLCanvasElement>();
function ball(ctx: CanvasRenderingContext2D, { x, y }: Mark, angle: number): void {
  let image = balls.get(ctx);
  if (!image) {
    image = ctx.canvas.ownerDocument.createElement('canvas');
    image.width = BALL_PIXELS.w;
    image.height = BALL_PIXELS.h;
    const painter = image.getContext('2d')!;
    const pixels = painter.createImageData(image.width, image.height);
    pixels.data.set(BALL_PIXELS.data);
    painter.putImageData(pixels, 0, 0);
    balls.set(ctx, image);
  }
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(angle);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(image, -6, -4, 12, 9);
  ctx.restore();
}

function dust(ctx: CanvasRenderingContext2D, x: number, y: number, elapsed: number, count: number): void {
  for (let i = 0; i < count; i++) {
    const life = ((elapsed + i * 67) % 340) / 340;
    const size = i % 3 + 2;
    rect(ctx, life < .5 ? '#dfcf8dcc' : '#dbc8866e', x - life * (22 + i * 4), y - life * (3 + i * 2), size, 2);
  }
}

function chaseTheUte(ctx: CanvasRenderingContext2D, actors: readonly SceneActor[], elapsed: number): void {
  paddock(ctx);
  const start = clamp(elapsed / 360);
  const drive = (elapsed - Math.sin(start * Math.PI / 2) * 140) / DRILL_DURATION_MS;
  const truckX = 194 + 109 * drive;
  if (elapsed > 75) dust(ctx, truckX - 3, 91, elapsed, 7);
  ute(ctx, truckX, 93, elapsed);
  actors.forEach((paint, index) => {
    const t = Math.max(0, elapsed - index * 58);
    const y = 103 + index * 9;
    const x = 51 + index * 40 + (t / DRILL_DURATION_MS) * (166 - index * 9) - 8 * smooth(t / 225);
    const stride = Math.floor(t / 65) % 6;
    if (t > 190) dust(ctx, x - 7, y - 1, t, 3);
    paint({ x, y }, 1, t < 255 ? 'launch' : 'run', stride, t > 255 && (stride === 2 || stride === 5) ? -2 : 0);
  });
}

/** A single ball travels from the releasing palms to the receiver's reach. A solo player uses the wall as the other station. */
function hotPotato(ctx: CanvasRenderingContext2D, actors: readonly SceneActor[], elapsed: number): void {
  paddock(ctx);
  const solo = actors.length === 1;
  const marks = solo ? [{ x: 102, y: 108 }, { x: 316, y: 83 }]
    : actors.map((_, i) => ({ x: station(i, actors.length, actors.length === 2 ? 190 : 113), y: i % 2 ? 111 : 101 }));
  if (solo) reboundWall(ctx, 314, 113);
  const beat = 505;
  const pass = Math.min(3, Math.floor(elapsed / beat));
  const time = Math.min(beat, elapsed - pass * beat);
  const from = pass % marks.length;
  const to = (pass + 1) % marks.length;
  const thrower = marks[from]!;
  const receiver = marks[to]!;
  const direction: Facing = thrower.x < receiver.x ? 1 : -1;
  const release = solo && from === 1 ? 0 : 154;
  const landing = solo && to === 1 ? beat : 385;
  let start = thrower;
  let finish = receiver;
  actors.forEach((paint, i) => {
    const mark = marks[i]!;
    if (i === from) {
      start = paint(mark, direction, 'pass', frame(time / 154)) ?? mark;
    } else if (i === to) {
      const gather = smooth((time - landing) / 120);
      const anticipate = smooth((time - release) / 140) * (1 - gather);
      const receivingMark = { x: mark.x - direction * 7 * anticipate, y: mark.y };
      finish = paint(receivingMark, direction === 1 ? -1 : 1, 'catch', frame(gather)) ?? receivingMark;
    } else {
      paint(mark, mark.x < thrower.x ? 1 : -1, 'idle', Math.floor(time / 230) % 2);
    }
  });
  const flight = clamp((time - release) / (landing - release));
  const x = lerp(start.x, finish.x, flight);
  const y = lerp(start.y, finish.y, flight) - Math.sin(Math.PI * flight) * (solo ? 24 : 14);
  if (solo && from === 1 && time < 100) {
    rect(ctx, '#f0db9c', 319 + time / 22, 79 - time / 14, 4, 2);
    rect(ctx, '#e3e5ae', 318 + time / 18, 86 + time / 22, 3, 2);
  }
  ball(ctx, { x, y }, flight > 0 && flight < 1 ? direction * (flight * Math.PI * 3 + .15) : -.25);
}

function milkCrateMaxOut(ctx: CanvasRenderingContext2D, actors: readonly SceneActor[], elapsed: number): void {
  room(ctx, '#445858', '#596564', '#2e4448', '#6b8580');
  window(ctx, 24, 22, 64, 35);
  window(ctx, 297, 22, 64, 35);
  // A rack of iron plates behind the rubber mats.
  rect(ctx, '#293c3e', 144, 23, 96, 42);
  rect(ctx, '#718783', 146, 24, 92, 3);
  rect(ctx, '#879b91', 149, 43, 86, 2);
  for (let i = 0; i < 7; i++) {
    const x = 150 + i * 12;
    const height = 14 + (i % 3) * 3;
    rect(ctx, '#243639', x, 62 - height, 9, height);
    rect(ctx, '#4f6464', x + 2, 63 - height, 2, height - 2);
  }
  actors.forEach((paint, index) => {
    const x = station(index, actors.length);
    const y = 111;
    rect(ctx, '#24393c', x - 40, y - 5, 82, 13);
    rect(ctx, '#3a5050', x - 40, y - 5, 82, 2);
    rect(ctx, '#1c2d34', x - 40, y + 7, 82, 2);
    const t = elapsed - index * 85;
    // Hinge, drive off both feet, hold overhead, then return the weight to the mat.
    const up = smooth((t - 305) / 580) * (1 - smooth((t - 1110) / 560));
    const mark = { x: x - 13, y };
    const setup = smooth(t / 305) * (1 - smooth((t - 1670) / 280));
    const anchor = t < 305 || t > 1670 ? paint(mark, 1, 'liftSetup', frame(setup)) : paint(mark, 1, 'lift', frame(up));
    const crate = anchor ?? { x: x + 5, y: y - 3 };
    rect(ctx, '#2a302a', crate.x + 1, crate.y - 8, 25, 15);
    rect(ctx, '#ad573d', crate.x + 2, crate.y - 7, 23, 13);
    rect(ctx, '#ed9b5c', crate.x + 2, crate.y - 7, 23, 3);
    rect(ctx, '#633b36', crate.x + 8, crate.y - 3, 10, 2);
    for (let rib = 0; rib < 4; rib++) rect(ctx, '#d87b4a', crate.x + 5 + rib * 5, crate.y, 2, 5);
  });
}

const STAIR_LEFT = 23;
const TREAD = 28;
const RISE = 5;
const stairY = (step: number) => 119 - step * RISE;

function stairwellOfRegret(ctx: CanvasRenderingContext2D, actors: readonly SceneActor[], elapsed: number): void {
  room(ctx, '#687b7d', '#738184', '#415960', '#9ba9a1');
  window(ctx, 31, 18, 82, 45);
  window(ctx, 271, 14, 82, 40);
  // The handrail is behind the runners. The top edge and risers sit under their planted boots.
  for (let i = 0; i < 13; i++) {
    const x = STAIR_LEFT + i * TREAD;
    const y = stairY(i);
    rect(ctx, '#3d545a', x, y - 41, TREAD, 3);
    rect(ctx, '#b1bfb5', x, y - 42, TREAD, 1);
    if (i % 2 === 0) rect(ctx, '#435d62', x + 2, y - 40, 3, 39);
    rect(ctx, '#43545b', x, y, TREAD, HEIGHT - y);
    rect(ctx, '#5b6c71', x + 2, y + 4, TREAD - 2, HEIGHT - y - 4);
    rect(ctx, '#b5bbb0', x, y, TREAD, 2);
    rect(ctx, '#8c9d98', x, y + 2, TREAD, 2);
  }
  actors.forEach((paint, index) => {
    const start = 1 + index * 2;
    const climb = 470 + index * 40;
    const steps = Math.min(3, Math.max(0, (elapsed - index * 60) / climb));
    const stride = steps % 1;
    const step = Math.floor(steps);
    const x = STAIR_LEFT + (start + steps) * TREAD + 7;
    const y = stairY(start + step);
    if (steps < 3) paint({ x, y }, 1, 'stair', Math.floor(stride * 6) + (step % 2) * 6);
    else paint({ x, y }, 1, 'winded', Math.floor(elapsed / 115 + index) % 2);
  });
}

const gazLook = appearanceFor('coach-gaz-video');
const gazKit = buildKit(0x9b6742, 0xe1bd72, 'sleeves');
const coaches = new WeakMap<CanvasRenderingContext2D, SceneActor>();

function pauseItThereGaz(ctx: CanvasRenderingContext2D, actors: readonly SceneActor[], elapsed: number): void {
  room(ctx, '#445164', '#53606e', '#303947', '#667282');
  rect(ctx, '#222d3a', 104, 7, 177, 69);
  rect(ctx, '#6c8082', 108, 10, 169, 61);
  rect(ctx, '#243c42', 111, 13, 163, 54);
  rect(ctx, '#78a78e', 114, 15, 157, 49);
  for (const x of [125, 151, 177, 203, 229, 255]) {
    rect(ctx, '#9abca2', x, 16, 12, 47);
    rect(ctx, '#c6cfae', x, 16, 1, 47);
  }
  const freeze = 745;
  const drive = 22 * smooth(elapsed / freeze);
  for (let i = 0; i < 5; i++) {
    rect(ctx, '#33566a', 131 + 11 * i + drive, 46 - 7 * (i % 2), 5, 5);
    rect(ctx, '#e7bc75', 206 + 10 * i - drive / 2, 27 + 8 * (i % 2), 5, 5);
  }
  rect(ctx, '#e4e8be', 151 + drive * 2, 38, 3, 2);
  const point = smooth((elapsed - 790) / 285);
  if (elapsed >= freeze) {
    rect(ctx, '#293c44', 251, 49, 16, 12);
    rect(ctx, '#f5e8ba', 255, 51, 2, 8);
    rect(ctx, '#f5e8ba', 260, 51, 2, 8);
    if (point > .15) {
      const end = Math.round(240 - 28 * point);
      rect(ctx, '#f5dc88', end, 40, 241 - end, 2);
      rect(ctx, '#f5dc88', end, 39, 4, 4);
      rect(ctx, '#f5dc88', 195, 32, 17, 1);
      rect(ctx, '#f5dc88', 195, 49, 17, 1);
      rect(ctx, '#f5dc88', 195, 32, 1, 18);
      rect(ctx, '#f5dc88', 211, 32, 1, 18);
    }
  }
  if (elapsed < freeze) rect(ctx, '#dee9af', 115, 67, 153 * elapsed / freeze, 1);
  rect(ctx, '#92bba7', 270, 71, 4, 1);
  let gaz = coaches.get(ctx);
  if (!gaz) {
    gaz = createDrillSceneActor(ctx, gazLook, gazKit);
    coaches.set(ctx, gaz);
  }
  gaz({ x: 298, y: 86 }, -1, 'point', frame(point));
  // Benches stay behind the legs; the cast sits through the replay and reacts to Gaz.
  actors.forEach((paint, i) => {
    const x = station(i, actors.length, 90) - 26;
    rect(ctx, '#303841', x - 25, 105, 50, 19);
    rect(ctx, '#a27b65', x - 25, 104, 50, 4);
    rect(ctx, '#695954', x - 23, 108, 46, 5);
    rect(ctx, '#58636a', x - 18, 114, 33, 10);
    const reaction = clamp((elapsed - 1080 - i * 140) / 450);
    paint({ x, y: 123 }, x <= WIDTH / 2 ? 1 : -1, 'watch', frame(reaction));
  });
}

function puntItPastTheBins(ctx: CanvasRenderingContext2D, actors: readonly SceneActor[], elapsed: number): void {
  paddock(ctx);
  bin(ctx, 274, 107, '#486b58', '#97a365');
  bin(ctx, 308, 107, '#4e6578', '#8da9ae');
  bin(ctx, 344, 107, '#796051', '#c6a36c');
  const count = actors.length;
  const flights: { mark: Mark; spin: number }[] = [];
  actors.forEach((paint, index) => {
    const t = elapsed - 205 - index * 195;
    const x = (count === 1 ? 112 : 51 + index * 74) + 14 * smooth(t / 225);
    const y = 108 + index % 2 * 9;
    const drop = 235;
    const strike = 374;
    const flight = (t - strike) / 1050;
    const beat = t < 0 ? 0 : t < drop ? 1 : t < strike ? 2 : t < strike + 100 ? 3 : t < strike + 230 ? 4 : 5;
    const mark = { x, y };
    // A staggered plant and follow-through before the ball clears all three lids.
    const anchor = paint(mark, 1, 'kick', beat) ?? mark;
    if (flight > 1) return;
    if (flight >= 0) {
      if (flight < .12) dust(ctx, x + 2, y, t, 3);
      flights.push({ mark: { x: lerp(anchor.x, WIDTH + 14, flight),
        y: anchor.y - 12 * flight - Math.sin(Math.PI * flight * .81) * 73 }, spin: -.4 + flight * 10 });
    } else {
      // The last free-fall beat ends at the same point that launches the flight.
      const falling = clamp((t - drop) / (strike - drop)) ** 2;
      flights.push({ mark: { x: lerp(anchor.x, x + 15, falling), y: lerp(anchor.y, y - 9, falling) }, spin: .7 + falling * .4 });
    }
  });
  flights.forEach(({ mark, spin }) => ball(ctx, mark, spin));
}

function iceBaths(ctx: CanvasRenderingContext2D, actors: readonly SceneActor[], elapsed: number): void {
  room(ctx, '#5c8289', '#53747e', '#385761', '#8eafb0');
  for (let y = 24; y < 71; y += 13) rect(ctx, '#446b75', 0, y, WIDTH, 1);
  for (let x = 17; x < WIDTH; x += 24) rect(ctx, '#446b75', x, 12, 1, 59);
  for (const x of [38, 341]) {
    rect(ctx, '#3c5f69', x - 13, 21, 29, 4);
    rect(ctx, '#b8d5ce', x - 11, 15, 25, 7);
    rect(ctx, '#8eb4b4', x - 11, 20, 25, 2);
  }
  actors.forEach((paint, i) => {
    const x = station(i, actors.length);
    const t = elapsed - 135 * i;
    const y = 119;
    const drop = smooth((t - 410) / 160);
    const hop = 11 * Math.sin(Math.PI * clamp((t - 150) / 300));
    const shake = drop * (1 - smooth((t - 735) / 590)) * Math.sin(t / 28);
    const depth = drop * (2 + 9 * (1 - smooth((t - 540) / 230)));
    const water = y - 32;
    shadow(ctx, x, y + 2, 41);
    rect(ctx, '#263f4c', x - 37, water - 4, 74, 31);
    rect(ctx, '#72a0a8', x - 34, water - 3, 67, 11);
    rect(ctx, '#76c6ce', x - 33, water + 3, 66, 15);
    for (let b = 0; b < 7; b++) {
      const flow = (Math.floor(elapsed / 90) + b * 9) % 55;
      rect(ctx, b % 2 ? '#bfe6d9' : '#a4d9e1', x - 28 + flow, water + 3 + b % 3 * 4, 4, 2);
    }
    const approach = smooth((t - 100) / 300);
    const side = i % 2 ? 1 : -1;
    const bodyX = x + side * 24 * (1 - approach) + Math.round(shake * 2);
    ctx.save();
    ctx.beginPath();
    ctx.rect(x - 48, 0, 96, water + 11);
    ctx.clip();
    paint({ x: bodyX, y }, i % 2 ? -1 : 1, t < 150 ? 'idle' : 'bath', t < 150 ? 0 : frame(drop), depth - hop + shake, false);
    ctx.restore();
    // Blue surface and solid front lip hide the legs below the waterline.
    rect(ctx, '#9ed4d7', x - 37, water + 10, 74, 3);
    rect(ctx, '#5596a5', x - 35, water + 13, 70, 16);
    rect(ctx, '#357384', x - 35, water + 27, 70, 4);
    rect(ctx, '#72b1bb', x - 30, water + 15, 60, 2);
    rect(ctx, '#acd2ce', x - 9, water + 19, 18, 5);
    rect(ctx, '#337483', x - 2, water + 19, 3, 5);
    const splash = (t - 445) / 430;
    if (splash >= 0 && splash < 1) {
      for (let d = 0; d < 11; d++) {
        const spread = d - 5;
        const height = Math.sin(Math.PI * splash) * (13 + d % 4 * 8);
        rect(ctx, d % 2 ? '#ebf9de' : '#9fdee3', x + spread * (4 + splash * 5), water + 7 - height, d % 3 + 2, 2);
      }
    }
  });
}
