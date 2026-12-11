# League season, fixtures and finals

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the [current League calendar and Champions Series rules](../../../specs/career-competitions.md#champions-series).

## Purpose and current behaviour

Purpose: provide a persistent competition around the player's club. Fixture generation builds seeded round-robin schedules; rival results use a cheap model by default or worker-played matches when live rivals are enabled; player results are applied by matchday. Ladder ordering seeds finals, with knockout rounds and a grand final, and season rollover records outcomes and resets season state. Rival players have per-stat ceilings and grow toward them by the existing seeded age-based rule, stopping at the ceiling; the league anchor still holds average strength steady. Rival overall now uses the four-stat formula, so wages and strength can move. Dependencies include content-pack league dimensions, club/rival squads, matchday results, board review and the shared time pipeline. Caveats: the old architecture text describes the AU 16-club/24-round format as global; UK content currently has 11 rivals plus the player club (12 total) and 22 regular rounds, so the active pack is authoritative.

## Implementation and verification

Implemented; schedule length and club set are content-pack dependent, with AU and UK career shapes.

Source revision: <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Checked on 2026-11-11 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/systems/fixtures.ts)

## Code map

- [src/systems/fixtures.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/fixtures.ts)
- [src/systems/league.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/league.ts)
- [src/systems/rivalRound.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/rivalRound.ts)
- [src/systems/rivals.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/rivals.ts)
- [src/core/season.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/season.ts)
- [src/content/au.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/content/au.ts)
- [src/content/uk.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/content/uk.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Summary.** Generates season schedules, simulates rival results, updates the ladder and stages the knockout finals.
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/systems/fixtures.ts
- **Code paths.** src/systems/fixtures.ts<br />src/systems/league.ts<br />src/systems/rivalRound.ts<br />src/systems/rivals.ts<br />src/core/season.ts<br />src/content/au.ts<br />src/content/uk.ts
- **Area.** League
- **System.** League season, fixtures and finals
- **Last verified.** 2026-11-11
