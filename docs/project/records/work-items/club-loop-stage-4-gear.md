# Club loop Stage 4: gear

[Project library](../../README.md) · [Work Items](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

Placeholder drafted on 2026-12-01. Not Ready: only Leon moves this to Ready. It is the last stage and should not be specced until Stage 3 has been playtested.

## Specced (2 Dec 2026)

Leon asked for the spec on 2026-12-02, ahead of the Stage 3 playtest, and approved it in chat the same day with eight choices. Nothing is built. This item's Status has not been changed.

- Spec: <code>docs/specs/club-loop-stage-4.md</code>, in [PR #1015](https://github.com/ch-leon/nrl-sim/pull/1015). Docs only. All 10 CI checks passed; it is open, waiting on an independent checker before it merges.
- Issues, in build order: [#1006](https://github.com/ch-leon/nrl-sim/issues/1006), [#1007](https://github.com/ch-leon/nrl-sim/issues/1007), [#1008](https://github.com/ch-leon/nrl-sim/issues/1008), [#1009](https://github.com/ch-leon/nrl-sim/issues/1009), [#1010](https://github.com/ch-leon/nrl-sim/issues/1010), [#1011](https://github.com/ch-leon/nrl-sim/issues/1011), [#1012](https://github.com/ch-leon/nrl-sim/issues/1012), [#1013](https://github.com/ch-leon/nrl-sim/issues/1013), [#1014](https://github.com/ch-leon/nrl-sim/issues/1014).
- #1006 to #1012 use only what is already in the game and can be built now. #1013 waits for the Show and Tell mission ([#1001](https://github.com/ch-leon/nrl-sim/issues/1001)) and the Snags payout ([#986](https://github.com/ch-leon/nrl-sim/issues/986)). #1014 waits for the Stage 3b sponsors spec.

What Leon chose:

- One gear system for every career: a thing the club owns and one player wears. The Card Week gear spec ([#945](https://github.com/ch-leon/nrl-sim/issues/945)) is on hold. Its pull request, #948, merged before it could be closed, so its spec file now opens with an on-hold note.
- One item a player. Free to swap between matches, with a week to wear in.
- Gear is handed out as rewards. No shop of any kind.
- No gear that speeds growth in the first set, and no gear effect inside a match in Stage 4.
- A player who leaves or retires puts his gear back in the kit bag.

Still open:

- PR #1015 is not merged.
- The two sponsor items use sponsor names from the catalogue board. Stage 3b may rename them.
- Growth gear waits for the Stage 1 playtest on [#547](https://github.com/ch-leon/nrl-sim/issues/547).

## Goal

Boots, headgear and similar items that sponsors and missions hand out.

## Starting points

- Gear is unparked as Stage 4 of the club loop (Decision Log, 1 Dec 2026).
- Proposed shape, not final: one slot per player, with effects kept outside the match engine at first.
- A first-draft table is on the systems catalogue board. Names and effects are placeholders.

## To work out

- Two repo specs describe gear differently: boots and headgear with boosts ([career-opportunities.md](http://career-opportunities.md)), and a trait you can move between players ([card-week-specs-draft.md](http://card-week-specs-draft.md), D27 and D34). Say which stands.
- Whether any gear effect should ever reach the match engine, and how that would be balanced.

## Links

- [Club loop board](https://claude.ai/artifact/AaVnHCaZDnUa5MW2qXFf3Q)
- [Systems catalogue board](https://claude.ai/artifact/VDbtdeVdBJYf5y7xJTh6Z3)

## Record properties

- **AC readiness.** Missing
- **Ticket ID.** PP-24
- **Risk.** Medium
- **Source.** https://claude.ai/artifact/VDbtdeVdBJYf5y7xJTh6Z3
- **Type.** Research
- **Dependencies.** [Club loop Stage 1: spec for currencies and drills](club-loop-stage-1-spec-for-currencies-and-drills.md)
- **Status.** Draft
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)
