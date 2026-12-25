// Vite includes just the keys. The build plugin verifies the actual private files.
declare const __NRL_CALLER_CLIPS__: readonly string[];
export function hasCallerClip(key: string): boolean {
  return __NRL_CALLER_CLIPS__.includes(key);
}
