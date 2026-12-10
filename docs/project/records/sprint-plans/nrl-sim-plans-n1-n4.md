# NRL SIM plans (N1-N4)

[Project library](../../README.md) · [Sprint plans](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

Repo: [github.com/ch-leon/nrl-sim](http://github.com/ch-leon/nrl-sim) · Play: [https://ch-leon.github.io/nrl-sim/](https://ch-leon.github.io/nrl-sim/) · Lab: [https://ch-leon.github.io/nrl-sim/#lab](https://ch-leon.github.io/nrl-sim/#lab)

Progress logs (written by the sessions): <code>docs/status/2026-10-sprint.md</code> (match) and <code>docs/status/2026-10-club.md</code> (club).

## N1 - Merge the stack, BAK-207 Phase 2 and Phase 3 balance · RUNNING

Started Mon 19 Oct as cloud session "NRL SIM - merge stack + BAK-207 Phase 2/3 (autonomous)". It reports to the planning session.

1. Land the stacked drafts #110, #112, #111, #113, #114, #115 (squash, rebased onto main, CI green).
2. Phase 2 (#86) per BAK-207 section 5.1: 2b interchanges · 2c conversions, field goals, <b>bonus-zone tries (5 pts, Leon approved)</b> · 2d touch, dead ball, drop-outs, 40/20 · 2e penalties, six-again · 2f weather, injuries, losing the ball · 2g live matches behind a setting.
3. Phase 3 balance (#87) against BAK-208 section 7, plus #72 grubber rate and headless speed.
4. If time remains: refinement pass on A-D; Phase 4 switch-over (#88) as a <b>draft only</b>; coach-calls spec (#73) as a draft.

Standing rule from Leon: merge to main when CI is green and the session's own checks pass. Phase 4 is never merged without Leon.

### N1 resume prompt (if the session dies or a fresh one is needed)

```txt
You are continuing autonomous work on ch-leon/nrl-sim while Leon is travelling and unavailable. Read docs/status/2026-10-sprint.md first, then `gh api repos/ch-leon/nrl-sim/pulls?state=open` (GraphQL is blocked; use REST and the /ccr/ routes for ready_for_review and auto-merge) to see where the last session stopped. Continue the plan in that file: finish any open PR, then the next item of BAK-207 Phase 2 (2b to 2g per docs/specs/BAK-207-live-match-sim.md section 5.1), then Phase 3 balance (#87, targets in BAK-208 section 7), then the refinement pass, then Phase 4 (#88) as a DRAFT ONLY.
Standing authorisation: merge to main when CI is green and your own checks pass (tsc, vitest, build, harness numbers in the PR body, Playwright screenshots of the lab at 844x390 that you have looked at yourself, committed under docs/screenshots/<PR>/). Bonus-zone tries are in. Never merge Phase 4 or anything that deletes the old engine. Chromium is at /opt/pw-browsers (never run `playwright install`). When something is Leon's call, choose the conservative option, write "Assumed (needs Leon)" in the PR and the status file, and keep going. Update docs/status/2026-10-sprint.md with every PR. Never put model identifiers in commits or PRs.
```

## N2 - Living league, club side only (can run alongside N1)

Only touches the club loop, not the match engine, so it shouldn't conflict with N1. Start it when there is spare usage.

```txt
You are working AUTONOMOUSLY on ch-leon/nrl-sim for ~2 days while Leon (the owner) is travelling and can't answer questions or play-test. Another session is rebuilding the MATCH (BAK-207 Phase 2/3: the live sim, src/world/, the lab, docs/specs/BAK-207/208). Do NOT touch match/sim/lab code or those specs; your scope is the club/league side only. Pull main often and rebase before each PR, since the other session merges frequently.

Work these GitHub issues in order, one PR each, reading each issue fully first (they have detailed goals):
1. #75 Random events deck: sponsor offers, player demands, media moments (data-driven cards, seeded, cooldowns, choices with effects, shown in the news inbox).
2. #78 Demolish and move facilities on the grounds (reuse the placement ghost and construction animation).
3. #74 Rival squads that sign from the shared free-agent pool (persistent rival Player squads, save migration, strength derived from squad; keep the match API unchanged: if the match needs rival rosters, keep feeding it through the existing team-sheet function).
4. #79 Cosmetic kits: patterns and alternate strips, behind a flag.
Each change to GameState must bump SAVE_VERSION with a migration and a migration test.

Standing authorisation from Leon: merge to main (squash, "Title (#N)") once CI is green and your own verification passes. Main deploys to GitHub Pages for Leon's phone play-testing, so keep it working.
Verification: `npx tsc --noEmit`, `npx vitest run`, `npm run build`; unit tests for every system (seeded determinism); drive the real app with Playwright (Chromium at /opt/pw-browsers, never run `playwright install`; use executablePath '/opt/pw-browsers/chromium' if versions differ) at a landscape phone viewport 844x390 and desktop; screenshot each new screen and flow, look at the PNGs yourself, commit them under docs/screenshots/<PR>/ and embed them in the PR body.
When something is Leon's call, choose the simplest reasonable option, mark it "Assumed (needs Leon)" in the PR body, and continue. Log each PR in docs/status/2026-10-club.md. GraphQL is blocked: use REST and the /ccr/ routes (ready_for_review, auto_merge). Never put model identifiers in commits or PRs.
```

## N3 - Agency and match-day screens (start only after N1 has merged 2a-2g)

```txt
You are working AUTONOMOUSLY on ch-leon/nrl-sim while Leon is travelling. Read docs/status/2026-10-sprint.md and confirm BAK-207 Phase 2 (2a-2g) has merged; if not, stop and say so. Then, one PR each, in order:
1. #69 Lineup screen: pick nine starters and the bench with positional fit, using the team sheet the live sim consumes after Phase 2 (including the 2b rotation policy Off/Standard/Heavy). Save migration.
2. #71 Sin-bins and professional fouls, in the LIVE sim (penalties exist after 2e). Target a 4-6 point swing; prove it with the balance harness.
3. Mid-match coach calls (#73 + BAK-208 section 11): if a merged spec exists, implement it; otherwise write the spec first (docs/specs), mark every design choice "Assumed (needs Leon)", and implement the smallest version (one call per set from a chip bar: Hit-up, Shift left/right, Kick early, Chip & chase, Rush/Hold) behind a setting, defaulting off.
Same standing rules as the main sprint: merge when CI is green and your checks pass (tsc, vitest, build, harness numbers, Playwright screenshots at 844x390 that you have reviewed yourself, committed under docs/screenshots/<PR>/). Chromium at /opt/pw-browsers, never `playwright install`. Log in docs/status/2026-10-sprint.md. GraphQL blocked: use REST and the /ccr/ routes. No model identifiers in commits or PRs.
```

## N4 - Later / needs Leon

- Phase 4 switch-over (#88): merge only after Leon play-tests the live sim on his phone.
- #89 Capacitor app-store builds: after #88. Android APK/AAB can be built in CI; iOS needs Leon's Mac and signing.
