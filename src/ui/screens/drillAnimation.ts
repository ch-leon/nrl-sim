// Presentation for a drill that has already been applied and saved.
import { BASE_Y, CENTER_X, FRAME_H, FRAME_W, LOOKS, PLAYER_ANIMS, drawPlayerFrame, lookForPlayer } from '../../art/match/players';
import { kitFromColors } from '../../art/match/kit';
import { DEFAULT_PLAYER_COLORS } from '../../config';
import type { GameState } from '../../core/state';
import type { DrillId } from '../../data/drills';
import type { DrillPreview } from '../../systems/drills';
import { PLAYER_ID } from '../../systems/fixtures';
import { button, el, openModal } from '../dom';

const WIDTH = 384;
const HEIGHT = 132;
const DURATION = 2100;
const SPRITE_SIZE = 2;
const POSES = ['idle', 'run', 'pass', 'catch'] as const;
type Pose = typeof POSES[number];
type PaddockDrill = Extract<DrillId, 'chaseTheUte' | 'hotPotato'>;
interface Mark { x: number; y: number }
interface Actor {
  label: HTMLElement;
  frames: Record<Pose, HTMLCanvasElement[]>;
}

export function playDrillAnimation(preview: DrillPreview, title: string, state: GameState, onFinish: () => void): HTMLDivElement | null {
  const { drillId, players } = preview;
  if (drillId !== 'chaseTheUte' && drillId !== 'hotPotato') return null;
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  const canvas = el('canvas', { attrs: { width: String(WIDTH), height: String(HEIGHT), 'aria-hidden': 'true' } });
  const context = canvas.getContext('2d');
  const stage = el('div', { class: 'nrl-drill-stage' }, canvas);
  const kit = kitFromColors(state.league.clubs.find(c => c.id === PLAYER_ID)?.colors ?? DEFAULT_PLAYER_COLORS, PLAYER_ID);
  const actors = players.map(({ playerId, name }): Actor => {
    const label = el('span', { text: name, attrs: { 'data-drill-actor': playerId } });
    stage.append(label);
    const look = LOOKS[lookForPlayer(playerId)]!;
    const frames = (pose: Pose): HTMLCanvasElement[] => context ? Array.from({ length: PLAYER_ANIMS[pose].frames }, (_, index) => {
      const frame = el('canvas', { attrs: { width: String(FRAME_W), height: String(FRAME_H) } });
      const pixels = frame.getContext('2d')!;
      const image = pixels.createImageData(FRAME_W, FRAME_H);
      image.data.set(drawPlayerFrame(kit, look, pose, index).data);
      pixels.putImageData(image, 0, 0);
      return frame;
    }) : [];
    return { label, frames: { idle: frames('idle'), run: frames('run'), pass: frames('pass'), catch: frames('catch') } };
  });

  let timer: ReturnType<typeof setTimeout>;
  let frame = 0;
  const finish = () => { if (dialog.isConnected) onFinish(); };
  const skip = button('Skip', finish, { class: 'nrl-btn-outline' });
  skip.setAttribute('data-drill-skip', '');
  const dialog = el('div', {
    class: 'nrl-drill-animation',
    attrs: { role: 'dialog', 'aria-modal': 'true', 'aria-label': title, 'data-drill-animation': drillId },
  }, el('div', { class: 'nrl-drill-animation-head' }, el('h2', { text: title }), skip), stage);
  openModal(dialog, {
    region: true,
    class: 'nrl-drill-animation-modal',
    onRemove: () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    },
  });
  skip.focus();
  if (context) {
    context.imageSmoothingEnabled = false;
    const started = performance.now();
    const paint = (now: number) => {
      paintScene(context, drillId, actors, Math.min(DURATION, Math.max(0, now - started)));
      frame = requestAnimationFrame(paint);
    };
    paint(started);
  }
  timer = setTimeout(finish, DURATION);
  return dialog;
}

function paintScene(ctx: CanvasRenderingContext2D, drill: PaddockDrill, actors: Actor[], elapsed: number): void {
  paddock(ctx);
  if (drill === 'chaseTheUte') {
    const progress = elapsed / DURATION;
    ute(ctx, 205 + 98 * progress, 100, elapsed);
    actors.forEach((actor, index) => {
      const y = 97 + (index % 2) * 12;
      const x = 50 + index * 48 + (80 + index * 8) * progress;
      paintActor(ctx, actor, { x, y }, 1, 'run', elapsed + index * 83);
    });
  } else {
    hotPotato(ctx, actors, elapsed);
  }
}

