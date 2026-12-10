# Game Design Bible

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

NRL Sim connects club-building and squad management to live Nines matches. Start with [Product](product.md) for the pitch, audience and proposed pillars.

## How the game fits together

1. <b>Establish the club:</b> choose home town and names; new careers arrive as an expansion club.
2. <b>Build capability:</b> facilities, recruitment, training, staff and money shape what the club can do.
3. <b>Prepare:</b> choose the nine and bench, review scouting, select plans and up to three owned set plays.
4. <b>Play:</b> watch live Nines; use available coach calls and set plays.
5. <b>Learn:</b> review the result, weekly summary, finance, News and practical guidance.
6. <b>Continue:</b> pursue board goals, finals and season progression, adjusting the club for the next round.

This is an explanation of implemented systems. Exact weekly hook order is an implementation contract in Git.

## Proposed: the club loop

> Proposed on 2026-12-01. Nothing in this section is built. Check the Decision Log for what Leon has decided.

Buildings make one of three currencies each week (Electrolytes, Smarts as a placeholder name, and Snags). The coach spends them between matches on drills, outreach, missions and sponsor approaches. Those return better players, supporters and sponsors, which unlock more to build. Cash keeps buying buildings, signing fees, staff and set plays.

Planned in four stages, each playtested before the next: currencies and drills, supporters and outreach, missions and sponsors, then gear.

- [Club loop board](https://claude.ai/artifact/AaVnHCaZDnUa5MW2qXFf3Q): how the currencies connect the systems.
- [Systems catalogue board](https://claude.ai/artifact/VDbtdeVdBJYf5y7xJTh6Z3): what is built on main today, and first-draft tables for drills, missions, sponsors and gear.

## Current baseline and reading rules

- Source review on 2026-11-11 at [9985b29](https://github.com/ch-leon/nrl-sim/commit/9985b290181bbff2080305638963a3b1dfda72a3). [Current features](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/hub/features.md).
- Save format is <b>24</b> for new careers in [state.ts](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/core/state.ts); format 23 and earlier are not migrated. Version 23 added the club playbook; version 24 adds the progression rework (Handling/Kicking, ceilings, XP). Older architecture text is historical.
- AU and UK content packs have different league formats: AU 16 clubs/24 rounds; UK 12 clubs/22 rounds. Do not assume one global league size.
- Set-play calling is present in main ([PR #517](https://github.com/ch-leon/nrl-sim/pull/517)). Older “Later” entries are historical.
- <b>Live</b> in the system catalogue means implemented in the cited source, not runtime-certified on the deployed build. Read each record’s caveats for disabled commercial or experimental paths.
- Keep design intent, current behaviour and proposed changes distinct. Prefer pinned source links; source review does not replace playtesting.

## System catalogue

One row per major system. Open a record for purpose, current behaviour, dependencies, source revision and caveats. Add detailed content and tuning relations when there is work that needs them.

[Game Systems](../game-systems/README.md)
