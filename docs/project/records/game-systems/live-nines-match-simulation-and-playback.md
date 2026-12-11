# Live Nines match simulation and playback

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Purpose and current behaviour

Purpose: turn player ratings, tactics, traits, calls, weather and fatigue into a watchable match whose result is the one recorded in the season. LiveSim advances an 18-player field at fixed ticks; runMatch drives the same simulation headlessly, while LivePlayback renders snapshots and records the final result. Matchday constructs team sheets, holds the week until full time, then applies injuries and the result. Skill is split into Handling and Kicking in the match engine. Offloads are weighted about two-thirds Strength and one-third Handling. These changes can shift results; the progression tuning pass is still open. Dependencies include GameState/player data, team-sheet selection, seeded RNG and content-pack rules. Caveats: rival-vs-rival games normally use a cheaper score model; watched matches and fast-forward can use different execution drivers, and match tuning is controlled by named knobs and balance plans. Some newer matchup mechanics are explicitly behind runOn switches.

## Implementation and verification

Implemented; the player match uses the live sim, with headless/worker paths for fast-forward and replay. Balance remains an active tuning concern.

Source revision: <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Checked on 2026-11-11 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/match/league/live.ts)

## Code map

- [src/match/league/live.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/live.ts)
- [src/match/league/live/](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/live/)
- [src/match/league/match.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/match.ts)
- [src/match/view/livePlayback.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/view/livePlayback.ts)
- [src/systems/matchday.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/matchday.ts)
- [src/systems/matchJobs.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/matchJobs.ts)
- [src/match/league/tuning.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/tuning.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Summary.** Deterministic, tick-based rugby league Nines simulation that powers watched player matches and headless results.
- **Decisions.** [Six player stats, four shown per position group](../decision-log/six-player-stats-four-shown-per-position-group.md), [Offloads lean on Strength; Offload King is the specialist trait](../decision-log/offloads-lean-on-strength-offload-king-is-the-specialist-trait.md)
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/match/league/live.ts
- **Code paths.** src/match/league/live.ts<br />src/match/league/live/<br />src/match/league/match.ts<br />src/match/view/livePlayback.ts<br />src/systems/matchday.ts<br />src/systems/matchJobs.ts<br />src/match/league/tuning.ts
- **Area.** Match
- **Ideas.** [Labs controls phase 2](../ideas/labs-controls-phase-2.md)
- **System.** Live Nines match simulation and playback
- **Last verified.** 2026-11-11
