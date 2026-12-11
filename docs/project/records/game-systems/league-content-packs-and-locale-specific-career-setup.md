# League content packs and locale-specific career setup

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See [One League world and fixed players](../../../specs/one-league-world-and-fixed-players.md) for current New Game rules. The earlier locale and proximity setup below is historical.

## Purpose and current behaviour

Purpose: separate league-specific facts and vocabulary from the game engine. A ContentPack provides rules, schedule dimensions, clubs, generated-name pools, event/card copy and local terminology; pack preparation is asynchronous, then selection notifies dependents. UK uses an invented 12-club competition with 22 rounds and AU rules, while existing/other careers remain on AU. Dependencies include config compatibility exports, league generation, UI vocabulary and match/art workers. Caveats: pack selection must happen before systems/workers consume pack-specific values; default build selection can be overridden by environment configuration, and UK is loaded lazily.

## Implementation and verification

Implemented for AU and UK; UK content is dynamically prepared and selected by country, while AU is the default.

Source revision: <code>90f70967dfd65ede53d51f604e2c3153d233156a</code>. Checked on 2026-11-07 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/content/index.ts)

## Code map

- [src/content/pack.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/content/pack.ts)
- [src/content/index.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/content/index.ts)
- [src/content/au.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/content/au.ts)
- [src/content/uk.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/content/uk.ts)
- [src/main.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/main.ts)
- [src/data/league.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/data/league.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Summary.** Supplies league shape, club data, names, vocabulary, rules and event text selected for a new or loaded career.
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/content/index.ts
- **Code paths.** src/content/pack.ts<br />src/content/index.ts<br />src/content/au.ts<br />src/content/uk.ts<br />src/main.ts<br />src/data/league.ts
- **Area.** League
- **System.** League content packs and locale-specific career setup
- **Last verified.** 2026-11-07
