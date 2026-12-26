// Vite includes the lengths verified against the private files at build time.
declare const __NRL_CALLER_CLIPS__: Readonly<Record<string, number>>;
const lengths = __NRL_CALLER_CLIPS__;

export function hasCallerClip(key: string): boolean {
  return Object.prototype.hasOwnProperty.call(lengths, key);
}

export function callerClipLimit(key: string): number {
  // Allow for AAC frame padding and resampling, still bounded by the per-line cap.
  return hasCallerClip(key) ? Math.min(4, lengths[key]! + 0.08) : 4;
}
