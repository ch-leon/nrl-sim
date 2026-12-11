# Club loop Stage 1: spec for currencies and drills

[Project library](../../README.md) · [Work Items](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

Drafted on 2026-12-01 from a design session with Leon. Not Ready: only Leon moves this to Ready.

## Delivered (2 Dec 2026)

Stage 1 is built, merged and on the [live build](https://ch-leon.github.io/nrl-sim/). The spec was approved in chat on 1 Dec, and the three issues were built in order, one pull request each:

- [#963](https://github.com/ch-leon/nrl-sim/issues/963), currency balances and weekly production: [PR #970](https://github.com/ch-leon/nrl-sim/pull/970). Save format 53.
- [#964](https://github.com/ch-leon/nrl-sim/issues/964), the drill rules: [PR #971](https://github.com/ch-leon/nrl-sim/pull/971).
- [#965](https://github.com/ch-leon/nrl-sim/issues/965), weekly pay, the Drills screen (Squad ▸ ⋯ ▸ Drills) and removing the shared XP bonus: [PR #972](https://github.com/ch-leon/nrl-sim/pull/972).

Main was at [e0ca74f](https://github.com/ch-leon/nrl-sim/commit/e0ca74f0) when the last one merged. All 11 CI jobs passed on each pull request and the GitHub Pages deploy for that commit succeeded. The screens were checked by the WebKit journeys at 667×375 and 844×390 in normal and large text, not by eye.

To try it: start a Local League career with Card Week off, build a Training Paddock, play two weeks, then open Squad ▸ ⋯ ▸ Drills and run Chase the Ute on three players.

Still open:

- Leon's one-season playtest, light against heavy drill use, recorded on [#547](https://github.com/ch-leon/nrl-sim/issues/547). The three-season progression report shows a squad with every producing building at level 3 running out of room under its ceilings by season three.
- Drilled stats are saved with floating-point noise (for example 29.439999999999998). Screens round it; nothing fixes it yet.
- This item's Status has not been changed. The work it describes is finished, so it may be better closed than moved to Ready.

## Goal

Write the Stage 1 spec and scoped GitHub issues for the club loop, for Leon to approve. Stage 1 makes buildings matter and gives the coach something to do between matches.

## Scope

- Currency state, and how much each building makes per level.
- One drill per training building, unlocked by building it.
- The drill screen: choose a drill and up to three players, then see each player's before and after.
- What happens to the shared +10% XP bonus from training buildings (proposed: remove it).

## Decided

See the five Decision Log entries dated 1 Dec 2026 that start with "Club loop", plus the supporters and gear entries.

## Open questions for Leon

- A name for Smarts.
- His reactions to the proposed drills, missions, sponsors and gear on the catalogue board.
- Whether Card week stays a separate Labs experiment.

## Risks

- Balance: faster growth means rivals must keep pace ([#547](https://github.com/ch-leon/nrl-sim/issues/547) owns tuning).
- Save format: 50 on main as of 1 Dec 2026. Plan the saved data once to cover all four stages.
- Keep drills out of the match engine.

## Links

- [Club loop board](https://claude.ai/artifact/AaVnHCaZDnUa5MW2qXFf3Q)
- [Systems catalogue board](https://claude.ai/artifact/VDbtdeVdBJYf5y7xJTh6Z3)
- [Stage 1 spec, approved by Leon in chat on 1 Dec](https://claude.ai/artifact/TEkvn7NLHhBzCfLRtj5aur)
- Stage 1 issues filed 1 Dec: [#963](https://github.com/ch-leon/nrl-sim/issues/963), [#964](https://github.com/ch-leon/nrl-sim/issues/964), [#965](https://github.com/ch-leon/nrl-sim/issues/965)
- Related issues filed 1 Dec: [#951](https://github.com/ch-leon/nrl-sim/issues/951), [#952](https://github.com/ch-leon/nrl-sim/issues/952), [#953](https://github.com/ch-leon/nrl-sim/issues/953), [#954](https://github.com/ch-leon/nrl-sim/issues/954)

## Record properties

- **AC readiness.** Missing
- **Ticket ID.** PP-21
- **Risk.** Medium
- **Source.** https://claude.ai/artifact/AaVnHCaZDnUa5MW2qXFf3Q
- **Blocks.** [Club loop Stage 2: supporters and outreach](club-loop-stage-2-supporters-and-outreach.md), [Club loop Stage 3: missions and sponsors](club-loop-stage-3-missions-and-sponsors.md), [Club loop Stage 4: gear](club-loop-stage-4-gear.md)
- **Type.** Research
- **Status.** Draft
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)
