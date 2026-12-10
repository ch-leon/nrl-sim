# Cards UI rollout (both games)

[Project library](../../README.md) · [Work Items](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

One card design for both games, approved by Leon on 6 Dec 2026. Spec: [NRL Sim — Cards UI (both games)](../product-documents/cards-ui.md) (to be committed as <code>docs/specs/ui-cards.md</code>, with the mockups in <code>docs/design/cards/</code>).

The children are CARDS-1 to CARDS-16 in build order, each meant to become one GitHub issue (label <code>enhancement</code>; CARDS-16 <code>documentation</code>). When filing, replace each "CARDS-n" with its issue number.

<b>Every issue starts with:</b>

> Part of the cards UI rollout, approved by Leon on 6 Dec 2026. Spec: <code>docs/specs/ui-cards.md</code>. Mockups: <code>docs/design/cards/</code>. The code wins on what, the design wins on how. Every agent prompt starts: read [AGENTS.md](../../../../AGENTS.md), [CLAUDE.md](../../../../CLAUDE.md) and docs/hub first, and check open PRs that touch the same files.

<b>Every "Done when" ends with:</b>

- Works at 667×375 and with Large and Larger text; the webkit shard is green.
- No behaviour test changes; any layout assertion changed is named in the PR.
- The PR ends with "Didn't match the spec".
- <code>npx tsc --noEmit</code>, <code>npx vitest run</code> and <code>npm run build</code> pass.

## Record properties

- **Children.** [CARDS-1 · Cards: shared card parts for both games (face, mini, back, price badge, tiers)](cards-1-cards-shared-card-parts-for-both-games-face-mini-back-price-badge-tiers.md), [CARDS-2 · Recruit: a Cards view of the free agents](cards-2-recruit-a-cards-view-of-the-free-agents.md), [CARDS-3 · Build: a Cards view of the facilities](cards-3-build-a-cards-view-of-the-facilities.md), [CARDS-4 · Staff and Playbook as cards](cards-4-staff-and-playbook-as-cards.md), [CARDS-5 · Decisions and player traits as cards](cards-5-decisions-and-player-traits-as-cards.md), [CARDS-6 · Sponsors as cards](cards-6-sponsors-as-cards.md), [CARDS-7 · Drills and the kit bag as cards](cards-7-drills-and-the-kit-bag-as-cards.md), [CARDS-8 · Missions and outreach days as cards](cards-8-missions-and-outreach-days-as-cards.md), [CARDS-9 · Card Week: faces use the shared parts](cards-9-card-week-faces-use-the-shared-parts.md), [CARDS-10 · Card Week: a full-screen pick](cards-10-card-week-a-full-screen-pick.md), [CARDS-11 · Card Week: hand tray above the dock and the In play sheet](cards-11-card-week-hand-tray-above-the-dock-and-the-in-play-sheet.md), [CARDS-12 · Card Week: play cards onto players on the Squad pitch](cards-12-card-week-play-cards-onto-players-on-the-squad-pitch.md), [CARDS-13 · Card Week: the last match after full time](cards-13-card-week-the-last-match-after-full-time.md), [CARDS-14 · Card Week: opening pack reveal and library picks](cards-14-card-week-opening-pack-reveal-and-library-picks.md), [CARDS-15 · Card Week: motion](cards-15-card-week-motion.md), [CARDS-16 · Later: card ideas that need new rules (parked)](cards-16-later-card-ideas-that-need-new-rules-parked.md)
- **Target milestone.** Cards UI
- **Product Documents.** [NRL Sim — Cards UI (both games)](../product-documents/cards-ui.md)
- **Ticket ID.** PP-25
- **Priority.** High
- **Type.** Epic
- **Status.** Draft
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)

## Review discussions

### Discussion 1

Page discussion. Open in the original discussion.

**Leon’s account · 2026-12-06**

Filed on GitHub as [#1115](https://github.com/ch-leon/nrl-sim/issues/1115), with CARDS-1 to CARDS-16 as #1099 to #1114 (linked as sub-issues). Spec, issues and mockups are going into the repo in [PR #1116](https://github.com/ch-leon/nrl-sim/pull/1116).
