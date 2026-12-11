# Gang tackle

[Project library](../../README.md) · [Tactics & Coach Calls](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Effect

Commits an extra tackler for two tackles, slows the ruck and exposes edge space.

## Availability

Unlocks at Coach's Office level 1. The match tray also checks possession, tackle number, field position, match phase and pending calls as applicable. An unlock is not a guarantee the button is actionable at every moment.

Stable call ID: <code>gang-tackle</code>. See the source for exact contextual gates and the outcome judge.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/calls.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08; no runtime playtest.

## Record properties

- **Systems.** [Tactics, coach calls and rival planning](../game-systems/tactics-coach-calls-and-rival-planning.md)
- **Kind.** Coach call
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/calls.ts
- **Effect.** Commits an extra tackler for two tackles, slows the ruck and exposes edge space.
- **When available.** Coach's Office level 1; possession, phase and contextual restrictions also apply.
- **Last verified.** 2026-11-08
