# Squad development, selection and player movement

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See [One League world and fixed players](../../../specs/one-league-world-and-fixed-players.md) for current opening, later and special recruitment rules.

## Purpose and current behaviour

Purpose: maintain a competitive squad over multiple seasons. Weekly development is XP-based: playing, match moments and a training trickle award XP (modified by age and the Workhorse/Young Gun traits). Each level banks stat points, which currently auto-spend by training focus onto a shown stat, up to its ceiling. Training buildings add a generic, capped XP-rate boost rather than stacking direct stat gains. Players show four of six stats; overall and stars come from those four; a plain Potential line and XP progress show on the player page. Lineup resolution fills nine position slots and bench while respecting injuries/suspensions; free agency refreshes on a schedule, and contracts support renewals, sales and releases. Aging/retirement, youth intake and morale add longer-term roster change. Dependencies include seeded RNG, player data/traits, facilities, money, fixtures and tick/season hooks. Caveats: some facilities and staff influence multiple roster pathways; player availability can force automatic lineup fills, so the saved selection may differ from the resolved match sheet.

Update 2026-12-02 (club loop Stage 1, source [e0ca74f](https://github.com/ch-leon/nrl-sim/commit/e0ca74f0), from the merged code and its tests, not a runtime check): in a League career with Card Week off, training buildings no longer add the shared XP boost to weekly or match XP. Instead each building pays Electrolytes or Smarts once per settled League week, and the coach spends them on drills from Squad ▸ ⋯ ▸ Drills. A drill costs 8 and raises one stat by 0.50 for up to three players, scaled by age and by the room left under the stat's ceiling; Ice baths brings up to three injured players back a week sooner. Card Week careers keep the old XP boost. New code: <code>src/data/drills.ts</code>, <code>src/systems/drills.ts</code>, <code>src/systems/drillCommit.ts</code>, <code>src/systems/clubLoop.ts</code>, <code>src/ui/screens/drills.ts</code>.

## Implementation and verification

Implemented across linked systems and screens; several mechanics are season/week driven.

Source revision: <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Checked on 2026-11-11 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/systems/training.ts)

## Code map

- [src/systems/training.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/training.ts)
- [src/systems/lineup.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/lineup.ts)
- [src/systems/freeagency.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/freeagency.ts)
- [src/systems/contracts.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/contracts.ts)
- [src/systems/aging.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/aging.ts)
- [src/systems/youth.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/youth.ts)
- [src/systems/morale.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/morale.ts)
- [src/systems/suspension.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/suspension.ts)
- [src/ui/screens/squad.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/squad.ts)
- [src/ui/screens/recruit.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/recruit.ts)
- [src/ui/screens/contracts.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/contracts.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Summary.** Manages XP-based player growth and availability, lineups, recruitment, contracts, aging, youth and morale.
- **Decisions.** [Players have visible potential: a ceiling on each shown stat](../decision-log/players-have-visible-potential-a-ceiling-on-each-shown-stat.md), [Six player stats, four shown per position group](../decision-log/six-player-stats-four-shown-per-position-group.md), [Stats grow only through XP; facilities change the rate, not the ceiling](../decision-log/stats-grow-only-through-xp-facilities-change-the-rate-not-the-ceiling.md), [Manual stat-point spending, with a 'spend by focus' button](../decision-log/manual-stat-point-spending-with-a-spend-by-focus-button.md), [Scout fog: rival and free-agent potential shows as a range](../decision-log/scout-fog-rival-and-free-agent-potential-shows-as-a-range.md), [Club loop: three currencies, made by buildings and spent between matches](../decision-log/club-loop-three-currencies-made-by-buildings-and-spent-between-matches.md), [Club loop: currencies buy drills, not stats, and match XP stays](../decision-log/club-loop-currencies-buy-drills-not-stats-and-match-xp-stays.md), [Gear (boots, headgear) is unparked as Stage 4 of the club loop](../decision-log/gear-boots-headgear-is-unparked-as-stage-4-of-the-club-loop.md), [Club loop build order: drills, then supporters, then missions and sponsors, then gear](../decision-log/club-loop-build-order-drills-then-supporters-then-missions-and-sponsors-then-gear.md), [Club loop Stage 1: approved rules for drills, production and the XP bonus](../decision-log/club-loop-stage-1-approved-rules-for-drills-production-and-the-xp-bonus.md)
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/systems/training.ts
- **Traits & archetypes.** [Dancing Feet](../traits-archetypes/dancing-feet.md), [Wrecking Ball](../traits-archetypes/wrecking-ball.md), [Don't Argue](../traits-archetypes/dont-argue.md), [Offload King](../traits-archetypes/offload-king.md), [Finisher](../traits-archetypes/finisher.md), [Jets](../traits-archetypes/jets.md), [Playmaker](../traits-archetypes/playmaker.md), [Big Boot](../traits-archetypes/big-boot.md), [Hitman](../traits-archetypes/hitman.md), [Last Line](../traits-archetypes/last-line.md), [Pickpocket](../traits-archetypes/pickpocket.md), [Brick Wall](../traits-archetypes/brick-wall.md), [Poacher](../traits-archetypes/poacher.md), [Hothead](../traits-archetypes/hothead.md), [Razzle Dazzle](../traits-archetypes/razzle-dazzle.md), [Gambler](../traits-archetypes/gambler.md), [Workhorse](../traits-archetypes/workhorse.md), [Young Gun](../traits-archetypes/young-gun.md), [Veteran](../traits-archetypes/veteran.md), [Club Legend](../traits-archetypes/club-legend.md), [Injury Prone](../traits-archetypes/injury-prone.md)
- **Code paths.** src/systems/training.ts<br />src/systems/potential.ts<br />src/systems/lineup.ts<br />src/systems/freeagency.ts<br />src/systems/contracts.ts<br />src/systems/aging.ts<br />src/systems/youth.ts<br />src/systems/morale.ts<br />src/systems/suspension.ts<br />src/data/player.ts<br />src/ui/screens/squad.ts<br />src/ui/screens/recruit.ts<br />src/ui/screens/contracts.ts
- **Spec.** [Player progression: stars, potential and XP](../product-documents/player-progression-stars-potential-and-xp.md)
- **Area.** Club
- **Ideas.** [Recruitment talks and a Scout staff role](../ideas/recruitment-talks-and-a-scout-staff-role.md)
- **System.** Squad development, selection and player movement
- **Last verified.** 2026-11-11
