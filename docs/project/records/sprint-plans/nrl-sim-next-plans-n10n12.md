# NRL SIM next plans (N10–N12)

[Project library](../../README.md) · [Sprint plans](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

> Mirrored from [docs/plans/N10-N12.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/plans/N10-N12.md) in ch-leon/nrl-sim, merged via [PR #214](https://github.com/ch-leon/nrl-sim/pull/214) on Tue 20 Oct 2026, about 12:40 PM Brisbane. The repo copy is the source of truth.

Written 20 Oct 2026 (<code>main</code> at <code>c9aa079</code>, PR #207; #209–#212 open) while Leon is travelling

and unavailable until about Thu 22 Oct. These follow the N5–N9 plans

(<code>docs/plans/2026-10-next-plans.md</code>): N5 (league parity), N6 (economy) and N7 (phone surface)

have merged, N8 (the QA loop and the checker) keeps running until Leon is back, and N9 (the

whole league on one engine) is mid-way, with N9.1 merged (#205) and N9.2 open (#212). Three plans, each one autonomous coding session: an ID, a one-line scope, goals, what it may and may not touch, phased work items (one

PR each), acceptance criteria, tests, and a copy-paste session prompt carrying the standing

rules. Every design choice taken without Leon is marked <b>Assumed (needs Leon)</b>.

## Where things stand

- <b>The live sim is the game.</b> BAK-207 Phase 2 (2e–2g, #134–#136), coach calls (#157–#159,


  #170), the lineup screen (#186), sin bins (#191) and Phase 3 balance all landed on 19 Oct,




  and the Phase 4 switch-over (#162) merged that evening on Leon's go-ahead after a checker




  review: the classic engine, staging and playback are gone; every match the player plays or




  fast-forwards is <code>runMatch</code>. Saves are at <b>v12</b> (<code>lineup</code>, <code>finance</code>, <code>potmTally</code>,




  <code>SeasonRecord.review</code>); #212 takes them to v13.


- <b>N5–N7 shipped in full and N8 keeps running</b> (logs: <code>docs/status/2026-10-league.md</code>,


  <code>-economy.md</code>, <code>-ux.md</code>, <code>-qa.md</code>). The player now starts level with the league, rivals develop in-season, stars cost




  a real fee, every building has upkeep, wages climb with quality, gates have a roof, Finance




  shows a season P&L, there is a build label and an update bar, a next-match card, a player




  page, a Guide with "How Nines works", a season review, and a QA loop with a nightly




  workflow, a save corpus, a phone performance budget and, since #207, a WebKit (iPhone) job.


- <b>N9 so far:</b> #205 made a headless match about 300 ms (the \< 100 ms target is deferred as


  Assumed: it needs a coarser sim step); #212 (open) plays rival rounds on the live sim behind




  a setting, in a Web Worker, and moves the cheap rival sim onto the live scale. N9.3–N9.7




  (sprint follow-ups, golden point, the match report, AI coach calls, the #85/#94/#99




  close-out) remain with that session.


- <b>Open QA issues:</b> #154 <code>[match]</code> (the match hand-off paints the textures inside the tap,


  3.8 s on a throttled phone), #203 (player page under the nav; fix open as #209), #208




  (tutorial copy cut off on landscape iPhones; fix open as #210).


- <b>Needs Leon, off-limits here as before:</b> app-store builds (#89); the Nines kick-off rule;


  a coarser sim step for headless speed; whether to slow training.


### What the logs ask for next

The three plans below are built from the "What I would do next" and "Needs Leon" sections of

the five logs, the open issues, and two gaps found reading the code:

| Source | Ask | Plan |
| --- | --- | --- |
| Sprint log "Next", #162 checker review, QA "After the switch-over" | A run to the finals freezes the page 35–40 s; a fast-forwarded week 1.5–2.2 s and Skip 3.7–4.4 s on a throttled phone; yield between weeks, chunk Skip | <b>N10</b> |
| #154, QA finding 6 | The hand-off paints the match textures inside the tap (2–4 s); boot paints every grounds texture before the first frame (6 s) | <b>N10</b> |
| QA perf budget | Thresholds exist as suggestions only; nothing fails on a regression | <b>N10</b> |
| Code: <code>src/match/league/sheets.ts</code> | The player's sheet carries <b>no tactics</b>: his side plays the default Balanced / Slide while rivals get a style hashed from their id. BAK-208 §5's presets (Leon: "tactics as named presets") have a lab picker and harness support but no game UI; coach-calls §1 says presets are "changed at the breaks" and nothing lets the player do that | <b>N11</b> |
| Tuning §15 (2c) | The kicker is always slot 5; the player cannot choose his goal-kicker | <b>N11</b> |
| League log "Needs Leon" | The player's only development lever is which facility to build | <b>N11</b> |
| QA #204 observation; league and economy logs' "next" | Phase 4 moved the margins (a managed club 16–19 points up now wins 15–19 of 24, not 21–22): re-baseline the matrix soak and restate the N5/N6 targets | <b>N12</b> |
| Code: <code>matchday.scaleSheet</code> v <code>rating.spread</code> | Difficulty scales rival aggregates ×1.1 / ×0.92 <b>before</b> the spread moves both sides toward the average keeping a fifth of the gap, so Hard's match edge plays as about a fiftieth | <b>N12</b> |
| Economy log "Needs Leon" | A flat club overhead so an idle club keeps sinking; the Sponsor Board pays back in four weeks; Easy banks \$150k a season; the "Unsettled at a rival" card still quotes four weeks' wages; ledger and ARCHITECTURE nits | <b>N12</b> |
| QA finding 10 (#211) | In debt, every multi-week advance stops after one week on <code>bankruptcy:warning</code> | <b>N12</b> |

## How the plans fit together

| ID | Scope (one line) | Code | Runs | Value to phone play-testing |
| --- | --- | --- | --- | --- |
| <b>N10</b> | Nothing freezes: the multi-week advance yields and shows progress, the fast-forwarded match and Skip run off the main thread, the hand-off and boot stop painting inside a tap, and the perf budget becomes a gate | <code>core/advance.ts</code>, <code>core/time.ts</code>, <code>ui/hud.ts</code>, <code>systems/matchday.ts</code>, the Worker from #212, <code>scenes/MatchScene.ts</code>, <code>scenes/BootScene.ts</code>, art caching, <code>scripts/e2e-perf.mjs</code>, <code>qa.yml</code> | after N9 (shares the Worker with #212 and the scene with N9.5) | highest: every long tap on the phone today is a frozen page |
| <b>N11</b> | The coach's levers: attack and defence presets on the Lineup screen, changed at half-time and after a try; rival styles derived from their squads and shown; a goal-kicker and captain; a training focus; the Guide and tutorial cover them | <code>systems/lineup.ts</code>, <code>ui/screens/lineup.ts</code>, <code>match/league/sheets.ts</code>, <code>presets.ts</code> (rival styles only), <code>live.ts</code> / <code>match.ts</code> (a tactics input), the overlay and view (half-time card), <code>systems/training.ts</code>, <code>core/state.ts</code>  • <code>save.ts</code>, Guide | after N9 (touches the match screen and the recorder) | high: the plan the sim already understands becomes the player's |
| <b>N12</b> | A season worth managing on the live sim: re-baseline, difficulty through the spread, a club overhead, no more cheap stars, debt that stops the advance once, Finance and docs nits | <code>systems/economy.ts</code>, <code>freeagency.ts</code>, <code>events.ts</code>, <code>data/facility.ts</code>, <code>core/advanceRules.ts</code>, <code>ui/screens/finance.ts</code>, <code>ui/hud.ts</code>, <code>config.ts</code>, <code>qa/soak.ts</code>, one measured change at the spread | now, in parallel with N9's remainder (club side; one small match-side change coordinated through the sprint log) | high: money and difficulty mean what the screens say |

Start order by value: <b>N12 now</b> (it is club-side and can run while N9 finishes), N10 as

soon as N9.2 (#212) has merged<b> (it generalises that PR's Worker), </b>N11 after N9.5 (the

match report) so two sessions are not in the overlay at once. N10 and N11 may overlap: N10's

scene work is <code>create()</code> and the art caches, N11's is the half-time card in the overlay and a

sim input; rebase often and say in the status files which files you have open.

## Standing rules (in every prompt below)

1. <b>Merge to </b><b><code>main</code></b><b> yourself (squash)</b> when CI is green, your own checks pass and the


   checker has approved: <code>npx tsc --noEmit</code>, <code>npx vitest run</code>, <code>npm run build</code>, and Playwright




   screenshots at <b>844×390</b> and <b>1280×800</b> that you have looked at yourself, committed




   under <code>docs/screenshots/<PR>/</code>. Chromium is at <code>/opt/pw-browsers/chromium</code> (use




   <code>playwright-core</code> the way <code>scripts/e2e-season.mjs</code> does); <b>never run </b><b><code>playwright install</code></b>




   in this container (CI's <code>webkit</code> job fetches WebKit itself).


2. <b>Checker review before merging</b> (Leon, 19 Oct: N8 is the checker for every new open


   sprint PR). Ask N8 in a PR comment; the review is a comment starting "Checker review:" that




   ends "Checker: approved" or a numbered list of must-fix items; fix, ask again. If no N8




   session answers within an hour, run a separate reviewer subagent on the diff (as #209 did)




   and paste its verdict into the PR; never review your own PR alone.


3. <b>Every </b><b><code>GameState</code></b><b> change bumps </b><b><code>SAVE_VERSION</code></b> (<code>src/core/state.ts</code>) with one step in


   <code>MIGRATIONS</code> (<code>src/core/save.ts</code>), a test that a save of the previous version loads with the




   defaults filled, and three new saves in the corpus (<code>tests/fixtures/saves/</code>, dumped by the




   playthrough). If <code>main</code>'s version moved under you (#212 goes to v13; N11 and N12 both bump),




   renumber on rebase; never reuse a number.


4. <b>When something is Leon's call,</b> choose the simplest reasonable option and mark it


   <b>"Assumed (needs Leon)"</b> in the PR body and in your status file. Mark anything that needs




   his go <b>"Needs Leon"</b> and leave it. No secrets, payments, accounts or Leon's devices.


5. <b>Log every PR</b> in your plan's status file, <code>docs/status/2026-10-<plan>.md</code>, in the style


   of <code>docs/status/2026-10-economy.md</code>: what merged, the numbers before and after, every




   assumption, what is next.


6. <b>GitHub by REST and the </b><b><code>/ccr/</code></b><b> routes only; GraphQL is blocked.</b> <code>gh pr create</code>,


   <code>gh pr merge</code> and <code>gh pr view</code> fail here; <code>gh api</code> works: open a PR with




   <code>POST repos/ch-leon/nrl-sim/pulls</code>, read CI with <code>GET repos/ch-leon/nrl-sim/commits/<sha>/check-runs</code>,




   merge with <code>PUT repos/ch-leon/nrl-sim/pulls/<n>/merge -f merge_method=squash</code>, open issues




   with <code>POST repos/ch-leon/nrl-sim/issues</code>, comment with <code>POST repos/ch-leon/nrl-sim/issues/<n>/comments</code>.


7. <b>Pull </b><b><code>main</code></b><b> and rebase often:</b> several sessions merge daily. Rebase before opening a PR


   and again before merging.


8. <b>No model identifiers</b> in commits, PR titles or bodies, code comments or docs.
9. <b>Match-sim numbers</b> belong in <code>docs/specs/BAK-208-tuning.md</code> and become harness knobs;


   never write throwaway measurement scripts for the match sim (<code>balance/README.md</code>); re-run




   the standard plan on any match-code change and link the balance-log run in the PR. The




   sim is deterministic: compare averages over many seeds, never one seed against itself.


10. <b>Do not change game code outside your plan's "may touch" list.</b> If a fix needs one,


    write it up in the status file and open an issue for the owning session instead.


## Shared off-limits and coordination

- <b>Needs Leon, nobody's:</b> #89 (Capacitor), the kick-off-after-a-try rule, a coarser sim


  step for headless speed, slowing training. Do not start them.


- <b>N9's remainder</b> (one session, <code>docs/status/2026-10-sprint.md</code>): N9.3 sprint follow-ups


  and stamina knobs, N9.4 golden point, N9.5 the match report, N9.6 AI coach calls and




  staff-unlocked calls, N9.7 the close-out of #85/#94/#99. N10 and N11 wait for it as the




  table says; N12 does not touch it.


- <b>N8 is running, not merged.</b> While it runs, <code>scripts/e2e-season.mjs</code>, <code>scripts/e2e-perf.mjs</code>,


  <code>scripts/soak.ts</code>, <code>src/qa/**</code>, <code>tests/qa/**</code>, <code>tests/fixtures/saves/</code> and




  <code>.github/workflows/qa.yml</code> are N8's, and it merges into them. A plan that needs a change




  there (N10's budget gate, N11's and N12's soak columns and managed manager) rebases on N8's




  open QA PR first, says what it changed and why in <code>docs/status/2026-10-qa.md</code>, and N8 reviews




  it as checker anyway.


- <b>Open PRs to merge or rebase on first:</b> #209 (player page in the HUD–nav band), #210


  (tutorial bubble width), #215 (the QA loop; #211 reopened), #212 (N9.2: rival rounds, the




  Worker, save v13).


- <b><code>src/main.ts</code></b> is shared: additive registrations only. <b>No new nav buttons</b> (eleven


  already; #130, #186): open new screens from existing ones.


- <b>The Guide's Nines page</b> (<code>src/ui/guide/nines.ts</code>) quotes rule numbers checked by a test


  against the rule files; any rule you change updates it in the same PR.


- <b>Status files:</b> N10 <code>docs/status/2026-10-perf.md</code>, N11 <code>docs/status/2026-10-coach.md</code>,


  N12 <code>docs/status/2026-10-season.md</code>.


---

## N10 — Nothing freezes

<b>Scope:</b> every long tap on the phone stops freezing the page: the multi-week advance yields

between weeks and shows progress, the fast-forwarded match and Skip run in a Web Worker, the

match hand-off and the boot stop painting textures inside a tap, and the phone performance

budget becomes a gate in the nightly QA run. No match changes: every seed plays exactly as

before.

<b>Goals</b> (CPU ×4 at 844×390, <code>npm run e2e:perf</code>; today's numbers from the QA log, #205 and

#212):

| Moment | Today | Goal |
| --- | --- | --- |
| "To finals" / "To season end" | 35–40 s, page frozen, no paint, no taps | Progress line and a Stop button from the first week; no main-thread block over 300 ms |
| A fast-forwarded week (main thread) | 1.5–2.2 s | Under 300 ms on the main thread (the match in the Worker) |
| Skip → full time | 3.7–4.4 s frozen | Under 300 ms of main-thread block; the whistle within about 1 s |
| Advance Week → match scene (hand-off, #154) | 2.0–3.8 s | Under 1 s, no block over 300 ms |
| Start → grounds (boot) | 6.1 s | Under 3 s to a usable first frame |
| Bundle | 501 KB gzipped | No growth beyond the Worker chunk (#212: 89 KB) |

<b>Why:</b> the switch-over made every player match a whole live match (about 300 ms headless in

Node, 1–2 s on a throttled phone), and the fast-forward, Skip and hand-off paths run it, or

paint for it, synchronously inside the tap. N8 measured it, the #162 checker put it to Leon,

the sprint log's "Next" names the fixes, #212 built the Worker.

<b>May touch:</b> <code>src/core/advance.ts</code>, <code>src/core/time.ts</code> (holds in fast-forward), <code>src/ui/hud.ts</code>

(progress and Stop), <code>src/systems/matchday.ts</code>, the Worker and job files from #212

(<code>src/systems/rivalRound.ts</code>, <code>rivalWorker.ts</code>; generalise to a <code>matchWorker</code>), a new

<code>src/match/worker/</code> if cleaner, <code>src/scenes/MatchScene.ts</code> (<code>create()</code>, texture reuse),

<code>src/scenes/BootScene.ts</code>, <code>src/scenes/GroundsScene.ts</code> (on-demand facility textures),

<code>src/art/**</code> for caching and scheduling only (no art changes), <code>src/match/view/livePlayback.ts</code>

(Skip), <code>scripts/e2e-perf.mjs</code>, <code>.github/workflows/qa.yml</code>, tests, <code>docs/ARCHITECTURE.md</code> §6

and §7, <code>docs/specs/BAK-207-live-match-sim.md</code> §3.5, <code>docs/status/2026-10-perf.md</code>.

<b>May not touch:</b> any rule or number in <code>src/match/league/**</code> or <code>src/match/core/**</code> (the

results must stay byte-identical; the Worker is a boundary, not a change), the harness and

balance plans, the overlay's layout (N9.5 / N11), <code>src/ui/guide/nines.ts</code>.

### Work items (one PR each; open an issue by REST first with the title given)

1. <b>"Perf budget as a gate"</b> (<code>perf/budget-gate</code>). <code>scripts/e2e-perf.mjs</code> gains


   <code>--budget</code> (fail when a moment exceeds its budget), a <b>longest main-thread block</b> column




   (Long Tasks via <code>PerformanceObserver</code>, plus the click handler's own time), a <code>report.json</code>,




   and runs in <code>qa.yml</code> after the playthroughs. Starting budgets are measured on <code>main</code> the




   day the work starts (the QA log's table predates #162 and #205; at #205 a week was about




   1.1 s and Skip 3.2 s under ×4) and set a little above those numbers, so the gate is green on




   day one; N8's suggested budgets (title 3 s, grounds 8 s, hand-off 5 s, a week 150 ms, bundle




   600 KB gzipped) are the floor each later item tightens toward. <b>Assumed (needs Leon):</b> the budgets; a




   failing budget fails the nightly job, not CI on PRs.


2. <b>"The multi-week advance yields between weeks"</b> (<code>perf/advance-yields</code>). <code>advanceUntil</code>


   becomes async: each week's tick stays one synchronous <code>advanceWeek()</code> (no hook can observe a




   half-run week), but the loop awaits an animation frame between weeks, so the page paints and




   takes taps. The HUD shows "Week 12 of 27…" on the Advance button, disables the other




   controls, and offers <b>Stop</b> (stops after the current week with the same toast as a rule




   stop). The stop rules (<code>advanceRules.ts</code>) and autosave are unchanged. Its only callers are




   the HUD through <code>main.ts</code> and <code>tests/core/advance.test.ts</code>; the soak and the playthrough




   reach it through <code>advanceWeek</code> and the HUD, so they need no change beyond awaiting it.




   Tests: fake timers show one frame per week and Stop between weeks; every




   <code>advanceRules</code> test unchanged; e2e: "To finals" shows the line, the page answers a tap




   mid-run. <b>Assumed:</b> one frame per week (not a fixed delay); Stop finishes the week in hand.


3. <b>"The fast-forwarded match plays in the Worker"</b> (<code>perf/match-worker</code>). Generalise #212's


   Worker into <code>matchWorker</code>: a job is <code>{ home, away, opts }</code>, the answer a <code>MatchResult</code>;




   <code>runMatch</code> is the only import. In a fast-forwarded week matchday holds the week




   (<code>ctx.hold()</code> now allowed under fast-forward inside the async advance), posts the player's




   match, and applies the result on <code>resumeWeek()</code>; the rival round (#212) shares the same




   Worker and queue. Node, tests and the soak have no Worker and play in place, as #212 does.




   Tests: the Worker's <code>MatchResult</code> equals in-place <code>runMatch</code> byte for byte on 20 seeds (the




   same check #212 made); the soak's results are unchanged; <code>e2e:perf</code>'s fast-forwarded week




   main-thread time drops under 300 ms. <b>Assumed:</b> one Worker for both; a failed Worker falls




   back in place with a console warning, never a different result.


4. <b>"Skip without a freeze"</b> (<code>perf/skip-worker</code>). Skip no longer runs the remaining ticks on


   the main thread. The match is deterministic from <code>{ seed, sheets, calls[], weather }</code>




   (coach-calls §2), so Skip posts that record to the Worker, which plays to full time and




   returns the <code>MatchResult</code>; the screen shows a short "Skipping…" beat, then the final




   whistle, score and the usual full-time flow. The resume record (step 2 of coach calls) is




   updated the same way. Tests: skipping at any tick gives the same <code>MatchResult</code> as playing




   on (golden, 20 seeds × 3 skip points); the playthrough's Skip step passes; <code>e2e:perf</code>'s Skip




   row under 300 ms of block. <b>Assumed:</b> re-simulate from the record rather than transfer the




   live state; no pop-ups during a skip (as today).


5. <b>"The hand-off paints ahead"</b> (<code>perf/handoff</code>, closes #154). The stadium, crowd and


   atmosphere layers are painted once per session and kept (as the <code>atm-*</code> textures already




   are); the two kit atlases for the next fixture (the opponent is known from the fixtures list)




   are painted during the week in idle time after <code>week:advanced</code> and cached by kit key, so




   <code>MatchScene.create()</code> finds them ready; if not (first match, a kit change), a one-frame




   "Kick-off…" beat lets the tap return before painting. Tests: the atlas cache keyed by kit




   design (a kit change repaints), the scene finds textures present, <code>e2e:perf</code> hand-off under




   1 s. <b>Assumed:</b> cache in memory only (textures are cheap to repaint on reload).


6. <b>"Boot paints what the first frame needs"</b> (<code>perf/boot-lazy</code>, QA finding 6; N8 called it


   a design change, so <b>Assumed (needs Leon)</b>). <code>BootScene</code> paints the tiles, the manager,




   decor and the facilities actually placed at their levels, then starts Grounds; the rest of




   the facility art (every <code>defId</code> at three levels) is painted on demand when first placed,




   upgraded or previewed in the Build menu, or in idle slices after the first frame. Tests: a




   facility texture requested before it is painted is painted then (no missing-texture




   frame); the playthrough's build, upgrade and kit steps pass; <code>e2e:perf</code> Start → grounds




   under 3 s.


7. <b>Status file and docs</b> ride with each PR: ARCHITECTURE §6's cost paragraph and BAK-207


   §3.5 updated; the before/after table in <code>docs/status/2026-10-perf.md</code>.


### Acceptance

- Every row of the goals table met at CPU ×4, 844×390, measured by <code>e2e:perf</code> on <code>main</code>


  after the last PR; the table in the status file.


- <b>No match changed:</b> for every item, the standard plan's results files are byte-identical


  apart from timings (as #125 and #205 checked), and the soak's per-season tables are




  unchanged seed for seed.


- The nightly QA job runs the budget and is green; a deliberate regression (a 400 ms busy


  loop in a test branch) fails it.


- Both playthroughs (844×390, 1280×800) and the WebKit job pass; the save corpus loads.

### Tests

- Unit: the async advance (frames between weeks, Stop, rules unchanged); Worker result equality


  (20 seeds); Skip golden (20 seeds × 3 points); atlas cache by kit key; on-demand textures.


- Harness: the standard plan before and after each PR (byte-identical results).
- QA: <code>npm run soak -- --jobs 4</code> (no problems, same tables), <code>npm run e2e:season</code> at both sizes,


  <code>npm run e2e:webkit</code>, <code>npm run e2e:perf --budget</code>.


### Session prompt (copy-paste, for the coding session)

```javascript
You are N10, an autonomous session on ch-leon/nrl-sim while Leon is travelling (back about
Thu 22 Oct). Read CLAUDE.md, README.md, docs/ARCHITECTURE.md (§5 the tick pipeline and holds,
§6 the match contract and its cost), docs/specs/BAK-207-live-match-sim.md §3.5,
docs/specs/coach-calls.md §2 and §5, docs/status/2026-10-sprint.md, docs/status/2026-10-qa.md
(the perf budget and "After the switch-over"), PR #212 (the Worker), issue #154, and
docs/plans/N10-N12.md (your plan is N10). Start only after #212 has merged. Keep your log in
docs/status/2026-10-perf.md.

Scope: nothing freezes. On a throttled phone (CPU x4, 844x390, npm run e2e:perf) a run to
the finals freezes the page 35–40 s, a fast-forwarded week costs 1.5–2.2 s, Skip 3.7–4.4 s,
the match hand-off 2–4 s (#154) and the boot 6 s. Make the advance yield and show progress,
run the fast-forwarded match and Skip in the Worker, paint the match textures ahead of the
tap and the grounds textures lazily, and turn the perf budget into a nightly gate. No match
changes: every seed must play byte for byte as before.

Work items, one PR each, in order (open or reuse a GitHub issue by REST first):
1. Perf budget as a gate: --budget and a longest-main-thread-block column in e2e-perf,
   report.json, run in qa.yml; budgets that are green today and tighten per item.
2. The multi-week advance yields between weeks (async advanceUntil, one synchronous
   advanceWeek per frame), "Week n of m" and Stop on the HUD; the stop rules unchanged.
3. The fast-forwarded match plays in the Worker: generalise #212's Worker to a matchWorker
   shared with the rival round; matchday holds the week under fast-forward and applies the
   result on resumeWeek(); in place where there is no Worker.
4. Skip without a freeze: Skip posts { seed, sheets, calls, weather } to the Worker and the
   screen shows a "Skipping…" beat; the result equals playing on (golden test).
5. The hand-off paints ahead (#154): stadium, crowd and atmosphere kept for the session; the
   next fixture's kit atlases painted in idle time after week:advanced, cached by kit key; a
   one-frame "Kick-off…" beat when they are not ready.
6. Boot paints what the first frame needs; facility art at other levels on demand or in idle
   slices after the first frame. Assumed (needs Leon): N8 called this a design change.

Goals (CPU x4, 844x390): progress and Stop from the first week and no main-thread block
over 300 ms in an advance; a fast-forwarded week and Skip under 300 ms of main-thread time;
the hand-off under 1 s; Start → grounds under 3 s; the bundle no bigger than today plus the
Worker chunk.

You may touch: src/core/advance.ts, src/core/time.ts, src/ui/hud.ts, src/systems/matchday.ts,
the Worker and job files from #212 (src/systems/rivalRound.ts, rivalWorker.ts; generalise
them), a new src/match/worker/ if cleaner, src/scenes/MatchScene.ts (create() and texture
reuse), src/scenes/BootScene.ts, src/scenes/GroundsScene.ts, src/art/** for caching and
scheduling only, src/match/view/livePlayback.ts (Skip), scripts/e2e-perf.mjs,
.github/workflows/qa.yml, tests, ARCHITECTURE §6–§7, BAK-207 §3.5, your status file. Do not
change any rule or number in src/match/league/** or src/match/core/** (results must stay
byte-identical: re-run the standard plan and compare the results files), the harness,
balance plans, the overlay's layout (N9.5 and N11 own it), or src/ui/guide/nines.ts.
src/main.ts: additive only. No new nav buttons.

Standing rules:
- Merge to main yourself (squash) when CI is green, your own checks pass and the checker has
  approved: npx tsc --noEmit, npx vitest run, npm run build, the standard balance plan (results
  byte-identical apart from timings), npm run soak -- --jobs 4, npm run e2e:season at 844x390
  and 1280x800, npm run e2e:webkit, npm run e2e:perf, and Playwright screenshots at 844x390
  and 1280x800 that you have looked at yourself, committed under docs/screenshots/<PR>/.
  Chromium is at /opt/pw-browsers/chromium (playwright-core); never run `playwright install`
  in this container.
- Checker review before merging: ask N8 in a PR comment ("Checker review:" … "Checker:
  approved"); if no N8 answers within an hour, run a separate reviewer subagent on the diff
  and paste its verdict. Never merge on your own review alone.
- Every GameState change bumps SAVE_VERSION with a migration step, a test and three corpus
  saves; renumber on rebase; never reuse a number. (This plan should need no bump.)
- When something is Leon's call, take the simplest reasonable option and mark it
  "Assumed (needs Leon)" in the PR body and the status file; mark anything that needs his go
  "Needs Leon" and leave it (a coarser sim step, #89). No secrets, payments, accounts or
  devices.
- Log every PR, with the before/after perf table, in docs/status/2026-10-perf.md.
- GitHub by REST and the /ccr/ routes only (GraphQL is blocked): gh api for PRs
  (POST repos/ch-leon/nrl-sim/pulls), check-runs, merging
  (PUT repos/ch-leon/nrl-sim/pulls/<n>/merge -f merge_method=squash), issues and comments.
- Pull main and rebase often; N9, N11 and N12 merge alongside you. Say in your status file
  which scene and view files you have open so N11 can keep clear. scripts/e2e-perf.mjs and
  .github/workflows/qa.yml are N8's while it runs: rebase on its open QA PR first and note
  your change in docs/status/2026-10-qa.md.
- No model identifiers in commits, PR titles or bodies, comments or docs.
- Finish with a summary in your status file: the goals table before and after, every
  assumption, what you would do next.
```

---

## N11 — The coach's levers

<b>Scope:</b> the plan the live sim already understands becomes the player's: an attack and a

defence preset chosen on the Lineup screen and changed at half-time and after a try; rival

styles derived from their squads and shown on the next-match card and the ladder; a

goal-kicker and a captain; a squad training focus; the Guide and tutorial cover them.

<b>Goals</b>

- A player can pick any of BAK-208 §5's five attack and three defence presets before a match


  and change them at the breaks, and see the effect on the field and in the stats.


- A rival's style is readable before the match and follows from its squad, not a hash.
- The kicker the player picks takes the kicks; the captain the player picks makes the


  penalty call.


- The player can steer which stats his squad trains, and see the projected gain.
- With no tactics set and no changes made, every match is byte for byte as today


  (Balanced / Slide for the player, the rivals' current styles until item 3).


<b>Why:</b> Leon decided "tactics as named presets rather than sliders" (BAK-208 §10) and the

coach-calls spec says presets "stay the plan for the match and are changed at the breaks";

the presets exist, balanced within luck of even over whole matches (sprint log "A–D against

whole matches"), with a lab picker and harness support, but <code>teamSheetFromSquad</code> sets no

<code>tactics</code> and nothing in the game lets the player choose. Coach calls are nudges on a plan the

player never made.

<b>May touch:</b> <code>src/systems/lineup.ts</code>, <code>src/ui/screens/lineup.ts</code>, <code>src/core/state.ts</code> +

<code>save.ts</code> (<code>Lineup.tactics</code>, <code>kicker</code>, <code>captain</code>; <code>GameState.training</code>), <code>src/match/league/sheets.ts</code>

(carry the lineup's tactics, kicker and captain), <code>src/match/league/presets.ts</code>

(<code>rivalTactics</code> only; not the plan tables), <code>src/match/league/live.ts</code> / <code>match.ts</code> / the

recorder (a <code>setTactics</code> input recorded like calls), <code>src/match/league/goals.ts</code> and

<code>penalties.ts</code> (read the kicker and captain from the sheet), <code>src/match/view/*</code> and

<code>src/ui/screens/matchOverlay.ts</code> (the half-time card and a Plan chip; coordinate with N9.5's

match report), <code>src/scenes/MatchScene.ts</code> (wiring only), <code>src/systems/training.ts</code>,

<code>src/ui/screens/squad.ts</code> and <code>player.ts</code> (focus and projected gains), <code>src/ui/screens/fixtures.ts</code>

and <code>rivalSquad.ts</code> (the style line), <code>src/ui/guide/pages.ts</code>, <code>src/ui/tutorial.ts</code>, the

harness plan schema (a <code>tactics</code> change list per scenario) and the lab (apply the same input),

<code>src/qa/soak.ts</code> (the managed manager picks tactics and a focus), tests, <code>docs/specs/BAK-208-tuning.md</code>

(a new section), <code>docs/specs/coach-calls.md</code> §1 note, <code>docs/ARCHITECTURE.md</code> §4,

<code>docs/status/2026-10-coach.md</code>.

<b>May not touch:</b> the preset plan tables (<code>PRESET_TABLES</code>) and contest numbers: if the

whole-match run shows a dominant style once players can pick, that is a balance item with

the harness and the standard plan, logged as Assumed, not a quiet edit; the kick-off rule;

<code>src/core/advance.ts</code> (N10); the Build and Finance screens (N12).

### Work items (one PR each; open an issue by REST first with the title given)

1. <b>"Team tactics on the Lineup screen"</b> (<code>coach/tactics</code>). <code>Lineup.tactics: TeamTactics</code>


   (<b>bump </b><b><code>SAVE_VERSION</code></b>; old saves get <code>DEFAULT_TACTICS</code>, Balanced / Slide, what they play




   today). Two rows of 44 px chips under the rotation row: the five attack presets and the




   three defence presets, each with its label (<code>PRESET_LABEL</code>) and a one-line "what it does"




   from BAK-208 §5 in a data file (<code>src/ui/tacticsBlurbs.ts</code>). <code>teamSheetFromSquad</code> carries the




   lineup's tactics on the sheet; the lab's label already names each side's style. The




   harness is unchanged (plans already set <code>tactics</code> per side). Tests: the sheet carries the




   pick; on one seed Expansive and Balanced give different matches while the golden "no calls




   = <code>runMatch</code>" test still holds; the migration. Screens at both sizes. Assumed (needs




   Leon): chips under the rotation row rather than a separate screen; the blurbs' wording.


2. <b>"Change the plan at the breaks"</b> (<code>coach/breaks</code>). <code>LiveSim.setTactics(side, tactics)</code>


   takes effect at the next restart and is recorded in the match record beside the calls




   (<code>{ tick, side, tactics }</code>), so a resumed or replayed match and the harness (a <code>tactics</code>




   change list per scenario) apply it the same way; no change = byte for byte today. On




   screen: a <b>half-time card</b> (score, legs, calls paid off, the current presets as chips)




   over the field until Continue (auto-continues after 8 s at ×4 and above), and a <b>Plan</b>




   chip beside the call chips that opens the two rows after a try (the change applies at the




   restart). Rivals do not change plans in v1 (as coach calls §6). Tests: a change at




   half-time differs from none on the same seed; a resumed match with a recorded change




   reaches the same full time; the harness list; the overlay's card at both sizes.




   <b>Assumed:</b> half-time holds the clock for Continue; changes only at the breaks (never




   mid-set); no AI changes.


3. <b>"Rival styles from their squads, and shown"</b> (<code>coach/rival-styles</code>). <code>rivalTactics</code> reads


   the club's best nine instead of hashing its id: pace in the backs → Expansive, a heavy pack




   → Grind, a kicker with Big Boot or Playmaker → Kick-chase, strength tiers as now for All-out




   and Balanced; defence from the pack's strength (Rush) or the line's stamina (Compressed);




   re-derived each week (it is derived, not stored). The next-match card says "They play




   Expansive · Rush" and the rival squad page and ladder form column carry a short style tag;




   the Guide's Tactics page (item 6) explains the words. Soak: the mix of styles across the




   league and that no style wins more than luck allows over a season (the presets whole-match




   run as the reference; a dominant style is logged as Assumed and raised, not tuned here).




   <b>Assumed:</b> the mapping rules; derived weekly.


4. <b>"Kicker and captain"</b> (<code>coach/kicker-captain</code>). <code>Lineup.kicker</code> and <code>Lineup.captain</code>


   (player ids; <b>bump</b> unless folded into item 1's bump by sequencing); K and C toggles on




   the Lineup tiles with a default (the best Skill among the halves for the kicker; the




   highest Footy IQ starter for the captain). The sheet carries them: <code>goals.ts</code> uses the




   kicker for conversions, penalty goals and field goals (slot 5 remains the fallback when




   the kicker is off or binned); <code>penalties.ts</code> reads the captain's Footy IQ (and Hothead)




   into the shot / tap / touch call. Rivals: the same defaults. Tests: the kicker takes the




   kicks (event <code>player</code>); conversion rate follows the kicker's Skill over 40 seeds; the




   captain's call distribution moves with Footy IQ; defaults for old saves. <b>Assumed:</b> the




   defaults; a binned or injured kicker hands to slot 5; the captain's effect is the call, not




   a morale bonus.


5. <b>"Training focus"</b> (<code>coach/training-focus</code>). \`[GameState.training](http://GameState.training) = \{ focus: keyof


   PlayerStats \| 'balanced' \}<code> (**bump**; old saves </code>balanced\`). Facility gains ×1.3 on the




   focused stat and ×0.85 on the others (close to neutral in total), applied in <code>trainPlayer</code>;




   a focus row on the Squad screen header (five chips and Balanced) and a "+0.8 a week under




   this focus" line on the player page's stat bars from a pure projection; the soak's managed




   manager picks the squad's weakest stat. Tests: the multipliers and the neutral sum; the




   projection test in <code>tests/systems/training.test.ts</code> still holds within its tolerance under




   Balanced; the migration. <b>Assumed:</b> squad-wide, not per player; the ×1.3 / ×0.85 split.


6. <b>"Guide and tutorial"</b> (<code>coach/guide</code>). A Tactics page in the Guide (the eight presets in


   plain words, when to change them, the kicker and captain, the focus), a tutorial step on




   the Lineup screen, and the Nines page's note on who kicks (unchanged rule). Tests: the




   page data; the step count.


### Acceptance

- Playing a season with the chips untouched gives the same results seed for seed as before


  item 1 (the soak's idle tables unchanged; the standard plan unchanged).


- Each preset the player picks is visible in the lab label, the sheet, and the match's


  stats (Expansive: more edge carries; Grind: more hit-ups; Rush: more big hits and more




  busts conceded), measured with the harness over 40 seeds and logged in the tuning reference.


- A plan change at half-time is recorded, resumes and replays identically.
- Rival styles vary across the league and no style wins beyond luck over a soak season.
- The kicker's Skill moves the conversion rate; the captain's Footy IQ moves the call mix.
- The focus moves the trained stat's gain by the stated factors; Balanced is today's training.
- Both playthroughs pick a tactic, change it at half-time, pick a kicker and a focus, and


  pass at both sizes; the WebKit job passes; the corpus loads at every new version.


### Tests

- Unit: sheet carries tactics / kicker / captain; migrations; <code>setTactics</code> recorded and


  replayed; kicker and captain effects over seeds; focus multipliers; <code>rivalTactics</code> mapping.


- Harness: a <code>tactics</code> change list per scenario; the standard plan unchanged by construction;


  a presets whole-match run after item 3 with rival-derived styles.


- QA: soak (managed manager picks tactics and a focus), both playthroughs with the new steps,


  WebKit, the corpus.


### Session prompt (copy-paste, for the coding session)

```javascript
You are N11, an autonomous session on ch-leon/nrl-sim while Leon is travelling (back about
Thu 22 Oct). Read CLAUDE.md, README.md, docs/ARCHITECTURE.md (§4 the lineup, §6),
docs/specs/BAK-208-match-rules-and-skills.md §5 and §10, docs/specs/BAK-208-tuning.md §8,
§15, §17, §20–§21, docs/specs/coach-calls.md, docs/status/2026-10-sprint.md (coach calls,
the lineup, "A–D against whole matches"), docs/status/2026-10-ux.md (the Lineup and Guide
selectors), and docs/plans/N10-N12.md (your plan is N11). Start after N9.5 (the match
report) has merged, so you are not in the overlay at the same time. Keep your log in
docs/status/2026-10-coach.md.

Scope: the coach's levers. teamSheetFromSquad sets no tactics, so the player's side plays
Balanced / Slide while rivals get a style hashed from their id; the presets Leon chose
(BAK-208 §5) have a lab picker and harness support but no game UI, and coach-calls §1 says
they are changed at the breaks. Give the player an attack and a defence preset on the
Lineup screen, changes at half-time and after a try (recorded like calls, so no change is
byte for byte today), rival styles derived from their squads and shown on the next-match
card, a goal-kicker and a captain, a squad training focus, and the Guide and tutorial to
match.

Work items, one PR each, in order (open or reuse a GitHub issue by REST first):
1. Team tactics on the Lineup screen: Lineup.tactics (SAVE_VERSION bump; old saves Balanced /
   Slide), two rows of 44px chips with one-line blurbs, the sheet carries the pick.
2. Change the plan at the breaks: LiveSim.setTactics recorded in the match record beside the
   calls; a half-time card (score, legs, calls paid off, the presets) and a Plan chip after a
   try; the harness takes a tactics change list; resume and replay identical; no AI changes.
3. Rival styles from their squads (pace → Expansive, a heavy pack → Grind, a Big Boot kicker →
   Kick-chase, …), derived weekly, shown on the next-match card, the rival squad page and the
   ladder; a soak check that no style wins beyond luck.
4. Kicker and captain on the Lineup tiles (bump, or fold into item 1's): goals.ts uses the
   kicker, penalties.ts reads the captain's Footy IQ into the shot / tap / touch call; slot 5
   stays the fallback.
5. Training focus: GameState.training.focus (bump), x1.3 on the focused stat and x0.85 on the
   rest in trainPlayer, chips on the Squad header, projected gains on the player page.
6. Guide Tactics page, a Lineup tutorial step.

You may touch: src/systems/lineup.ts, src/ui/screens/lineup.ts, src/core/state.ts and
save.ts, src/match/league/sheets.ts, presets.ts (rivalTactics only), live.ts / match.ts and
the recorder (the setTactics input), goals.ts and penalties.ts (read the kicker and captain
from the sheet), src/match/view/* and src/ui/screens/matchOverlay.ts (the half-time card and
Plan chip), src/scenes/MatchScene.ts (wiring), src/systems/training.ts, src/ui/screens/squad.ts,
player.ts, fixtures.ts, rivalSquad.ts, src/ui/guide/pages.ts, src/ui/tutorial.ts, the harness
plan schema and the lab for the tactics input, src/qa/soak.ts, tests, BAK-208-tuning.md (a
new section), coach-calls.md §1, ARCHITECTURE §4, your status file. Do not edit the preset
plan tables (PRESET_TABLES) or contest numbers: a dominant style is a balance item for the
harness, logged as Assumed. Do not touch the kick-off rule, src/core/advance.ts (N10), or
the Build and Finance screens (N12). src/main.ts: additive only. No new nav buttons.

Standing rules:
- Merge to main yourself (squash) when CI is green, your own checks pass and the checker has
  approved: npx tsc --noEmit, npx vitest run, npm run build, the standard balance plan
  (unchanged except where a tactics input is set; link the balance-log run), npm run soak
  -- --jobs 4, npm run e2e:season at 844x390 and 1280x800, npm run e2e:webkit, and Playwright
  screenshots at 844x390 and 1280x800 that you have looked at yourself (the Lineup chips, the
  half-time card, the next-match style line), committed under docs/screenshots/<PR>/.
  Chromium is at /opt/pw-browsers/chromium (playwright-core); never run `playwright install`
  in this container.
- Checker review before merging: ask N8 in a PR comment ("Checker review:" … "Checker:
  approved"); if no N8 answers within an hour, run a separate reviewer subagent on the diff
  and paste its verdict. Never merge on your own review alone.
- Every GameState change bumps SAVE_VERSION with a migration step, a test and three corpus
  saves; #212 took saves to v13 and N12 bumps too, so renumber on rebase; never reuse a
  number.
- Every match-sim number goes in BAK-208-tuning.md and becomes a harness knob; use the
  harness, never throwaway scripts; the Guide's Nines page quotes rule numbers checked by a
  test.
- When something is Leon's call, take the simplest reasonable option and mark it
  "Assumed (needs Leon)" in the PR body and the status file; mark anything that needs his go
  "Needs Leon" and leave it (the kick-off rule). No secrets, payments, accounts or devices.
- Log every PR in docs/status/2026-10-coach.md.
- GitHub by REST and the /ccr/ routes only (GraphQL is blocked): gh api for PRs
  (POST repos/ch-leon/nrl-sim/pulls), check-runs, merging
  (PUT repos/ch-leon/nrl-sim/pulls/<n>/merge -f merge_method=squash), issues and comments.
- Pull main and rebase often; N10 and N12 merge alongside you. Check docs/status/2026-10-perf.md
  for the scene files N10 has open before touching MatchScene. src/qa/soak.ts is N8's while
  it runs: rebase on its open QA PR first and note your change in docs/status/2026-10-qa.md.
- No model identifiers in commits, PR titles or bodies, comments or docs.
- Finish with a summary in your status file: what each lever measurably does (harness
  tables), every assumption, what you would do next.
```

---

## N12 — A season worth managing

<b>Scope:</b> the club game re-measured on the live sim and tightened where N5 and N6 left

questions: re-baseline the matrix soak, make difficulty work through the rating spread, add a

club overhead so an idle club keeps sinking, close the last cheap stars and the Sponsor Board's

free money, stop the multi-week advance once on debt rather than every week, and fix the

Finance and docs nits. Club side; one small, measured match-side change coordinated through

the sprint log.

<b>Goals</b> (20 seeds × 5 seasons, <code>npm run soak -- --difficulties easy,normal,hard --jobs 4</code>):

- N5's and N6's tables re-measured on the live sim and the targets restated in rating points


  <b>and</b> margins, with the live sim's own margins.


- Hard's rivals are measurably harder and Easy's easier in the match itself (not only in


  money): the player's win rate against an equal-rated rival moves by about 8 points each way.


- Idle Normal keeps sinking through season 4 (no recovery from cheap juniors alone) while


  managed Normal still "grows slowly" (\$200k → about \$400k) and Easy stops banking \$150k a




  season idle.


- No signing anywhere costs four weeks' wages for a star; the Sponsor Board pays back in a


  season, not a month.


- In debt, a multi-week advance stops once (the crossing) and then only at a forced sale or


  the floor.


- The weekly ledger and the season books agree on where the rollover's money belongs;


  ARCHITECTURE §4 lists every <code>GameState</code> field.


<b>Why:</b> the league and economy logs both end with "re-run the soak once the live sim

decides the matches", and N8 saw why (a managed club 16–19 points up now wins 15–19 of 24,

the premiership 10–50%). Difficulty's rival multiplier predates <code>rating.spread</code> (#137) and

mostly cancels against it. The economy log names the flat overhead as the one sink that would

keep an idle club honest, the Sponsor Board as "the best investment in the game by a mile",

and the "Unsettled at a rival" card as the last cheap star. N8's finding 10 makes a club in

debt unplayable with the advance menu.

<b>May touch:</b> <code>src/systems/economy.ts</code>, <code>src/systems/freeagency.ts</code>, <code>src/systems/events.ts</code>

and <code>src/data/events.ts</code> (the rival-unsettled card's fee), <code>src/data/facility.ts</code> (the Sponsor

Board's return), <code>src/core/advanceRules.ts</code> and <code>src/core/advance.ts</code> (the debt rule only;

N10 owns the loop's shape, so rebase on it), <code>src/ui/hud.ts</code> (the balance in red),

<code>src/ui/screens/finance.ts</code>, <code>src/ui/screens/build.ts</code> (blurbs), <code>src/ui/guide/pages.ts</code>

(Money), <code>src/config.ts</code>, <code>src/core/state.ts</code> + <code>save.ts</code> (a thirteenth finance line),

<code>src/qa/soak.ts</code>, <code>scripts/soak.ts</code>, <b>one measured change for difficulty</b> in

<code>src/systems/matchday.ts</code> (<code>scaleSheet</code> / <code>scaleRivalStrength</code>) or <code>src/match/league/spread.ts</code>

(a <code>difficultyEdge</code> applied after the spread), announced in the sprint log first, tests,

<code>docs/specs/BAK-188-economy.md</code>, <code>docs/specs/BAK-208-tuning.md</code> §19, <code>docs/ARCHITECTURE.md</code>,

<code>docs/status/2026-10-season.md</code>.

<b>May not touch:</b> anything else under <code>src/match/**</code>; <code>TRAINING_CURVE</code> (slowing training is

Needs Leon); the lineup, tactics and training focus (N11); the advance loop's async shape and

the Worker (N10); the overlay.

### Work items (one PR each; open an issue by REST first with the title given)

1. <b>"Re-baseline on the live sim"</b> (<code>season/rebaseline</code>). Run the matrix soak on <code>main</code>


   (and with #212's rival setting on, as a second table), write the N5 and N6 tables again in




   the status file with the live sim's margins and premiership shares, and restate each




   target in rating points and margins. Add the missing columns the logs asked for




   (<code>marginPerGame</code> already exists; add the player's win rate against the three nearest-rated




   rivals, and finals appearances). Soak-only; no game change. <b>Assumed (needs Leon):</b> the




   restated targets.


2. <b>"Difficulty through the spread"</b> (<code>season/difficulty-spread</code>). Today <code>scaleSheet</code>


   multiplies rival aggregates ×1.1 (Hard) / ×0.92 (Easy) before <code>rating.spread</code> (0.2) moves




   both sides toward the match average, so a tenth more rival strength plays as about a




   fiftieth. Apply the difficulty edge after the spread (a <code>difficultyEdge</code> on the match




   options that <code>spread.ts</code> adds to the rival side's post-spread stats, or scale it ×5 before




   the spread, whichever reads cleaner), and measure with the harness: Hard's even-rated rival




   wins about 58%, Easy's about 42% (<b>Assumed</b>); write it in tuning §19 and the sprint log




   before opening the PR, since it is match code. Tests: the difficulty test in




   <code>tests/systems/matchday*</code> reads the new path; a harness scenario per difficulty; the




   standard plan unchanged on Normal.


3. <b>"Club running costs"</b> (<code>season/overhead</code>). <code>ECON.OVERHEAD_WEEKLY</code> (about \$1,500 a week:


   staff, travel, insurance; <code>DIFFICULTY.overhead</code> ×0.8 Easy / ×1.2 Hard), paid after upkeep




   with ledger reason <code>overhead</code>; a thirteenth finance line <b>"Running costs"</b> (<code>FINANCE_LINES</code>




   is part of <code>SeasonFinance</code>, so <b>bump </b><b><code>SAVE_VERSION</code></b>: old seasons get 0), a Finance row




   and P&L line, the Guide's Money page, the soak's classifier. Then move <code>TICKET_PRICE</code> back




   toward \$20 if the matrix says the managed club needs it. Targets as in the goals; numbers




   in the status file and BAK-188's retune section. <b>Assumed:</b> the amount and the difficulty




   factors.


4. <b>"No more free money"</b> (<code>season/free-money</code>). The "Unsettled at a rival" card quotes


   <code>signingFee</code> for the rival's star (today four weeks' wages: \$13k for an 85 who costs \$64k




   from the pool); the free-agent pool's quality follows the league (<code>rollQuality</code> biased




   toward <code>LEAGUE.MEAN</code>, with the Scout Office, Academy and reputation lifting it as now), so




   a new game's Recruit screen is not a shop; <code>DIFFICULTY.easy.wages</code> 0.85 → 0.9; the Sponsor




   Board's return scaled by reputation and capped (for example \$1,500 + reputation × \$25 a




   week per level, capped at \$4,000; today a flat \$3,000 for a \$10,000 build) with the Build




   blurb saying the real number. Soak: Easy idle banks less; the first season's pool mean;




   the Sponsor Board's payback in weeks. <b>Assumed:</b> each number.


5. <b>"Debt stops the advance once"</b> (<code>season/debt-stop</code>, QA finding 10, which lands on <code>main</code>


   with #215). <code>postWeekStop</code> stops




   on the <b>crossing</b> into the red (money was ≥ 0 before the week and \< 0 after), on a forced




   sale, and when the balance first passes the fire-sale floor, not on every week in debt; the




   HUD shows a negative balance in red with "in debt"; the Finance screen says how many weeks




   to the floor at the current burn. Pure rule tests (<code>advanceRules.test.ts</code>); the playthrough's




   season loop no longer needs 40 calls (coordinate with #215, which allowed them). Assumed




   (needs Leon): the three stop points; N8 recorded this as Leon's call.


6. <b>"Finance and docs nits"</b> (<code>season/finance-nits</code>). The weekly ledger stamps the rollover's


   prize money and board grant into the season they close (as the books do); the Finance




   screen says what a bigger stand would earn at today's demand ("A stand would seat 3,500:




   about +\$27k a game"); ARCHITECTURE §4's <code>GameState</code> listing gains <code>finance</code>, <code>lineup</code>,




   <code>potmTally</code> and <code>SeasonRecord.review</code>; the economy spec's retune section gains items 3–4.


7. <b>"Retune by difficulty, again"</b> (<code>season/retune</code>). With 2–6 in, re-run the matrix and move


   only the small lines (<code>PRIZE</code>, <code>BOARD.GRANT_PER_MET</code>, event cash, the floor) toward the




   restated targets; the before/after tables in the status file. <b>Assumed:</b> the targets.


### Acceptance

- The status file holds the matrix soak before and after every item, on the live sim, with


  the targets restated and each met or marked Assumed with the number that was reached.


- Hard's and Easy's even-rated win rates move by about 8 points each way; Normal is unchanged


  (standard plan identical).


- Idle Normal is below its season-1 balance at the end of seasons 2, 3 and 4; managed Normal


  ends season 5 between \$300k and \$500k; Easy idle under \$100k a season.


- No path to a 70+ player costs under its <code>signingFee</code>; the Sponsor Board's payback is a


  season or more at reputation 30.


- A club in debt runs a multi-week advance to its target with at most the three stops.
- Both playthroughs, the WebKit job and the corpus pass; a v13 (or later) save migrates with


  the new finance line.


### Tests

- Unit: <code>postWeekStop</code> crossings; overhead in the tick order and the ledger; the thirteenth


  line's migration; the pool bias; the card's fee; the Sponsor Board return; the stand




  projection; the ledger's season stamp.


- Harness: a scenario per difficulty for item 2; the standard plan unchanged on Normal.
- QA: the matrix soak (<code>--difficulties easy,normal,hard --jobs 4</code>) on every PR; both


  playthroughs; WebKit; the corpus.


### Session prompt (copy-paste, for the coding session)

```javascript
You are N12, an autonomous session on ch-leon/nrl-sim while Leon is travelling (back about
Thu 22 Oct). Read CLAUDE.md, README.md, docs/ARCHITECTURE.md §4–§5, docs/specs/BAK-188-economy.md
(the 2026-10 retune section), docs/specs/BAK-208-tuning.md §19, docs/status/2026-10-league.md
and 2026-10-economy.md (their summaries, "Needs Leon" and "What I would do next"),
docs/status/2026-10-qa.md (finding 10, "After the switch-over"), and docs/plans/N10-N12.md
(your plan is N12). You may start now, alongside N9. Keep your log in
docs/status/2026-10-season.md.

Scope: a season worth managing on the live sim. Re-baseline N5's and N6's tables now that the
live sim decides every match (a managed club 16–19 points up wins 15–19 of 24, not 21–22);
make difficulty work through rating.spread (today Hard's x1.1 on rival aggregates is applied
before the spread keeps a fifth of the gap, so it plays as about a fiftieth); add a club
overhead so an idle club keeps sinking while a managed one still grows slowly; close the last
cheap stars and the Sponsor Board's free money; stop a multi-week advance once on debt, not
every week; fix the Finance and docs nits. Measure everything with
npm run soak -- --difficulties easy,normal,hard --jobs 4 (20 seeds x 5 seasons).

Work items, one PR each, in order (open or reuse a GitHub issue by REST first):
1. Re-baseline on the live sim: the matrix soak on main (and with #212's rival setting on),
   N5's and N6's tables again with the live margins, targets restated in rating points and
   margins; new soak columns (win rate against the nearest-rated rivals, finals appearances).
2. Difficulty through the spread: apply the difficulty edge after rating.spread (or scale it
   to survive it); Hard's even-rated rival wins about 58%, Easy's about 42% (Assumed);
   announce it in the sprint log and tuning §19 first, since it is match code; Normal
   unchanged (standard plan identical).
3. Club running costs: ECON.OVERHEAD_WEEKLY about $1,500 (Easy x0.8, Hard x1.2), ledger
   reason `overhead`, a thirteenth finance line "Running costs" (SAVE_VERSION bump: old
   seasons 0), Finance row and P&L line, Guide Money page; then ease TICKET_PRICE back toward
   $20 if the matrix says so.
4. No more free money: the "Unsettled at a rival" card quotes signingFee; the free-agent pool
   biased toward LEAGUE.MEAN with scouting lifting it; Easy wages 0.85 → 0.9; the Sponsor
   Board's return scaled by reputation and capped, the Build blurb saying the real number.
5. Debt stops the advance once: postWeekStop stops on the crossing into the red, on a forced
   sale and at the fire-sale floor, not every week; the HUD shows a negative balance in red;
   Finance says the weeks to the floor. Assumed (needs Leon): N8 logged this as his call.
6. Finance and docs nits: the weekly ledger stamps the rollover's prize and grant into the
   season they close; Finance says what a bigger stand would earn; ARCHITECTURE §4 lists
   finance, lineup, potmTally and SeasonRecord.review; BAK-188's retune section gains 3–4.
7. Retune by difficulty again with 2–6 in: the small lines only (PRIZE, board grant, event
   cash, the floor) toward the restated targets; before/after tables.

You may touch: src/systems/economy.ts, freeagency.ts, events.ts and src/data/events.ts,
src/data/facility.ts, src/core/advanceRules.ts and advance.ts (the debt rule only; rebase on
N10's async loop), src/ui/hud.ts, src/ui/screens/finance.ts and build.ts, src/ui/guide/pages.ts,
src/config.ts, src/core/state.ts and save.ts, src/qa/soak.ts, scripts/soak.ts, one measured
difficulty change in src/systems/matchday.ts or src/match/league/spread.ts (announced in
docs/status/2026-10-sprint.md first), tests, BAK-188, tuning §19, ARCHITECTURE, your status
file. Do not touch anything else under src/match/**, TRAINING_CURVE (slowing training is
Needs Leon), the lineup, tactics or training focus (N11), the advance loop's shape or the
Worker (N10), or the overlay. src/main.ts: additive only. No new nav buttons.

Standing rules:
- Merge to main yourself (squash) when CI is green, your own checks pass and the checker has
  approved: npx tsc --noEmit, npx vitest run, npm run build, the matrix soak, the standard
  balance plan where match code changed (link the balance-log run), npm run e2e:season at
  844x390 and 1280x800, npm run e2e:webkit, and Playwright screenshots at 844x390 and
  1280x800 that you have looked at yourself (Finance, the HUD in debt, the Build blurbs),
  committed under docs/screenshots/<PR>/. Chromium is at /opt/pw-browsers/chromium
  (playwright-core); never run `playwright install` in this container.
- Checker review before merging: ask N8 in a PR comment ("Checker review:" … "Checker:
  approved"); if no N8 answers within an hour, run a separate reviewer subagent on the diff
  and paste its verdict. Never merge on your own review alone.
- Every GameState change bumps SAVE_VERSION with a migration step, a test and three corpus
  saves; #212 took saves to v13 and N11 bumps too, so renumber on rebase; never reuse a
  number.
- Every match-sim number goes in BAK-208-tuning.md and becomes a harness knob; use the
  harness, never throwaway scripts.
- When something is Leon's call, take the simplest reasonable option and mark it
  "Assumed (needs Leon)" in the PR body and the status file; mark anything that needs his go
  "Needs Leon" and leave it (slowing training). No secrets, payments, accounts or devices.
- Log every PR, with the matrix tables before and after, in docs/status/2026-10-season.md.
- GitHub by REST and the /ccr/ routes only (GraphQL is blocked): gh api for PRs
  (POST repos/ch-leon/nrl-sim/pulls), check-runs, merging
  (PUT repos/ch-leon/nrl-sim/pulls/<n>/merge -f merge_method=squash), issues and comments.
- Pull main and rebase often; N9, N10 and N11 merge alongside you. src/qa/soak.ts and
  scripts/soak.ts are N8's while it runs: rebase on its open QA PR first and note your change
  in docs/status/2026-10-qa.md.
- No model identifiers in commits, PR titles or bodies, comments or docs.
- Finish with a summary in your status file: the matrix before and after, every target met
  or the number reached, every assumption, what you would do next.
```

---

## Needs Leon (collected)

- <b>#89 app-store builds</b> (Capacitor, signing, a Mac): not planned.
- <b>The kick-off after a try</b> (Nines: the scorer kicks off; the sim keeps the conceding side):


  N9.4's question, untouched by N10–N12.


- <b>A coarser sim step</b> for headless speed under 100 ms (changes how the game plays): N9.1


  left it; N10 works around it with the Worker instead.


- <b>Slowing training</b> (<code>TRAINING_CURVE.GAIN_RATE</code>): the league log's probe numbers stand;


  N12 does not touch it.


- <b>N10 item 6</b> (lazy boot textures): N8 called it a design change; planned as Assumed.
- <b>N12 item 5</b> (how often debt stops an advance): N8 logged it as Leon's call; planned as


  Assumed with the three stop points.


- <b>Every "Assumed (needs Leon)"</b> above becomes a bullet in its plan's status file and PR;


  the biggest are N10's budgets, N11's tactics UI placement, half-time behaviour, kicker and




  captain defaults and the focus split, and N12's restated targets, overhead and the Sponsor




  Board's return.


## Parked (a later wave, not planned here)

- An <b>instant replay</b> of a try from a wider camera, built by re-simulating from the seed


  (<code>replayTo</code> in <code>src/match/core/engine.ts</code> already does this for the lab's scrub).


- A <b>commentary pass</b> for the live sim (<code>src/sim/commentary.ts</code> is the old engine's


  templates; six-again, the penalty calls and bonus tries read thinly).


- BAK-207 <b>Phase 5</b>: traits as visible moves beyond pop-ups; the remaining Nines extras


  (#77); store builds (#89, Needs Leon).


- <b>AI rival coaches</b> that change plans at the breaks (N11 leaves rivals on one plan, as


  coach-calls §6 left them without calls) and <b>staff</b> as hires (the economy log's overhead




  is the first step toward it).


- A real iPhone check of #206–#208 (needs Leon's phone).
