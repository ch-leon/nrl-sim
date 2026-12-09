import { createHash } from 'node:crypto';

/** Keep the gameplay snapshots independent of the appearance supplied to the renderer. */
export function gameplayDigest(value: unknown): string {
  const json = JSON.stringify(value, (key, item: unknown) => key === 'appearanceKey' ? undefined : item);
  return createHash('sha256').update(json).digest('hex');
}
