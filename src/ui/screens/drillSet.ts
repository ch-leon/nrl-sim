// Scenery and props for the club's training vignettes, in canvas pixels.
export const DRILL_SCENE_WIDTH = 384;
export const DRILL_SCENE_HEIGHT = 132;
const WIDTH = DRILL_SCENE_WIDTH;
const HEIGHT = DRILL_SCENE_HEIGHT;

export function rect(ctx: CanvasRenderingContext2D, color: string, x: number, y: number, w: number, h: number): void {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), w, h);
}

export function shadow(ctx: CanvasRenderingContext2D, x: number, y: number, radius: number): void {
  rect(ctx, '#1228203d', x - radius, y - 1, radius * 2, 3);
  rect(ctx, '#12282056', x - radius + 3, y, radius * 2 - 6, 3);
}

function tree(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, color: string): void {
  const inset = Math.round(w / 5);
  rect(ctx, color, x + inset * 2, y - 10, w - inset * 4, 4);
  rect(ctx, color, x + inset, y - 6, w - inset * 2, 7);
  rect(ctx, color, x, y, w, 13);
  rect(ctx, '#4c756d', x + inset, y + 8, w - inset, 7);
}

export function paddock(ctx: CanvasRenderingContext2D): void {
  rect(ctx, '#b4d6d2', 0, 0, WIDTH, 43);
  rect(ctx, '#cce2cf', 0, 17, WIDTH, 19);
  for (const [x, y, w] of [[15, 7, 70], [200, 4, 62], [303, 10, 42]]) {
    rect(ctx, '#e8ecd2', x!, y! + 4, w!, 3);
    rect(ctx, '#e8ecd2', x! + 12, y!, w! - 22, 4);
    rect(ctx, '#cadfd0', x! + 5, y! + 7, w! - 9, 2);
  }
  for (const [x, y, w] of [[-11, 28, 42], [21, 32, 37], [52, 34, 67], [104, 33, 54], [144, 36, 78], [236, 29, 57], [277, 33, 42], [311, 27, 52], [355, 34, 38]]) {
    tree(ctx, x!, y!, w!, x! % 2 ? '#799f8a' : '#689588');
  }
  rect(ctx, '#426a59', 0, 43, WIDTH, 9);
  rect(ctx, '#678f52', 0, 51, WIDTH, HEIGHT - 51);
  for (const [y, h] of [[60, 6], [75, 10], [100, 12], [126, 6]]) rect(ctx, '#719a58', 0, y!, WIDTH, h!);
  for (let i = 0; i < 58; i++) {
    const x = (i * 47) % WIDTH;
    const y = 55 + (i * 11) % 76;
    rect(ctx, i % 4 === 0 ? '#91ad68' : '#5b834c', x, y, i % 4 + 1, 1);
  }
  for (const y of [42, 48]) {
    rect(ctx, '#324f49', 0, y + 1, WIDTH, 1);
    rect(ctx, '#a4ac8c', 0, y, WIDTH, 1);
  }
  for (let x = 7; x < WIDTH; x += 32) {
    rect(ctx, '#42594a', x + 2, 39, 2, 14);
    rect(ctx, '#c5bf96', x, 38, 2, 14);
  }
  for (let x = 3; x < WIDTH; x += 42) {
    rect(ctx, '#a5b881', x, 90, 24, 1);
    rect(ctx, '#b5c68d', x + 5, 119, 26, 1);
  }
  for (const x of [16, 367]) {
    rect(ctx, '#484332', x - 6, 116, 13, 3);
    rect(ctx, '#c66540', x - 4, 110, 9, 6);
    rect(ctx, '#f49b58', x - 2, 106, 5, 8);
    rect(ctx, '#ffe4a4', x - 2, 108, 5, 2);
  }
}

