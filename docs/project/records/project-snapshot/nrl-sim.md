# NRL Sim

[Project library](../../README.md) · [Project snapshot](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

> A Kairosoft-style pixel-art NRL club manager you build, recruit and sim in the browser.

> This page is a short summary only. Everything else lives in [NRL Sim HQ](nrl-sim-hq.md).

## Overview

NRL Sim is a Kairosoft-inspired, pixel-art rugby-league management sim that runs entirely in the browser as an installable PWA. You run a fictional NRL club: lay out isometric grounds, build and upgrade facilities, recruit free agents, train your squad week by week, and watch or auto-sim matches against 15 rival clubs across a 24-round season plus finals.

<b>Stack:</b> TypeScript, Phaser 3, Vite, Vitest. Deployed to GitHub Pages from <code>main</code>, with an Android test APK built by CI.

## Links

- <b>HQ:</b> [NRL Sim HQ](nrl-sim-hq.md)
- <b>Repository:</b> [ch-leon/nrl-sim](https://github.com/ch-leon/nrl-sim)
- <b>Play:</b> [Browser / PWA](https://ch-leon.github.io/nrl-sim/) · [Match lab](https://ch-leon.github.io/nrl-sim/#lab)

## Record properties

- **Backend.** Static
- **Current objective.** Strategy-counter foundations: reports and fit descriptions merged (#471/#472); Tight gameplay experiment remains in draft PR #473, default-off.
- **Default branch.** main
- **Deployment target.** GitHub Pages (main); Android test APK via CI
- **Kill switch.** No
- **Platform.** Web / PWA
- **Product Documents.** [NRL Sim — Development architecture review (Codex proposal)](../product-documents/development-architecture-review.md), [Player progression: stars, potential and XP](../product-documents/player-progression-stars-potential-and-xp.md), [Career progression, competitions and rewards](../product-documents/career-progression-competitions-and-rewards.md), [NRL Sim — Cards, collections and branching careers](../product-documents/cards-collections-and-branching-careers.md), [NRL Sim — Cards UI (both games)](../product-documents/cards-ui.md)
- **Production URL.** https://ch-leon.github.io/nrl-sim/
- **Repo.** [https://github.com/ch-leon/nrl-sim](https://github.com/ch-leon/nrl-sim) (main)
- **Repository.** https://github.com/ch-leon/nrl-sim
- **Status.** Maintained
- **Tagline.** A Kairosoft-style pixel-art NRL club manager you build, recruit and sim in the browser.
- **Tech.** TypeScript, Vite, Phaser 3, Vitest
- **Type.** Game
- **Work Items.** [Club loop Stage 1: spec for currencies and drills](../work-items/club-loop-stage-1-spec-for-currencies-and-drills.md), [Club loop Stage 2: supporters and outreach](../work-items/club-loop-stage-2-supporters-and-outreach.md), [Club loop Stage 3: missions and sponsors](../work-items/club-loop-stage-3-missions-and-sponsors.md), [Club loop Stage 4: gear](../work-items/club-loop-stage-4-gear.md), [Cards UI rollout (both games)](../work-items/cards-ui-rollout-both-games.md), [CARDS-1 · Cards: shared card parts for both games (face, mini, back, price badge, tiers)](../work-items/cards-1-cards-shared-card-parts-for-both-games-face-mini-back-price-badge-tiers.md), [CARDS-2 · Recruit: a Cards view of the free agents](../work-items/cards-2-recruit-a-cards-view-of-the-free-agents.md), [CARDS-3 · Build: a Cards view of the facilities](../work-items/cards-3-build-a-cards-view-of-the-facilities.md), [CARDS-4 · Staff and Playbook as cards](../work-items/cards-4-staff-and-playbook-as-cards.md), [CARDS-5 · Decisions and player traits as cards](../work-items/cards-5-decisions-and-player-traits-as-cards.md), [CARDS-6 · Sponsors as cards](../work-items/cards-6-sponsors-as-cards.md), [CARDS-7 · Drills and the kit bag as cards](../work-items/cards-7-drills-and-the-kit-bag-as-cards.md), [CARDS-8 · Missions and outreach days as cards](../work-items/cards-8-missions-and-outreach-days-as-cards.md), [CARDS-9 · Card Week: faces use the shared parts](../work-items/cards-9-card-week-faces-use-the-shared-parts.md), [CARDS-10 · Card Week: a full-screen pick](../work-items/cards-10-card-week-a-full-screen-pick.md), [CARDS-11 · Card Week: hand tray above the dock and the In play sheet](../work-items/cards-11-card-week-hand-tray-above-the-dock-and-the-in-play-sheet.md), [CARDS-12 · Card Week: play cards onto players on the Squad pitch](../work-items/cards-12-card-week-play-cards-onto-players-on-the-squad-pitch.md), [CARDS-13 · Card Week: the last match after full time](../work-items/cards-13-card-week-the-last-match-after-full-time.md), [CARDS-14 · Card Week: opening pack reveal and library picks](../work-items/cards-14-card-week-opening-pack-reveal-and-library-picks.md), [CARDS-15 · Card Week: motion](../work-items/cards-15-card-week-motion.md), [CARDS-16 · Later: card ideas that need new rules (parked)](../work-items/cards-16-later-card-ideas-that-need-new-rules-parked.md)
- **Last active.** 2026-11-04
- **Last verified.** 2026-11-04

## Review discussions

### Discussion 1

Page discussion. Open in the original discussion.

**Leon’s account · 2026-11-11**

Captured for competitor research: Corey Haines's free, MIT-licensed /reverse-engineer-marketing skill (coreyhaines31/marketingskills). It has PC/console and mobile games packs. Try Quick or Landscape mode on Rugby League Team Manager, Retro Bowl and Pocket GM to see their store page, price, demo and launch history, which feeds the open pricing and paid-offer question. The free script commands are enough, so skip the paid SEO tools. Capture: [Corey Haines: /reverse-engineer-marketing skill (Marketing Skills)](../research-captures/corey-haines-reverse-engineer-marketing-skill-marketing-skills.md)
