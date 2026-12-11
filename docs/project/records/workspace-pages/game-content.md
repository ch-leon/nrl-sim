# Game Content

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Implemented content catalogue

Imported from <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code> on 2026-11-08: <b>12 facilities, 21 trait definitions, 26 fictional rival clubs, 28 event cards, 8 plans, 18 ordinary coach calls and 10 set plays</b>. Open the records below for source links and implementation caveats. Git owns shipped values; these are reference snapshots.

Facility growth effects were rechecked 2026-11-11 against [9985b29](https://github.com/ch-leon/nrl-sim/commit/9985b290181bbff2080305638963a3b1dfda72a3). Training buildings now give a generic, capped XP boost and adjacency no longer affects training. Named per-stat training bonuses and adjacency multipliers from the 8 Nov catalogue have been rewritten against current training/XP code. The Academy also raises arriving juniors’ shown-stat ceilings by +2 per level, up to +6 at level 3. Scout fog is still not in the game. Facilities still distinguish upgrade costs from cumulative costs. Trait records mark compatibility/meta entries outside the generation pool. Club strength is a new-game generation baseline, not reputation. Event weights are relative among eligible cards, not fixed probabilities. Tactics & Coach Calls includes set plays as clearly labelled Coach call records.

### Coverage and reading guide

AU contributes 15 rival clubs and UK 11; the player club is created from career setup and is not a fixed catalogue entry. Club home-ground and reputation fields remain unset when the pack does not define them. The event import uses AU display text; the UK season-end trip uses coastal wording. Trait archetype records have not been invented from position labels.

The source map below and imported records pin the revision reviewed for this pass.

| Content | Executable source |
| --- | --- |
| Facilities and effects | [facility.ts](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/data/facility.ts) |
| Traits and levels | [traits.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/traits.ts) |
| Players and generation | [player.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/player.ts) |
| AU clubs and league | [au.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/content/au.ts) |
| UK clubs and league | [uk.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/content/uk.ts) |
| Event cards and effects | [events.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) |
| Plans and calls | [presets.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/presets.ts) · [calls.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/calls.ts) |
| Set plays | [plays.ts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/plays.ts) |

Source review: facilities rechecked 2026-11-11; other catalogues remain the 2026-11-08 snapshot at e8e626d except where a record says otherwise. Proposals must be labelled separately. Shipped runtime values remain owned by Git. A blank property means the reviewed definition did not provide that field.

[Facilities](../facilities/README.md)

[Traits & Archetypes](../traits-archetypes/README.md)

[Clubs](../clubs/README.md)

[Random Events](../random-events/README.md)

[Tactics & Coach Calls](../tactics-coach-calls/README.md)