export function ute(ctx: CanvasRenderingContext2D, x: number, y: number, elapsed: number): void {
  shadow(ctx, x + 28, y + 2, 37);
  const bounce = Math.floor(elapsed / 85) % 2;
  const r = (c: string, l: number, t: number, w: number, h: number) => rect(ctx, c, x + l, y + t - bounce, w, h);
  // Tray, cabin, slanted windscreen, bonnet and bumpers.
  r('#2b3432', -2, -22, 68, 18); r('#2b3432', 25, -36, 27, 19);
  r('#2b3432', 50, -32, 5, 14); r('#2b3432', 54, -28, 5, 8);
  r('#f4c877', 27, -34, 24, 3); r('#c88447', 27, -31, 25, 12);
  r('#3c5e6b', 30, -31, 19, 10); r('#41616b', 49, -27, 6, 6);
  r('#96bbc1', 30, -31, 17, 2); r('#719fa6', 31, -29, 3, 7);
  r('#e6dfb9', 38, -28, 4, 5); r('#587b81', 43, -30, 4, 8);
  r('#b36b3a', 0, -17, 64, 12); r('#e1a858', 0, -21, 64, 5);
  r('#754b36', 1, -13, 24, 3); r('#3e3c32', 1, -21, 24, 2);
  r('#955a39', 27, -16, 1, 9); r('#704637', 33, -15, 7, 2);
  r('#fff0b0', 60, -19, 5, 4); r('#ef835e', -1, -17, 4, 4);
  r('#a9a491', 60, -9, 7, 3); r('#838b80', -3, -9, 9, 3);
  for (const axle of [10, 50]) {
    r('#202b2c', axle - 5, -13, 12, 14); r('#202b2c', axle - 7, -10, 16, 8);
    r('#455154', axle - 4, -11, 10, 10); r('#949c92', axle - 2, -9, 6, 6);
    const spin = Math.floor(elapsed / 45) % 4;
    r('#d5c6a3', axle - 2 + spin % 2 * 3, -9 + Math.floor(spin / 2) * 3, 2, 2);
  }
}

export function reboundWall(ctx: CanvasRenderingContext2D, x: number, y: number): void {
  shadow(ctx, x + 20, y, 26);
  rect(ctx, '#3d4a40', x, y - 63, 52, 63);
  rect(ctx, '#ddd3a8', x + 3, y - 61, 45, 5);
  rect(ctx, '#9a9a7e', x + 4, y - 56, 39, 54);
  rect(ctx, '#7e8269', x + 43, y - 57, 7, 55);
  for (let row = 0; row < 6; row++) {
    const top = y - 55 + 9 * row;
    rect(ctx, '#777d69', x + 4, top + 8, 46, 1);
    rect(ctx, '#777d69', x + 10 + (row % 2) * 14, top, 1, 8);
  }
  rect(ctx, '#c4c2a0', x + 11, y - 41, 19, 18);
  rect(ctx, '#a55747', x + 14, y - 38, 13, 12);
  rect(ctx, '#eecca0', x + 18, y - 35, 5, 6);
}

export function room(ctx: CanvasRenderingContext2D, wall: string, floor: string, beam: string, light: string): void {
  rect(ctx, wall, 0, 0, WIDTH, 78);
  rect(ctx, floor, 0, 78, WIDTH, HEIGHT - 78);
  rect(ctx, beam, 0, 0, WIDTH, 9);
  rect(ctx, light, 0, 9, WIDTH, 2);
  rect(ctx, beam, 0, 71, WIDTH, 8);
  rect(ctx, light, 0, 71, WIDTH, 2);
  rect(ctx, '#182a353d', 0, 78, WIDTH, 7);
  for (const x of [10, 125, 251, 368]) {
    rect(ctx, beam, x, 11, 5, 60);
    rect(ctx, light, x + 5, 11, 1, 60);
  }
  for (const y of [93, 109, 130]) rect(ctx, '#15273326', 0, y, WIDTH, 1);
}

export function window(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number): void {
  rect(ctx, '#273e40', x, y, w, h);
  rect(ctx, '#88b6ab', x + 3, y + 3, w - 6, h - 6);
  rect(ctx, '#c9d6bb', x + 3, y + 3, w - 6, 8);
  rect(ctx, '#64978f', x + 3, y + h - 12, w - 6, 9);
  rect(ctx, '#415b56', x + Math.floor(w / 2), y + 3, 2, h - 6);
  rect(ctx, '#99ada0', x - 2, y + h, w + 4, 3);
}

export function bin(ctx: CanvasRenderingContext2D, x: number, y: number, color: string, lid: string): void {
  shadow(ctx, x + 14, y, 19);
  rect(ctx, '#243b3a', x + 4, y - 39, 23, 38);
  rect(ctx, color, x + 4, y - 34, 21, 27);
  rect(ctx, '#253a393a', x + 19, y - 33, 6, 27);
  rect(ctx, '#fff3c133', x + 6, y - 33, 3, 22);
  rect(ctx, '#263b3a', x, y - 40, 28, 6);
  rect(ctx, lid, x + 2, y - 41, 24, 4);
  rect(ctx, '#e3d4ae', x + 11, y - 28, 7, 7);
  rect(ctx, color, x + 13, y - 26, 3, 3);
  rect(ctx, '#263b3a', x + 3, y - 7, 7, 6);
  rect(ctx, '#263b3a', x + 20, y - 7, 7, 6);
}
