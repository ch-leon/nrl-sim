# Full time: the ladder moves

Status: built in PR #1196. The build reads "before" from the interval-start career (`leagueIntervalStart`) and the rows from `competitionLadder`, not `ladderPosition`/`sortLadder` as first planned below. Decided by Leon, Dec 2026. Design canvas: "Big Coach — Cards", page "Motion · standard", artboard S10. That's a private claude.ai page, so agents use the HTML copy named under Motion reference.

**Before you start:** read `AGENTS.md`, `CLAUDE.md` and `docs/hub/`. Branch from the latest `main`.

**Motion reference:** `docs/design/cards/67-motion-full-time-ladder.html`. Open it in a browser (844×390 landscape phone frame, loops every 7 s). Use the reference for timing and order within the ladder animation. The game gives the score a three-second lead-in before starting that sequence. The markup, class names and the line under the score are mock-up only.

### Why
After a League match, the only sign that the ladder moved is a small chip on the full-time card. This change lets the player watch their club climb, or slip, after reading the score, on the card they're already looking at. There's no new screen and no extra tap.

### Where it happens
- On today's full-time card: `showFullTime` in `src/ui/screens/matchReport.ts`.
- The card already does most of what's needed. It reads `ladderPosition(state, PLAYER_ID)` when it opens, waits for `week:advanced` (the rest of the round is played after the whistle), then prepends the "▲ Ladder 5th → 3rd" chip (`ladderMove`, `ladderPill`).
- It does this only for regular-season League matches (`r.regularLeagueMatch`, or round 1 to `SEASON_ROUNDS`). Keep exactly that condition.

### Changes

**1. Snapshot the standings**
- At the same point the card reads `before`, also keep the sorted ladder rows: club, played, points and position, from `sortLadder` in `src/systems/fixtures.ts` (the same data the League tab's `buildLadder` shows).
- On `week:advanced`, take the sorted ladder again.
- No save changes: it's all held in memory while the card is up.

**2. Ladder panel**
- Give players three seconds to read the full-time score. Once that time has passed and `week:advanced` has settled the round, a small ladder panel slides in beside the full-time card (300 ms, ease-out). If Report is open when the ladder is due, start the reveal when the player returns to full time.
- Landscape: the card and the panel sit side by side, and the card gives up width to make room. On a narrow or portrait screen where they don't fit, skip the panel and keep today's chip only.
- **Heading:** "Ladder · after R8", which swaps to "Ladder · after R9" as the rows move.
- **Rows:** a window of 6 rows around your club, covering both its old and new places. Columns: position, club (short name, the club's last word, as the report already uses), P, Pts, move tag. Your row is starred and highlighted as on the League tab.
- **Finals line:** the dashed line under the last finals place, as on the League tab ("Top {n} play finals").

**3. The move**
- **Your row:** it lifts (120 ms, scale about 1.03 with a shadow), then slides to its new place (500 ms, `cubic-bezier(.23,1,.32,1)`) and settles.
- **Clubs it passed:** they shuffle the other way, 100 ms behind.
- **Numbers:** position, P and Pts swap to the new values as the rows move.
- **Tags:** ▲n (green) or ▼n (amber) pop beside each club that moved (200 ms, overshoot). Clubs that held get no tag.
- **Crossing the finals line:**
  - Moving into the finals places: the line glows green once (about 500 ms) and an "In the top {n}" pill pops (200 ms, overshoot).
  - Dropping out of them: the line glows amber and an "Out of the top {n}" pill shows. Keep this plain; losing isn't an error.
- **Holding your place:** no slide. Your row pulses once and the existing "Ladder: still 5th" chip is used.
- **The card chip:** after the move, today's ladder chip pops onto the card (200 ms, overshoot) instead of just appearing.
- The panel stays up until the card closes. Report, Back to club ▸ and Pick cards ▸ work as today, at any moment.
- **Reduced motion:** no travel. Rows and numbers swap to their new places and the panel fades. Use `animateCardUi`'s reduced-motion fallback in `src/ui/cardMotion.ts`.
- Reuse `src/ui/cardMotion.ts` helpers and put any new timings next to `CARD_MOTION` in `src/ui/tokens.ts`.

**4. Order with the week start**
- If the week-start pay-in from `docs/specs/week-start.md` has shipped, it plays after Back to club ▸, on the grounds. This change must not trigger it early.

### Out of scope
- League tab movement tags.
- Finals and cup matches. They don't move the regular ladder; keep today's behaviour.
- Any change to match RNG, results or the save format.

### Docs
- Update `docs/hub/features.md` "Recently added" (`AGENTS.md`).

### Done when
- [ ] After a regular-season League match in landscape, the ladder panel slides in beside the full-time card after the three-second score lead-in and the round has finished, and your row moves from its old place to its new one as in the reference file.
- [ ] Clubs that moved show ▲/▼ tags, and crossing the finals line glows the line and shows the in/out pill.
- [ ] Holding your place shows no slide, and the "still 5th" chip still works.
- [ ] Finals and cup matches show no panel, as today.
- [ ] A narrow or portrait screen shows the chip only.
- [ ] Report, Back to club ▸ and Pick cards ▸ work at every moment of the animation.
- [ ] Reduced motion shows the end state with fades only.
- [ ] `npx tsc --noEmit`, `npx vitest run` and `npm run build` pass, and the PR includes a short screen recording of full time after a win at 844×390.
