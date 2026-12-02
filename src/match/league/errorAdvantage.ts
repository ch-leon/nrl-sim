/** The referee's handling-error window and release judgement (#327). Distances are metres, time is match ticks. */
export const ERROR_ADVANTAGE = {
  looseTicks: 24,
  possessionTicks: 24,
  gainM: 4,
  flatM: 0.8,
  /** A hurried throw is most likely to go forward inside this depth. Deeper support reduces the risk. */
  hurriedDepthM: 2.5,
  flatChance: 0.025,
  hurriedChance: 0.055,
};

/** Depth of the intended runner at release. His subsequent run and the pass's drift cannot change the ruling. */
export function forwardPassChance(depth: number, hurried: boolean): number {
  const separation = Math.abs(depth);
  if (hurried) return ERROR_ADVANTAGE.hurriedChance / (1 + Math.max(0, separation - ERROR_ADVANTAGE.hurriedDepthM));
  return separation <= ERROR_ADVANTAGE.flatM ? ERROR_ADVANTAGE.flatChance : 0;
}
