# Product

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

> A Kairosoft-style rugby league club management sim. Build your grounds, recruit and train a squad, and watch live Nines matches play out.

Source review: 2026-11-11 at [9985b29](https://github.com/ch-leon/nrl-sim/commit/9985b290181bbff2080305638963a3b1dfda72a3). [Feature baseline](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/hub/features.md).

## Vision

<b>Proposed framing:</b> make running a rugby league club easy to pick up and satisfying to watch. Give the player meaningful club and team choices, then show their consequences in a lively match.

## Game pillars

Proposed synthesis of the existing game; these are available for Leon to revise.

1. <b>Build your club.</b> Grow the grounds, facilities, finances and identity.
2. <b>Shape your side.</b> Recruit, train and select; choose plans that suit the squad.
3. <b>Enjoy the match.</b> Read live Nines action and influence it with coach calls and plays.
4. <b>Learn across seasons.</b> Use scouting, results, weekly guidance and board goals to improve.

## Target player

Documented audiences: Kairosoft-style management players and rugby league fans. <b>Open:</b> which audience takes priority when depth and approachability compete? [Source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/overview.md).

## Core loop

Build capability → recruit, train and select → scout and choose a plan → play the fixture → review results, money and feedback → adjust for the next week and season.

This explains the implemented systems rather than specifying engine hook order. New careers have two trial weeks and staged first-season unlocks; old saves retain compatibility behaviour.

## The Kairosoft feel

The project names Kairosoft-style management and uses Basketball Club Story as a match-quality reference: moving players, visible ball ownership, possessions resolved on screen and special moves that stand out.

Proposed interpretation: approachable club management paired with a readable animated spectacle. [Design reference](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/specs/BAK-207-live-match-sim.md); older phases are historical, so consult current code and [current rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/specs/BAK-208-match-rules-and-skills.md) for behaviour.

## Not building / boundaries

- Fictional clubs and players. The game is not affiliated with or endorsed by the NRL, its clubs or players.
- The current match format is Nines. Older backlog entries are not current feature promises.
- Developer settings (formerly Labs) experiments are optional and off by default; implemented does not always mean enabled.
- Set-play calling is implemented in current main ([PR #517](https://github.com/ch-leon/nrl-sim/pull/517)); its older “Later” roadmap entry is stale.
- Commercial direction: free demo and one-off unlock. Final name, prices, demo length, cross-buy and existing-player treatment remain open.
- <b>Questions to settle:</b> multiplayer scope, direct control beyond Labs and long-term league progression. These are unresolved questions, not agreed exclusions.

## Glossary

| Term | Meaning |
| --- | --- |
| Nines | The game’s rugby league match format. |
| Club | Team, grounds, finances and board context. |
| Squad / lineup | The roster / selected nine and bench. |
| Plan | Attack and defence choices, affected by squad fit and rival counters. |
| Coach call | An instruction during the match, subject to context and availability. |
| Playbook | Owned set plays; take at most three into a match. |
| Match lab | Seeded development tool for inspecting matches. |
| Developer settings (formerly Labs) | Hidden experiments panel, still opened with <code>?labs=1</code>. It can unlock Office screens in this browser and set up an isolated playtest career; Reset all turns it off. |
| Content pack | League clubs, names, format and vocabulary; AU and UK differ. |

## Related projects

The documented SuperCOOKED direction shares a Firebase project, an EmailOctopus list tagged per game and X announcements across future games. This is planned brand/launch reuse, not evidence of shared game-engine code or an existing portfolio. See [Business & Launch](business-launch.md).

## Current player journey

New careers choose coach, club, ground and home town; arrive as an expansion club; play two trials; and unlock facilities and Office features during season one. Listed towns can choose the nearest fictional derby rival. UK towns use a 12-club / 22-round pack; AU uses 16 clubs / 24 rounds. Attack coaches unlock play families for purchase; Lineup takes up to three owned plays and the live COACH tray calls them. Source save format is <b>24</b> for new careers; older saves need a new start and the original file remains recoverable.

These are implemented-source claims at <code>9985b290181bbff2080305638963a3b1dfda72a3</code>, reviewed 2026-11-11. The first-match experience still needs observed gameplay evidence. [Current features](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/hub/features.md) · [Playbook](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/systems/playbook.ts) · [Save version](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/core/state.ts).

## Sources and open decisions

[Features](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/features.md) · [Overview](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/overview.md) · [Marketing decisions](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/marketing.md).

Next decisions: prioritise the audience; confirm or revise the proposed pillars; choose the next observable player outcome.
