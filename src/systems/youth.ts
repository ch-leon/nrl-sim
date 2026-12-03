// GitHub #42: Academy junior intake at season rollover. Runs at order 6, right
// after aging/retirement (order 5). Generates 3-5 prospects aged 17-19 into the
// free-agent pool (flagged `junior`), on cheap contracts. The Academy level lifts
// their starting stats, their number and (level 2+) gives them the youngGun
// training boost. Previous unsigned intakes remain real people.
//
// There is no minimum squad and no automatic fill-in signing: the prospects wait in
// the pool and the coach decides whether to sign any. (Scholarships already on a
// saved squad still run their term.)
import { admitGeneratedPeople } from './playerCareer';
import { createCeilings } from './potential';
import { bus, type Events } from '../core/events';
import { getState, setState } from '../core/state';
import type { GameState, Player } from '../core/state';
import { withTrait, withoutTrait } from '../data/traits';
import { registerSeasonHook } from '../core/time';
import { STAT_MAX } from '../config';
import { overallRating, shownStats, withShownStats, generatePlayer, POSITIONS } from '../data/player';
import type { Rng } from '../utils/rng';
import { makeRng } from '../utils/rng';

export const JUNIOR_MIN_AGE = 17;
export const JUNIOR_MAX_AGE = 19;
/** Prospects start well below the ceiling so the training curve has room. */
const BASE_BAND = [26, 42] as const;
const BAND_PER_LEVEL = [4, 5] as const;
/** Arrival-only headroom: +2 per shown stat per Academy level (+6 at L3),
 * on top of the existing starting-stat bands. No extra RNG draws; saved
 * ceilings stay fixed when the Academy is upgraded or demolished. */
const CEILING_BONUS_PER_LEVEL = 2;

/** Prospects per intake: 3 with no Academy, 4 at L1-2, 5 at L3. */
export function juniorCount(academyLevel: number): number {
  return 3 + (academyLevel >= 1 ? 1 : 0) + (academyLevel >= 3 ? 1 : 0);
}

export function academyLevel(facilities: readonly { defId: string; level: number }[]): number {
  return facilities.find((f) => f.defId === 'academy')?.level ?? 0;
}

/** Deterministically generate one intake of prospects for an Academy level. */
export function generateProspects(rng: Rng, level: number): Player[] {
  const lo = BASE_BAND[0] + BAND_PER_LEVEL[0] * level;
  const hi = BASE_BAND[1] + BAND_PER_LEVEL[1] * level;
  const out: Player[] = [];
  const n = juniorCount(level);
  for (let i = 0; i < n; i++) {
    const base = generatePlayer(rng, {
      age: rng.int(JUNIOR_MIN_AGE, JUNIOR_MAX_AGE),
      position: rng.pick(POSITIONS),
      quality: 'rookie',
    });
    const roll = (): number => Math.min(STAT_MAX, rng.int(lo, hi));
    const rolled = {
      speed: roll(), strength: roll(), stamina: roll(), handling: roll(), kicking: 0, footyIQ: roll(),
    };
    rolled.kicking = rolled.handling;
    const stats = withShownStats(base.position, base.stats, rolled);
    const ceilings = { ...createCeilings({ ...base, stats }) };
    for (const key of shownStats(base.position)) {
      ceilings[key] = Math.min(STAT_MAX, ceilings[key]! + CEILING_BONUS_PER_LEVEL * level);
    }
    const overall = overallRating({ stats, position: base.position });
    let traits = withoutTrait(withoutTrait(base.traits, 'youngGun'), 'veteran');
    if (level >= 2) traits = withTrait(traits, 'youngGun');
    out.push({
      ...base,
      stats,
      ceilings,
      traits,
      junior: true,
      wage: Math.round(overall * 8 + 60), // cheap contract
      contractWeeks: 0,
    });
  }
  return out;
}

export type AnnualYouthResult = { ok: true; state: GameState; notices: Events['ui:notify'][] }
  | { ok: false; state: GameState; notices: []; error: string };

/** Complete annual candidate, including the durable intake receipt. Failed
 * emergency admission rejects the ordinary batch too. No store or primary dice. */
export function applyAnnualYouth(state: GameState): AnnualYouthResult {
  const season = state.season;
  if (state.playerPopulation.lastAcademyIntakeSeason >= season) return { ok: true, state, notices: [] };
  const rng = makeRng((state.rngSeed ^ Math.imul(season, 0x9e3779b1)) >>> 0);
  const admitted = admitGeneratedPeople(state, generateProspects(rng, academyLevel(state.facilities)));
  if (!admitted) return { ok: false, state, notices: [], error: 'Academy birth admission failed' };
  const prospects = admitted.players;
  // No minimum squad and no automatic fill-ins (Leon, 4 Dec 2026): expiry and retirement leave the
  // squad as short as it is. The prospects go to the free-agent pool for the coach to sign.
  const next = { ...state, freeAgents: [...state.freeAgents, ...prospects], playerPopulation: { ...admitted.playerPopulation, lastAcademyIntakeSeason: season } };
  return { ok: true, state: next, notices: [{
    text: `Academy intake: ${prospects.length} prospects (aged ${JUNIOR_MIN_AGE}-${JUNIOR_MAX_AGE}) are in the free-agent pool.`,
    kind: 'info', quiet: true,
  }] };
}

export function registerYouthSystem(): void {
  registerSeasonHook('youth', 6, () => {
    const before = getState();
    const result = applyAnnualYouth(before);
    if (!result.ok || result.state === before) return;
    const next = result.state;
    setState({ freeAgents: next.freeAgents, squad: next.squad, playerPopulation: next.playerPopulation, capAccount: next.capAccount });
    for (const notice of result.notices) bus.emit('ui:notify', notice);
  });
}
