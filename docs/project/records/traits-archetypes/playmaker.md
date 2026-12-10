# Playmaker

[Project library](../../README.md) · [Traits & Archetypes](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Definition

Reads the shift: passes more, throws the cut-out ball

- Stable ID: <code>playmaker</code>; group: attack.
- Included in random generation. Trait count depends on player quality; eligible position fit is weighted ×3, not exclusive. Generated levels are I or II; level-II chance is 25%.
- Levels I / II / III use common boost multipliers 1 / 1.6 / 2.2 where consumed. Specific effects can use their own rules.
- On-screen cue: a line through the man he skips.

The Effect field quotes the catalogue description. Consult the match/training consumer before treating it as a balance guarantee.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/traits.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08 by source inspection.

## Record properties

- **How assigned.** Seeded generation pool; position fit is weighted ×3.
- **Systems.** [Squad development, selection and player movement](../game-systems/squad-development-selection-and-player-movement.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/traits.ts
- **Positions.** five-eighth, halfback, hooker, fullback
- **Effect.** Reads the shift: passes more, throws the cut-out ball
- **Kind.** Trait
- **Last verified.** 2026-11-08
