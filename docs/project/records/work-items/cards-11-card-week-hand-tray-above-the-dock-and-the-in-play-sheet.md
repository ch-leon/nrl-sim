# CARDS-11 · Card Week: hand tray above the dock and the In play sheet

[Project library](../../README.md) · [Work Items](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

<b>Spec</b> §7 Club and hand, In play sheet, decision C9. <b>Mockups</b> <code>33-cw-club-hand</code>, <code>34-cw-hand-open</code>, <code>41-cw-in-play</code>.

## What it does

- A tray just above the dock on Club and Squad: the pick stack (count badge, glow while a pick waits, "Next pick after R9" idle; opens the pick), the hand as a fan of five mini cards with empty slots and "Hand n/5 · recovery n/2", and the In play stack (Decree, deal, boosters).
- Tap the fan: the hand opens with the selected card large, Discard and Play.
- The In play sheet replaces the Cards screen: Opening cards (Play, Move to hand, Discard), Active (as <code>screens/cards.ts</code> lists it), Strikes, Staff cards, History.
- The HUD "Card week" chip goes.

## Done when

- Everything the Cards screen showed is reachable from the tray or the sheet.
- Management-sim careers show no tray.
- Plus the shared lines on the epic.

<b>Depends on</b> CARDS-10.

## Record properties

- **Target milestone.** Cards UI
- **Product Documents.** [NRL Sim — Cards UI (both games)](../product-documents/cards-ui.md)
- **Ticket ID.** PP-36
- **Parent.** [Cards UI rollout (both games)](cards-ui-rollout-both-games.md)
- **Priority.** Medium
- **Blocks.** [CARDS-12 · Card Week: play cards onto players on the Squad pitch](cards-12-card-week-play-cards-onto-players-on-the-squad-pitch.md), [CARDS-15 · Card Week: motion](cards-15-card-week-motion.md)
- **Type.** Feature
- **Dependencies.** [CARDS-10 · Card Week: a full-screen pick](cards-10-card-week-a-full-screen-pick.md)
- **Status.** Draft
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)

## Review discussions

### Discussion 1

Page discussion. Open in the original discussion.

**Leon’s account · 2026-12-06**

Filed on GitHub as [#1109](https://github.com/ch-leon/nrl-sim/issues/1109).
