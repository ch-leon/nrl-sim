# Academy

[Project library](../../README.md) · [Facilities](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Role

Academy occupies 3 × 3 tiles. Special-effect category: <code>recruitQuality</code>; the consuming system owns the final calculation.

## Costs and effects

- Build level 1: \$60,000.
- Upgrade into level 2: \$120,000; into level 3: \$180,000. These are individual upgrade costs, not cumulative totals.
- Weekly upkeep at levels 1 / 2 / 3: \$600 / \$900 / \$1200.
- Arriving juniors (season intake and emergency call-ups) gain +2 potential ceiling on each shown stat per Academy level, up to +6 at level 3, capped at the stat maximum. Existing players keep their ceilings.
- Player growth: also contributes to the generic capped XP boost; no direct stat training and no Skill stat. Level scales that XP bonus by 1 / 1.6 / 2.2, then the combined facility XP bonus is capped.
- Adjacency no longer affects training.

New-career unlocks can delay availability; this catalogue describes the facility definition.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts) at <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Reviewed 2026-11-11. Source review; no gameplay test performed in this pass.

## Record properties

- **Cost L1.** 60000
- **Category.** Training
- **Adjacency rules.** None — adjacency no longer affects training
- **Systems.** [Club grounds and facilities](../game-systems/club-grounds-and-facilities.md)
- **Footprint.** 3 × 3
- **Cost L3.** 180000
- **Upkeep.** 600
- **Cost L2.** 120000
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts
- **Training bonus.** Arriving juniors: +2 potential ceiling per shown stat per level, up to +6 at level 3. Also contributes to the generic capped XP boost. No direct stat training.
- **Facility.** Academy
- **Last verified.** 2026-11-11
