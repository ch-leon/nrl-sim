import { describe, expect, it } from 'vitest';
import { PaintBuffer } from '../../../src/labs/art/chibi/paint';
import { PixelBuffer } from '../../../src/art/pixel';

const pair = (w: number, h: number) => [new PaintBuffer(w, h), new PixelBuffer(w, h)] as const;
const same = (a: { data: Uint8ClampedArray }, b: { data: Uint8ClampedArray }) => expect([...a.data]).toEqual([...b.data]);

describe('PaintBuffer parity with PixelBuffer', () => {
  it('matches outline for sparse, edge, partial-alpha, and 1px shapes', () => {
    for (const [w, h, pixels] of [
      [5, 4, [[0, 0, 0xffffff, 1], [4, 3, 0x123456, 0.4], [2, 1, 0xff0000, 0.2]]],
      [1, 1, [[0, 0, 0xabcdef, 0.5]]],
      [1, 4, [[0, 3, 0x00ff00, 1]]],
    ] as const) {
      const [a, b] = pair(w, h);
      for (const [x, y, c, alpha] of pixels) { a.set(x, y, c, alpha); b.set(x, y, c, alpha); }
      a.outline(0x101010); b.outline(0x101010); same(a, b);
    }
  });

  it('matches set, line, fillRect, and alpha-aware blits with clipping and offsets', () => {
    const [a, b] = pair(6, 5);
    for (const p of [a, b]) {
      p.set(-1, 0, 0xffffff); p.set(0, 0, 0x204060, 0.35); p.set(0, 0, 0xe08020, 0.5);
      p.line(-2, 3, 5, 0, 0xabcdef, 0.6); p.fillRect(-1, 1, 4, 3, 0x335577, 0.4);
    }
    same(a, b);
    const [srcA, srcB] = pair(3, 2);
    for (const p of [srcA, srcB]) { p.set(0, 0, 0xff0000); p.set(1, 0, 0x0000ff, 0.3); p.set(2, 1, 0xffffff, 0.7); }
    a.blit(srcA, 4, -1); b.blit(srcB, 4, -1); same(a, b);
    a.blit(srcA, -1, 3); b.blit(srcB, -1, 3); same(a, b);
  });

  it('matches even-odd polygon fills and per-pixel shading', () => {
    const polygons = [
      [{ x: 0, y: 0 }, { x: 6, y: 0 }, { x: 3, y: 5 }],
      [{ x: 0, y: 0 }, { x: 5, y: 1 }, { x: 2, y: 2 }, { x: 5, y: 5 }, { x: 0, y: 4 }],
      [{ x: 0, y: 0 }, { x: 5, y: 5 }, { x: 0, y: 5 }, { x: 5, y: 0 }],
      [{ x: -2, y: 2 }, { x: 4, y: -1 }, { x: 7, y: 4 }, { x: 1, y: 6 }],
      [{ x: 0.2, y: 1.4 }, { x: 5.8, y: 4.6 }, { x: 0.2, y: 4.6 }],
    ];
    for (const pts of polygons) {
      const [a, b] = pair(6, 5);
      a.fillPoly(pts, 0x778899); b.fillPoly(pts, 0x778899); same(a, b);
    }
    const [a, b] = pair(6, 5);
    const pts = [{ x: -1, y: 0 }, { x: 5, y: 0.5 }, { x: 4, y: 5 }, { x: 1, y: 3 }];
    a.fillPoly(pts, 0, (x, y) => (x + y) % 2 ? 0xff0000 : 0x00ff00);
    b.fillPoly(pts, 0, (x, y) => (x + y) % 2 ? 0xff0000 : 0x00ff00); same(a, b);
  });
});
