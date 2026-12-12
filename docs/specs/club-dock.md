# Club dock: five tabs, an inbox, and clear grounds

Replaces the dock CLUB · SQUAD · LEAGUE · BUILD · OFFICE and the chips pinned on the grounds. Status: ready to build. Decided by Leon, 12 December 2026, after clicking through the prototype. Issues: [#1377](https://github.com/ch-leon/nrl-sim/issues/1377), [#1378](https://github.com/ch-leon/nrl-sim/issues/1378), [#1379](https://github.com/ch-leon/nrl-sim/issues/1379), in that order.

**Before you start:** read `AGENTS.md`, `CLAUDE.md` and `docs/hub/`. Branch from the latest `main`.

**Design reference:** `docs/design/dock/prototype.html`. Open it in a browser. It is a clickable mock-up of the 844×390 landscape screen with a task list beside it; each task shows its route in today's game. Treat where things live, and what each tab holds, as the spec. The markup, class names, sample club and numbers are mock-up only. The prototype's portrait view does not apply: the game is landscape-only on touch devices (`src/ui/orientation.ts`).

## Why

Leon, December 2026: "Some items are hard to find (Drills). And in some places we have too many menus and options (Squad)." Also: "events sits on the top left of the screen, which I hate. It does not need to always be in your face."

Today:

- Drills, Missions, Kit bag, Plan, Plays and the weekly training focus all sit in Squad's ⋯ tray (`squadMoreControl`, `src/ui/screens/squad.ts:112`). Drills has a second door in Squad's Training button and a third in a Build popup.
- OFFICE holds up to fifteen tiles that mix the business (Finance, Sponsors, Supporters, Staff & Board), match prep (Coach calls, Playbook), records (News, History) and system options (Guide, Settings, Save & quit).
- The grounds carry a column of chips at top left (`.nrl-hub-chips`, `src/ui/hud.ts:450`): decisions, events, the board's worst objective, finals and, in Roguelite, the academy goal.

In the prototype the same nine tasks took 27 taps, and every one was found from the dock or the top bar.

## The new layout

```
top bar:   HARBOUR HAWKS · Week 5      $142,300  PRO 24  ELEC 12  SNAGS 62     [✉]  [⚙]
grounds:   (nothing pinned)
dock:      SQUAD · TRAINING · MATCHDAY · SEASON · CLUB                  [PLAY WEEK ▸]
```

There is no home tab. The grounds are home: tapping the open tab again closes its sheet, as tapping the owning tab does today (`pick()`, `src/ui/nav.ts:318`). Escape still closes.

| Tab | Holds (segments at the top of the sheet) | Comes from today |
|---|---|---|
| **SQUAD** | Players · Recruit | Squad list and Recruit. The ⋯ tray and the Training button go. The view switch (Pitch / Cards / List) loses Pitch, which is the Lineup. |
| **TRAINING** | Drills · Kit bag | Drills screen, with the weekly focus chips at its top (from the ⋯ tray and the Training dialog). Kit bag screen. |
| **MATCHDAY** | Lineup · Game plan · Plays | Lineup (today Squad's pitch view), the Plan sheet, the Plays sheet. Plays links to the Playbook; Coach calls opens from Game plan. |
| **SEASON** | Events · Fixtures · Ladder · History | The Events list (today a modal from the grounds), Fixtures and Ladder (today LEAGUE), History (today an Office tile). |
| **CLUB** | A tile sheet like today's Office: Build · Sponsors · Supporters · Finance · Staff & Board · Contracts · Kit & colours | Build (today a tab) and the business tiles of OFFICE. Tile status lines, locks and `shown` rules carry over. |

Top bar, right-hand side:

- **✉ Inbox** opens News with the decisions waiting at its top ("Needs you", then the news list). It replaces the News tile. When a decision waits, the button turns into a red pill that reads `✉ 1 TO ANSWER`; otherwise it is a plain ✉ with no badge. Unread news alone shows no badge.
- **⚙** opens a small menu: Guide, Settings, Save & quit. These leave OFFICE.

Each tab may show the existing yellow dot (`setDot`) when something there wants a look: SQUAD for contracts ending (as today), MATCHDAY when fewer plays are picked than allowed, SEASON when an event or mission is on offer or finals start, CLUB when a sponsor is ready to sign. Dots never count and never pulse.

## Rules

1. **Nothing is pinned to the grounds.** `.nrl-hub-chips` goes, and each chip moves:
   - Decisions card → the ✉ pill and the PLAY WEEK state (rule 2).
   - Events · View all → SEASON ▸ Events, with SEASON's dot.
   - Board chip → the goals block (rule 3).
   - Finals / Minor premiers card → the top of SEASON ▸ Fixtures, with SEASON's dot.
   - Roguelite academy goal → the goals block, under the board's goals.
   The week-start motion, the resource strip and the Card Week hand tray stay; they are not chips.
2. **A waiting decision changes PLAY WEEK.** While any decision is pending, the advance button turns red (`--alert`) and reads `ANSWER 1 FIRST ▸` (or `ANSWER 2 FIRST ▸`), with the first decision's title as its sub-line. Tapping it opens the decisions popup (`openDecisions`) directly, skipping today's "A decision is waiting" dialog. Decisions keep their defaults: the popup gets a plain "Play with the defaults" button that advances the week, and after the last answer its `then` button reads "Play week ▸". The other labels keep priority over this one: RESUME MATCH, CHOOSE LEAGUE and CONTEST. The closing-events reminder still runs first.
3. **The board's goals sit where you'd look for them.** A "The board wants" block lists every objective with its state (On track / At risk / Off track) and opens to the detail line, at two places: the top of SEASON ▸ Ladder, and CLUB ▸ Staff & Board. The Staff & Board tile's status line names the worst goal ("Top 4 · at risk", in yellow when at risk or off track) instead of board patience. Card Week strikes and patience show in the same block.
4. **One door per thing, plus shortcuts.** Each screen has one home in the dock. Existing shortcuts stay, but go to that home: a player's Gear row opens TRAINING ▸ Kit bag, a Build facility's "Open Drills" opens TRAINING ▸ Drills, the money slot opens CLUB ▸ Finance, a mission in News opens SEASON ▸ Events. `nav.open(id)` keeps working for every screen id so HUD links, the tutorial and `ui:openScreen` do not change.
5. **Every mode gets the same dock.** In Card Week and in careers without the club loop (`clubLoopOn` false), TRAINING holds only the focus chips and an empty-state line, CLUB hides Sponsors and Supporters (as today), and the Card Week tray shows on the grounds and on SQUAD (today: Club and Squad). Roguelite keeps its opening flow on CHOOSE LEAGUE.
6. **Copy.** Paths in game text change with the move: "Office ▸ Sponsors" becomes "Club ▸ Sponsors", "Squad ▸ ⋯ ▸ Missions" becomes "Season ▸ Events", and so on. Check the Guide (`src/ui/guide/pages.ts`), the tutorial (`src/ui/tutorial.ts`, `TUTORIAL_END_TEXT`), News lines, Build copy and the Developer settings wording ("Open every Office screen").

## Build order

Three PRs, one per issue, in order. Each keeps every route working and leaves the game shippable.

**[#1377](https://github.com/ch-leon/nrl-sim/issues/1377) · Dock tabs and their segments.**
- Register SQUAD, TRAINING, MATCHDAY, SEASON in that order, plus CLUB as the tile sheet that replaces OFFICE. Drop the CLUB home button and the BUILD and LEAGUE tabs.
- Add the segmented header to each tab's sheet, using the Squad / Recruit control (`squadTabs`) as the pattern, and `holds` so the right tab is marked for every screen id.
- Remove the ⋯ tray and the Training button from Squad and Lineup.
- In CLUB, Build becomes the first tile and Contracts joins it. Guide, Settings and Save & quit move to ⚙ in the top bar. News stays as a CLUB tile until [#1379](https://github.com/ch-leon/nrl-sim/issues/1379).
- Analytics: `DOCK_TABS` becomes `squad, training, matchday, season, club`, and `dockTab()` maps screen ids to them.
- Update the tests and e2e helpers that find tabs and tiles by selector (`[data-nav-home]`, `[data-nav-more]`, `[data-squad-more]`, `.nrl-squad-more-tray`, `[data-squad-training]`, `common.mjs` `squadMenu` and `SHEET_EXIT`), the Guide and tutorial copy, and `docs/specs/ui-broadcast-quiet.md` (Dock, 3d, 3i).
- Done when: every screen that opened from the old dock opens from the new one; the tutorial reaches its end; no test or e2e script finds a tab or tile by an old selector; `check`, the webkit shards and QA are green.

**[#1378](https://github.com/ch-leon/nrl-sim/issues/1378) · Clear grounds and the inbox.**
- Remove `.nrl-hub-chips` and move each chip as in rule 1: Events into SEASON ▸ Events as a segment (not a modal), finals onto Fixtures, the dots on SEASON.
- Add the ✉ inbox (News with "Needs you" on top) and retire the News tile.
- Add the PLAY WEEK decision state (rule 2).
- Update the e2e scripts that tap `[data-decisions-chip]`, `[data-open-events]`, `[data-home-events]`, `[data-home-finals]` and `[data-academy-progress]`, and `ui-broadcast-quiet.md` 3a and `ui-supercooked.md` 20-club-home.
- Done when: the grounds show no chip in any mode; with a decision pending, PLAY WEEK is red, reads ANSWER n FIRST and opens the decision in one tap, and "Play with the defaults" still advances; events, missions, contests and finals are all reachable from SEASON; checks green.

**[#1379](https://github.com/ch-leon/nrl-sim/issues/1379) · Board goals block.**
- Add the "The board wants" block on SEASON ▸ Ladder and CLUB ▸ Staff & Board (rule 3), with Card Week strikes and the Roguelite academy goal in it.
- Change the Staff & Board tile's status line.
- Done when: every objective shown by today's board chip shows in both places with the same state, the tile names the worst one, and checks are green.

Each PR updates `docs/hub/features.md` under **Recently added**, adds a line to this spec's delivery table, and puts landscape screenshots of the changed screens in the PR description (not in a commit).

## Delivery

| Issue | What | PR | State |
|---|---|---|---|
| [#1377](https://github.com/ch-leon/nrl-sim/issues/1377) | Dock tabs and segments | | Not started |
| [#1378](https://github.com/ch-leon/nrl-sim/issues/1378) | Clear grounds and the inbox | | Not started |
| [#1379](https://github.com/ch-leon/nrl-sim/issues/1379) | Board goals block | | Not started |

## Open questions

None blocking. Two calls made without asking Leon, easy to change after a play-test:

- Contracts is a CLUB tile. In the prototype it was only a "Contract ending" filter on SQUAD ▸ Players; the filter should come too, but the full Contracts screen needs a home.
- The red PLAY WEEK reads ANSWER 1 FIRST even though decisions have defaults, because "first" is what made Leon notice it. The popup's "Play with the defaults" keeps the old choice.