/** Passes travel between hand positions, or to a wall and back for a solo drill. */
function hotPotato(ctx: CanvasRenderingContext2D, actors: Actor[], elapsed: number): void {
  const solo = actors.length === 1;
  const marks: Mark[] = solo ? [{ x: 122, y: 108 }, { x: 290, y: 100 }]
    : [{ x: 71, y: 99 }, { x: 313, y: 99 }, { x: 192, y: 109 }].slice(0, actors.length);
  if (solo) reboundWall(ctx, marks[1]!);

  const beat = DURATION / 4;
  const pass = Math.floor(elapsed / beat);
  const inBeat = elapsed % beat;
  const from = pass % marks.length;
  const to = (pass + 1) % marks.length;
  const a = marks[from]!;
  const b = marks[to]!;
  const movingRight = a.x < b.x;
  const direction = movingRight ? 1 : -1;
  const receiving = movingRight ? -1 : 1;

  actors.forEach((actor, i) => {
    const facing = i === from ? direction : i === to ? receiving : marks[i]!.x < WIDTH / 2 ? 1 : -1;
    if (i === from && inBeat < 235) paintActor(ctx, actor, marks[i]!, facing, 'pass', inBeat);
    else if (i === to && inBeat >= 260) paintActor(ctx, actor, marks[i]!, facing, 'catch', inBeat - 260);
    else paintActor(ctx, actor, marks[i]!, facing, 'idle', inBeat);
  });

  const release = solo && from === 1 ? 0 : 115;
  const landing = solo && to === 1 ? beat : 365;
  const flight = Math.min(1, Math.max(0, (inBeat - release) / (landing - release)));
  const startX = a.x + (solo && from === 1 ? 0 : 16 * direction);
  const endX = b.x - (solo && to === 1 ? 0 : 16 * direction);
  const x = startX + (endX - startX) * flight;
  const y = a.y + (b.y - a.y) * flight - 31 - Math.sin(Math.PI * flight) * 14;
  ctx.save();
  ctx.translate(Math.round(x), Math.round(y));
  ctx.rotate(flight > 0 && flight < 1 ? direction * flight * Math.PI * 2 : -0.32);
  ctx.fillStyle = '#253028';
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 4.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffe3ae';
  ctx.beginPath();
  ctx.ellipse(0, -0.5, 6.7, 3.4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ad5446';
  ctx.fillRect(-2, -3, 2, 5);
  ctx.restore();
}

function paintActor(ctx: CanvasRenderingContext2D, actor: Actor, { x, y }: Mark, facing: 1 | -1, pose: Pose, elapsed: number): void {
  actor.label.style.left = (100 * x / WIDTH) + '%';
  actor.label.style.top = (100 * (y + 3) / HEIGHT) + '%';
  shadow(ctx, x, y, 14);

  const frames = actor.frames[pose];
  const step = Math.floor(elapsed * PLAYER_ANIMS[pose].frameRate / 1000);
  const index = PLAYER_ANIMS[pose].repeat === -1 ? step % frames.length : Math.min(step, frames.length - 1);
  ctx.save();
  ctx.translate(Math.round(x), y);
  ctx.scale(facing, 1);
  ctx.drawImage(frames[index]!, -CENTER_X * SPRITE_SIZE, -BASE_Y * SPRITE_SIZE, FRAME_W * SPRITE_SIZE, FRAME_H * SPRITE_SIZE);
  ctx.restore();
}

function shadow(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number): void {
  ctx.fillStyle = '#1e3a2f80';
  ctx.beginPath();
  ctx.ellipse(x, y, radius, 3, 0, 0, Math.PI * 2);
  ctx.fill();
}

function paddock(ctx: CanvasRenderingContext2D): void {
  const rect = (colour: string, x: number, y: number, w: number, h: number) => {
    ctx.fillStyle = colour;
    ctx.fillRect(x, y, w, h);
  };
  rect('#cce3c5', 0, 0, WIDTH, 34);
  rect('#e4eed0', 250, 8, 70, 4);
  rect('#e4eed0', 266, 5, 32, 3);
  const treeLine = [[0, 19, 50], [43, 23, 56], [98, 27, 87], [306, 22, 82], [353, 16, 31]] as const;
  for (const [x, y, w] of treeLine) rect('#7aa48b', x, y, w, 38 - y);
  rect('#608951', 0, 33, WIDTH, HEIGHT - 33);
  for (let y = 48; y < HEIGHT; y += 24) rect('#69945a', 0, y, WIDTH, 12);
  rect('#9aa881', 0, 28, WIDTH, 3);
  rect('#aabb96', 0, 37, WIDTH, 2);
  for (let x = 12; x < WIDTH; x += 44) rect('#d7d7aa', x, 25, 2, 16);
  for (let x = 14; x < WIDTH; x += 45) rect('#a4bf83', x, 84, 21, 1);
  for (const x of [16, 365]) {
    rect('#484332', x - 5, 91, 10, 2);
    rect('#e58749', x - 3, 87, 6, 4);
    rect('#ffe4a4', x - 2, 85, 4, 2);
  }
}

function ute(ctx: CanvasRenderingContext2D, x: number, y: number, elapsed: number): void {
  shadow(ctx, x + 31, y, 34);
  ctx.save();
  ctx.translate(Math.round(x), y);
  const rect = (colour: string, left: number, top: number, w: number, h: number) => {
    ctx.fillStyle = colour;
    ctx.fillRect(left, top, w, h);
  };
  for (let i = 0; i < 4; i++) {
    const drift = (elapsed / 14 + i * 8) % 30;
    rect(i % 2 ? '#acb879' : '#c0c38c', -6 - Math.floor(drift), -4 - i * 3, 6, 2);
  }
  rect('#263b34', 0, -24, 67, 19);
  rect('#263b34', 30, -39, 23, 19);
  rect('#263b34', 51, -34, 7, 14);
  rect('#d6a14d', 31, -37, 20, 15);
  rect('#719b9f', 35, -34, 15, 9);
  rect('#9fbfc0', 35, -34, 3, 9);
  rect('#c18540', 2, -20, 63, 12);
  rect('#eac368', 2, -22, 62, 3);
  rect('#ffe2a0', 61, -19, 5, 4);
  rect('#e48c6d', 1, -18, 4, 3);
  for (const left of [11, 52]) {
    rect('#29332d', left - 4, -12, 11, 4);
    rect('#29332d', left - 6, -9, 15, 6);
    rect('#29332d', left - 4, -3, 11, 3);
    rect('#a1a191', left - 2, -8, 7, 5);
    rect('#dad0b5', left + (Math.floor(elapsed / 55) % 2 ? 0 : 2), -7, 2, 3);
  }
  ctx.restore();
}

function reboundWall(ctx: CanvasRenderingContext2D, { x, y }: Mark): void {
  shadow(ctx, x + 21, y, 27);
  ctx.fillStyle = '#39483e';
  ctx.fillRect(x, y - 58, 45, 56);
  ctx.fillStyle = '#adab8d';
  ctx.fillRect(x + 3, y - 54, 41, 48);
  ctx.fillStyle = '#777d69';
  for (let row = 0; row < 5; row++) {
    ctx.fillRect(x + 3, y - 47 + 9 * row, 41, 1);
    ctx.fillRect(x + 15 + (row % 2) * 10, y - 54 + 9 * row, 1, 8);
  }
  ctx.fillStyle = '#e6d6a5';
  ctx.fillRect(x, y - 58, 45, 4);
}

export const DRILL_ANIMATION_CSS = `
.nrl-dialog-region .nrl-drill-animation-modal { width: min(100%, 512px, 118svh); }
.nrl-drill-animation-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px; }
.nrl-drill-animation-head h2 { margin: 0; font: 700 1.125rem var(--nrl-f-label); text-transform: uppercase; }
.nrl-drill-animation-head .nrl-btn { flex: none; min-height: 44px; }
.nrl-drill-stage { position: relative; border-radius: 8px; overflow: hidden; background: #608951; }
.nrl-drill-stage canvas { display: block; width: 100%; height: auto; image-rendering: pixelated; }
.nrl-drill-stage [data-drill-actor] {
  position: absolute;
  transform: translateX(-50%);
  padding: 0 4px;
  border-radius: 3px;
  background: #14241eee;
  color: #fff6d7;
  max-width: 24%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  font: 600 clamp(10px, 2.8svh, 13px)/1.25 var(--nrl-f-label);
}
`;
