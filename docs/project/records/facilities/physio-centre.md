# Physio Centre

[Project library](../../README.md) · [Facilities](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Role

Physio Centre occupies 2 × 2 tiles. Special-effect category: <code>injuryRecovery</code>; the consuming system owns the final calculation.

## Costs and effects

- Build level 1: \$22,000.
- Upgrade into level 2: \$44,000; into level 3: \$66,000. These are individual upgrade costs, not cumulative totals.
- Weekly upkeep at levels 1 / 2 / 3: \$220 / \$330 / \$440.
- Player growth: generic capped XP boost shared with other training buildings; no direct stat training. Level scales that bonus by 1 / 1.6 / 2.2, then the combined facility XP bonus is capped.
- Adjacency no longer affects training. Injury-recovery special effect is unchanged.

New-career unlocks can delay availability; this catalogue describes the facility definition.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts) at <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Reviewed 2026-11-11. Source review; no gameplay test performed in this pass.

## Record properties

- **Cost L1.** 22000
- **Category.** Medical
- **Adjacency rules.** None — adjacency no longer affects training
- **Systems.** [Club grounds and facilities](../game-systems/club-grounds-and-facilities.md)
- **Footprint.** 2 × 2
- **Cost L3.** 66000
- **Upkeep.** 220
- **Cost L2.** 44000
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts
- **Training bonus.** Generic capped XP boost (no direct stat training)
- **Facility.** Physio Centre
- **Last verified.** 2026-11-11
