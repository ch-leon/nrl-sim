// src/ui/settledRender.ts: redraw an open screen on state changes, once a frame while a week plays.
import { advanceInProgress } from '../core/advance';
import { bus } from '../core/events';
import { leagueIntervalStart } from '../core/time';

export interface SettledRender {
  /** Ask for a redraw: on the next frame while a week is being played, else now. */
  refresh: () => void;
  /** Draw a waiting redraw now. */
  flush: () => void;
  /** Stop listening and drop a waiting redraw. */
  stop: () => void;
}

/**
 * Playing a week publishes a dozen changes in one task, and a screen that redraws for each
 * holds up the kick-off (Recruit with every free agent in it took twice as long to get there).
 * Those are drawn once, on the next frame, and not at all if the match has closed the screen
 * by then. Every other change, and the settled week, is drawn straight away, so a signing or
 * a Stop shows at once. Don't use it on a screen that animates a change as the week starts:
 * Squad's fatigue bars do, and the match closes the screen before the next frame.
 */
export function settledRender(screen: HTMLElement, render: () => void): SettledRender {
  let frame: number | null = null;
  const cancel = (): void => {
    if (frame === null) return;
    cancelAnimationFrame(frame);
    frame = null;
  };
  const refresh = (): void => {
    if (!screen.isConnected) return;
    if ((leagueIntervalStart() || advanceInProgress()) && typeof requestAnimationFrame === 'function') {
      frame ??= requestAnimationFrame(() => {
        frame = null;
        if (screen.isConnected) render();
      });
      return;
    }
    cancel();
    render();
  };
  const off = bus.on('state:changed', refresh);
  const flush = (): void => {
    if (frame === null) return;
    cancel();
    if (screen.isConnected) render();
  };
  return { refresh, flush, stop: () => { cancel(); off(); } };
}
