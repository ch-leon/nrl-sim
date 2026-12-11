# CARDS-12 · Card Week: play cards onto players on the Squad pitch

[Project library](../../README.md) · [Work Items](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

<b>Spec</b> §7 Choose a player, Player card, Cup tie lineup. <b>Mockups</b> <code>35-cw-target</code>, <code>36-cw-sign-player</code>, <code>37-cw-cup-tie-lineup</code>.

## What it does

- Playing a trait, training, booster, Fatigue wipe or Injury repair card opens the Squad pitch in targeting mode: valid players ringed in the card's family colour, others dimmed with the code's reason, a before → after tag on the picked player, and a placement-style bar (Cancel, Play on \{name\}). Ice baths has no target.
- Playing a player card opens a confirm: fee, cash after, wage on the cap bar, contract, where he goes (<code>placeSigning</code>), "Replaces \{name\}" with the release payout.
- The lineup before an Open Cup tie shows each player's fatigue cost (<code>fatiguePreview</code>). It edits the one lineup.

## Keep

Every target refusal and row label the picker has today.

## Done when

- Every card plays onto the same player with the same result as today.
- Plus the shared lines on the epic.

<b>Depends on</b> CARDS-11.

## Record properties

- **Target milestone.** Cards UI
- **Product Documents.** [NRL Sim — Cards UI (both games)](../product-documents/cards-ui.md)
- **Ticket ID.** PP-37
- **Parent.** [Cards UI rollout (both games)](cards-ui-rollout-both-games.md)
- **Priority.** Medium
- **Blocks.** [CARDS-15 · Card Week: motion](cards-15-card-week-motion.md)
- **Type.** Feature
- **Dependencies.** [CARDS-11 · Card Week: hand tray above the dock and the In play sheet](cards-11-card-week-hand-tray-above-the-dock-and-the-in-play-sheet.md)
- **Status.** Draft
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)

## Review discussions

### Discussion 1

Page discussion. Open in the original discussion.

**Leon’s account · 2026-12-06**

Filed on GitHub as [#1110](https://github.com/ch-leon/nrl-sim/issues/1110).
