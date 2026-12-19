// The league picker, expiry warning and welcome card use DOM controls. Keep the grounds as a
// slowly moving backdrop once the first real turf frame has painted. The clock
// itself keeps running and existing owners keep their pause/sleep/visibility
// state. This changes no sim/save input and never calls pause/resume/sleep/wake.
import type Phaser from 'phaser';

const BACKDROP_INTERVAL_MS = 500;

/** A scene can be active while its first visible frame is still being built. */
function hasGroundsFrame(game: Phaser.Game): boolean {
  return game.scene.isActive('Grounds') && game.scene.getScene('Grounds').cameras.main.renderList.length > 0;
}

export function onFirstGroundsFrame(game: Phaser.Game, ready: () => void): void {
  const stop = (): void => {
    game.events.off('postrender', painted);
    game.events.off('destroy', stop);
  };
  const painted = (): void => {
    if (!hasGroundsFrame(game)) return;
    stop();
    ready();
  };
  game.events.on('postrender', painted);
  game.events.once('destroy', stop);
}

export function firstClubBackdrop(game: Phaser.Game): () => () => void {
  let holds = 0;
  let disposed = false;
  let restore: (() => void) | undefined;
  const stop = (): void => {
    game.events.off('postrender', attached);
    restore?.();
    restore = undefined;
  };
  const attached = (): void => {
    if (!holds || restore || !game.loop.running || game.isPaused || !hasGroundsFrame(game)) return;
    const grounds = game.scene.getScene('Grounds');
    game.events.off('postrender', attached);
    const clock = game.loop;
    const original = clock.callback;
    let due = performance.now() + BACKDROP_INTERVAL_MS;
    const invalidate = (): void => { due = -Infinity; };
    // The public TimeStep callback normally invokes Game.step. Keep its order,
    // timestamps and ordinary Phaser lifecycle intact; allow at least two real
    // steps/second even while the DOM is holding the view (including destruction).
    const background: typeof original = (time, delta) => {
      if (time < due) return;
      due = time + BACKDROP_INTERVAL_MS;
      original.call(clock, time, delta);
    };
    clock.callback = background;
    grounds.events.once('shutdown', stop);
    grounds.events.once('sleep', stop);
    game.scale.on('resize', invalidate);
    window.addEventListener('resize', invalidate);
    window.addEventListener('pageshow', invalidate);
    document.addEventListener('visibilitychange', invalidate);
    game.canvas.addEventListener('webglcontextrestored', invalidate);
    restore = () => {
      // Do not replace a callback another owner installed or start a stopped clock.
      if (clock.callback === background) clock.callback = original;
      grounds.events.off('shutdown', stop);
      grounds.events.off('sleep', stop);
      game.scale.off('resize', invalidate);
      window.removeEventListener('resize', invalidate);
      window.removeEventListener('pageshow', invalidate);
      document.removeEventListener('visibilitychange', invalidate);
      game.canvas.removeEventListener('webglcontextrestored', invalidate);
    };
  };
  game.events.once('destroy', () => { disposed = true; holds = 0; stop(); });
  return () => {
    if (disposed) return () => {};
    if (++holds === 1 && !restore) {
      game.events.off('postrender', attached);
      game.events.on('postrender', attached);
    }
    let released = false;
    return () => {
      if (released) return;
      released = true;
      // Confirm swaps picker → intro or warning synchronously. Keep its already-painted backdrop.
      if (holds && --holds === 0) queueMicrotask(() => { if (!holds) stop(); });
    };
  };
}
