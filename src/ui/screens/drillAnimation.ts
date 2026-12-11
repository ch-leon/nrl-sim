// Presentation for a drill that has already been applied and saved.
import { BASE_Y, CENTER_X, FRAME_H, FRAME_W, LOOKS, PLAYER_ANIMS, drawPlayerFrame, lookForPlayer, type PlayerAnim } from '../../art/match/players';
import { kitFromColors } from '../../art/match/kit';
import { DEFAULT_PLAYER_COLORS } from '../../config';
import type { GameState } from '../../core/state';
import type { DrillPreview } from '../../systems/drills';
import { PLAYER_ID } from '../../systems/fixtures';
import { button, el, openModal } from '../dom';
import { DRILL_DURATION_MS, DRILL_SCENE_HEIGHT, DRILL_SCENE_WIDTH, paintDrillScene, shadow, type SceneActor } from './drillScenes';

const SPRITE_SIZE = 2;

export function playDrillAnimation(preview: DrillPreview, title: string, state: GameState, onFinish: () => void): HTMLDivElement | null {
  const { drillId, players } = preview;
  if (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) return null;

  const canvas = el('canvas', { attrs: { width: String(DRILL_SCENE_WIDTH), height: String(DRILL_SCENE_HEIGHT), 'aria-hidden': 'true' } });
  const context = canvas.getContext('2d');
  const stage = el('div', { class: 'nrl-drill-stage' }, canvas);
  stage.style.setProperty('--nrl-drill-cast', String(players.length));
  const kit = kitFromColors(state.league.clubs.find(c => c.id === PLAYER_ID)?.colors ?? DEFAULT_PLAYER_COLORS, PLAYER_ID);
  const actors = players.map(({ playerId, name }): SceneActor => {
    const label = el('span', { text: name, attrs: { 'data-drill-actor': playerId } });
    stage.append(label);
    const look = LOOKS[lookForPlayer(playerId)]!;
    const frames = new Map<PlayerAnim, HTMLCanvasElement[]>();

    return ({ x, y }, facing, pose, elapsed, offsetY = 0) => {
      if (!context) return;
      // Keep the names in the same left-to-right order as the players on the canvas.
      label.style.order = String(Math.round(x));
      shadow(context, x, y, 14);

      const spec = PLAYER_ANIMS[pose];
      let strip = frames.get(pose);
      if (!strip) {
        strip = Array.from({ length: spec.frames }, (_, index) => {
          const frame = el('canvas', { attrs: { width: String(FRAME_W), height: String(FRAME_H) } });
          const pixels = frame.getContext('2d')!;
          const image = pixels.createImageData(FRAME_W, FRAME_H);
          image.data.set(drawPlayerFrame(kit, look, pose, index).data);
          pixels.putImageData(image, 0, 0);
          return frame;
        });
        frames.set(pose, strip);
      }
      const step = Math.floor(elapsed * spec.frameRate / 1000);
      const index = spec.repeat === -1 ? step % strip.length : Math.min(step, strip.length - 1);
      context.save();
      context.translate(Math.round(x), y + offsetY);
      context.scale(facing, 1);
      context.drawImage(strip[index]!, -CENTER_X * SPRITE_SIZE, -BASE_Y * SPRITE_SIZE, FRAME_W * SPRITE_SIZE, FRAME_H * SPRITE_SIZE);
      context.restore();
    };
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
  const backdrop = openModal(dialog, {
    region: true,
    class: 'nrl-drill-animation-modal',
    onRemove: () => {
      clearTimeout(timer);
      cancelAnimationFrame(frame);
    },
  });
  backdrop.classList.add('nrl-drill-animation-backdrop');
  skip.focus();
  if (context) {
    context.imageSmoothingEnabled = false;
    const started = performance.now();
    const paint = (now: number) => {
      paintDrillScene(context, drillId, actors, Math.min(DRILL_DURATION_MS, Math.max(0, now - started)));
      frame = requestAnimationFrame(paint);
    };
    paint(started);
  }
  timer = setTimeout(finish, DRILL_DURATION_MS);
  return dialog;
}

export const DRILL_ANIMATION_CSS = `
.nrl-dialog-region.nrl-drill-animation-backdrop { z-index: 102; top: 0; bottom: 0; padding: calc(12px + var(--nrl-safe-t)) calc(12px + var(--nrl-safe-r)) calc(12px + var(--nrl-safe-b)) calc(12px + var(--nrl-safe-l)); }
.nrl-dialog-region .nrl-drill-animation-modal { width: min(100%, 512px); padding: 12px 16px; }
.nrl-drill-animation { flex: 0 0 auto; }
.nrl-drill-animation-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 6px; position: sticky; top: 0; z-index: 1; background: var(--nrl-navy); }
.nrl-drill-animation-head h2 { margin: 0; font: 700 1.125rem var(--nrl-f-label); text-transform: uppercase; }
.nrl-drill-animation-head .nrl-btn { flex: none; min-height: 44px; }
.nrl-drill-stage { display: grid; grid-template-columns: repeat(var(--nrl-drill-cast), minmax(0, 1fr)); gap: 4px; border-radius: 8px; overflow: hidden; background: #608951; }
.nrl-drill-stage canvas { grid-column: 1 / -1; order: -1; display: block; width: 100%; height: auto; image-rendering: pixelated; }
.nrl-drill-stage [data-drill-actor] {
  padding: 2px 4px;
  border-radius: 3px;
  background: #14241eee;
  color: #fff6d7;
  overflow-wrap: anywhere;
  text-align: center;
  font: 600 0.875rem/1.25 var(--nrl-f-label);
}
`;
