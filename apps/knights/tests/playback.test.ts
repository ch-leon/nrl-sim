import { describe, expect, it } from 'vitest';
import { advance, call, choose, CLOSE, END, fixtureSeed, next, OPEN, start } from '../domain/game';
import { FairClock, playTo, resetRace } from '../events/playback';

function opening() {
  const entry = next(next(start(fixtureSeed())));
  return next(choose(entry, { ...entry, hero: 'cael' }));
}
describe('Broadcast clock', () => {
  it.each([30, 60, 120])('keeps calls and stars independent of %i fps', (fps) => {
    const clock = new FairClock();
    clock.sync(0, 140, 1, false);
    let g = opening();
    for (let frame = 1; frame <= 39 * fps; frame++) {
      g = advance(g, clock.read(140 + (1000 * frame) / fps));
      if (frame === 9 * fps) g = call(g, 'shine');
    }
    expect(g).toMatchObject({ stage: 'result', elapsed: END, wins: [true, true, false], callAt: 9000 });
  });
  it('treats a tap between frames as a fresh read and excludes the closing millisecond', () => {
    const clock = new FairClock();
    clock.sync(0, 48, 1, false);
    expect(clock.read(48 + OPEN - 0.01)).toBe(8999);
    expect(clock.read(48 + CLOSE - 0.1)).toBe(CLOSE - 1);
    expect(clock.read(48 + CLOSE)).toBe(CLOSE);
    expect(clock.read(48 + END + 5000)).toBe(END);
  });
  it('keeps all six seconds for a call at high speed and can give twelve on request', () => {
    const clock = new FairClock();
    clock.sync(0, 0, 2, false);
    expect(clock.read(4500)).toBe(OPEN);
    expect(clock.read(10500)).toBe(CLOSE);
    expect(clock.read(22500)).toBe(END);
    clock.sync(OPEN, 70000, 2, true);
    expect(clock.read(80000)).toBe(14000);
    expect(clock.read(82000)).toBe(CLOSE);
    expect(clock.read(82030)).toBe(CLOSE + 60);
  });
  it('reanchors a paused turn without burning any time', () => {
    const clock = new FairClock();
    clock.sync(14111, 500000, 1, true);
    expect(clock.read(500000)).toBe(14111);
    expect(clock.read(500008)).toBe(14115);
  });
  it('replays the actual call and only at its original time, even when skipping', () => {
    const result = advance(call(advance(opening(), 14999), 'shine'), END);
    const replay = resetRace(result);
    expect(playTo(replay, 14998, result).call).toBeNull();
    expect(playTo(replay, 14999, result).call).toBe('shine');
    expect(playTo(replay, END, result).wins).toEqual(result.wins);
    expect(playTo(replay, END, null).wins).toEqual([true, false, false]);
    expect(result.stage).toBe('result');
  });
});
