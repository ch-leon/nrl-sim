# Training Paddock

[Project library](../../README.md) · [Facilities](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Role

Training Paddock occupies 2 × 2 tiles. Contributes to the generic, capped training-building XP boost; it no longer grants direct stat gains.

## Costs and effects

- Build level 1: \$8,000.
- Upgrade into level 2: \$16,000; into level 3: \$24,000. These are individual upgrade costs, not cumulative totals.
- Weekly upkeep at levels 1 / 2 / 3: \$80 / \$120 / \$160.
- Player growth: generic capped XP boost shared with other training buildings; no direct stat training. Level scales that bonus by 1 / 1.6 / 2.2, then the combined facility XP bonus is capped.
- Adjacency no longer affects training.

New-career unlocks can delay availability; this catalogue describes the facility definition.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts) at <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Reviewed 2026-11-11. Source review; no gameplay test performed in this pass.

## Record properties

- **Cost L1.** 8000
- **Category.** Training
- **Adjacency rules.** None — adjacency no longer affects training
- **Systems.** [Club grounds and facilities](../game-systems/club-grounds-and-facilities.md)
- **Footprint.** 2 × 2
- **Cost L3.** 24000
- **Upkeep.** 80
- **Cost L2.** 16000
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts
- **Training bonus.** Generic capped XP boost (no direct stat training)
- **Facility.** Training Paddock
- **Last verified.** 2026-11-11
