import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { bus } from '../../src/core/events';
import { createNewGame, getState, setState } from '../../src/core/state';
import * as time from '../../src/core/time';
import { settledRender } from '../../src/ui/settledRender';

const frames = new Map<number, () => void>();
const draw = () => { const due = [...frames.values()]; frames.clear(); due.forEach(f => f()); };
const screen = { isConnected: true };
let playing: ReturnType<typeof vi.spyOn>;

beforeEach(() => {
  let id = 0;
  frames.clear(); bus.clear(); createNewGame('Test Club', 1);
  screen.isConnected = true;
  vi.stubGlobal('requestAnimationFrame', (f: () => void) => { frames.set(++id, f); return id; });
  vi.stubGlobal('cancelAnimationFrame', (n: number) => { frames.delete(n); });
  playing = vi.spyOn(time, 'leagueIntervalStart').mockReturnValue(undefined);
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); bus.clear(); });

const start = () => {
  const render = vi.fn();
  return { render, ...settledRender(screen as HTMLElement, render) };
};
const change = () => setState({ money: getState().money + 1 });
const play = () => playing.mockReturnValue(getState());

it('draws an ordinary change at once', () => {
  const { render } = start();
  change();
  expect(render).toHaveBeenCalledOnce();
  expect(frames.size).toBe(0);
});

it('draws the changes of a playing week once, on the next frame', () => {
  const { render } = start();
  play();
  for (let i = 0; i < 12; i++) change();
  expect(render).not.toHaveBeenCalled();
  draw();
  expect(render).toHaveBeenCalledOnce();
});

it('draws nothing when the match has closed the screen before the frame', () => {
  const { render, stop } = start();
  play(); change();
  const late = [...frames.values()][0]!;
  screen.isConnected = false;
  stop(); late(); change();
  expect(render).not.toHaveBeenCalled();
  expect(frames.size).toBe(0);
});

it('draws the settled week at once and drops the waiting frame', () => {
  const { render } = start();
  play(); change();
  playing.mockReturnValue(undefined);
  change();
  expect(render).toHaveBeenCalledOnce();
  expect(frames.size).toBe(0);
});

it('can be asked for a waiting draw now, and does nothing without one', () => {
  const { render, flush } = start();
  flush();
  expect(render).not.toHaveBeenCalled();
  play(); change(); flush();
  expect(render).toHaveBeenCalledOnce();
  expect(frames.size).toBe(0);
});
