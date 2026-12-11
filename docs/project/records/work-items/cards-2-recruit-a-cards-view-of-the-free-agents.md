# CARDS-2 · Recruit: a Cards view of the free agents

[Project library](../../README.md) · [Work Items](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

<b>Spec</b> §6 Recruit. <b>Mockup</b> <code>11-recruit</code>.

## What it does

- A Cards / List switch in the Recruit header, remembered. <b>List stays the default and keeps today's DOM exactly</b> (<code>[data-row-player]</code>, <code>.nrl-row-action</code>, <code>[data-recruit-group]</code>, <code>[data-sort-menu]</code>, <code>[data-recruit-pool-switch]</code>, <code>[data-recruit-view]</code>, <code>[data-coach-pick]</code>, the tutorial anchor).
- Cards view: a player card per free agent with the tier from <code>playerCardTier</code>, the chips (Coach's pick, Found by \{name\}, New, Academy), his headline trait or "Grows to ★★★★" (same rule as today), fee after the Scout Office discount, wage a season, and the code's refusals (SQUAD FULL, OVER CAP, NEED \$X).
- Tap selects; the bar shows name, position, fee and cap, with Player page and Sign · \$X.

## Keep

Groups (All, Halves, Hooker, Forwards, Backs), Shortlist, Sort, Send the scouts, the summary line, the reach line, Undo.

## Done when

- Signing from the Cards view does exactly what the row's Sign does, Undo included.
- Every existing recruit test and the tutorial pass untouched.
- Plus the shared lines on the epic.

<b>Depends on</b> CARDS-1.

## Record properties

- **Target milestone.** Cards UI
- **Product Documents.** [NRL Sim — Cards UI (both games)](../product-documents/cards-ui.md)
- **Ticket ID.** PP-27
- **Parent.** [Cards UI rollout (both games)](cards-ui-rollout-both-games.md)
- **Priority.** Medium
- **Type.** Feature
- **Dependencies.** [CARDS-1 · Cards: shared card parts for both games (face, mini, back, price badge, tiers)](cards-1-cards-shared-card-parts-for-both-games-face-mini-back-price-badge-tiers.md)
- **Status.** Draft
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)

## Review discussions

### Discussion 1

Page discussion. Open in the original discussion.

**Leon’s account · 2026-12-06**

Filed on GitHub as [#1100](https://github.com/ch-leon/nrl-sim/issues/1100).
