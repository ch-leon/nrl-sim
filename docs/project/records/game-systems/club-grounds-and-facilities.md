# Club grounds and facilities

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Purpose and current behaviour

Purpose: let the manager shape a visible home ground while investing in club capability. Placement rules validate grid bounds, occupancy and cost; facility levels feed systems such as scouting, sponsor income and grandstand capacity. For player growth, training buildings now contribute a generic, capped XP boost; adjacency no longer affects training. The Academy raises arriving juniors’ potential ceilings (+2 per shown stat per level, up to +6 at level 3). Scout fog is still not implemented. Medical and other non-growth effects are unchanged. Phaser renders the iso grounds while UI placement tools dispatch build intents, and generated art provides facility textures. Dependencies include facility catalog definitions, GameState.facilities, money/economy, training and recruitment. Caveats: placement/rendering and gameplay effects live in separate modules; an unknown legacy facility ID is handled defensively by some consumers and may have no current upkeep/effect.

Update 2026-12-02 (club loop Stage 1, source [e0ca74f](https://github.com/ch-leon/nrl-sim/commit/e0ca74f0), from the merged code and its tests, not a runtime check): in a League career with Card Week off, buildings now make currency each settled League week instead of the shared XP boost. Production is 4, 6 or 8 a week by level (Team Gym and Academy 5, 7, 9; Scout Office 3, 5, 7), paid as Electrolytes or Smarts. Snags are saved but not paid or shown until Stage 2. Building a training building unlocks its drill: Training Paddock (Chase the Ute, Hot Potato), Weights Room (Milk Crate Max-Out), Team Gym (The Stairwell of Regret), Video Room (Pause It There Gaz), Coach's Office (Punt It Past the Bins) and Physio Centre (Ice baths). The Academy and Scout Office unlock no drill. Levels raise production only, not the drill. The Build screen and the Guide show each building's weekly pay and drill. Save format 53 added the balances.

## Implementation and verification

Implemented; catalog contains twelve facilities, with placement, upgrades, removal and undo flows.

Source revision: <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Checked on 2026-11-11 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts)

## Code map

- [src/data/facility.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/data/facility.ts)
- [src/world/placement.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/world/placement.ts)
- [src/world/iso.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/world/iso.ts)
- [src/scenes/GroundsScene.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/scenes/GroundsScene.ts)
- [src/systems/training.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/training.ts)
- [src/systems/economy.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/economy.ts)
- [src/systems/freeagency.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/freeagency.ts)
- [src/ui/screens/build.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/build.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Summary.** Buildable isometric grounds with facilities that affect training, recruitment, income, capacity and other club systems.
- **Decisions.** [Stats grow only through XP; facilities change the rate, not the ceiling](../decision-log/stats-grow-only-through-xp-facilities-change-the-rate-not-the-ceiling.md), [Scout fog: rival and free-agent potential shows as a range](../decision-log/scout-fog-rival-and-free-agent-potential-shows-as-a-range.md), [Club loop: three currencies, made by buildings and spent between matches](../decision-log/club-loop-three-currencies-made-by-buildings-and-spent-between-matches.md), [Club loop: currencies buy drills, not stats, and match XP stays](../decision-log/club-loop-currencies-buy-drills-not-stats-and-match-xp-stays.md), [Club loop build order: drills, then supporters, then missions and sponsors, then gear](../decision-log/club-loop-build-order-drills-then-supporters-then-missions-and-sponsors-then-gear.md), [Club loop Stage 1: approved rules for drills, production and the XP bonus](../decision-log/club-loop-stage-1-approved-rules-for-drills-production-and-the-xp-bonus.md)
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts
- **Code paths.** src/data/facility.ts<br />src/world/placement.ts<br />src/world/iso.ts<br />src/scenes/GroundsScene.ts<br />src/systems/training.ts<br />src/systems/economy.ts<br />src/systems/freeagency.ts<br />src/ui/screens/build.ts
- **Area.** Club
- **Facilities.** [Training Paddock](../facilities/training-paddock.md), [Weights Room](../facilities/weights-room.md), [Video Room](../facilities/video-room.md), [Physio Centre](../facilities/physio-centre.md), [Canteen](../facilities/canteen.md), [Sponsor Board](../facilities/sponsor-board.md), [Grandstand](../facilities/grandstand.md), [Academy](../facilities/academy.md), [Coach's Office](../facilities/coachs-office.md), [Scout Office](../facilities/scout-office.md), [Medical Bay](../facilities/medical-bay.md), [Team Gym](../facilities/team-gym.md)
- **System.** Club grounds and facilities
- **Last verified.** 2026-11-11
