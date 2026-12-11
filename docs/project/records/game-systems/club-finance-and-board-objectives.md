# Club finance and board objectives

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Purpose and current behaviour

Purpose: connect club performance and grounds investment to a readable operating budget and career goals. Economy processes wages, facility upkeep, overhead, sponsor/reputation grants, home gates, contract costs and bankruptcy/forced sales in a fixed order; finance movements are attributed to ledger lines. Board objectives track season targets such as finals, solvency, rivalry or building, and reviews can affect patience/sacking. Dependencies include fixtures and ladder, reputation, difficulty, facilities, staff, contracts, event modifiers and season hooks. Caveats: a home gate depends on attendance demand and stadium capacity, while overhead persists regardless of facilities; architecture documentation is a summary and source formulas are the current behavior.

## Implementation and verification

Implemented; finance ledger and bankruptcy handling are wired to the weekly tick, while board objectives resolve at season end.

Source revision: <code>90f70967dfd65ede53d51f604e2c3153d233156a</code>. Checked on 2026-11-07 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/economy.ts)

## Code map

- [src/systems/economy.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/economy.ts)
- [src/systems/board.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/board.ts)
- [src/systems/contracts.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/contracts.ts)
- [src/systems/staff.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/staff.ts)
- [src/data/club.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/data/club.ts)
- [src/ui/screens/finance.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/finance.ts)
- [src/ui/screens/board.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/board.ts)
- [src/ui/screens/clubHome.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/clubHome.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Summary.** Runs weekly club cash flow, home-gate revenue, finance records, solvency actions and season-end board review.
- **Decisions.** [Club loop: three currencies, made by buildings and spent between matches](../decision-log/club-loop-three-currencies-made-by-buildings-and-spent-between-matches.md), [Supporters become the visible face of reputation](../decision-log/supporters-become-the-visible-face-of-reputation.md), [Club loop build order: drills, then supporters, then missions and sponsors, then gear](../decision-log/club-loop-build-order-drills-then-supporters-then-missions-and-sponsors-then-gear.md)
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/economy.ts
- **Code paths.** src/systems/economy.ts<br />src/systems/board.ts<br />src/systems/contracts.ts<br />src/systems/staff.ts<br />src/data/club.ts<br />src/ui/screens/finance.ts<br />src/ui/screens/board.ts<br />src/ui/screens/clubHome.ts
- **Area.** Club
- **System.** Club finance and board objectives
- **Last verified.** 2026-11-07
