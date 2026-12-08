import type { Player } from '../../core/state';
import { AROUND_SPREAD, generatePlayer, marketWage, overallRating, qualityFor, shownStats } from '../../data/player';
import { createCeilings } from '../../systems/potential';
import { makeRng } from '../../utils/rng';
import { intakeNamesV1 } from './intakeNames.v1';

export type SpecialRecruitSource = 'emergency' | 'card-week-offer' | 'card-week-replacement';
type FixedSpecialRecruit = Player & { catalogueId: string };

const PRECISION = 1_000_000;
const STARTING_VARIANTS = 4;

function seedFor(key: string): number {
  let hash = 2166136261;
  for (const char of key) hash = Math.imul(hash ^ char.charCodeAt(0), 16777619);
  return hash >>> 0;
}

function encode(n: number): string {
  return Math.round(n * PRECISION).toString(36);
}

function bound(value: number): number {
  return Math.max(1, Math.min(100, value));
}

/** Build the same recruit from the same entry bucket and variant every time.
 * Rates can be fractional in Card Week because the incumbent can develop or play out of position. */
export function selectSpecialRecruitV1(sample: Player, source: SpecialRecruitSource, target: number, careerSeed: number,
  unavailable: ReadonlySet<string>, names: ReadonlySet<string>): FixedSpecialRecruit {
  const { age, position } = sample;
  const shown = shownStats(position);
  const rating = overallRating(sample);
  const ceiling = shown.reduce((sum, stat) => sum + sample.ceilings[stat]!, 0) / shown.length;
  // Footy IQ controls whether a new signing can make existing set-play calls.
  const iq = Math.round(sample.stats.footyIQ * PRECISION) / PRECISION;
  const key = `v1-${source}-${position}-${age}-${encode(target)}-${encode(rating)}-${encode(ceiling)}-${encode(iq)}`;
  const first = seedFor(`${careerSeed}:${sample.id}`) % STARTING_VARIANTS;
  const fixedTarget = Math.round(target * PRECISION) / PRECISION;
  const low = bound(fixedTarget - AROUND_SPREAD);
  const high = bound(fixedTarget + AROUND_SPREAD);
  // Quantisation absorbs minute floating-point noise in fallback position ratings.
  const rated = Math.max(low, Math.min(high, Math.round(rating * PRECISION) / PRECISION));
  const paired = shown.includes('kicking');
  for (let offset = 0; ; offset++) {
    const index = offset < STARTING_VARIANTS ? (first + offset) % STARTING_VARIANTS : offset;
    const id = `${key}-${index}`;
    if (unavailable.has(id)) continue;
    const rng = makeRng(seedFor(id));
    const base = generatePlayer(rng, { age, position, quality: qualityFor(fixedTarget), names: intakeNamesV1 });
    if (offset < 16 && names.has(base.name)) continue;
    const stats = { ...base.stats, footyIQ: iq };
    let remaining = shown.length - 1;
    let points = rated * shown.length - iq;
    for (const stat of shown) {
      if (stat === 'kicking' || stat === 'footyIQ') continue;
      const weight = paired && stat === 'handling' ? 2 : 1;
      remaining -= weight;
      const min = Math.max(low, (points - remaining * high) / weight);
      const max = Math.min(high, (points - remaining * low) / weight);
      stats[stat] = remaining === 0 ? bound(points) : bound(Math.ceil(min) <= Math.floor(max)
        ? rng.int(Math.ceil(min), Math.floor(max)) : min + (max - min) * rng.next());
      points -= stats[stat] * weight;
    }
    if (paired) stats.kicking = stats.handling;
    const ceilings = { ...createCeilings({ id, age, position, stats }) };
    if (source === 'emergency') {
      for (const stat of shown) ceilings[stat] = Math.max(stats[stat], 45);
    } else {
      // Fit the sampled ceiling average while keeping all four bars between entry and 100.
      let delta = (Math.round(ceiling * PRECISION) / PRECISION) * shown.length
        - shown.reduce((sum, stat) => sum + ceilings[stat]!, 0);
      for (const stat of rng.shuffle(shown)) {
        const before = ceilings[stat]!;
        ceilings[stat] = Math.min(100, Math.max(stats[stat], before + delta));
        delta -= ceilings[stat]! - before;
      }
    }
    return { ...sample, id, catalogueId: id, name: base.name, stats, ceilings,
      traits: base.traits, injuryRisk: base.injuryRisk, wage: marketWage({ stats, position }) };
  }
}
