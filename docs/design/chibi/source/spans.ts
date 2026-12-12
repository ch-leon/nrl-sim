// Optional storage experiment for small, precomputed character frames.
// Palette index zero always means a fully transparent RGBA pixel. A transparent
// margin costs no bytes per pixel. A row can contain holes between its edges.
// The table contains native Uint32 views of RGBA values from the same runtime.

// [first row, number of rows, left edge, run length, ...indices, ...next row]
// Source size and palette are properties of the actor, not the individual cell.
export function packRows(indices: Uint8Array, w: number, h: number): Uint8Array {
  if (!Number.isInteger(w) || !Number.isInteger(h) || w < 1 || w > 255 || h < 1 || h > 255 || w * h !== indices.length)
    throw new Error('Expected a complete cell with width and height in 1…255');
  let top = h,
    bottom = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      if (indices[y * w + x]) {
        top = Math.min(top, y);
        bottom = y;
        break;
      }
    }
  }
  if (bottom < 0) return new Uint8Array([0, 0]);
  const packed = new Uint8Array(indices.length + 2 * h + 2);
  let n = 0;
  packed[n++] = top;
  packed[n++] = bottom - top + 1;
  for (let y = top; y <= bottom; y++) {
    const start = y * w;
    let left = 0,
      end = w;
    while (left < w && !indices[start + left]) left++;
    while (end > left && !indices[start + end - 1]) end--;
    packed[n++] = left;
    packed[n++] = end - left;
    for (let x = left; x < end; x++) packed[n++] = indices[start + x];
  }
  // Copy to keep only the used bytes alive in the cache.
  return packed.slice(0, n);
}

// The destination can be the Uint32 view of an existing ImageData buffer.
// This function receives trusted, already validated output from packRows.
export function expandRows(rows: Uint8Array, table: Uint32Array, out: Uint32Array, w: number) {
  out.fill(0);
  let n = 2,
    pos = rows[0] * w;
  for (let y = 0; y < rows[1]; y++, pos += w) {
    let dst = pos + rows[n++];
    const count = rows[n++];
    const end = n + count;
    while (n < end) out[dst++] = table[rows[n++]];
  }
}
