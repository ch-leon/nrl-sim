// Read the same positions the painter uses. These guides never enter exports.
import { PixelBuffer, type P, sum, tools } from './ink';
import { X, Y, type Pose } from './athlete';
import type { Action, Frame } from './actions';
import { GROUND, stageShift } from './stage';

export function guides(sample: PixelBuffer, action: Action, fr: Frame) {
  const b = new PixelBuffer(sample.w, sample.h, sample.data.slice());
  b.fillRect(0, 0, b.w, b.h, 0x04101f, 0.36);
  const mint = 0x76ffbf,
    blue = 0x82c5ff,
    gold = 0xffd072,
    edge = 0x0b182a,
    white = 0xfffcf1;
  const { oval } = tools(b);
  const base = b.w / 2 + stageShift(action, fr);
  const project = (point: P, offset = 0, left = false): P => [
    Math.round(base + offset + (left ? X - 1 - point[0] : point[0] - X)),
    Math.round(GROUND + point[1] - Y),
  ];
  function rig(p: Pose, offset = 0, left = false) {
    const at = (pt: P) => project(pt, offset, left);
    function bone(colour: number, ...path: P[]) {
      const joints = path.map(at);
      for (const [dx, dy] of [
        [-1, 0],
        [1, 0],
        [0, -1],
        [0, 1],
        [0, 0],
      ]) {
        for (let i = 1; i < joints.length; i++) {
          b.line(...sum(joints[i - 1], dx, dy), ...sum(joints[i], dx, dy), dx || dy ? edge : colour);
        }
      }
      for (const [x, y] of joints) {
        oval(edge, x, y, 3, 3);
        oval(colour, x, y, 2, 2);
        b.set(x, y, edge);
      }
    }
    bone(blue, p.far.hip, p.far.knee, p.far.ankle);
    bone(blue, p.b.shoulder, p.b.elbow, p.b.wrist);
    bone(white, p.far.hip, p.hip, p.near.hip);
    bone(white, p.hip, p.neck);
    bone(white, p.a.shoulder, p.neck, p.b.shoulder);
    bone(mint, p.near.hip, p.near.knee, p.near.ankle);
    bone(mint, p.a.shoulder, p.a.elbow, p.a.wrist);
  }
  if (fr.other) rig(fr.other.pose, fr.other.gap, true);
  rig(fr.pose);
  const ball = fr.pose.grip ?? fr.air;
  if (ball) {
    const [x, y] = project(ball.centre);
    oval(edge, x, y, 5, 5);
    oval(gold, x, y, 4, 4);
    oval(edge, x, y, 2, 2);
    b.set(x, y, gold);
  }
  return b;
}
