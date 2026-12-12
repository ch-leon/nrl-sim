import type { Player, Strip } from './identity';
import { PixelBuffer, palette, ink, tools, type P, type Colour } from './ink';
import { head, type Expression } from './head';
import { jersey } from './jersey';
import { ball, grasp } from './ball';
import { boot } from './limbs';

export function portrait(p: Player, s: Strip, expression?: Expression) {
  const b = new PixelBuffer(80, 80);
  const c = palette(p.look, s);
  const { f, g } = tools(b);
  g(c.top[1], ink, -4, 80, 1, 72, 11, 66, 26, 62, 28, 56, 48, 54, 51, 61, 67, 65, 78, 73, 83, 80);
  f(c.top[2], 0, 79, 3, 72, 27, 63, 49, 62, 69, 67, 82, 79);
  f(c.top[3], 8, 71, 11, 68, 24, 64, 17, 67);
  f(c.trim[2], 1, 75, 7, 70, 16, 79, 9, 80);
  f(c.trim[2], 69, 79, 76, 71, 80, 78);
  jersey(b, [38, 108], [38, 60], c, p.look, s, 0);
  const mood =
    expression ?? (p.look.beard ? 'set' : p.look.head === 'headgear' ? 'roar' : p.look.head === 'braids' ? 'drive' : 'smile');
  b.blit(head(p.look, c, mood), 9, 2);
  b.outline(ink);
  return b;
}
export function shirt(s: Strip, player: Player) {
  const b = new PixelBuffer(64, 56);
  const c = palette(player.look, s);
  const { f, g, l } = tools(b);
  const { trim: t, pipe: w, top: j } = c;
  const a = s.kit.pattern === 'sleeves' ? t : j;
  g(a[1], ink, 2, 20, 8, 10, 17, 6, 23, 8, 18, 24, 14, 28, 11, 25, 5, 23);
  g(a[1], ink, 61, 20, 55, 10, 46, 6, 40, 8, 45, 24, 49, 28, 52, 25, 58, 23);
  f(a[2], 4, 18, 10, 10, 16, 8, 14, 18, 12, 23);
  f(a[2], 59, 18, 53, 10, 47, 8, 49, 18, 51, 23);
  l(w[2], 5, 17, 13, 21);
  l(w[2], 58, 17, 50, 21);
  l(t[2], 4, 19, 13, 23);
  l(t[2], 59, 19, 50, 23);
  jersey(b, [31, 46], [31, 6], { ...c, skin: [ink, j[0], j[1], j[2], j[3]] }, { ...player.look, build: 'athletic' }, s, -4);
  f(j[1], 24, 2, 38, 2, 38, 5, 31, 12, 24, 6);
  l(j[0], 24, 2, 38, 2);
  l(w[2], 22, 5, 31, 14, 40, 5);
  b.outline(ink);
  return b;
}
export const iconNames = [
  'Speed',
  'Strength',
  'Stamina',
  'Handling',
  'Kicking',
  'Footy IQ',
  'Defence',
  'Captain',
  'Ball',
  'Cone',
  'Tackle pad',
  'Corner flag',
] as const;
export type IconName = (typeof iconNames)[number];
const gold = [0x8a3f25, 0xd0752c, 0xf9b527, 0xffe366, 0xfffee0];
const orange = [0x813735, 0xb8472a, 0xef682b, 0xff9642, 0xffd478];
export function icon(name: IconName, c: Colour) {
  const b = new PixelBuffer(48, 48);
  const { f, g, l, r, oval } = tools(b);
  const spark = (x: number, y: number) => {
    f(gold[3], x - 3, y, x - 1, y - 1, x, y - 4, x + 1, y - 1, x + 3, y, x + 1, y + 1, x, y + 4, x - 1, y + 1);
    r(gold[4], x, y - 1, 1, 3);
  };
  const streak = (x: number, y: number) => {
    l(0x819eb4, x, y + 7, x + 8, y);
    l(0xebf4e6, x + 6, y + 5, x + 12, y);
  };
  switch (name) {
    case 'Speed': {
      const pos: P = [23, 26];
      g(0xdbedf3, ink, 18, 27, 13, 25, 9, 22, 12, 21, 6, 17, 6, 14, 10, 15, 5, 10, 5, 6, 15, 11, 22, 17, 23, 22);
      f(0x92b6d4, 8, 14, 16, 17, 20, 22, 18, 24, 13, 20, 16, 20);
      l(0xffffff, 6, 8, 12, 11, 18, 15);
      l(0xf8ffed, 4, 30, 13, 30);
      l(0x82adcb, 9, 34, 21, 34);
      l(0xa9e2e2, 15, 38, 26, 38);
      boot(b, pos, 18, {
        ...c,
        top: [ink, gold[2], gold[3], gold[3], gold[4]],
        boot: [0x662439, 0xa62d38, 0xea4342, 0xfa8056, 0xfde19c],
      });
      spark(35, 15);
      break;
    }
    case 'Strength': {
      const s = c.skin;
      g(s[1], s[0], 4, 33, 5, 25, 10, 13, 13, 8, 20, 7, 24, 11, 23, 15, 20, 17, 16, 15, 15, 21, 17, 24, 20, 24,
        26, 20, 32, 21, 38, 26, 41, 24, 42, 40, 36, 37, 31, 36, 25, 38, 18, 37, 11, 38);
      f(s[2], 6, 32, 8, 24, 13, 10, 19, 8, 23, 11, 21, 15, 14, 14, 13, 21, 15, 27, 23, 27, 27, 21, 32, 22, 38, 28,
        40, 27, 40, 35, 34, 33, 27, 35, 18, 33, 11, 36);
      f(s[3], 8, 30, 11, 20, 13, 19, 12, 24, 15, 30, 22, 29, 24, 31, 15, 32, 12, 34);
      f(s[3], 21, 28, 26, 23, 32, 23, 35, 26, 34, 31, 30, 32, 25, 31);
      f(s[3], 12, 12, 15, 9, 20, 9, 22, 11, 18, 12, 14, 12, 11, 17);
      l(s[0], 17, 10, 16, 13, 21, 13);
      l(s[0], 17, 26, 20, 29, 24, 29);
      l(s[0], 31, 34, 36, 31, 38, 27);
      l(s[4], 26, 24, 30, 23, 32, 24);
      l(s[4], 11, 19, 13, 15);
      l(0xffedc3, 8, 22, 13, 25);
      l(0xdcbb94, 7, 24, 14, 27);
      break;
    }
    case 'Stamina': {
      const c1 = 0xb83049,
        c2 = 0xf74e50;
      g(0x702442, ink, 4, 17, 7, 11, 12, 9, 17, 9, 23, 14, 29, 9, 36, 9, 42, 14, 43, 20, 40, 25, 23, 41, 6, 25);
      f(c1, 6, 17, 9, 12, 16, 11, 23, 16, 30, 11, 35, 11, 40, 15, 41, 20, 37, 26, 23, 38, 8, 23);
      f(c2, 7, 17, 11, 12, 17, 13, 23, 18, 31, 12, 36, 13, 39, 17, 37, 22, 24, 34, 8, 21);
      l(0xffaaa1, 8, 18, 12, 14, 15, 14);
      r(0xffeec4, 10, 15, 3, 2);
      for (const dy of [1, 0, -1])
        l(
          dy === 1 ? 0x922036 : 0xfff8dc,
          3,
          24 + dy,
          14,
          24 + dy,
          18,
          18 + dy,
          23,
          29 + dy,
          28,
          21 + dy,
          31,
          24 + dy,
          43,
          24 + dy,
        );
      break;
    }
    case 'Handling':
      ball(b, [24, 23], -32);
      g(c.skin[2], ink, 3, 33, 10, 31, 14, 36, 8, 42, 4, 43);
      grasp(b, [14, 32], c, -19);
      g(c.skin[2], ink, 36, 8, 41, 4, 45, 6, 45, 14, 39, 17);
      grasp(b, [36, 13], c, -17, true);
      break;
    case 'Kicking':
      g(0x276146, ink, 12, 39, 18, 35, 20, 28, 28, 28, 30, 35, 36, 39, 34, 42, 15, 42);
      f(0x62b844, 15, 38, 20, 35, 21, 31, 26, 31, 27, 36, 32, 39, 18, 40);
      l(0xc4ec69, 20, 37, 23, 33, 26, 33);
      ball(b, [25, 19], -48);
      break;
    case 'Footy IQ': {
      g(0x305863, ink, 6, 7, 42, 7, 42, 39, 6, 39);
      f(0x237967, 9, 10, 39, 10, 39, 36, 9, 36);
      l(0x8bcdb0, 10, 23, 38, 23);
      r(0x182432, 16, 5, 16, 5);
      r(0xe6cf94, 17, 5, 14, 4);
      r(0xfff1c1, 18, 5, 11, 1);
      for (const [x, y] of [
        [14, 29],
        [25, 30],
        [33, 14],
      ]) {
        oval(ink, x, y, 4, 4);
        oval(0xe6f1dd, x, y, 3, 3);
        oval(0x237967, x, y, 1, 1);
      }
      l(gold[2], 22, 25, 21, 21, 24, 17, 29, 15);
      l(gold[3], 23, 25, 22, 21, 25, 18, 29, 16);
      l(gold[3], 26, 14, 30, 15, 28, 19);
      l(0xff9c7c, 12, 13, 17, 18);
      l(0xff9c7c, 17, 13, 12, 18);
      break;
    }
    case 'Defence':
      g(0x52678c, ink, 24, 4, 31, 8, 41, 11, 40, 23, 36, 32, 31, 38, 24, 43, 17, 38, 11, 31, 7, 21, 7, 11, 15, 9);
      f(0xdfece8, 9, 12, 17, 10, 24, 6, 31, 10, 39, 12, 38, 24, 33, 33, 24, 40, 16, 33, 11, 24);
      f(0x7395b8, 24, 6, 31, 10, 39, 12, 38, 24, 33, 33, 24, 40);
      g(0x79adca, 0x2f5371, 12, 15, 24, 10, 36, 15, 34, 25, 30, 31, 24, 36, 18, 31, 14, 24);
      f(0xa9dadf, 14, 16, 24, 12, 24, 33, 19, 30, 16, 24);
      f(0x39638e, 24, 12, 34, 16, 32, 25, 28, 30, 24, 34);
      l(0xd2eff1, 15, 18, 19, 16, 23, 15);
      l(0xffffff, 9, 13, 16, 11, 23, 7);
      break;
    case 'Captain':
      g(gold[1], ink, 23, 4, 29, 16, 42, 17, 33, 26, 35, 40, 23, 34, 10, 40, 13, 26, 4, 17, 17, 16);
      f(gold[2], 23, 6, 28, 18, 39, 18, 30, 25, 33, 37, 23, 31, 13, 37, 15, 25, 7, 18, 19, 18);
      f(gold[3], 23, 7, 23, 25, 14, 34, 16, 25, 8, 19, 19, 18);
      f(gold[4], 23, 9, 23, 16, 20, 18);
      l(gold[4], 10, 19, 18, 19, 21, 18);
      f(gold[1], 23, 25, 31, 25, 33, 36, 24, 30, 14, 35);
      spark(37, 8);
      spark(6, 31);
      spark(41, 29);
      break;
    case 'Ball':
      streak(4, 33);
      ball(b, [26, 22], -35);
      break;
    case 'Cone':
      g(orange[1], ink, 4, 36, 12, 31, 34, 31, 43, 36, 43, 40, 35, 43, 12, 43, 4, 39);
      f(orange[2], 6, 36, 14, 32, 34, 32, 41, 36, 34, 40, 14, 40);
      g(orange[2], orange[0], 12, 34, 18, 8, 21, 5, 26, 5, 29, 9, 35, 34, 30, 37, 20, 38);
      f(orange[3], 14, 34, 20, 9, 24, 7, 24, 36, 19, 36);
      f(orange[1], 28, 10, 34, 33, 32, 35, 29, 35);
      f(0xfff6df, 16, 19, 31, 19, 32, 24, 15, 24);
      f(0xe4c7af, 29, 19, 31, 19, 32, 24, 30, 24);
      l(orange[4], 17, 29, 17, 32);
      r(orange[4], 20, 8, 5);
      break;
    case 'Tackle pad':
      g(orange[1], ink, 7, 35, 17, 4, 21, 3, 39, 10, 41, 14, 30, 43, 26, 45, 9, 39);
      f(orange[2], 18, 5, 21, 4, 38, 11, 39, 14, 29, 41, 26, 40);
      f(orange[3], 20, 5, 35, 11, 31, 15, 17, 10);
      g(0x32405c, ink, 7, 35, 17, 6, 21, 5, 34, 11, 35, 14, 25, 42, 9, 37);
      f(0x455472, 9, 33, 18, 7, 31, 12, 29, 19, 23, 36);
      l(0x8da6b7, 11, 28, 18, 9, 22, 10);
      l(0xd2e0e7, 18, 16, 28, 20);
      r(0xf8f2dc, 16, 18, 4, 1);
      break;
    case 'Corner flag':
      f(0x3c8e60, 3, 34, 44, 34, 45, 43, 3, 43);
      l(0xe4efd0, 6, 43, 15, 37, 40, 43);
      l(0xe4efd0, 15, 37, 5, 34);
      r(ink, 13, 5, 5, 34);
      r(0xfff6e8, 14, 4, 2, 32);
      r(0x8a8a95, 14, 23, 2, 7);
      g(orange[2], ink, 17, 6, 24, 5, 33, 9, 41, 8, 41, 22, 33, 23, 25, 20, 17, 21);
      f(gold[2], 18, 7, 24, 6, 33, 10, 40, 9, 40, 19, 33, 21, 24, 17, 18, 18);
      f(orange[2], 25, 7, 30, 9, 30, 20, 25, 18);
      l(gold[3], 19, 8, 23, 7, 25, 8);
      break;
  }
  b.outline(ink);
  return b;
}
