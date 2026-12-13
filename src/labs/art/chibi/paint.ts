import { PixelBuffer } from '../../../art/pixel';

/**
 * The lab paints a 176 × 168 master per new pose. Keep the game's blend,
 * stroke and pixel-centre rules. Specialise only the hot paths for flat ink.
 */
export class PaintBuffer extends PixelBuffer {
  override set(x: number, y: number, color: number, alpha = 1) {
    if (alpha !== 1) return super.set(x, y, color, alpha);
    if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
    const k = (Math.floor(y) * this.w + Math.floor(x)) * 4;
    this.data[k] = (color >> 16) & 255;
    this.data[k + 1] = (color >> 8) & 255;
    this.data[k + 2] = color & 255;
    this.data[k + 3] = 255;
  }

  override fillPoly(pts: readonly { x: number; y: number }[], color: number, shade?: (x: number, y: number) => number) {
    if (shade) return super.fillPoly(pts, color, shade);
    if (pts.length < 3) return;
    let top = this.h, bottom = -1;
    for (const p of pts) {
      top = Math.min(top, p.y);
      bottom = Math.max(bottom, p.y);
    }
    const last = Math.min(this.h - 1, Math.floor(bottom - .5));
    const red = (color >> 16) & 255, green = (color >> 8) & 255, blue = color & 255;
    // Reuse one short sorted list for all rows, usually just two crossings.
    const xs: number[] = [];
    for (let y = Math.max(0, Math.ceil(top - .5)); y <= last; y++) {
      const cy = y + .5;
      let n = 0;
      for (let i = 0; i < pts.length; i++) {
        const a = pts[i], b = pts[i + 1 === pts.length ? 0 : i + 1];
        if ((a.y <= cy) === (b.y <= cy)) continue;
        const x = a.x + ((cy - a.y) / (b.y - a.y)) * (b.x - a.x);
        let j = n++;
        while (j > 0 && xs[j - 1] > x) {
          xs[j] = xs[j - 1];
          j--;
        }
        xs[j] = x;
      }
      for (let i = 0; i + 1 < n; i += 2) {
        const start = Math.max(0, Math.ceil(xs[i] - .5));
        const end = Math.min(this.w - 1, Math.floor(xs[i + 1] - .5));
        let k = (y * this.w + start) * 4;
        for (let x = start; x <= end; x++) {
          this.data[k++] = red;
          this.data[k++] = green;
          this.data[k++] = blue;
          this.data[k++] = 255;
        }
      }
    }
  }

  override outline(color: number) {
    // Snapshot only alpha. The border cannot propagate into the next row.
    const { w, h, data } = this;
    const mask = new Uint8Array(w * h);
    for (let i = 0; i < mask.length; i++) mask[i] = data[4 * i + 3];
    for (let y = 0; y < h; y++) {
      let i = y * w;
      for (let x = 0; x < w; x++, i++) {
        if (mask[i]) continue;
        if ((x && mask[i - 1]) || (x + 1 < w && mask[i + 1])
          || (y && mask[i - w]) || (y + 1 < h && mask[i + w])) this.set(x, y, color);
      }
    }
  }
}
