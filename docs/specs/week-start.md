# Week start: resource strip, club pay-in motion and points badge

Replaces the week summary in standard careers. Status: ready to build. Decided by Leon, Dec 2026. Design canvas: "Big Coach — Cards", page "Motion · standard", artboards S3 and S7 (a private claude.ai page; agents open the HTML copy named under Motion reference).

**Before you start:** read `AGENTS.md`, `CLAUDE.md` and `docs/hub/`. Branch from the latest `main`: this spec names files that only exist there (`src/ui/cardMotion.ts`, `CARD_MOTION`, the club loop).

**Motion reference:** `docs/design/cards/66-motion-week-start.html`. Open it in a browser (844×390 landscape phone frame, loops every 7 s). Treat the order of events as the spec. The markup and class names are mock-up only. The phone timings in `WEEK_START_MOTION` (`src/ui/tokens.ts`) replace the reference's timings: see *Pacing on the phone* below.

### Why
The week summary modal is a wall of text that players dismiss. This change shows the week's payoff on the grounds instead: every building's earnings fly into one resource strip, cash counts up there too, and a small pop-up sums up the week.

### Scope
- Standard League careers only, meaning careers where the club loop is on (`clubLoopOn`: `leagueCareer && !cardWeek`).
- Card Week careers keep today's week summary.
- The resource strip shows in every career. Card Week careers show only its Cash slot.

### Changes

**1. Currency display names (display only)**
- `src/systems/drills.ts` `CURRENCY_LABEL` becomes:
  - `electrolytes: 'Protein'`
  - `smarts: 'Electrolytes'`
  - `snags: 'Snags'`
- Keep the internal keys (`ClubCurrency` in `src/data/facility.ts`) and the save fields as they are. There's no save version change. Add a comment next to `CURRENCY_LABEL` saying the keys are legacy.
- Replace hard-coded "Electrolytes" and "Smarts" strings in UI copy. Known places are `src/ui/screens/squad.ts` and `src/ui/clubLoop.ts`. Also check `drills`, `supporters`, `sponsors`, `missions`, `build` and anything else that turns up.
- Role lines for tooltips and help:
  - Protein: "Physical training and development."
  - Electrolytes: "Skill sessions, preparation and scouting."
  - Snags: "Community activities, supporters and sponsor catch-ups."
- Icons in `src/ui/clubLoop.ts` (`ICON_GRID`/`ICON_FILL`):
  - Key `electrolytes` (Protein) gets a new protein-tub icon: brown lid, white body, red band. The 8×10 grid is in the reference file as `.cur-pr`.
  - Key `smarts` (Electrolytes) takes today's drink-bottle icon.
  - The Smarts lightbulb is retired.
  - Add a coin icon for cash (`.cur-cash` in the reference).

**2. Resource strip**
- Top left of the screen, always visible over the grounds. Sheets open below it, not over it.
- Slots in order: Cash, Protein, Electrolytes, Snags. Each slot is an icon plus a number.
- Move cash out of the dock status box (`src/ui/hud.ts` `createHud`, `.nrl-dock-statusbox`). The dock keeps the week line.
- Move `data-hud="money"` and the existing `nrl-flash-up`/`nrl-flash-down` flash onto the Cash slot, so tests keep finding it.
- Every balance change counts to its new value (about 450 ms) instead of jumping.

