import type Phaser from 'phaser';
import { expect, it, vi } from 'vitest';
import type { ContactPlayer, PlayerSnap, Snapshot } from '../../../src/match/core/snapshot';
import { SetPlayLayer } from '../../../src/match/view/setPlayLayer';

const man = (slot: number): ContactPlayer => ({ side: 'home', slot, who: String(slot) });
const player = (ref: ContactPlayer): PlayerSnap => ({ ...ref, x: 30, y: 20, pose: 'run', headX: 1, speed: 5 });

it('shows the active runners, uses the released pass lane and clears the marks at the end or on seek', () => {
  const g = { setDepth: vi.fn().mockReturnThis(), lineStyle: vi.fn().mockReturnThis(),
    lineBetween: vi.fn(), strokeEllipse: vi.fn(), clear: vi.fn() };
  const scene = { add: { graphics: () => g } } as unknown as Phaser.Scene;
  const layer = new SetPlayLayer(scene, (fx, fy) => ({ x: fx * 12, y: fy * 10 }));
  const runner = man(5), next = man(8), decoy = man(7);
  const s: Snapshot = {
    tick: 21, label: 'play', events: [], phase: { kind: 'play', since: 10 },
    players: [player(runner), player(next), player(decoy)],
    setPlay: { runner, next, decoys: [decoy] },
    ball: { x: 34, y: 20, lift: 0.8, holder: runner },
  };
  const feet = (_side: ContactPlayer['side'], slot: number) => ({ x: slot * 11, y: slot * 4 });
  layer.update(s, 1, feet);
  expect(g.strokeEllipse).toHaveBeenCalledWith(55, 24, 38, 12);
  expect(g.strokeEllipse).toHaveBeenCalledWith(88, 36, 33, 12);
  expect(g.lineBetween.mock.calls).toEqual([[58, 32, 64, 32], [58, 32, 64, 32], [90, 32, 96, 32], [90, 32, 96, 32]]);

  const flight = { via: 'pass' as const, from: { x: 34, y: 20 }, to: { x: 30, y: 27 }, fromLift: 0.8,
    startedTick: 20, arrivesTick: 26, receiver: next,
    source: { player: runner, headX: 1, headY: 0, speed: 5, odometer: 0, legs: 1, blown: false } };
  g.lineBetween.mockClear();
  layer.update({ ...s, ball: { ...s.ball, holder: null, flight }, setPlay: { runner: next, decoys: [] } }, 1, feet);
  expect(g.lineBetween.mock.calls.length).toBeGreaterThan(2);

  g.strokeEllipse.mockClear();
  const { setPlay: _play, ...stopped } = s;
  layer.update(stopped, 1, feet);
  expect(g.clear).toHaveBeenCalledTimes(2);
  expect(g.strokeEllipse).not.toHaveBeenCalled();
  layer.update({ ...s, players: [{ ...player(runner), who: 'replacement' }, player(next), player(decoy)] }, 1, feet);
  expect(g.strokeEllipse).not.toHaveBeenCalled();
});
