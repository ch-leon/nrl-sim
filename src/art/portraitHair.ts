import { mix, shade, type PixelBuffer } from './pixel';
import type { Kit } from './match/kit';
import { paintHeadwear, type HeadLook } from './prototype/head';

type Point = readonly [number, number];

/** Shape longer hair and stronger silhouettes around the close-up's forward gaze. */
export function paintPortraitHair(b: PixelBuffer, look: HeadLook, kit: Kit): void {
  const hair = look.hair;
  const hairTie = look.hairTie ?? kit.trim;
  const dark = shade(hair, .68);
  const light = mix(hair, 0xf6dcc2, .20);
  const paint = (points: readonly Point[], color: number) => b.fillPoly(points.map(([x, y]) => ({ x, y })), color);

  switch (look.head) {
    case 'curls':
      paint([[4, 13], [4, 9], [6, 9], [6, 6], [9, 6], [10, 3], [14, 3], [15, 1], [20, 1],
        [21, 3], [25, 3], [26, 6], [29, 6], [29, 9], [31, 10], [30, 15], [27, 17], [24, 13],
        [22, 15], [19, 12], [16, 14], [13, 12], [11, 15], [8, 14], [7, 17], [5, 17]], hair);
      for (const [x, y] of [[7, 9], [11, 6], [16, 4], [21, 5], [25, 8], [17, 9]] as const) {
        b.line(x, y + 1, x + 1, y, light);
        b.set(x + 2, y, light);
        b.set(x + 2, y + 2, dark);
      }
      break;
    case 'flatTop':
      paint([[5, 16], [6, 7], [8, 4], [11, 3], [24, 3], [28, 5], [29, 9], [30, 16],
        [27, 17], [25, 13], [20, 12], [15, 13], [10, 12], [8, 17]], hair);
      paint([[8, 8], [10, 5], [23, 4], [26, 6], [23, 8], [15, 8], [10, 10]], light);
      paint([[24, 7], [28, 7], [29, 14], [27, 16], [25, 12]], dark);
      break;
    case 'mohawk':
      paint([[6, 14], [9, 8], [14, 5], [22, 5], [28, 9], [29, 15], [26, 14], [22, 10],
        [14, 10], [9, 15]], mix(look.skin, hair, .32));
      paint([[13, 11], [13, 6], [15, 3], [16, 1], [19, 1], [21, 3], [22, 7], [21, 11],
        [18, 13], [15, 12]], hair);
      b.line(16, 9, 17, 3, light);
      b.line(19, 3, 20, 7, light);
      b.set(18, 11, dark);
      break;
    case 'short':
    case 'mullet':
    case 'ponytail':
    case 'braids': {
      if (look.head === 'mullet') {
        paint([[5, 12], [9, 16], [8, 25], [7, 30], [4, 33], [2, 30], [3, 23], [3, 17]], dark);
        b.line(4, 29, 5, 21, light);
        b.line(6, 27, 7, 23, hair);
      } else if (look.head === 'ponytail') {
        paint([[6, 9], [8, 13], [6, 20], [5, 27], [2, 30], [1, 27], [2, 20], [2, 14]], dark);
        b.line(3, 16, 6, 14, hairTie);
        b.line(3, 26, 4, 20, light);
      } else if (look.head === 'braids') {
        paint([[5, 9], [9, 12], [7, 18], [7, 26], [6, 33], [3, 33], [2, 29], [3, 17]], dark);
        paint([[25, 8], [28, 10], [30, 14], [30, 23], [28, 27], [26, 26], [27, 21], [26, 15]], dark);
        for (const y of [16, 20, 24, 28]) b.line(4, y + 1, 6, y, light);
        for (const y of [16, 20, 24]) b.line(28, y + 1, 29, y, light);
        b.line(3, 31, 5, 31, hairTie);
        b.set(28, 25, hairTie);
      }

      paint([[5, 17], [5, 10], [7, 6], [11, 3], [16, 2], [22, 3], [27, 6], [29, 10], [29, 15],
        [27, 17], [25, 12], [21, 11], [17, 12], [14, 11], [10, 13], [8, 18]], hair);
      paint([[7, 10], [10, 6], [15, 4], [21, 4], [24, 7], [18, 7], [13, 9], [9, 12]], light);
      paint([[6, 13], [8, 11], [11, 10], [9, 15], [8, 18], [6, 18]], dark);
      if (look.head === 'braids') {
        b.line(13, 5, 9, 12, dark);
        b.line(17, 4, 15, 10, dark);
        b.line(21, 5, 21, 10, dark);
        b.line(25, 7, 26, 13, dark);
      }
      break;
    }
    default:
      paintHeadwear(b, look, kit, 'front', 0, 2);
  }
}