**3. Week start motion** (standard careers, after the week settles)
- When it plays: use the same gate as `summaryCanShow`, so it plays when the grounds are visible and nothing is open.
- "Week N" chip drops in at the top (220 ms).
- **Buildings:** each producing building bumps and pops its icons with "+n" above it. Each building gets 220 ms before the next one starts. The icons arc to their slot in the strip (620 ms, `cubic-bezier(.2,.8,.2,1)`). The slot counts up as they land and glows once.
- **Income with no building** (supporter Snags, sponsor perks, Nan's Scarf): show "+n" on the slot itself.
- **Net cash** for the week counts in the Cash slot. It waits until the resource counts have landed. If it's positive, coins fly in from the Sponsor Board, or from the grounds centre if there's no board. If it's negative, coins leave the slot and it flashes orange.
- **Players who gained a level this week:** a mini player card rises from the Training Paddock (or the grounds centre), stamps "LV n" (230 ms, overshoot) and stays readable, then flies into the Squad tab (490 ms).
- **Pop-up** (above the dock, centre), with these lines:
  - "Week N"
  - "+$X net" (or "−$X net")
  - "The club made 6 Protein, 4 Electrolytes and 3 Snags." Leave out zero parts.
  - "Moana and Ashby levelled up: 2 points to spend ▸". For three or more names, use "3 players levelled up: 3 points to spend ▸".
  - Tapping the last line opens the first player with points on the existing spend view (`[data-spend-open]` in `src/ui/screens/player.ts`).
  - The pop-up goes by itself after about 4 s, or on a tap.
- Nothing blocks input. A tap anywhere jumps to the end state.
- Reduced motion: no flights; numbers swap and the pop-up fades (follow `animateCardUi`'s reduced-motion fallback).
- Reuse `src/ui/cardMotion.ts` (`animateCardUi`, the `.nrl-card-motion-layer` overlay) and add the new timings next to `CARD_MOTION` in `src/ui/tokens.ts`.

**Pacing on the phone** (revised 11 Dec 2026, [Week Start payouts PR](https://github.com/ch-leon/nrl-sim/pull/1198))
- Status: built. The reference loop's beats ran together at 844×390, so each beat now gets its own time: resources, then cash, then any level-ups, then the receipt.
- Club toasts raised from settlement wait until the receipt closes. The club update panels and the update prompt stay hidden while the payout and receipt show. The dock and resource strip stay usable, and a sheet opened before the receipt still shows its own feedback.
- Small Safari viewport changes (the toolbar showing or hiding) leave the motion playing. Rotation or a large resize settles it to the end state and keeps the receipt.
- Card Week careers are unchanged: they keep their week summary and notices.
- Evidence: the WebKit Week Start check covers the order of beats, the receipt staying past the old timeout, and the held notices returning after it closes (`scripts/e2e-webkit/screens/weekStart.mjs`).

**4. Data the motion needs**
- `payClubLoopSlot` is pure and nothing announces what it paid. From `finishLeagueInterval` (`src/core/time.ts`), after `setState`, emit a new bus event, e.g. `clubLoop:paid`, with:
  - per-facility amounts (from `weeklyProduction`)
  - the other sources
  - totals per currency
- Net money and who levelled up: reuse the before/after calculations in `src/ui/weekSummary.ts`.

**5. Week summary**
- In club-loop careers, `initWeekSummary` no longer opens the summary.
- The Board, Injuries & bans and money In/Out lines are dropped on purpose, with no replacement.
- Card Week careers are unchanged.
- Update `tests/ui/weekSummary.test.ts`.

**6. Level-up points: spend them yourself by default**
- Treat `settings.spendPointsMyself` unset as `true`. Auto-assign by training focus stays available as a setting.
- No save migration. Existing saves can pick up the new default.
- The orange badge fits inside the Squad dock tab and counts players who can spend a point now. The red dot flags expiring contracts.
- Pitch, Cards and List mark players with points to spend. **Stat points** opens Spend points, below. When a player spends their last point, the roster and dock update immediately.

**7. Spend points: the whole squad on one screen**

Decided on 24 December 2026, after play-testing: spending a point took four taps a player (pick him, Spend, +, back). Of three options (this screen, a next-player button, auto-spend only), this one was chosen. For nine points across eight players it takes 11 taps instead of 35.

- **Stat points** in Squad and Lineup, and the points link on the week-start receipt, open Spend points. ◂ goes back to Lineup when it was opened there, otherwise to Squad.
- Every player who can spend a point has a row with his four shown stats. One tap puts one point into that stat. A stat at its ceiling reads **Max** and is shut.
- A row holds its place once its points are spent, until the screen closes, so the next tap can't land on a different player. The list stays scrolled where it was after a tap, Undo or Auto-spend rest.
- **Undo** takes back spends made on this screen, newest first. It refuses if anything else has changed that player since. Leaving the screen clears it.
- **Auto-spend rest** spends every point left by the training focus. One Undo takes it all back. This is the [spend by focus button](../project/records/decision-log/manual-stat-point-spending-with-a-spend-by-focus-button.md) agreed on 10 November.
- A spend that would cut a mini mission's promised bonus asks first, as it does on the player page. The question covers the header, so the rows stay put, and a double tap can't answer it or spend another player's point.
- Tapping a player's name opens his page. Spending there still works.
- Code: `src/ui/screens/spendPoints.ts`; `spendSquadByFocus` and `undoSquadSpend` in `src/systems/training.ts`. No save change.

### Out of scope
- The spend-a-point animation on the player page.
- Other motion moments.
- Card Week's summary.
- Any change to match RNG or the save format.

### Docs
- Update `docs/hub/features.md` "Recently added" (AGENTS.md).

### Done when
- [ ] A standard League career shows the strip top left, and the dock no longer shows cash.
- [ ] Protein, Electrolytes and Snags appear everywhere with the new names and icons. No "Smarts" is left in UI copy, and old saves load with the same balances.
- [ ] Advancing a week in a standard career plays the week-start sequence as in the reference file, and no week summary modal opens.
- [ ] A Card Week career still gets its week summary, unchanged.
- [ ] A player who levels up banks their point. From Squad, open **Stat points** and tap one of the player's stats. The row and dock badge reflect the change.
- [ ] Reduced motion shows the end state with fades only.
- [ ] The repo's checks pass as `AGENTS.md` describes, and the PR includes a short screen recording of a week advancing at 844×390.

## Finals and the season handoff

Decision dated 10 December 2026. Each scheduled club fixture opens a match from Play Week. Skip becomes available inside the match. This replaces the club's multi-week menu so the coach sees which match is being settled.

After the last regular round settles, first place gets a celebration and a Minor Premiership Shield in History. Standard League awards Gold Laces once per career, in the same save as the ladder result. When worn in by a fit player at the club, they earn one Snag each week. Card Week earns the Shield.

Full time names the finals round and says whether the club advances, is eliminated or wins the premiership. The grounds payout names that final and keeps the weekly payout motion. A first-place finish and a premiership are both shown when earned, alongside season stats. The Season 2 button opens next year's league choice, including any earned invitation. [Weekly payout reference](https://github.com/ch-leon/nrl-sim/pull/1190)
