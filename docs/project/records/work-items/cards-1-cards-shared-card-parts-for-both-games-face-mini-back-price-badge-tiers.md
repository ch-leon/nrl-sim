# CARDS-1 · Cards: shared card parts for both games (face, mini, back, price badge, tiers)

[Project library](../../README.md) · [Work Items](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

<b>Spec</b> §2–§5. <b>Mockups</b> <code>00-card-anatomy</code>, <code>01-card-set</code>, <code>02-player-tiers</code>.

## What it does

One set of card parts both games use (#1067: engine UI, not card-week code). Put them in <code>src/ui/cards/</code> (or beside <code>src/ui/parts.ts</code>) as pure view builders plus their CSS.

- Card face 148×208: band, optional ribbon, art (portrait or icon, position code, level pips, tier word or tag, one chip), title, facts, effect, hint, foot (promise word + price badge).
- Mini card 62×86 and the card back.
- Family colours from spec §2, replacing the ones #868 shipped. The type word is always on the band.
- Tier frames Common, Rare, Gold with the foil sweep; the 5★ holo.
- <code>playerCardTier(overall)</code> beside <code>starsForOverall</code>: Common below 50, Rare 50–71, Gold 72+, a five-star flag at 82+.
- Price badge: cash, Free, Pays, short, per week, once, and the club-loop currencies with the existing pixel icons (mixed prices, struck usual price).
- States from spec §5. Accessible name "\{type\}, \{tier\}, \{title\}, \{price\}".
- Reduced motion: no foil, no pulses.

## Not in this issue

Using the parts on any screen. Any rule change.

## Done when

- The builders render every card kind in <code>src/data/cards.ts</code> and every item the later issues need (facility, staff, play, choice, trait, sponsor, drill, gear, mission, outreach day) from plain view data, with unit tests.
- <code>playerCardTier</code> is tested on 49/50, 71/72 and 81/82 and matches <code>STAR_BANDS</code>.
- A test fails if a card kind has no family and type.
- Band text and all card text meet 4.5:1.
- Plus the shared lines on the epic.

<b>Depends on</b> nothing. Build first.

## Record properties

- **Target milestone.** Cards UI
- **Product Documents.** [NRL Sim — Cards UI (both games)](../product-documents/cards-ui.md)
- **Ticket ID.** PP-26
- **Parent.** [Cards UI rollout (both games)](cards-ui-rollout-both-games.md)
- **Priority.** High
- **Blocks.** [CARDS-2 · Recruit: a Cards view of the free agents](cards-2-recruit-a-cards-view-of-the-free-agents.md), [CARDS-3 · Build: a Cards view of the facilities](cards-3-build-a-cards-view-of-the-facilities.md), [CARDS-4 · Staff and Playbook as cards](cards-4-staff-and-playbook-as-cards.md), [CARDS-5 · Decisions and player traits as cards](cards-5-decisions-and-player-traits-as-cards.md), [CARDS-6 · Sponsors as cards](cards-6-sponsors-as-cards.md), [CARDS-7 · Drills and the kit bag as cards](cards-7-drills-and-the-kit-bag-as-cards.md), [CARDS-8 · Missions and outreach days as cards](cards-8-missions-and-outreach-days-as-cards.md), [CARDS-9 · Card Week: faces use the shared parts](cards-9-card-week-faces-use-the-shared-parts.md)
- **Type.** Feature
- **Status.** Draft
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)

## Review discussions

### Discussion 1

Page discussion. Open in the original discussion.

**Leon’s account · 2026-12-06**

Filed on GitHub as [#1099](https://github.com/ch-leon/nrl-sim/issues/1099).
