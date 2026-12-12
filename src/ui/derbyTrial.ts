import type { DerbyTrial } from '../systems/silverCityTrial';

/** Playtest links never write a switch to a career, profile or Labs. */
export function derbyTrial(feature: DerbyTrial): boolean {
  return new URLSearchParams(globalThis.location?.search).get('derbyTrial')?.split(',').includes(feature) ?? false;
}
