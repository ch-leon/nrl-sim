# NRL Sim — Cards UI (both games)

[Project library](../../README.md) · [Product Documents](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

One card design for everything a coach can sign, build, hire, buy, choose or be dealt, in both games: the management sim (a League career with the club loop) and Card Week. It replaces today's mix of rows, tiles and card-week faces with one shared set of parts.

Approved by Leon on 6 Dec 2026. Background: [NRL Sim — Cards, collections and branching careers](cards-collections-and-branching-careers.md).

- <b>Canonical home:</b> this page is the draft of <code>docs/specs/ui-cards.md</code>. Commit it there with the mockups; the repo copy wins after that.
- <b>Mockups:</b> <code>docs/design/cards/*.html</code> (open <code>index.html</code>), an export of the Claude design canvas "Big Coach — Cards", drawn at 844×390. Colours, sizes, radii and fixed UI copy are the spec. <b>All data in them is placeholder.</b>
- <b>Builds on:</b> <code>docs/specs/ui-supercooked.md</code> (tokens, rules, shared parts) and <code>docs/specs/star-bands.md</code> (player tiers).
- <b>Card Week rules</b> stay as <code>docs/specs/846-card-week.md</code> and <code>docs/specs/card-week-specs-draft.md</code> describe them. Leon is reworking how Card Week plays, so this spec changes how it looks, not what it does.
- <b>Two games (#1067):</b> the card parts are engine UI. Put them where both games can import them (<code>src/ui/cards/</code>, or beside <code>src/ui/parts.ts</code>), never under card-week code.
- <b>Issues:</b> the CARDS-1 to CARDS-16 Work Items linked to this page, in build order.

## Before you start: the code wins on what, the design wins on how

The mockups were drawn from the code on 6 Dec 2026 (main <code>fdaac584</code>). Never break, remove or fake functionality to make a screen match a mockup.

- <b>The mockup shows something the game doesn't have:</b> leave it out, or list it in §9 Later. Don't stub it.
- <b>The game has something the mockup doesn't show:</b> keep it, working, and place it with the nearest pattern here. A feature that exists is never dropped for space.
- <b>The mockup and the code disagree on a rule, number, label or order:</b> the code wins. Restyle it; don't change it.
- <b>Copy from state stays from state.</b> Only fixed UI copy comes from the mockups, and only where it still describes what the code does.
- <b>Tests guard behaviour.</b> If a change makes a behaviour test fail, the change is wrong. Only layout and markup assertions may be updated, each named in the PR.
- <b>Report every deviation</b> in a "Didn't match the spec" section of the PR.

## 1. Decisions (6 Dec 2026)

| # | Decision |
| --- | --- |
| C1 | One card face for both games. Same parts, same sizes, same states. |
| C2 | The management sim is a <b>shop</b>: its screens show their items as cards. No picks, no hand, no weekly fatigue, no library. Tap a card to select it; its one action sits in the bottom bar. |
| C3 | <b>Player card tiers follow the star bands:</b> Common up to 2½★ (overall below 50), Rare 3 to 4★ (50–71), Gold 4½ and 5★ (72 and up). A 5★ player (82+) is Gold with the full holo. No new word. |
| C4 | Only player cards use the bands. Card Week's other cards keep their tier. The management sim's other cards have no tier: a plain frame. |
| C5 | Card Week draws are unchanged. A Gold draw's man (+18 on your best) can land in the Rare band; the frame shows the band and the fee stays what the code charges today, printed on the card. |
| C6 | The canvas palette (§2) replaces the family and tier colours #868 shipped. |
| C7 | A player card's title is the player's name. The card's own name ("Centre off the market") becomes its accessible label and its History line. |
| C8 | Recruit and Build keep <b>List</b> as the default view, with today's DOM, so tests and the tutorial keep working. <b>Cards</b> is a switch, remembered per screen. |
| C9 | Card Week's Cards screen retires. The hand moves to a tray above the dock; Opening cards, Active, Strikes and History move to the In play sheet; the HUD "Card week" chip becomes the tray's pick stack. |
| C10 | Anything that needs a new game rule waits (§9). |

## 2. Tokens

Colours, type, radii and spacing are SuperCOOKED's (<code>src/ui/tokens.ts</code>). New:

| Family | Colour | Types (the word on the band) |
| --- | --- | --- |
| Squad | <code>#4aa3ff</code> | Player, Trait, Gear |
| Club | <code>#a98bff</code> | Staff, Attack coach, Set play (Width / Direct / Kicking / Razzle play), Facility, Sponsor, Mission, Outreach day |
| Matchday | <code>#b8e64a</code> | Training, Drill, Fatigue relief, Injury repair, Booster |
| Special | <code>#ff5ca8</code> | Cash, Specialty, Decree, Choice |

- Band text is ink <code>#05070d</code> on the family colour. A bad trait's band is alert <code>#ff3b1f</code>.
- Tier frames (2px): Common flat <code>#2c3a5c</code>; Rare gradient <code>#f4f8ff → #a9c4ea → #5a77a3</code>; Gold gradient <code>#fff1b8 → #f2c14e → #a8731c</code>; 5★ conic holo (<code>#fff1b8, #ffc2e2, #bfe6ff, #d4ffc2</code>).
- Foil: a light sweep across Rare and Gold faces, 3.6 s; 2.4 s on a 5★. Off under reduced motion.
- Currency icons: the 8×10 pixel art in <code>src/ui/clubLoop.ts</code>, unchanged.
- The canvas stylesheet is <code>docs/design/cards/cards.css</code>. Read the values from it; don't ship it as is.

## 3. The card

| Part | Size and type | Notes |
| --- | --- | --- |
| Card | 148×208, radius 12, 2px frame | Pick, catalogue, dialogs. Scale down (0.8–0.9) in sheets; never below 0.6. |
| Mini card | 62×86, radius 9 | Hand tray, library grids, opening pack list. Title 9.5px, two lines. |
| Card back | 148×208 or 62×86 | Ink stripes, orange inner line, BIG / COACH wordmark. |
| Band | 22px, Oswald 600 11px caps | Family glyph + type word. Optional right-hand word: "Default", "Headline trait". |
| Ribbon | 17px, optional | Source: "From your Welfare Manager", "From \{club\}". |
| Art | 54px | Portrait or one stroke icon in the family colour. Position code top-left. Level pips top-right (filled = level; a pulsing outline = the level a duplicate adds). Tier word bottom-right, or the item's own tag in the management sim ("2×2", "One only", "Away 1 wk"). One chip bottom-left ("Coach's pick", "New", "Academy", "Upgrade → II"). |
| Title | Oswald 700 14px caps | Two lines at most. |
| Facts | JetBrains Mono 10px | Stars + rating + age; wage a season; IQ pill; wearer. |
| Effect | Inter 11px | 12 words at most. The flat number always, the % where there is one. |
| Hint | Inter 10px, muted | "Good if …", the When line, an unlock. |
| Foot | promise word + price badge | Promise word in the family colour, Oswald 9.5px caps. |

<b>Promise words:</b> Sign, Build, Hire, Buy, Book day, Joins now, Hires now, Unlocks build, Deal, Next match, Rest of season, Any week, On one player, Playbook; owned states Hired, Built, Signed, Taken · n, Worn, In the kit bag.

<b>Accessible name:</b> "\{type\}, \{tier\}, \{title\}, \{price\}". The action lives in the bottom bar, so the face is a single selectable button.

## 4. Price badge

- <b>Cash:</b> short on the card ("\$24.5k"), full in the bar ("\$24,500").
- <b>Free:</b> outline "Free".
- <b>Pays you:</b> green tint, "Pays \$20k", "+\$40k".
- <b>Club-loop currencies:</b> pixel icon + number on the card; the full label ("8 Electrolytes") in the accessible name and the bar. Mixed prices sit side by side. A perk's discount strikes the usual number through (<code>currencyAmount</code> <code>was</code>).
- <b>Short:</b> amber tint, "Need \$3.7k".
- <b>Rates:</b> "\$800/wk", "\$14k once".
- <b>No price:</b> gear and locked items show their source or unlock line instead.

## 5. States

| State | Look |
| --- | --- |
| Selected | Lifts 10px, 2px white ring. |
| Refused | Content at 45%; the code's own reason in an amber box at the foot. |
| Kept (in a pick) | Dimmed with a KEPT stamp. |
| Duplicate | "Upgrade → II" chip; the next pip pulses; promise "No hand slot". |
| From staff | Ribbon in the family colour. |
| Short of cash | Amber price badge. |
| Locked (gear, library) | Outline icon, content at 45%, a neutral source box. |
| Not collected yet | Ink tile, "?", the type word. |
| New | Accent-outline chip. |

SuperCOOKED's rules hold: one orange button per screen (on card screens it is the bar's action), and disabled stays visible and says why.

## 6. The management sim

| Screen | Mockup | What changes | Keep |
| --- | --- | --- | --- |
| Recruit | <code>11-recruit</code> | A Cards / List switch; List stays the default with today's DOM. Cards: a player card per free agent, tier by band, chips (Coach's pick, Found by, New, Academy), the trait or "Grows to", the fee after the Scout Office, the code's refusals. Bar: name, fee, cap; Player page; Sign. | Groups All / Halves / Hooker / Forwards / Backs, Shortlist, Sort, Send the scouts, the summary and reach lines, Sign with Undo, every <code>data-*</code> hook and tutorial anchor. |
| Build | <code>12-build</code> | A Cards / List switch. Facility card: level pips, footprint, what it makes (currency icon), the drills it opens; locked shows the unlock reason; built one-only shows "Built · L1 · tap it on the grounds". Bar: Place it, into today's placement bar. | Upgrade, Move and Demolish on the grounds; the struck price under Bolts & All; "See coach calls ▸". The tutorial's first step must follow the select step. |
| Staff & board | <code>13-staff</code> | Staff cards: hired (name · appointed, wage a week, Release) or not (fee once, wage a week, Hire). Attack coaches in a row, one at a time. | The Board tab; names roll on hire. |
| Playbook | <code>14-playbook</code> | Play cards by family, style tag, IQ pill, When line, "Taken · n". Bar: Take into the match or Buy, with the full Needs line. | Three taken at most; the coach card; the no-coach state; Other coaches' plays. |
| Decision | <code>15-decision</code> | Each choice is a card (Special, "Choice"), the default marked, Sure / risk pills, money as the price badge. Tap answers, as today. | The deadline line, Later, the ask before Advance. Two choices, as the events have. |
| Player · Traits | <code>16-traits</code> | Trait cards: pips, "Headline trait", bad traits on a red band. Empty: "None — a solid citizen". | Stats, Deal and Record tabs. |
| Sponsors | <code>18-sponsors</code> | Sponsor cards: business tag, pay at the club's league, perk and gear, sit-down pips and the Snags price, or Signed and paid, or the unlock line. Bar: the summary, the gag, Sit down. | The left column, Take sign down, the Long Lunch, no board, board full, signed without a space, all eight sponsors. |
| Drills | <code>19-drills</code> | Drill cards: stat +0.5, the building, the price (mixed and struck as the code has them). Players picked under the cards with before → after. | One to three players, every block and dialog. |
| Kit bag | <code>20-kit-bag</code> | Gear cards: worn by, wearing in, in the kit bag, or locked with the source. Bar: Give to a player. | Player rows, Take off, the confirm. |
| Missions | <code>21-missions</code> | Mission cards: who, away, price, what it brings back, the offer line. Bar: Send someone. | Away now, empty states, Call home. |
| Supporters | <code>22-outreach</code> | Outreach-day cards: price, supporters (struck under Sheds FM), the block reason. Bar: Book day. | One day every three weeks, rest weeks. |
| Full time | <code>17-last-match</code> | The full-time card's pills (result, gate, ladder, injuries). | The report. The per-player table is Later. |

Not cards: supporter milestones, the paywall, History, board objectives, Finance, Contracts.

## 7. Card Week

| Screen | Mockup | What changes |
| --- | --- | --- |
| Card faces | <code>00</code>, <code>01</code>, <code>02</code> | The shared parts, the new palette, player tiers by band, the player's name as the title. |
| Pick | <code>31</code>, <code>32</code> | Full screen. Select a card; the bar holds Take (or Upgrade, or Adopt) and Play now. The header keeps the count lines, Reroll (\$X) and Pass. Picks waiting as chips, the newest tagged Latest. Pass confirms, the hand-full Discard step and every refusal keep the code's words. |
| Club and hand | <code>33</code> | A tray above the dock: the pick stack (count badge, glow while a pick waits, "Next pick after R9" idle), a fan of five mini cards with "Hand 4/5 · recovery 2/2", and the In play stack. The HUD chip goes. |
| Hand open | <code>34</code> | Tap the fan: the selected card large, who it suits, Discard and the next step. |
| Choose a player | <code>35</code> | The Squad pitch in targeting mode: valid players ringed, others dimmed, a before → after tag, a placement-style bar (Cancel, Play on \{name\}). Traits, training, boosters, Fatigue wipe, Injury repair. Ice baths has no target. |
| Player card | <code>36</code> | Fee, cash after, wage on the cap bar, contract, where he goes (<code>placeSigning</code>), "Replaces \{name\}" with the release payout. |
| After full time | <code>30</code> | When a pick waits, full time leads here first: Tries / Breaks / Tackles and fatigue now (moved out of the pick), cards in play, the strike line. Primary: Pick cards. |
| Cup tie lineup | <code>37</code> | The lineup before an Open Cup tie with each player's fatigue cost (<code>fatiguePreview</code>). It edits the one lineup. |
| In play sheet | <code>41</code> | Opening cards (Play / Move to hand / Discard), Active (as <code>screens/cards.ts</code> lists it), Strikes, Staff cards, History. |
| Blueprints | <code>40</code> | Build tiles keep "Needs its blueprint card". |
| Opening | <code>50</code>–<code>53</code> | The pack turns one card at a time (Reveal all, Skip); the pack list with prices; library picks n of 3 with Bring card / Remove pick and Confirm opening cards; the empty-library line. |
| Week summary | — | Unchanged. "New card pick" opens the full-screen pick. |

## 8. Motion

Mockups <code>60</code>–<code>65</code> loop each moment. All motion becomes a cross-fade under <code>prefers-reduced-motion</code>.

| Moment | Timing |
| --- | --- |
| Deal and reveal | Cards slide in 120 ms apart (320 ms ease-out) and flip 260 ms each. Gold waits 400 ms, then flips with a 180 ms flash, rays and one foil sweep. A tap skips to all face-up. |
| Take into the hand | Lift 10 px (120 ms), arc and shrink into the slot (420 ms, <code>cubic-bezier(.2,.8,.2,1)</code>); the slot rings once (300 ms). |
| Play onto a player | Valid players ring; the card shrinks into the player (380 ms), a ring bursts (400 ms), the effect tag rises (500 ms) and stays as a NEXT MATCH tag. |
| Duplicate levels up | The copy slides onto its twin (300 ms), a 120 ms flash, the next pip fills and "LEVEL II" stamps in (200 ms, overshoot). |
| Fatigue | Week start: bars drop 20 (500 ms). Ice baths: a wash crosses the squad (700 ms, 100 ms per lane). |
| Staff card | The staff tag slides in (250 ms), a card drops out (200 ms), the staff card takes its place (350 ms). |

## 9. Later: needs new game rules

Not in this rollout (CARDS-16).

- A per-player last-match table in management-sim careers.
- "Cards that fired" and each player's fatigue change after a match.
- A kick-off check when a starter is over 60.
- A separate Cup side that leaves the League lineup alone.
- A Library screen in Office.
- A week-summary line when a player's frame changes band.
- Founding cards that apply the moment they're opened.
- Three-choice decisions and rival bids.
- Gear in Card Week (#945, on hold) and the in-match booster (#851).

## 10. Build order

CARDS-1 (shared parts) first. Then the management-sim screens (CARDS-2 to CARDS-8) and the Card Week screens (CARDS-9 to CARDS-15) in any order that respects each item's Dependencies. One PR per item. Before each, check open PRs that touch the same files (<code>recruit.ts</code>, <code>build.ts</code>, <code>cardWeek.ts</code>, <code>lineup.ts</code>, <code>dom.ts</code>).

## Record properties

- **State.** Approved
- **Document type.** Product spec
- **Canonical location.** Git
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)
- **Related Work Items.** [Cards UI rollout (both games)](../work-items/cards-ui-rollout-both-games.md), [CARDS-1 · Cards: shared card parts for both games (face, mini, back, price badge, tiers)](../work-items/cards-1-cards-shared-card-parts-for-both-games-face-mini-back-price-badge-tiers.md), [CARDS-2 · Recruit: a Cards view of the free agents](../work-items/cards-2-recruit-a-cards-view-of-the-free-agents.md), [CARDS-3 · Build: a Cards view of the facilities](../work-items/cards-3-build-a-cards-view-of-the-facilities.md), [CARDS-4 · Staff and Playbook as cards](../work-items/cards-4-staff-and-playbook-as-cards.md), [CARDS-5 · Decisions and player traits as cards](../work-items/cards-5-decisions-and-player-traits-as-cards.md), [CARDS-6 · Sponsors as cards](../work-items/cards-6-sponsors-as-cards.md), [CARDS-7 · Drills and the kit bag as cards](../work-items/cards-7-drills-and-the-kit-bag-as-cards.md), [CARDS-8 · Missions and outreach days as cards](../work-items/cards-8-missions-and-outreach-days-as-cards.md), [CARDS-9 · Card Week: faces use the shared parts](../work-items/cards-9-card-week-faces-use-the-shared-parts.md), [CARDS-10 · Card Week: a full-screen pick](../work-items/cards-10-card-week-a-full-screen-pick.md), [CARDS-11 · Card Week: hand tray above the dock and the In play sheet](../work-items/cards-11-card-week-hand-tray-above-the-dock-and-the-in-play-sheet.md), [CARDS-12 · Card Week: play cards onto players on the Squad pitch](../work-items/cards-12-card-week-play-cards-onto-players-on-the-squad-pitch.md), [CARDS-13 · Card Week: the last match after full time](../work-items/cards-13-card-week-the-last-match-after-full-time.md), [CARDS-14 · Card Week: opening pack reveal and library picks](../work-items/cards-14-card-week-opening-pack-reveal-and-library-picks.md), [CARDS-15 · Card Week: motion](../work-items/cards-15-card-week-motion.md), [CARDS-16 · Later: card ideas that need new rules (parked)](../work-items/cards-16-later-card-ideas-that-need-new-rules-parked.md)
- **Version.** 1.0
- **Last reconciled.** 2026-12-06
- **Approved date.** 2026-12-06
