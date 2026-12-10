# Coach's Office

[Project library](../../README.md) · [Facilities](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Role

Coach's Office occupies 2 × 2 tiles. Special-effect category: <code>morale</code>; the consuming system owns the final calculation.

## Costs and effects

- Build level 1: \$30,000.
- Upgrade into level 2: \$60,000; into level 3: \$90,000. These are individual upgrade costs, not cumulative totals.
- Weekly upkeep at levels 1 / 2 / 3: \$300 / \$450 / \$600.
- Player growth: generic capped XP boost shared with other training buildings; no direct stat training and no Skill stat. Level scales that bonus by 1 / 1.6 / 2.2, then the combined facility XP bonus is capped.
- Adjacency no longer affects training. Morale special effect is unchanged.

New-career unlocks can delay availability; this catalogue describes the facility definition.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts) at <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Reviewed 2026-11-11. Source review; no gameplay test performed in this pass.

## Record properties

- **Cost L1.** 30000
- **Category.** Admin
- **Adjacency rules.** None — adjacency no longer affects training
- **Systems.** [Club grounds and facilities](../game-systems/club-grounds-and-facilities.md)
- **Footprint.** 2 × 2
- **Cost L3.** 90000
- **Upkeep.** 300
- **Cost L2.** 60000
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts
- **Training bonus.** Generic capped XP boost (no direct stat training)
- **Facility.** Coach's Office
- **Last verified.** 2026-11-11
