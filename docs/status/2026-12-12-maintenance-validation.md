# NRL Sim maintenance verification

12 December 2026 · [Plan and PR links](../superpowers/plans/2026-12-12-nrl-sim-maintenance.md#execution-record) · [Original diagnostics](2026-12-12-review-checks.md) · [Fable’s feedback](2026-12-12-fable-feedback.md)

All game tests used temporary stores, test fixtures or disposable browser contexts. See the [final release](#final-maintenance-release), [the three consecutive performance runs](#three-consecutive-hosted-runs) and the [earlier Codex reviews and merges](#independent-codex-review-and-integration) for local and hosted results.

## W1 · Match recovery

[Issue #1232](https://github.com/ch-leon/nrl-sim/issues/1232) · [PR #1236](https://github.com/ch-leon/nrl-sim/pull/1236)

- The initial fault test left two requests pending on each lane, both on a worker error and on timeout. Constructor and post failures also needed to reject if the local simulation threw.
- Remove the worker from its lane, drain its queue, clear timers and settle each request independently. The underlying error is retained. Late messages, late replies to a destroyed scene and repeats after settlement are ignored.
- A rival or fast-forward failure blocks the week before a missing match can be saved. A failed Skip retains the tick and restores Save & exit. A pause still holds the simulation.
- The first full run produced 7,508 passes and two failed developer-calendar tests. They established an important distinction. A returned score that fails to commit can use the developer calendar’s existing forfeit rule. A failed simulation produced no score, so the week must stop. All 27 calendar tests passed after that correction.
- Fable requested changes on `39c91c33`. A throw while displaying a valid score could leave Skip locked. A short worker reply also exposed an unclassified local failure. I reproduced both, restored the Skip recovery handler, covered the short-reply path and fixed spy cleanup. The 16-file rerun passed all 309 tests. The build passed at that stage.
- Opus identified a second problem on `a6558204`. If rendering threw after a valid result, the score overlay could receive some or all remaining match events twice. Fault tests reproduced two calls to Skip. On `acfa22b1` each listener receives the stream once and even a failing clock update leaves one published result. A failed computation still restores the saved tick. Type checking and the 64-test rerun passed. Opus approved the revision.
- **Limit.** Reload protects the checkpoint. A deterministic simulation exception might recur with the same inputs. Investigate a reproducible seed separately before inventing a result or changing game rules.

## S1 · Save authority

[Issue #1233](https://github.com/ch-leon/nrl-sim/issues/1233) · [PR #1241](https://github.com/ch-leon/nrl-sim/pull/1241)

| Operation | Authority after the operation |
| --- | --- |
| List, preview, inspect a reward, preflight an import, or cancel a replacement | No change |
| Continue through `loadCareer` | The exact original bytes in that slot and namespace, for a playable career |
| Classic data presented as an empty slot | No new authority |
| Confirm a replacement or import | Compare the captured destination again. Grant authority to the written payload on success |
| Save a previously empty, unused slot | Allow the first write, then require its exact stored bytes |
| Another tab replaces or deletes an occupied slot | Refuse the stale write |
| Delete locally | Block old lifecycle writes until deliberate creation or replacement succeeds |

The first tests reproduced takeover after a failed import or a profile read, and recreation after deletion. The save suite now distinguishes inspection from Continue. It preserves the assertions on migration, repair, rewards, legacy loading, metadata, native archive permissions and delete then create. The focused run passed 680 tests across 20 files. The production build passed.

The broad run on the first revision had 7,500 passing tests and three failures across 564 files. The sponsor, closed-season incident and blueprint cases used inspection to stand in for Continue. Those tests now open their stored career deliberately and still check their original migration or repair. The developer reload test also changes its in-memory value and reloads from storage so a stale value cannot accidentally pass. All 53 tests in the four files passed together on `ecfb639e`, as did type checking. This was a focused rerun. See the [CI run](https://github.com/ch-leon/nrl-sim/actions/runs/48890494133) for the full-suite checks on that revision.

**Two-tab check.** In WebKit and Chromium, open the migrated AU Week 19 fixture in a fresh browser context. In a second same-origin tab, write the migrated UK Week 7 fixture to slot 1 or remove that slot. Trigger page hide on the stale AU tab, then navigate away. In both browsers and both cases the refusal was visible, slot 1 was byte-identical to the UK payload or still absent, and the next visit continued UK Week 7 or showed the new-club form. The second tab changed storage directly to isolate the competing writer. No personal saves were touched.

The check covers slot ownership. Rollback after a partial write, live-match pairing under a competing writer and stale Delete confirmation remain separate S2 and S3 work.

## Q1 · Timing evidence

[Issue #1234](https://github.com/ch-leon/nrl-sim/issues/1234) · [PR #1238](https://github.com/ch-leon/nrl-sim/pull/1238) · [Merged rollover dependency #1228](https://github.com/ch-leon/nrl-sim/pull/1228)

A run before #1228 stopped at Season 1 Week 25 despite meeting the numeric budgets. The report now explicitly marks an incomplete run invalid. A measured frame window has to start and end at 4×, remain unblocked and advance the game clock. The browser selects the requested speed before sampling. CPU throttle and match playback speed are independent settings.

The first integration run reached Season 2 Week 1, advanced 68 match seconds in 15 elapsed seconds and closed 12 Standard receipts. Its longest match frame was 91 ms. A second run measured an 84 ms longest frame and a 326 ms handoff block against the 300 ms limit. That miss remains part of the evidence. The machine was also running tests. The budget stayed fixed. All 67 focused tests and type checking passed.

### Repeated Chromium runs

On `70909e5a` I ran `npm run e2e:perf -- --budget` with Chromium 141.0.7390.37, CPU throttling ×4 and DPR 2. Each sequence was defined as three consecutive full runs. The first sequence shared the machine with test suites. The second started after the other local test jobs finished. All times are browser measurements on this machine.

| Series and run | Season / week | Speed | Clock advance over 15 s | Longest frame | Handoff total | Handoff block (limit 300 ms) | Receipts | Hard limits |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Concurrent 1 | 2 / 1 | 4× → 4× | 68 s | 91 ms | 433 ms | 237 ms | 12 | Pass |
| Concurrent 2 | 2 / 1 | 4× → 4× | 69 s | 84 ms | 516 ms | 413 ms | 12 | Fail |
| Concurrent 3 | 2 / 1 | 4× → 4× | 68 s | 75 ms | 479 ms | 369 ms | 12 | Fail |
| Isolated 1 | 2 / 1 | 4× → 4× | 67 s | 43 ms | 351 ms | 148 ms | 12 | Pass |
| Isolated 2 | 2 / 1 | 4× → 4× | 67 s | 50 ms | 352 ms | 145 ms | 12 | Pass |
| Isolated 3 | 2 / 1 | 4× → 4× | 67 s | 58 ms | 354 ms | 147 ms | 12 | Pass |

The local three-pass target was met with the other suites stopped. The only hard failures across the two series were the 413 ms and 369 ms handoff blocks under concurrent load. All six recordings reached Season 2 Week 1 and dismissed 12 Standard receipts each. That revision checked the displayed setting and forward clock movement. The next section describes how the latest revision independently checks the runner. These results show why runner load matters when comparing measurements. They do not establish a change in the game's performance.

All bundle measurements were 1,126 KB gzipped against a 590 KB warning. That threshold remains advisory. Compare startup work on real devices before moving renderer code or changing the warning.

### Runner verification on the reviewed revision

Fable’s earlier review of the benchmark pointed out that a positive clock delta could be consistent with a run at 1×. On the seeded Broken Hill opener, three separate 15-second samples at 1×, 2× and 4× advanced 17, 29 and 67 game seconds. The old validator accepted all three when supplied a 4× label.

On [`ce911ce0`](https://github.com/ch-leon/nrl-sim/commit/ce911ce0ef935567b7f9e6babb974d1228281988) the probe checks the selected rate in the playback engine and the control throughout the window. It requires a peak runner rate of at least 4× and more than two game seconds per elapsed second on this seeded opener. Dead time can run at double speed, so a peak above 4× is normal. Long slowdowns or prompts can invalidate the window. The guard is specific to this workload. The timing budgets have not changed. Nine invalid-window cases failed as expected before the fix. TypeScript and all 76 focused tests passed afterwards.

All three consecutive local runs on the reviewed revision passed the hard timing limits, reached Season 2 Week 1 and dismissed 12 Standard receipts each. No other local test suite ran during these measurements.

| Run | Game seconds | Measured window, ms | Peak runner speed | Longest frame, ms | Handoff block, ms | Start to Grounds, ms | Per week, ms |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 67 | 15005 | 7.41 | 33 | 145 | 1159 | 793 |
| 2 | 67 | 15003 | 7.41 | 50 | 172 | 1097 | 746 |
| 3 | 67 | 15006 | 7.4 | 51 | 144 | 1165 | 733 |

### Hosted performance follow-up

[Issue #1242](https://github.com/ch-leon/nrl-sim/issues/1242) tracks the variability in startup and weekly advance. U2 and T1a initially exceeded both limits and passed a single repeat on the same revisions. The common base is `786baf2e`. The [control run on that exact base](https://github.com/ch-leon/nrl-sim/actions/runs/48892227873) passed both limits.

| GitHub job | Start to Grounds, 2,750 ms limit | Tick per week, 2,250 ms limit | Weeks in each timed call |
| --- | ---: | ---: | --- |
| [Earlier #1228](https://github.com/ch-leon/nrl-sim/actions/runs/48879843015/job/150318230856) | 3,004 | 2,233 | 2, 2, 3 |
| [U2 · #1239](https://github.com/ch-leon/nrl-sim/actions/runs/48889382215/job/150351645026) | 2,979 | 2,479 | 2, 1, 1 |
| [T1a · #1240](https://github.com/ch-leon/nrl-sim/actions/runs/48889382188/job/150351644465) | 2,923 | 2,330 | 2, 1, 1 |
| [Q1 · #1238 at 70909e5a](https://github.com/ch-leon/nrl-sim/actions/runs/48889382280/job/150358859637) | 2,091 | 1,886 | 2, 1, 1 |
| [Main control 786baf2e](https://github.com/ch-leon/nrl-sim/actions/runs/48892227873/job/150361474107) | 2,196 | 1,702 | 2, 1, 1 |
| [#1241 ecfb639e](https://github.com/ch-leon/nrl-sim/actions/runs/48890487191/job/150369991189) | 1,972 | 1,573 | 2, 1, 1 |
| [#1236 earlier a6558204](https://github.com/ch-leon/nrl-sim/actions/runs/48889382137/job/150356885944) | 2,809 | 2,239 | 2, 1, 1 |
| [#1239 same revision, second attempt](https://github.com/ch-leon/nrl-sim/actions/runs/48889382215/job/150376630346) | 2,510 | 1,777 | 2, 1, 1 |
| [#1240 same revision, second attempt](https://github.com/ch-leon/nrl-sim/actions/runs/48889382188/job/150376607105) | 2,258 | 1,677 | 2, 1, 1 |
| [Main control 786baf2e](https://github.com/ch-leon/nrl-sim/actions/runs/48892227873/job/150361474107) | 2,196 | 1,702 | 2, 1, 1 |
| [#1241 ecfb639e](https://github.com/ch-leon/nrl-sim/actions/runs/48890487191/job/150369991189) | 1,972 | 1,573 | 2, 1, 1 |
| [#1236 earlier a6558204](https://github.com/ch-leon/nrl-sim/actions/runs/48889382137/job/150356885944) | 2,809 | 2,239 | 2, 1, 1 |
| [#1239 same revision, second attempt](https://github.com/ch-leon/nrl-sim/actions/runs/48889382215/job/150376630346) | 2,510 | 1,777 | 2, 1, 1 |
| [#1240 same revision, second attempt](https://github.com/ch-leon/nrl-sim/actions/runs/48889382188/job/150376607105) | 2,258 | 1,677 | 2, 1, 1 |
| [#1238 ce911ce0](https://github.com/ch-leon/nrl-sim/actions/runs/48897068155/job/150378235062) | 2,944 | 1,837 | 2, 1, 1 |
| [#1236 acfa22b1](https://github.com/ch-leon/nrl-sim/actions/runs/48897067635/job/150378234748) | 2,355 | 1,633 | 2, 1, 1 |

The earlier hosted Q1 performance job passed all hard limits. The handoff block was 252 ms and 4× playback advanced 69 game seconds. The game code in Q1 matches the base. Its faster startup precedes the change to playback and weekly notices, so these samples alone cannot isolate the reason for the difference.

The revised Q1 run (`ce911ce0`) reached Season 2 with a valid +68 s sample. Only Start to Grounds exceeded its limit, by 194 ms. The playback probe begins after that measurement. The earlier #1228 run used a different tree and seven weeks instead of four. Compare the control with the same career, event stops and number of settled weeks before attributing a regression to a PR. Profile initial textures and HUD readiness, then the advance calls that settle only one week. Preserve all timing budgets. The two reruns improved per-week timing by 702 and 653 ms without a source change. Both first attempts remain visible. Full release checks are separate.

### Populated WebKit title and Continue

The production preview was built from `e62a3769` using the benchmark build flag. The next main change, #1228, only altered browser scripts. These are baseline measurements before changing how title reads saves. Playwright Core 1.56.1 used desktop WebKit 26.0 (build 2215) at 844 × 390 with touch, scale 2, no CPU throttling and service workers blocked. An empty store and a three-slot store alternated order. Each of five fresh contexts per condition made a first visit and a repeat visit. Other tests were running locally. A first visit means a fresh browser context on a local server. Physical iPhone, native storage and public-network costs remain unmeasured.

| Time in ms, median [min–max] | Fresh context | Repeat visit |
| --- | ---: | ---: |
| Empty title to club-name field | 253 [183–334] | 77 [72–127] |
| Three saves to Continue | 338 [299–407] | 164 [143–207] |
| Continue to active Grounds with visible HUD | 502 [367–546] | 411 [368–473] |
| Continue through opening Squad | 768 [646–809] | 508 [472–638] |

To reproduce, migrate `v32-au-week-19`, `v32-uk-week-7` and `v32-au-active` using `importSave` and seed their JSON into slots 1–3 before navigation. Check each club, season, week and enabled Continue action. Time navigation to the first visible title control. Time the slot 1 Continue tap separately to Grounds with a visible advance control. Verify AU Week 19, dismiss the introductory card when present and open Squad to prove the HUD is usable. All ten populated visits passed the identity and interaction checks. The introduction appeared on first visits only, so the last row includes different UI work.

**Decision.** The two differences between title medians were 85 ms and 87 ms. The slot screen and empty setup screen do different work. That difference cannot all be attributed to JSON parsing. Profile classification separately for P2. Preserve the Start and Continue measurements before considering renderer deferral.

## A1 · Analytics verification

[Existing PR #1231](https://github.com/ch-leon/nrl-sim/pull/1231) was tested in a separate archive at [1bede19a](https://github.com/ch-leon/nrl-sim/commit/1bede19a63f8ef7966a4122658872766196d0f76). No code was pushed to its branch.

- Type checking and all 63 analytics tests passed. The intercepted Chromium and WebKit journeys recorded exactly one `match_finished` with `finish_method=skip_to_full_time`. Opt-out, DNT, disabled environments and failure of the analytics client were exercised with a fake token and local interception.
- The adapted diagnostic and a rival-only probe passed. Existing completed fixtures stayed silent, a reused fixture ID could count in a later season, and a rival-only settlement produced no player result. The permanent tests also check duplicate notifications, same-round fixtures across competitions and forfeits.
- Two additional disposable Vitest cases injected a failing ladder hook into real preseason trials, one watched and one skipped. Both left Week 1 blocked without a settlement event or a `match_finished` call. The corresponding successful trials are covered in #1231. The extra probes ran in the archive. A live Classic journey was outside this check.

## U2 · Player dialog

[Issue #1235](https://github.com/ch-leon/nrl-sim/issues/1235) · [PR #1239](https://github.com/ch-leon/nrl-sim/pull/1239)

The original WebKit flow failed after tapping Club. The focused 110 tests and type checking now pass. In both WebKit and Chromium, open Squad → Cards → a player. Club and the Squad toggle return home, League opens fixtures, and Back returns to the Squad list. All four paths left focus on a connected control at 844 × 390 and 667 × 375, scale 2. The smaller viewport was a separate local run. Unit tests verify one close callback and that a required replacement dialog stays open.

## T1a · Production lockfile

[Issue #1237](https://github.com/ch-leon/nrl-sim/issues/1237) · [PR #1240](https://github.com/ch-leon/nrl-sim/pull/1240)

Only the DOMPurify lock entry changed, from 3.4.17 to 3.5.1 in PostHog’s existing range. A clean install, build, all 56 analytics tests and the intercepted WebKit checks passed. The npm audit snapshot is specific to these lockfiles and the registry response on 12 December.

| Audit | Critical | High | Moderate | Low | Total |
| --- | ---: | ---: | ---: | ---: | ---: |
| Production before | 0 | 1 | 0 | 0 | 1 |
| Production after | 0 | 0 | 0 | 0 | 0 |
| Full dependency tree before | 3 | 9 | 12 | 1 | 25 |
| Full dependency tree after | 3 | 8 | 12 | 1 | 24 |

See the [PR evidence](https://github.com/ch-leon/nrl-sim/pull/1240) for the affected high and critical versions paired with the build routes to check.

**T1b remains open.** Group the Vitest and tinypool findings with the test runner, cross-spawn and tar with the CLI and PWA build routes, and Vite, PostCSS, nanoid, source-map-js, browserslist, fast-uri and brace-expansion with affected build dependencies. Test the version matrix against CI, web, native and service worker builds separately. The audit count alone does not establish reachability or runtime impact.

## Integration and release

A temporary checkout combined all five draft heads from the [execution record](../superpowers/plans/2026-12-12-nrl-sim-maintenance.md#execution-record) with #1231 at `1bede19a`. The first combination passed type checking and all 603 targeted tests in 27 files. After the Opus changes, the revised combination passed type checking, all 619 tests across 28 files and the production build. These counts overlap the individual suites. The integrations were temporary. No unmerged analytics code was pushed to the five drafts.

### Combining match events with #1231

Git reports a conflict in the event type list in `src/core/events.ts`. Keep both `match:event` from W1 and `league:fixtures-settled` from #1231 in the `emitSettled` signature. The playback logic merged automatically in this trial. Keep #1231’s `skipped: true` on the completed result. In the combined tests, include that field in the exact `match:finished` payload expected by the two new observer-failure cases.

### Resolving the two overlaps in `src/core/save.ts`

1. In `writeSlot`, get the store once. Pass `replace: expectedOriginal !== undefined` with the existing verification and archive options to `persistSlot`. If it succeeds, call `forgetCoachMilestones(store, slot)` and return the original success flag. On failure leave the milestones alone.
2. In `deleteSlot`, after a successful removal, keep both `setApproval(store, slot, null)` and `forgetCoachMilestones(store, slot)`. Preserve the cleanup on a successful import.
3. Refresh the second PR from main when the first lands. Repeat the save, import, career milestones, failed settlement and two-tab checks. Verify the combined result before release.

### Independent review

On 12 December 2026, Claude Code with Opus 5.5 reviewed the issues and diffs against `786baf2e` in the **NRL Sim maintenance PR reviews** session. Opus requested changes on W1, then reviewed its fix and the stronger Q1 probe. The checker verified the five hashes in Git. The PR descriptions record these verdicts. They apply only to the listed revisions.

| PR | Reviewed commit | Independent decision |
| --- | --- | --- |
| [#1236](https://github.com/ch-leon/nrl-sim/pull/1236) | [`acfa22b1`](https://github.com/ch-leon/nrl-sim/commit/acfa22b196fe105f5b7e99a0ca89feefb2c414a2) | CHECKER VERDICT: APPROVE |
| [#1241](https://github.com/ch-leon/nrl-sim/pull/1241) | [`ecfb639e`](https://github.com/ch-leon/nrl-sim/commit/ecfb639e985077be11f6b7e44e1662cfe2d727f4) | CHECKER VERDICT: APPROVE |
| [#1238](https://github.com/ch-leon/nrl-sim/pull/1238) | [`ce911ce0`](https://github.com/ch-leon/nrl-sim/commit/ce911ce0ef935567b7f9e6babb974d1228281988) | CHECKER VERDICT: APPROVE |
| [#1239](https://github.com/ch-leon/nrl-sim/pull/1239) | [`8eeac90c`](https://github.com/ch-leon/nrl-sim/commit/8eeac90ca6fe207ed81de64b02ea1bb3da21bf62) | CHECKER VERDICT: APPROVE |
| [#1240](https://github.com/ch-leon/nrl-sim/pull/1240) | [`6e95834f`](https://github.com/ch-leon/nrl-sim/commit/6e95834f3d9971ddae32ed73e5d9c4a5b8c0122e) | CHECKER VERDICT: APPROVE |

Opus used source inspection. Build and test evidence comes from the local and hosted runs. Non-blocking observations were the risk of a transient restart prompt invalidating the benchmark and the focus target after Back from a rival’s player page. The first UI failure in hosted WebKit concerned match-plan clipping at 667 × 375 on #1239. The lockfile branch saw a drills screenshot crash and a detached full-time playthrough control. The failed jobs were requested once more on the same commits.

As of 09:27 Brisbane time on 12 December, all five PRs remained drafts. The full hosted QA workflow passed for [#1241](https://github.com/ch-leon/nrl-sim/actions/runs/48890487191) and [#1239](https://github.com/ch-leon/nrl-sim/actions/runs/48889382215). The performance jobs for [#1236](https://github.com/ch-leon/nrl-sim/actions/runs/48897067635/job/150378234748) and [#1240](https://github.com/ch-leon/nrl-sim/actions/runs/48889382188/job/150376607105) passed. Other jobs remained open. [#1238’s hosted performance job](https://github.com/ch-leon/nrl-sim/actions/runs/48897068155/job/150378235062) missed the startup target. GitHub declined an immediate job retry while its workflow was active. I queued [one separate performance-only comparison](https://github.com/ch-leon/nrl-sim/actions/runs/48898009048) on the same commit. That comparison cannot satisfy the complete QA requirement. Check the [execution record](../superpowers/plans/2026-12-12-nrl-sim-maintenance.md#execution-record) for live results.

The project still requires the CI aggregate, all WebKit groups and aggregate, and the QA workflow on the reviewed revision. No physical device test, merge or release is claimed here.

## Second maintenance batch

The eight draft revisions below were applied together to [main at 58d53aca](https://github.com/ch-leon/nrl-sim/commit/58d53acaa027a8c1377b723d0a4560ef5e4fcf7a) in a temporary checkout. TypeScript, 983 tests from 38 focused suites and the production build passed together. The full Vitest run then passed all **7,548 tests across 566 files** in 399.83 seconds. The focused and per-PR counts overlap with the full run. No merge or physical iPhone test is implied by these results.

| Issue | Draft and revision | Local evidence | Hosted runs |
| --- | --- | --- | --- |
| [S2 · #1243](https://github.com/ch-leon/nrl-sim/issues/1243) | [#1257](https://github.com/ch-leon/nrl-sim/pull/1257) · [`e2415789`](https://github.com/ch-leon/nrl-sim/commit/e2415789bb2587334e1de0ac70d5c12cd5f2b1c7) | 276 tests. All ten controlled import races across Chromium and WebKit preserved the competing change. Recovery still handles truncated and mismatched records. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48920894688) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48920893165) |
| [P3 · #1244](https://github.com/ch-leon/nrl-sim/issues/1244) | [#1250](https://github.com/ch-leon/nrl-sim/pull/1250) · [`63bb5289`](https://github.com/ch-leon/nrl-sim/commit/63bb52895904179b6ccca4eb587de53b0a800038) | 173 tests. The Board, weekly snapshot, HUD and full Finance outputs were identical on the AU week-six save. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48919817463) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48919815788) |
| [U1 · #1245](https://github.com/ch-leon/nrl-sim/issues/1245) | [#1251](https://github.com/ch-leon/nrl-sim/pull/1251) · [`97b9f02c`](https://github.com/ch-leon/nrl-sim/commit/97b9f02cf174c333aea2895c36a7c5c6dd3cc15c) | 44 tests. Seven delayed Guide responses in mobile WebKit covered navigation, stale failures and a deliberate retry. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48919850824) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48919848855) |
| [U3 · #1246](https://github.com/ch-leon/nrl-sim/issues/1246) | [#1255](https://github.com/ch-leon/nrl-sim/pull/1255) · [`b55b0dd6`](https://github.com/ch-leon/nrl-sim/commit/b55b0dd61da779879cf530dccd6bf8f47c16da19) | 107 tests. Both views, Cards at four sizes and three text scales, and the tutorial passed in WebKit. The fit centre rated 65 starts ahead of the unavailable 80. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48920515788) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48920514364) |
| [P1 · #1249](https://github.com/ch-leon/nrl-sim/issues/1249) | [#1253](https://github.com/ch-leon/nrl-sim/pull/1253) · [`79a7ca6a`](https://github.com/ch-leon/nrl-sim/commit/79a7ca6a24d7dc09992ff6b7ddeb9c6bb3837d3b) | 331 tests. An explicit save followed by hidden and pagehide fell from three payload writes to one. Four browser checks preserved external replacement and deletion. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48920118225) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48920115115) |
| [S3 · #1247](https://github.com/ch-leon/nrl-sim/issues/1247) | [#1254](https://github.com/ch-leon/nrl-sim/pull/1254) · [`84011c66`](https://github.com/ch-leon/nrl-sim/commit/84011c66a4d2c57e4a80ead18792594aad58fd72) | 231 tests. Eight browser cases covered a replacement before and between taps, a changed parked match and unchanged deletion. Native archive waits have automated coverage. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48920411141) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48920409072) |
| [P2 · #1248](https://github.com/ch-leon/nrl-sim/issues/1248) | [#1261](https://github.com/ch-leon/nrl-sim/pull/1261) · [`07dd57dc`](https://github.com/ch-leon/nrl-sim/commit/07dd57dca1e3f31f07cea901f716d02e95184f01) | 364 tests. The same eight browser cases passed. Title reads dropped to six per three populated slots. The parent is #1254. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48921753657) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48921750666) |
| [R3 · #1252](https://github.com/ch-leon/nrl-sim/issues/1252) | [#1258](https://github.com/ch-leon/nrl-sim/pull/1258) · [`c71e00f1`](https://github.com/ch-leon/nrl-sim/commit/c71e00f167eb0b375a3b9e05ec1d89015821137f) | 140 tests. WebKit covered short and tall screens, keyboard dismissal, focus, trigger removal, resize and opening Squad before Pitch. The old fitness cell, unused colour helper and orphaned selectors are gone. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48921095807) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48921094849) |

### Save safety and dependencies

[Rollback](https://github.com/ch-leon/nrl-sim/pull/1257) merged before [lifecycle saves](https://github.com/ch-leon/nrl-sim/pull/1253). An older queued metadata update could publish after another tab had won the slot. The rollback change discards that update. The controlled cases included a matching or absent parked match, a changed match, a competing change during readback and deletion. The protection stops at the final ownership check. Web Storage offers no atomic transaction across the keys. [#1256](https://github.com/ch-leon/nrl-sim/issues/1256) tracks coordination if another writer takes over immediately after the check.

[Title inspection](https://github.com/ch-leon/nrl-sim/pull/1261) started on the [delete confirmation branch](https://github.com/ch-leon/nrl-sim/pull/1254). After #1254 merged, the remaining eight-file diff against main stayed identical. The repeat build, typecheck, 301 focused tests and eight Delete cases passed. The current intentional treatment of legacy saves is unchanged. Keep the proposed changes to validation and Settings separate.

### Finance and title measurements

A single cash runway read previously built 13 season views, seven home gate predictions and 22 ladders. It now builds none. The Board went from 18, 7 and 27 respectively to 5, 0 and 5. Opening Finance still produced 13, 7 and 22 and the same $1,200 weekly net.

The original 36 and 33 full-payload parse counts predated #1241. On the matched main baseline, title display parsed three careers 27 times without metadata and 24 times with matching metadata. The combined version used six in both cases, including retirement checks. It preserved the week, rank and Continue choice without writing a career.

Six paired mobile WebKit runs alternated the two builds. These are local medians in milliseconds. The second and third rows measure from the Continue tap.

| Journey | Fresh #1254 | Fresh with #1261 | Repeat #1254 | Repeat with #1261 |
| --- | ---: | ---: | ---: | ---: |
| Title to Continue visible | 188 | 153 | 99.5 | 70 |
| Continue to Grounds | 211 | 210.5 | 188.5 | 190 |
| Continue through to Squad | 330 | 328 | 245 | 251.5 |

The visible gain was on the title screen. These runs do not establish a speedup after tapping Continue.

### Combined browser checks and local timing

The combined checkout passed seven delayed Guide cases, menu behaviour at three viewport sizes and eight stale-deletion checks. The ten forced rollback interleavings also passed against the combined save code. WebKit and Chromium used isolated test careers.

The unchanged baseline runner in [main](https://github.com/ch-leon/nrl-sim/blob/58d53acaa027a8c1377b723d0a4560ef5e4fcf7a/scripts/e2e-perf.mjs) ran once on each checkout with the same Chromium, 844 × 390 viewport and 4× CPU throttle. Both passed all hard limits. These single observations cannot resolve the hosted timing failures. This version of the driver still waits for obsolete weekly summaries and does not verify actual match playback speed. [#1238](https://github.com/ch-leon/nrl-sim/pull/1238) addresses those limitations separately.

| Local timing in milliseconds | Main | Combined | Limit |
| --- | ---: | ---: | ---: |
| Title | 407 | 293 | 3,500 |
| Start to Grounds | 1,181 | 1,051 | 2,750 |
| Match handoff | 306 | 292 | 1,000 |
| Longest handoff block | 129 | 129 | 300 |
| Weekly advance | 674 | 631 | 2,250 |

Total compressed JS and CSS grew by 1,346 bytes to 1,154,740 bytes. Both builds exceed the existing 590 KB bundle warning. No timing or bundle limits were changed.

### Hosted failures and release gates

The first QA performance runs exceeded the original limits below. Keep the failing runs as evidence for [#1242](https://github.com/ch-leon/nrl-sim/issues/1242). Times are milliseconds. A bold value exceeded the limit.

| First hosted run | Start to Grounds ≤ 2,750 | Week ≤ 2,250 | Handoff ≤ 1,000 |
| --- | ---: | ---: | ---: |
| [Finance #1250](https://github.com/ch-leon/nrl-sim/actions/runs/48919815788/job/150455913813) | **2,898** | **2,394** | 847 |
| [Guide #1251](https://github.com/ch-leon/nrl-sim/actions/runs/48919848855/job/150456025841) | **2,835** | **2,463** | **1,001** |
| [Lifecycle saves #1253](https://github.com/ch-leon/nrl-sim/actions/runs/48920115115/job/150456932924) | 2,576 | **2,620** | **1,025** |

The [hosted WebKit match group on #1253](https://github.com/ch-leon/nrl-sim/actions/runs/48920118225/job/150456939000) passed 84 checks and failed one. At 667 × 375, Undo succeeded and the returning Recruit card detached while the test scrolled to sign again. The same unmodified tutorial passed all 11 steps locally on main, #1253 and the combined checkout. The hosted failure remains unresolved.

On main, two additional WebKit checks at 667 × 375 and 844 × 390 allowed a second selection immediately after Undo. Both retained the selected card, squad size and balance when the original animation finished. These checks do not explain the hosted failure.

One repeat of the failed performance job was requested on each of the same three revisions. No successful job was repeated. The unchanged limits still apply.

**Snapshot at 13:04 Brisbane time on 12 December.** All eight remote heads matched the local revisions in the table. [Recruit advice](https://github.com/ch-leon/nrl-sim/actions/runs/48920514364) and [delete confirmation](https://github.com/ch-leon/nrl-sim/actions/runs/48920409072) passed hosted QA. The other six QA workflows were queued or running, including all three performance repeats. CI was still pending across the eight drafts, with one known failed WebKit job on #1253. The links above show live status. No independent verdict is recorded for these eight revisions. Each needs an independent checker, green CI including WebKit and passing QA before merge. Repeat review on any changed revision.

## Independent Codex review and integration

**17:27 Brisbane time on 12 December.** All eight follow-up PRs have merged. The separate [half-time layout fix](https://github.com/ch-leon/nrl-sim/pull/1264) also merged. Leon requested separate Codex reviewers for this batch. Three fresh sessions reviewed the storage, title and UI changes against their issue criteria. They reported defects and rechecked the corrected revisions. The table below supersedes the original draft revisions and timing results above.

| Change | Reviewed head | Checker | Hosted checks | Main |
| --- | --- | --- | --- | --- |
| [Save rollback · #1257](https://github.com/ch-leon/nrl-sim/pull/1257) | [`af6d0576`](https://github.com/ch-leon/nrl-sim/commit/af6d05768c862ce306a3685be984b4d5c23b08ea) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48938415286) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48938412320) | [Merged `9e868edd`](https://github.com/ch-leon/nrl-sim/commit/9e868edd16895a71dd460d2854e69c9660095861) |
| [Finance calculations · #1250](https://github.com/ch-leon/nrl-sim/pull/1250) | [`63bb5289`](https://github.com/ch-leon/nrl-sim/commit/63bb52895904179b6ccca4eb587de53b0a800038) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48919817463) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48919815788) | [Merged `0b5e441c`](https://github.com/ch-leon/nrl-sim/commit/0b5e441c8371242c4e5a8655e71aef83dc88e15e) |
| [Guide navigation · #1251](https://github.com/ch-leon/nrl-sim/pull/1251) | [`2e469607`](https://github.com/ch-leon/nrl-sim/commit/2e46960797661c1813e2aa42e1c997bc462ba740) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48934697979) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48934694113) | [Merged `b08670cd`](https://github.com/ch-leon/nrl-sim/commit/b08670cdfa78c9e9e4ae342586d1d2bed224aff8) |
| [Recruit advice · #1255](https://github.com/ch-leon/nrl-sim/pull/1255) | [`36bbd704`](https://github.com/ch-leon/nrl-sim/commit/36bbd70466132dbb1c792dc527a8c675c47deb58) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48934198230) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48934200091) | [Merged `bfd41832`](https://github.com/ch-leon/nrl-sim/commit/bfd4183218882a79fa73aafeaa5901d0708d8248) |
| [Repeated saves on hide · #1253](https://github.com/ch-leon/nrl-sim/pull/1253) | [`79a7ca6a`](https://github.com/ch-leon/nrl-sim/commit/79a7ca6a24d7dc09992ff6b7ddeb9c6bb3837d3b) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48920118225) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48920115115) | [Merged `1a19f7eb`](https://github.com/ch-leon/nrl-sim/commit/1a19f7eb4bb43748e0710c72faaa627184469ac1) |
| [Stale delete confirmations · #1254](https://github.com/ch-leon/nrl-sim/pull/1254) | [`fcd9bf44`](https://github.com/ch-leon/nrl-sim/commit/fcd9bf44828f9ebb64ee3d8c7ab963d4a3d2e667) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48934172642) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48934168768) | [Merged `a61d5266`](https://github.com/ch-leon/nrl-sim/commit/a61d52669bedf6bccd218bcfb372b150450556a0) |
| [Title slot reads · #1261](https://github.com/ch-leon/nrl-sim/pull/1261) | [`ae13e752`](https://github.com/ch-leon/nrl-sim/commit/ae13e7522acf143852e7c9e37500754f07142095) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48934434027) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48934428947) | [Merged `6ba5e90c`](https://github.com/ch-leon/nrl-sim/commit/6ba5e90c9dcf40769b7f9897812924e43d95fc8a) |
| [Squad and Recruit menus · #1258](https://github.com/ch-leon/nrl-sim/pull/1258) | [`c71e00f1`](https://github.com/ch-leon/nrl-sim/commit/c71e00f167eb0b375a3b9e05ec1d89015821137f) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48921095807) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48921094849) | [Merged `d06daf1b`](https://github.com/ch-leon/nrl-sim/commit/d06daf1bdd382ba9eadf284d9b0da44e12587a49) |
| [Half-time card layout (CI fix) · #1264](https://github.com/ch-leon/nrl-sim/pull/1264) | [`27ce4699`](https://github.com/ch-leon/nrl-sim/commit/27ce4699b126d56bcdb4d26060883110e834b9fa) | Approved | [CI passed](https://github.com/ch-leon/nrl-sim/actions/runs/48937614995) · [QA passed](https://github.com/ch-leon/nrl-sim/actions/runs/48937563813) | [Merged `53f82f3c`](https://github.com/ch-leon/nrl-sim/commit/53f82f3c6b6555fda91215b05d8830c202adbad4) |

### Corrections from review

- Rollback restores the previous pair after a damaged match write or unreadable career verification. An older pending metadata update cannot overwrite a competing revision during match staging. Loading checks the full fixture identity before treating a parked match as a conflict with a pending challenge. In two regression tests, a failed UK import left an Australian career playable with Showground booked or coaching. [#1256](https://github.com/ch-leon/nrl-sim/issues/1256) still tracks the race after the final check.
- Delete captures its target after legacy promotion in #1254. The title optimisation in #1261 keeps the full set of keys from before classification and updates only the two keys it promotes itself. A change to a hidden legacy career, parked match or metadata now invalidates the target. A future-version replacement cannot be promoted by the previous career’s classification.
- Guide requests yield to newer dialogs, matches and bye weeks. Abandoned loading screens are removed without closing the newer dialog. WebKit made a new request on the same page after the first fetch failed.
- Recruit displays the player actually displaced and keeps the original eligible tie order for Coach’s Pick, Cards and List. The two layouts were tested with equal fees and ratings.

### Verification on the reviewed combination

A temporary checkout combined the six remaining maintenance changes and the half-time layout fix with [main after #1250](https://github.com/ch-leon/nrl-sim/commit/0b5e441c8371242c4e5a8655e71aef83dc88e15e) without conflicts. The tree was `bb65cbe3ea2adf68f84c45cf7d0e07a2574216f7`. TypeScript and the production build passed. The full suite passed **7,570 tests across 566 files**. The combined browser runs passed ten competing-import and eight stale-delete cases, Guide reconnect, kickoff, bye and navigation cases, the Squad and Recruit menus at three sizes and 117 landscape checks at 667 × 375, 844 × 390 with safe areas and 956 × 330. Each of the three tutorial walks passed all eleven steps, including signing, Undo and re-signing. The Recruit List and Cards journeys also passed on the eight maintenance changes before the layout fix. These checks used browsers. No physical iPhone test was run.

The updated six paired WebKit samples used the same three careers and alternated order. Title to Continue medians fell from 191 to 152.5 ms fresh and 105 to 74 ms on repeat. Fresh Continue to Grounds took 212 and 208.5 ms respectively. Repeat took 188 and 192.5 ms. Full payload parses fell from 27 or 24 to six. Week, rank and Continue choice stayed correct.

Two local runs used the same pinned League career with Chromium throttled at 4×. Each advanced 2 + 1 + 1 weeks in its three measured calls.

| Local run | Title | Start to Grounds | Match handoff | Week |
| --- | ---: | ---: | ---: | ---: |
| Main after #1250 | 395 ms | 1,313 ms | 305 ms | 663 ms |
| All nine PRs | 300 ms | 1,044 ms | 300 ms | 672 ms |

We measured each build once. All hard timing budgets passed. The 1,128 KB compressed bundle still exceeded the 590 KB warning. The hosted timing variation remains tracked in [#1242](https://github.com/ch-leon/nrl-sim/issues/1242). No thresholds were changed.

### WebKit and hosted performance

The [first](https://github.com/ch-leon/nrl-sim/actions/runs/48920118225/job/150456939030) and [second](https://github.com/ch-leon/nrl-sim/actions/runs/48920118225/job/150501306343) WebKit screenshots from #1253 showed all three defence names clipped in the half-time plan. The [rollback PR](https://github.com/ch-leon/nrl-sim/actions/runs/48933993367/job/150503555575) hit the same problem. A two-line summary and a two-line attack name reproduced it on main. [#1264](https://github.com/ch-leon/nrl-sim/pull/1264) saved 16 px by reducing the gap between sections, with the same text and tap targets. The regression case failed before the change and passed after it. A separate reviewer saw 150 px of content in 150 px of space without scrolling and tapped Start 2nd half. The rollback patch kept the same Git patch ID on the new base and passed independent review again.

All nine performance jobs passed with the original hard limits. Results are in ms. Each completed four weeks across three measured advances. Runner variability remains significant. For example, [one title attempt](https://github.com/ch-leon/nrl-sim/actions/runs/48934428947/job/150504202137) took 3,376 ms to reach Grounds and 2,571 ms per week on the same SHA as the passing title run. [The main control](https://github.com/ch-leon/nrl-sim/actions/runs/48934321481) also missed the startup budget. More samples are needed to establish a repeatable speedup. The aggregate QA links above include the other two required jobs.

| Hosted performance job | Grounds ≤ 2,750 | Week ≤ 2,250 | Handoff ≤ 1,000 | Longest handoff task ≤ 300 |
| --- | ---: | ---: | ---: | ---: |
| [#1257](https://github.com/ch-leon/nrl-sim/actions/runs/48938412320/job/150517232970) | 2,473 | 1,925 | 796 | 201 |
| [#1250](https://github.com/ch-leon/nrl-sim/actions/runs/48919815788/job/150501423359) | 2,371 | 1,668 | 640 | 161 |
| [#1251](https://github.com/ch-leon/nrl-sim/actions/runs/48934694113/job/150505080957) | 2,132 | 1,571 | 658 | 187 |
| [#1255](https://github.com/ch-leon/nrl-sim/actions/runs/48934200091/job/150503528087) | 2,747 | 2,228 | 892 | 240 |
| [#1253](https://github.com/ch-leon/nrl-sim/actions/runs/48920115115/job/150503895642) | 2,181 | 1,875 | 877 | 252 |
| [#1254](https://github.com/ch-leon/nrl-sim/actions/runs/48934168768/job/150516503651) | 2,087 | 1,907 | 754 | 194 |
| [#1261](https://github.com/ch-leon/nrl-sim/actions/runs/48934428947/job/150514707447) | 1,510 | 1,340 | 529 | 141 |
| [#1258](https://github.com/ch-leon/nrl-sim/actions/runs/48921094849/job/150460222307) | 2,695 | 1,794 | 740 | 204 |
| [#1264](https://github.com/ch-leon/nrl-sim/actions/runs/48937563813/job/150514470441) | 2,013 | 1,471 | 654 | 173 |

### Integration and deployment

The [merged source](https://github.com/ch-leon/nrl-sim/commit/bfd4183218882a79fa73aafeaa5901d0708d8248) has the same Git tree as the tested combination above. All eight requested PRs and the separate [layout fix](https://github.com/ch-leon/nrl-sim/pull/1264) merged into main. GitHub confirmed that each merged head matched its review, that all 12 CI and three QA jobs passed per PR and that all nine issues closed. The 41 changed files include the fixes, tests and hub notes.

The two pairs landed in dependency order. Delete protection preceded the slot-read optimisation. The half-time fix enabled the rollback check, and rollback preceded the lifecycle change. After the title changes landed, a combined check of the save branches passed 321 tests and 18 browser cases against that new base.

Two other initial checks needed investigation. The [Recruit pairing check](https://github.com/ch-leon/nrl-sim/actions/runs/48934198230/job/150503851654) passed three local runs on its branch and two on the combined build. A [tutorial check](https://github.com/ch-leon/nrl-sim/actions/runs/48937614995/job/150514629535) reported that the Sign button was outside the highlight. The saved screenshot showed it inside. The three local tutorial journeys passed. Both failed jobs passed on the same revisions when repeated on GitHub.

The [GitHub Pages deployment](https://github.com/ch-leon/nrl-sim/actions/runs/48943445827) and [Cloudflare dev deployment](https://github.com/ch-leon/nrl-sim/actions/runs/48943445875) passed. Fresh WebKit sessions at 667 × 375 on [Pages](https://ch-leon.github.io/nrl-sim/) and [dev](https://nrl-sim-dev.pages.dev/) both showed build `bfd4183`. Back from setup showed three empty slots. Choosing slot 2 returned to setup with no page errors. The five logo taps also unlocked developer settings in a disposable dev session. No production release was tagged.

[CI on the merged main branch](https://github.com/ch-leon/nrl-sim/actions/runs/48943445860) passed all 12 jobs. WebKit reported 842 successful checks across the text (168), portrait (221), match (91) and screens (362) groups. The [Android test APK build](https://github.com/ch-leon/nrl-sim/actions/runs/48943445895) passed. This confirms the build only. Device testing is still open.

## Remaining maintenance and save coordination

These entries cover the maintenance PRs that remained open after the second batch. The earlier review tables describe their original revisions. The benchmark, renderer, storage and match results below distinguish the tested version from earlier failures.

### Review findings and retests

- [Week Start · #1260](https://github.com/ch-leon/nrl-sim/pull/1260) fixed the order of a Semi Final check. It now observes the payout receipt and waits for it to detach before inspecting the card. All existing assertions on content, reload and paying once remain. The focused WebKit run covered 25 cases, including normal and reduced motion.
- [Worker recovery · #1236](https://github.com/ch-leon/nrl-sim/pull/1236) retained the reviewed code through a conflict in the feature log. The reviewer ran 58 tests covering neighbour settlement, lane restart, stale replies, throwing observers, checkpoint retention and 20 deterministic results.
- [Timing driver · #1238](https://github.com/ch-leon/nrl-sim/pull/1238) now distinguishes a valid 4× sample from an interrupted or stalled one. The separate reviewer verified 42 tests. At the same revision, [attempt one](https://github.com/ch-leon/nrl-sim/actions/runs/48897068155/job/150378235062) missed startup by 194 ms. [Attempt two](https://github.com/ch-leon/nrl-sim/actions/runs/48898009048/job/150388801853) missed the weekly limit by 77 ms. [Full QA](https://github.com/ch-leon/nrl-sim/actions/runs/48948431528) then passed, including the phone and desktop season playthrough. The timing limits and week boundaries stayed unchanged.
- [Squad and rival dialogs · #1239](https://github.com/ch-leon/nrl-sim/pull/1239) had three separate focus problems. A keyboard-activated switch could leave focus on the document. Back from a rival player could lose focus. A reopened list could then focus a row below the viewport. Regression checks failed before each fix. WebKit and Chromium passed at 844 × 390 and 667 × 375. An independent WebKit check preserved the pending Play Week decision ID and week after Club and Squad toggles. The reviewer also ran 74 tests.
- [Production dependency · #1240](https://github.com/ch-leon/nrl-sim/pull/1240) changes the single DOMPurify lock entry from 3.4.17 to 3.5.1. A fresh install resolved both PostHog packages to that version. The production audit reported zero findings. The full tree still had 24 findings at the earlier audit. Broader toolchain upgrades remain outside this change. The 56 analytics tests and intercepted WebKit journey passed without sending events to the analytics service.

### Smaller web builds

[Shared worker · #1266](https://github.com/ch-leon/nrl-sim/pull/1266) moves the web worker into the page's Rollup build. The output now contains one shared simulation. The native package keeps an independent worker for its obfuscation step. Development still uses Vite's worker URL.

| Comparable root release builds without an analytics key | Original | Revised | Change |
| --- | ---: | ---: | ---: |
| Compressed JS and CSS across all files | 1,151,962 B | 1,074,981 B | −75.2 KiB |
| Initial scripts, module preloads and CSS | 912,584 B | 913,768 B | +1.2 KiB |
| Initial file count | 2 | 4 | +2 |
| Inputs read by the standalone card preview | 270 | 55 | −215 |

The total is still above the 590 KiB warning. Initial load includes two additional module requests. This work reduces total transfer and offline cache content. It does not establish faster startup.

The first independent review found that Workbox wrote into the normal build directory even with Vite's output disabled. The test now uses a temporary directory and removes it. Service-worker and Workbox hashes stayed unchanged during a repeat. Shared chunk names were also missing from the crash frame allowlist. The test now verifies retained positions, discarded URLs and rejection of a similar private name.

The [hosted screens failure](https://github.com/ch-leon/nrl-sim/actions/runs/48949553463/job/150553703897) exposed a dependency through currency labels from the standalone card renderer to the match worker. The esbuild fixture could not resolve a Vite-only import. Currency labels and descriptions now live with their static definitions. Their keys and wording are unchanged. Six standalone WebKit layouts and 138 focused tests passed locally. The reviewer confirmed the card and art bundles have no match worker dependency.

Real module workers ran in WebKit and Chromium on the root and Pages paths, the development server and the obfuscated iOS web build. For 60, 80 and 100 metre fields, the background results, Skip results and 66 replay snapshots matched the original browser-specific SHA-256 digests. Chromium reloaded offline at both paths and ran all three workers from the cached worker and simulation. Testing the iOS web assets did not exercise a device install.

### Timing investigation

[Hosted variability · #1242](https://github.com/ch-leon/nrl-sim/issues/1242) uses the Broken Hill fixture with seed `441270272`, 844 × 390, DPR 2 and CPU ×4. The opening 15-second sample must verify the actual playback rate and clock progress. The same three advance calls covered two weeks, one week and one week. The four-second Week Start receipt is outside the timed advance.

| Hosted job | Start to Grounds | Handoff block | Per week | Calls in ms |
| --- | ---: | ---: | ---: | --- |
| Existing hard limits | 2,750 ms | 300 ms | 2,250 ms | Same weeks per call |
| [Worker recovery](https://github.com/ch-leon/nrl-sim/actions/runs/48948658852/job/150550398339) | 1,982 ms | 151 ms | 1,621 ms | 723, 3,514, 2,247 |
| [Corrected driver](https://github.com/ch-leon/nrl-sim/actions/runs/48948431528/job/150549683737) | 2,424 ms | 193 ms | 1,908 ms | 811, 3,789, 3,030 |
| [Lockfile, first attempt](https://github.com/ch-leon/nrl-sim/actions/runs/48948658378/job/150550397674) | 2,836 ms | 248 ms | 2,450 ms | 977, 4,877, 3,947 |

A local instrumented run on the previous driver attributed 245 ms and 194 ms to two individual background worker replies. The runner adds 735 ms and 582 ms respectively to model ×4 CPU throttling outside the page. The longest main-thread tasks were 77 ms and 92 ms in those two calls. A separate capture with the corrected driver confirmed no match job in the two-week advance and one in each of the following two advances. The latter used seeds `1048838976` and `961704938`. Deterministic setup generates the career for these runs. The local breakdown cannot establish the cause of an individual hosted timing miss.

Sampling 12 executions of the two captured jobs put most of the observed CPU cost in the main simulation step, assigning targets and player movement. Caching the player body array preserved whole-result hashes but made both jobs slower in a disposable trial. The two local medians rose from 153.2 to 165.3 ms and from 159.4 to 178.2 ms. The trial was discarded. No match outcome, physics or artificial worker delay was changed.

### Coordinating two tabs

[Save writers · #1256](https://github.com/ch-leon/nrl-sim/issues/1256) covers the narrower window still open after #1257 and #1254. An injected competing write after the last ownership check produced a mismatched save and match during save and rollback. The delete probe left the newer match without its career. A separate lock experiment ran 25 checks, including navigation, close, recovery, cancellation, namespace isolation and the native mirror. The first real two-tab UI test on the existing build entered the same career twice.

The chosen interaction keeps the second tab on the title screen, explains how to retry and leaves the other slots available. A later retry must reopen the latest career and its current parked match. An older tab that has not loaded the coordinating code cannot participate. Existing byte and recovery checks still matter.

[PR #1267](https://github.com/ch-leon/nrl-sim/pull/1267) implements the chosen interaction. Web Locks cover a specific slot in its career namespace. A second tab can use another slot immediately. The retry message is persistent on the affected card. The game gives up ownership on trusted pagehide after checkpointing the match and flushing the save. Returning from the back-forward cache reloads the page. A developer switch checks every slot it can restore.

The early 25-check experiment used a custom navigation handler. The integrated browser tests exposed a gap that it missed. Real Chromium navigation restored tick 0 despite reaching tick 25, even with a capture listener. The game now saves the live match, career and metadata in one synchronous callback. Both WebKit and Chromium navigated away at tick 25 and read back tick 25 at all three sizes. At the first sample after retry, the game had advanced to the following ticks.

| Browser | 568 × 320 | 667 × 375 | 844 × 390 |
| --- | ---: | ---: | ---: |
| WebKit | 33 | 33 | 31 |
| Chromium | 26 | 30 | 28 |

The second tab also tried Continue, New club and confirmed Delete. The original slot, its metadata, recovery and match stayed unchanged. The test imported and played another career while the owner was still open. A delayed import first overwrote a new club created while the lock was pending. The fix rereads the selected destination under the lock. Both engines kept the new club at all three sizes. The first WebKit delay hook sometimes disappeared while the file picker was open. Installing the hook before page boot made the pending request observable.

An independent review reproduced two failures in WebKit. Cancel while waiting to delete a retired archive still deleted it, and a numbered League slot hid a legacy Classic save from the archive scanner. The reviewer also found a stale playtest marker could recreate a previously saved preset. Five new regression cases failed before the fixes and passed afterward. Developer preference changes also preserve a newer playtest marker.

The storage fixture now enters through the game's import, rollback and confirmed deletion paths. A peer attempts a real write from inside each final storage operation. The test verifies the entire surviving pair, the metadata checksum and recovery, and a successful write by the peer after release. It passed on WebKit and Chromium with and without the shared worker. The initial combined run exposed two test assumptions. The isolated boot test needed the new release function. A settled-week test still assumed there was no session. It now checks that obsolete and unrelated locks cannot block a held session, with no extra lock request at settlement.

Both Codex reviewers approved [`6cb050b8`](https://github.com/ch-leon/nrl-sim/commit/6cb050b88e392a47cb1f6bdf20d6181167691d65). One ran 354 focused tests and independently verified the browser tests. The other verified the UI and confirmation behaviour and rechecked the isolated boot test. The final production code passed 792 targeted tests locally.

This protection needs the updated game in both tabs and Web Locks in the same storage partition. Browsers without Web Locks retain the previous byte checks. A browser crash can interrupt a multi-key save. The native mirror copies local writes asynchronously. No physical phone or native install was tested.

### Matched local comparison

The control used the same corrected driver, worker recovery, dialog fixes and dependency lockfile as the candidate. Adding the shared web worker lowered total bytes without a clear change in local play speed. Both runs met every hard limit, used seed `441270272`, covered 2 + 1 + 1 weeks and reached season 2.

| Local measurement | Control | Shared worker |
| --- | ---: | ---: |
| Title | 309 ms | 313 ms |
| Start to Grounds | 1,101 ms | 1,120 ms |
| Match handoff | 309 ms | 304 ms |
| Longest handoff block | 136 ms | 136 ms |
| Skip | 916 ms | 923 ms |
| Week average | 686 ms | 676 ms |
| Game time in 15 seconds of verified 4× playback | 67 s | 68 s |

### Final save review

The [hosted portrait test](https://github.com/ch-leon/nrl-sim/actions/runs/48952883086/job/150564129854) on `6cb050b8` read the playtest Reset message while the operation was still acquiring locks. The refusal was correct but late. [The fix](https://github.com/ch-leon/nrl-sim/commit/ff67cf3ac9365833dfd24f1ba3cde2247f2d6148) shows the reason immediately and repeats the check after acquiring the locks. Successful resets wait for the panel to close before the test reads stored settings. Both reviewers approved this revision. The storage reviewer repeated type checking, 104 tests, the two affected WebKit journeys and the save, rollback and delete races in both engines. The implementation check covered 162 local tests and four WebKit checks.

The [same superseded revision](https://github.com/ch-leon/nrl-sim/actions/runs/48952879169/job/150564102917) reached season 2 but exceeded three limits. Start took 2,959 ms, weeks averaged 2,534 ms and the longest advance block took 322 ms. The replacement PR revision received complete CI and QA runs.

### Redundant work in League movement

[PR #1268](https://github.com/ch-leon/nrl-sim/pull/1268) follows [#1242](https://github.com/ch-leon/nrl-sim/issues/1242). A player outside the side under a retreat obligation can bypass the line check. A second check for marker status is only relevant before the dummy half takes over in a handover ruck. The initial check still records a defender crossing the legal line. A new regression test counted three reads in open play on the original code. The revised code needs two, one for targeting and another after movement. The lead marker still takes his position at a handover. All 49 defensive retreat tests passed.

I captured two jobs from the League worker, bundled the original and trial code with esbuild on Node 22 and verified the whole returned match on each run. After four warmups per case, each series measured 30 pairs per fixture with a shuffled execution order. The second series reversed the module order. The table gives median durations and the median percentage change within pairs. The use of paired ratios means the percentage can differ from the ratio of the two median durations.

| Fixture seed | Series | Original | Revised | Paired change | Quicker pairs |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1048838976 | 1 | 55.97 ms | 53.82 ms | −3.77% | 30/30 |
| 961704938 | 1 | 56.47 ms | 53.41 ms | −4.05% | 28/30 |
| 1048838976 | 2 | 56.23 ms | 54.27 ms | −3.77% | 30/30 |
| 961704938 | 2 | 55.83 ms | 54.03 ms | −2.95% | 29/30 |

The revised simulation was quicker in 117 of 120 comparisons. Combining two roster loops added no consistent benefit and was discarded. A separate comparison built the actual PR source and baseline. All 122 serialized results matched byte for byte, including the original two fixtures and 120 variations of seed and weather. This is evidence about match simulation cost. It cannot establish the effect on the full weekly journey or startup.

### Startup and full-journey measurements

I measured the save and renderer separately in disposable builds. An instrumented local League setup took about 81 ms, with around 10 ms in write and reload work. Two writes of roughly 450 KB took about 2 ms each. Chromium profiles also showed audio setup, WebGL initialization, texture uploads, pixel buffer writes and layout. These samples identify where the browser spent time. The individual measurements vary with load and instrumentation.

The texture trial painted each canvas before registering it with Phaser. This avoided uploading an empty canvas and then refreshing it. At 844 × 390, DPR 2 and CPU ×4, three original and four trial openings completed using the same startup interactions. Another original run timed out at league confirmation. I kept that failure separate from the completed times.

| Measurement | Existing path | Prefilled canvas trial |
| --- | ---: | ---: |
| Median canvas uploads | 162 | 74.5 |
| Uploads for 16 tile textures | 32 | 16 |
| Sum of median phase times through usable Grounds | 1,105 ms | 1,099 ms |

All 66 texture canvases had identical pixels between builds. The small timing difference was within the variation between runs. The change would also bypass the Phaser canvas pool for other artwork. The release keeps the current texture path.

A local Chromium comparison used seed `441270272` and timed three calls for 2 + 1 + 1 weeks. Both journeys played a match, verified 67 game seconds in the 15-second 4× sample and reached season 2. The earlier control ran alongside League unit tests, so the absolute difference cannot be attributed to the patch. The isolated pairs above give a more reliable measurement of simulation cost.

| Local journey | Start to Grounds | Handoff | Skip | Advance calls | Average per week |
| --- | ---: | ---: | ---: | --- | ---: |
| Shared worker and storage revision `6cb050b8` | 1,267 ms | 297 ms | 1,513 ms | 253, 2,108, 1,519 ms | 970 ms |
| Storage revision `ff67cf3a` with [#1268](https://github.com/ch-leon/nrl-sim/pull/1268) | 1,022 ms | 303 ms | 853 ms | 191, 1,313, 1,080 ms | 646 ms |

The combined run met all hard limits. This perf build measured 1,081,245 bytes of compressed JS and CSS across 17 files and 920,015 bytes for the initial four. Its total still exceeds the advisory 590 KiB threshold. The root release comparison above uses a different build configuration.

### WebKit group timings

[PR #1270](https://github.com/ch-leon/nrl-sim/pull/1270) uses the section durations recorded in [#1269](https://github.com/ch-leon/nrl-sim/issues/1269). It keeps the four jobs and the timeouts chosen in [#1229](https://github.com/ch-leon/nrl-sim/pull/1229). Week Start stays in the job that installs its recording encoder. The names of all 62 sections appear exactly once and the order within each job follows the existing full run. The independent reviewer also compared the 22 dedicated CLI modes, default order and handling of invalid or combined flags.

The measurements below are seconds of browser checks. Setup, waiting for a runner and uploading artifacts are separate. The first three samples predate the Squad dialog check. Each calculation includes every section measured in the source run.

| Source | Previous longest | Projected match | Text | Screens | Portrait | Reduction in longest |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| [#1238](https://github.com/ch-leon/nrl-sim/actions/runs/48897067088) | 2,522 | 890 | 1,076 | 1,160 | 911 | 54.0% |
| [#1236](https://github.com/ch-leon/nrl-sim/actions/runs/48948662116) | 2,576 | 897 | 1,077 | 1,189 | 1,069 | 53.8% |
| [#1240](https://github.com/ch-leon/nrl-sim/actions/runs/48948661929) | 1,923 | 895 | 895 | 895 | 741 | 53.5% |
| [#1239](https://github.com/ch-leon/nrl-sim/actions/runs/48949700195) | 2,115 | 888 | 981 | 966 | 984 | 53.5% |

Three earlier runs reached the old 45-minute timeout. GitHub reported the timeout on each. The completed screens sections already accounted for [2,619 s in 42 sections](https://github.com/ch-leon/nrl-sim/actions/runs/48868951745/job/150279892574), [2,634 s in 44 sections](https://github.com/ch-leon/nrl-sim/actions/runs/48820500464/job/150107712040) and [2,628 s in 42 sections](https://github.com/ch-leon/nrl-sim/actions/runs/48812753328/job/150080226925). None counts a missing section as taking zero seconds. Only the four complete, green samples contributed to the projection.

The [live CI run](https://github.com/ch-leon/nrl-sim/actions/runs/48954981808) ran each of the 62 sections once. The match group took 897 seconds of checks, text took 1,026, screens took 989 and portrait took 763. These sums exclude setup, queue and upload time. Runner speeds vary. Applying the previous groups to those same 62 timings gives 2,194 seconds in the longest group. The observed 1,026 seconds is 53.2% shorter on that comparison.

All 22 dedicated CLI modes remain available. The screenshots for Squad dialog are in the match artifact, the general screens tour in text, and individual challenges in portrait. The Week Start recording and two-tab evidence remain in screens. The 53.2% is a comparison of browser section durations. The workflow still runs all the same work and a job may also wait for a runner.

### Weekly stop reasons and driver time

I ran a separate instrumented copy of the combined build to identify pauses in the [#1242](https://github.com/ch-leon/nrl-sim/issues/1242) journey. These values are local milliseconds from one run. The official checks use the uninstrumented builds. The opening fixture, seed, viewport, playback and 2 + 1 + 1 weeks matched. This instrumented run also reached season 2.

| Call | Weeks | Stop | Whole call | Game advance | Worker reply | Additional worker throttle | Tap return | Check for prompts |
| --- | ---: | --- | ---: | ---: | ---: | ---: | ---: | ---: |
| 1 | 2 | Decision, The old head offers a hand | 182 | 144.1 | None | None | 21 | 70 |
| 2 | 1 | Entry deadline, Big Mick's Break the Line | 1,267 | 903.7 | 189.9 | 570.4 | 14 | 422 |
| 3 | 1 | Decision, Bring your gumboots | 1,051 | 699.8 | 142.6 | 434.4 | 13 | 405 |

| Call | Storage API | Save path | HUD render | Phaser pre-render to post-render | Frames |
| --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 2.0 | 17.9 | 5.8 | 12.8 | 6 |
| 2 | 2.4 | 15.5 | 6.4 | 246.0 | 128 |
| 3 | 2.0 | 12.2 | 7.8 | 201.1 | 106 |

The game advance column measures the internal run until its stop. The whole call includes the menu action, prompts and waiting for the dock to finish. The prompt check overlaps the simulation and may tap a prompt. Frames can render while a worker reply is pending. Storage calls also occur inside the save path. Adding the columns together would double count work. Chromium throttles the page separately from worker execution, so the driver holds each worker reply for about three more times its measured duration. This accounts for much of the spread on the two match weeks. The four-second Week Start receipt stays outside these calls. No waits or limits changed.

### Final coordination and Contracts review

The [earlier WebKit run on the save PR](https://github.com/ch-leon/nrl-sim/actions/runs/48954057666/job/150567878963) caught a distinction between a busy career and one that changed before an import started. The failure screenshot showed the new club, its intact save and the message to close the other tab. Playwright can finish closing the owner before the browser releases its lock. A delayed close reproduced the failed expectation in WebKit and Chromium. A test-only lock request now queues behind the owner to make sure the import sees the newly filled, released slot. The actual import still requests immediate access. The other test still requires immediate refusal for a busy career, use of another slot, a deliberate retry and resumed match progress.

Both independent Codex reviewers approved [the final revision](https://github.com/ch-leon/nrl-sim/commit/dec2fb65ddb6b41c8eaa81d502e40320b4dafb7c). The storage reviewer repeated the pending import and two-tab scenarios on WebKit and Chromium. The other timeout on the previous run was an actionability wait on an already selected Cards button. The unchanged Squad dialog check passed locally and in its own WebKit group. On the final commit, type checking, all 7,635 tests across 570 files, the production build, intercepted analytics, 28 WebKit League checks, three developer settings checks and all three writer boundaries in both browsers passed. The release build here measured 1,077,690 compressed bytes overall and 916,477 on initial load.

A separate [main run](https://github.com/ch-leon/nrl-sim/actions/runs/48957943636/job/150580356904) lost its WebKit page during a Drills screenshot. Drills passed at both sizes on the exact local build, including all seven animations. The [hosted repeat](https://github.com/ch-leon/nrl-sim/actions/runs/48957943636/job/150587760393) passed with the same code.

The [final save branch](https://github.com/ch-leon/nrl-sim/actions/runs/48958978054/job/150583504542) passed all three storage checks but exposed [#1129](https://github.com/ch-leon/nrl-sim/issues/1129) in the larger-text Contracts flow. The first rows had disabled season 2 renewals. The old test fell back to a disabled row when the generated club had no eligible deal. The screenshot supported that explanation for this run. Prior reports also described an overlapping toast.

[PR #1282](https://github.com/ch-leon/nrl-sim/pull/1282) seeds a real initial squad, checks eligibility and verifies the centre of Renew before a physical tap. The second tap still uses the same coordinates. A missing eligible renewal is an explicit failure. The reviewer checked the game rules and screenshots. Both sizes queued Rhys Faleolo and kept the other players unchanged. All 20 Flow steps passed, including row order, reach, Sell, Cancel and the overwrite prompt.

### Performance checks on the integrated save code

The following jobs used the corrected 4× driver, the same first match and 2 + 1 + 1 weeks. Each reached season 2. The two PR workflows in the last two rows were launched together on separate hosted runners. The Contracts PR changes only the browser test. It runs the same game code as the main control.

| Build and attempt | Start to Grounds | Handoff block | Per week | Three calls in ms | Result |
| --- | ---: | ---: | ---: | --- | --- |
| [Save PR, first](https://github.com/ch-leon/nrl-sim/actions/runs/48958974705/job/150583498534) | 2,948 ms | 263 ms | 2,436 ms | 1,061 / 4,855 / 3,826 | Start and week over |
| [Save PR, same SHA](https://github.com/ch-leon/nrl-sim/actions/runs/48958974705/job/150589062809) | 2,858 ms | 311 ms | 2,448 ms | 930 / 4,938 / 3,923 | Start, block and week over |
| [Main f30a1b36](https://github.com/ch-leon/nrl-sim/actions/runs/48961201676/job/150590706098) | 2,259 ms | 183 ms | 1,652 ms | 803 / 3,541 / 2,264 | Pass |
| [Save PR in the comparison](https://github.com/ch-leon/nrl-sim/actions/runs/48961714895/job/150592213554) | 2,314 ms | 236 ms | 1,759 ms | 803 / 3,573 / 2,658 | Pass |
| [Contracts test in the comparison](https://github.com/ch-leon/nrl-sim/actions/runs/48961715619/job/150592215989) | 2,742 ms | 260 ms | 2,342 ms | 1,056 / 4,830 / 3,480 | Week over |

On the same local machine the unmodified production benchmark recorded 1,093 ms to Grounds and 690 ms per week on `f30a1b36`, then 1,064 and 727 ms on `dec2fb65`. The previous table shows the hosted week measurement can cross the threshold even without the save change. The paired jobs were on different hosts, so the difference cannot be treated as the effect of taking a slot lock.

The [next run on the same Contracts test revision](https://github.com/ch-leon/nrl-sim/actions/runs/48961715619/job/150597760417) took 3,058 ms to Grounds and averaged 1,881 ms per week. Only startup missed its target. After [the save change](https://github.com/ch-leon/nrl-sim/pull/1267) landed, [the identical test patch on the new base](https://github.com/ch-leon/nrl-sim/commit/c5847cf54e3e3661b78b3ce75ecab2c6c4ecceac) passed its independent review again. The [timed journey](https://github.com/ch-leon/nrl-sim/actions/runs/48963889610/job/150599154953) reached season 2. Start to Grounds took 2,294 ms. The three advances covered 2 + 1 + 1 weeks in 700 ms, 3,432 ms, 2,343 ms, averaging 1,619 ms per week. The 15-second 4× sample advanced the match clock by 68 seconds.

### Three consecutive hosted runs

Three sequentially dispatched GitHub performance runs on [main at 459cac54](https://github.com/ch-leon/nrl-sim/commit/459cac544d20bcb28614551a27a65a462f84de55) used the same AU League opening and first fixture against Broken Hill Brollys in wind, seed 441270272. All ran at 844 × 390, DPR 2 and CPU ×4. Each verified actual 4× playback for 15 seconds, skipped to full time, advanced 2 + 1 + 1 weeks in the three measured calls and reached season 2. The hard limits stayed at 2,750 ms to Grounds and 2,250 ms per week.

| Run | Start to Grounds | Per week | Three advance calls | 4× clock gain | Skip to full time | Season 2 choice | Missed limits |
| --- | ---: | ---: | --- | ---: | ---: | ---: | --- |
| [1](https://github.com/ch-leon/nrl-sim/actions/runs/48963855694/job/150599048370) | 1,654 ms | 1,476 ms | 760 ms, 2,968 ms, 2,175 ms | 67 s | 2,710 ms | 2,821 ms | None |
| [2](https://github.com/ch-leon/nrl-sim/actions/runs/48964231746/job/150600238140) | 2,456 ms | 2,489 ms | 1,044 ms, 5,037 ms, 3,875 ms | 69 s | 3,457 ms | 4,078 ms | Weekly average |
| [3](https://github.com/ch-leon/nrl-sim/actions/runs/48964608949/job/150601420921) | 2,750 ms | 2,483 ms | 991 ms, 5,090 ms, 3,850 ms | 68 s | 3,464 ms | 4,269 ms | Weekly average |

The three-run criterion is still open. The table includes every attempt in order. Keep the existing budgets and rerun the full series after another measured change.

The series is recorded on [#1242](https://github.com/ch-leon/nrl-sim/issues/1242). Across four weeks, the second and third runs needed to save 956 ms and 931 ms respectively. The two single-week advances, each with a background match, accounted for 93% and 94% of their increase over the first run. Startup passed three times, once exactly at its limit. The measured 2.95–4.05% improvement in paired simulation work covers only part of a weekly advance.

Next, measure the two background jobs on the same hosted runner against a control. Record actual compute and throttle times, prompt checks and long tasks for each call. These can overlap. Keep identical choices, fixtures, 4× playback, waits, week counts and budgets. The local timing breakdown alone cannot identify the source of the variation on GitHub.

### Two careers and a parked match on the live build

On [459cac54](https://github.com/ch-leon/nrl-sim/commit/459cac544d20bcb28614551a27a65a462f84de55), [Pages](https://ch-leon.github.io/nrl-sim/) and [Cloudflare dev](https://nrl-sim-dev.pages.dev/) both displayed their expected build identifier. Tests used new, disposable mobile WebKit contexts at 667 × 375 and DPR 2. They blocked third-party requests, outgoing writes and service workers. The two tabs in each test shared one site's local storage. One test retried at the league selection screen. The other used the visible controls and clock to verify a changed checkpoint.

1. The first tab started a club in slot 2. Continue in the other tab left the original bytes in place, kept the title visible and showed the close-and-retry message.
2. The second tab created a different club in slot 1, entered its league choice, reloaded and retried slot 2. The owner was still there. The other club and original slot were intact.
3. The owner went from the league choice to its opening trial. At 00:03 it navigated away and closed. Both sites saved tick 102 for fixture `au-career-3x8:trials:s1:i0:f0`.
4. In the second tab, Continue reopened the same match at 00:03. The competition, fixture, both teams and seed matched. Both club names were intact and neither page reported an error.

These tests cover two updated, cooperating pages in the same storage partition with Web Locks. A page that predates the lock, an unsupported browser, separate storage or a process killed before saving requires different evidence.

### Intermittent WebKit Drills failure

Both hosted failures affected the 844 × 390 case. In each job the smaller case and every other section completed. The two revisions have identical `drills.mjs` and `common.mjs`. The different steps leave the cause open.

| Job | Last completed step in the artifact | Failure |
| --- | --- | --- |
| [Main at f30a1b36](https://github.com/ch-leon/nrl-sim/actions/runs/48957943636/job/150580356904) | [Picked players at large text](https://github.com/ch-leon/nrl-sim/actions/runs/48957943636/artifacts/16610801041) | WebKit reported a target crash during the Chase the Ute screenshot on line 206. |
| [Contracts at c5847cf5](https://github.com/ch-leon/nrl-sim/actions/runs/48963893508/job/150599164369) | [Milk Crate Max Out](https://github.com/ch-leon/nrl-sim/actions/runs/48963893508/artifacts/16612538086) | The page, context or browser had closed during the next facility's Skip reach check on line 289. All 20 Flow checks passed, including both Renew tests. |

The full local screens group on the second revision passed all 102 checks in 16 sections. A separate `npm run e2e:webkit -- --drills-only` passed both sizes in 42 seconds, including all seven animations, Skip, reduced motion and persisted results. The hosted jobs still need a diagnosis. Capture the active drill, page crash and close events, browser disconnect and runner memory in the same job. Compare a fresh browser with the shared browser on the same runner. Keep every animation and touch assertion, and preserve the first failure.

The [repeat on the same Contracts commit](https://github.com/ch-leon/nrl-sim/actions/runs/48963893508/job/150604997174) passed all 102 checks. Drills took 66 seconds. Flow passed all 20 checks and League selection passed all 28. The first failures remain part of the verification record.

### Final maintenance release

All ten changes reached main through separate, independently reviewed PRs. For each PR, the reviewed SHA matched its final branch head. Each recorded an independent Codex approval and passed the 12 CI jobs and three QA jobs before merge. The table links the successful workflows. The earlier sections record failed attempts and fixes. Nine linked issues closed. [#1242](https://github.com/ch-leon/nrl-sim/issues/1242) remains open for weekly performance.

| Change | Issue | PR | Reviewed head | Hosted checks | Squash merge |
| --- | --- | --- | --- | --- | --- |
| Match worker recovery | [#1232](https://github.com/ch-leon/nrl-sim/issues/1232) | [#1236](https://github.com/ch-leon/nrl-sim/pull/1236) | [`c0574005`](https://github.com/ch-leon/nrl-sim/commit/c0574005d76b70cb7b629e1bf9a32e38dceb740b) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48948662116) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48948658852) | [`ae1858ee`](https://github.com/ch-leon/nrl-sim/commit/ae1858ee909bab3afcf303b8b81ccbad4221e71e) |
| Verified 4× performance run | [#1234](https://github.com/ch-leon/nrl-sim/issues/1234) | [#1238](https://github.com/ch-leon/nrl-sim/pull/1238) | [`ce911ce0`](https://github.com/ch-leon/nrl-sim/commit/ce911ce0ef935567b7f9e6babb974d1228281988) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48897067088) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48948431528) | [`8ddef64e`](https://github.com/ch-leon/nrl-sim/commit/8ddef64efe016c8414feb8d506a8de2d822eda97) |
| Squad dialogs and keyboard focus | [#1235](https://github.com/ch-leon/nrl-sim/issues/1235) | [#1239](https://github.com/ch-leon/nrl-sim/pull/1239) | [`b4f76e50`](https://github.com/ch-leon/nrl-sim/commit/b4f76e500723ed0c95ba2ad3a313ef9d10f1ee4f) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48949700195) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48949697375) | [`8c6f6782`](https://github.com/ch-leon/nrl-sim/commit/8c6f67822bc8def874fcc099da24d7daf050c1c5) |
| DOMPurify 3.5.1 | [#1237](https://github.com/ch-leon/nrl-sim/issues/1237) | [#1240](https://github.com/ch-leon/nrl-sim/pull/1240) | [`b71cc753`](https://github.com/ch-leon/nrl-sim/commit/b71cc753d27401aec97db8c1de866e0f4bf534ef) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48948661929) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48948658378) | [`df238dd1`](https://github.com/ch-leon/nrl-sim/commit/df238dd16daafd205497246e4f189737215d3766) |
| Week Start receipt check | [#1259](https://github.com/ch-leon/nrl-sim/issues/1259) | [#1260](https://github.com/ch-leon/nrl-sim/pull/1260) | [`199fbf01`](https://github.com/ch-leon/nrl-sim/commit/199fbf01e9d07574de55c09fa1e50ae1a995d488) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48921375247) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48921404827) | [`eab04e74`](https://github.com/ch-leon/nrl-sim/commit/eab04e74087eed528b3686f91ee7d0841589d0f3) |
| Shared web match engine | [#1265](https://github.com/ch-leon/nrl-sim/issues/1265) | [#1266](https://github.com/ch-leon/nrl-sim/pull/1266) | [`bf17e400`](https://github.com/ch-leon/nrl-sim/commit/bf17e40073d733c72fb37b23dd6985b8a3b62d09) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48950289373) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48950286570) | [`52df48c6`](https://github.com/ch-leon/nrl-sim/commit/52df48c6c7906523ce54fadebcff1c5254b04c34) |
| Single writer for each open slot | [#1256](https://github.com/ch-leon/nrl-sim/issues/1256) | [#1267](https://github.com/ch-leon/nrl-sim/pull/1267) | [`dec2fb65`](https://github.com/ch-leon/nrl-sim/commit/dec2fb65ddb6b41c8eaa81d502e40320b4dafb7c) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48958978054) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48961714895) | [`459cac54`](https://github.com/ch-leon/nrl-sim/commit/459cac544d20bcb28614551a27a65a462f84de55) |
| League retreat checks | [#1242](https://github.com/ch-leon/nrl-sim/issues/1242) | [#1268](https://github.com/ch-leon/nrl-sim/pull/1268) | [`a1401bc1`](https://github.com/ch-leon/nrl-sim/commit/a1401bc1ff8d30f45df61e616a62c73bba8d93cd) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48954244065) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48954232777) | [`f30a1b36`](https://github.com/ch-leon/nrl-sim/commit/f30a1b36ddf1955ed8189c30ce119a9ff893078f) |
| WebKit group balance | [#1269](https://github.com/ch-leon/nrl-sim/issues/1269) | [#1270](https://github.com/ch-leon/nrl-sim/pull/1270) | [`03b4b199`](https://github.com/ch-leon/nrl-sim/commit/03b4b1992d00f60b7a41dd17d69269a81e162761) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48954981808) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48954971491) | [`43faac48`](https://github.com/ch-leon/nrl-sim/commit/43faac48241e0e9759e82b86328427450e588c90) |
| Reliable Contracts renewal check | [#1129](https://github.com/ch-leon/nrl-sim/issues/1129) | [#1282](https://github.com/ch-leon/nrl-sim/pull/1282) | [`c5847cf5`](https://github.com/ch-leon/nrl-sim/commit/c5847cf54e3e3661b78b3ce75ecab2c6c4ecceac) | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48963893508) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48963889610) | [`70a4b8b2`](https://github.com/ch-leon/nrl-sim/commit/70a4b8b25ebc867748da36ebe1d5767936b5b120) |

The tree of [main at 70a4b8b2](https://github.com/ch-leon/nrl-sim/commit/70a4b8b25ebc867748da36ebe1d5767936b5b120) is `7a2b06eaed861de36c1ee34f64ec7f4a04d27806`. It matches the locally tested tree exactly. The only change from [459cac54](https://github.com/ch-leon/nrl-sim/compare/459cac54...70a4b8b2) is `scripts/e2e-webkit/screens/flow.mjs`. The three consecutive performance runs therefore exercised the same game and driver.

- Node 22 passed `npx tsc --noEmit`, `npx vitest run` with 7,635 tests in 570 files, `npm run build` and intercepted WebKit analytics checks. The local screens run passed all 102 checks.
- The final local build measured 1,077,702 compressed bytes of JavaScript and CSS in 17 files, including 916,475 bytes in four initial files. The 590 KiB warning still applies. The [separate before and after comparison](#smaller-web-builds) isolates the 75.2 KiB overall reduction and 1.2 KiB increase on initial load.

#### Deployed builds

The [Pages deployment](https://github.com/ch-leon/nrl-sim/actions/runs/48967915324), [Cloudflare dev deployment](https://github.com/ch-leon/nrl-sim/actions/runs/48967915335) and [Android test APK](https://github.com/ch-leon/nrl-sim/actions/runs/48967915276) succeeded. [The live game](https://ch-leon.github.io/nrl-sim/) and [the dev build](https://nrl-sim-dev.pages.dev/) returned HTTP 200 with build `70a4b8b`. The title, Back, all three slots, slot 2 setup and dev-only logo taps behaved as expected in the appropriate builds.

The two [live handoff tests](#two-careers-and-a-parked-match-on-the-live-build) passed again on the final release on both sites. Continue reopened the latest league choice in one test. In the other, slot 1 held the second club and slot 2 resumed the same match at 00:03 after saving at tick 102. No page errors were recorded. These were phone-sized WebKit checks. No physical iPhone or Android installation was tested.

#### Post-merge CI and timeout margins

The [main workflow](https://github.com/ch-leon/nrl-sim/actions/runs/48967915365) passed all 12 jobs on the first attempt, including both required aggregate jobs. The four browser logs contain **846 passing checks across 62 unique sections**. The match group passed 115, text 354, screens 102 and portrait 275. Comparing the named sections in the logs with the declared groups found no missing, misplaced or duplicated sections.

[Hosted WebKit](https://github.com/ch-leon/nrl-sim/actions/runs/48967915365) ran every section once. Match, text, screens and portrait recorded 1,030, 1,107, 983 and 684 seconds respectively. These are sums of browser section durations. They exclude setup, queuing and artifact uploads.

For the timeout check, each duration below is a complete job from the runner start to completion, including setup and artifact handling. Match, text and portrait have 45 minutes each. Screens has 60 minutes. Waiting for a runner is outside the job timeout. All seven completed runs with the new grouping kept at least **54.8%** of the applicable timeout free, exceeding the 20% target across five runs. The longest wait for a browser runner in the final workflow was 22m 38s before match started. Queue time can still delay a release.

| CI run | Match | Text | Screens | Portrait | Smallest margin |
| --- | ---: | ---: | ---: | ---: | ---: |
| [03b4b199](https://github.com/ch-leon/nrl-sim/actions/runs/48954981808) | 15m 50s | 18m 25s | 17m 42s | 14m 17s | 59.1% |
| [f30a1b36](https://github.com/ch-leon/nrl-sim/actions/runs/48957943636) | 15m 57s | 19m 39s | [17m 24s failed](https://github.com/ch-leon/nrl-sim/actions/runs/48957943636/job/150580356904) → 17m 54s | 13m 47s | 56.3% |
| [dec2fb65](https://github.com/ch-leon/nrl-sim/actions/runs/48958978054) | 16m 17s | 20m 21s | [22m 03s failed](https://github.com/ch-leon/nrl-sim/actions/runs/48958978054/job/150583504542) → 19m 25s | 15m 34s | 54.8% |
| [702bc2a3](https://github.com/ch-leon/nrl-sim/actions/runs/48961722050) | 17m 06s | 18m 07s | 17m 14s | 13m 40s | 59.7% |
| [459cac54](https://github.com/ch-leon/nrl-sim/actions/runs/48963655452) | 18m 32s | 16m 27s | 21m 53s | 15m 01s | 58.8% |
| [c5847cf5](https://github.com/ch-leon/nrl-sim/actions/runs/48963893508) | 15m 23s | 17m 07s | [17m 59s failed](https://github.com/ch-leon/nrl-sim/actions/runs/48963893508/job/150599164369) → 21m 45s | 19m 52s | 55.9% |
| [70a4b8b2](https://github.com/ch-leon/nrl-sim/actions/runs/48967915365) | 18m 15s | 19m 43s | 17m 49s | 12m 30s | 56.2% |

The arrows show first failures and unchanged repeat jobs. Three screens jobs needed repeats, two for Drills and one for Contracts. None exceeded its timeout. A [superseded main run](https://github.com/ch-leon/nrl-sim/actions/runs/48956803114) was cancelled before the sections finished and is excluded from the timing sample.

## Follow-up on performance and save coverage

This batch starts from [7b502fc8](https://github.com/ch-leon/nrl-sim/commit/7b502fc8aaa7cdc565f5a88150f7bc50fe983458), which includes [the analytics merge](https://github.com/ch-leon/nrl-sim/pull/1231). Each approval below covers the indicated revision only. A link to a run shows where to check its result. The merge column distinguishes drafts from changes on main.

| Issue | Work | Independent approval | CI | QA | Merge |
| --- | --- | --- | --- | --- | --- |
| [#1343](https://github.com/ch-leon/nrl-sim/issues/1343) | [#1348 · Keep the first failure and browser evidence when a WebKit Drills page disappears](https://github.com/ch-leon/nrl-sim/pull/1348) | [9c542a59](https://github.com/ch-leon/nrl-sim/commit/9c542a59601a14c476acad6cb4ab40fb9c0fce74) | [48978975942 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48978975942) | [48978994022 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48978994022) | [7ceb09e4](https://github.com/ch-leon/nrl-sim/commit/7ceb09e4662a78396c2e400e041275d23d1e83b6) |
| [#1242](https://github.com/ch-leon/nrl-sim/issues/1242) | [#1351 · Show what each timed League advance spent waiting for](https://github.com/ch-leon/nrl-sim/pull/1351) | [be7d5266](https://github.com/ch-leon/nrl-sim/commit/be7d526667fcf1edae5913c25dead7d18718f089) | [48978848507 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48978848507) | [48978856012 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48978856012) | [bab34338](https://github.com/ch-leon/nrl-sim/commit/bab343382bce027ed85aa4770019ed9ee66c185d) |
| [#1242](https://github.com/ch-leon/nrl-sim/issues/1242) | [#1374 · Reuse the player match worker after Skip](https://github.com/ch-leon/nrl-sim/pull/1374) | `8f4c25d5` locally | [49033840847 prior](https://github.com/ch-leon/nrl-sim/actions/runs/49033840847) | [48979797620 prior](https://github.com/ch-leon/nrl-sim/actions/runs/48979797620) | Pending |
| [#1242](https://github.com/ch-leon/nrl-sim/issues/1242) | [#1376 · Choose League support runners in one pass](https://github.com/ch-leon/nrl-sim/pull/1376) | [e1d6996a](https://github.com/ch-leon/nrl-sim/commit/e1d6996a9f30519ee2f550b75da696089fc17fe9) | [49037418600 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037418600) | [49037425367 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037425367) | Pending |
| [#1349](https://github.com/ch-leon/nrl-sim/issues/1349) | [#1372 · Require two complete Standard and Card Week seasons in QA](https://github.com/ch-leon/nrl-sim/pull/1372) | [4f1688d9](https://github.com/ch-leon/nrl-sim/commit/4f1688d9efe45ae9d0e81616a108368ac0b68c4e) | [48979599172 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48979599172) | [48979602385 failed](https://github.com/ch-leon/nrl-sim/actions/runs/48979602385) | Pending |
| [#1350](https://github.com/ch-leon/nrl-sim/issues/1350) | [#1381 · Exercise named save rollovers, parked matches and Card Week recovery](https://github.com/ch-leon/nrl-sim/pull/1381) | [65652ed7](https://github.com/ch-leon/nrl-sim/commit/65652ed7d44699e86168334c333c70b1e36c73f0) | [48980286796 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48980286796) | [48980290506 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48980290506) | [c6773435](https://github.com/ch-leon/nrl-sim/commit/c6773435aaeec9227c78152f6fa7ded8713aac2d) |
| [#1373](https://github.com/ch-leon/nrl-sim/issues/1373) | [#1390 · Typecheck the Node tools instead of checking the whole game twice](https://github.com/ch-leon/nrl-sim/pull/1390) | [ffa1f9cb](https://github.com/ch-leon/nrl-sim/commit/ffa1f9cb2e83051f56eba496eb623c49f04705f6) | [49037437918 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037437918) | [49037444555 failed](https://github.com/ch-leon/nrl-sim/actions/runs/49037444555) | Pending |
| [#1375](https://github.com/ch-leon/nrl-sim/issues/1375) | [#1391 · Update compatible transitive build dependencies](https://github.com/ch-leon/nrl-sim/pull/1391) | [e8871a09](https://github.com/ch-leon/nrl-sim/commit/e8871a098731824c1aaef7bb3e7f359523b1e35e) | [48981597344 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48981597344) | [48981600063 failed](https://github.com/ch-leon/nrl-sim/actions/runs/48981600063) | [7c560109](https://github.com/ch-leon/nrl-sim/commit/7c560109f62f34591cefa2af5483da89025d822e) |
| [#1382](https://github.com/ch-leon/nrl-sim/issues/1382) | [#1389 · Remove seven unused game and development UI helpers](https://github.com/ch-leon/nrl-sim/pull/1389) | [a890b943](https://github.com/ch-leon/nrl-sim/commit/a890b9430b00e4b8225228823e1d74e4e12e728a) | [48981457029 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48981457029) | [48981463156 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48981463156) | [25e6b41b](https://github.com/ch-leon/nrl-sim/commit/25e6b41bdca5f138af612eec653a2a3c546a72ff) |
| [#1387](https://github.com/ch-leon/nrl-sim/issues/1387) | [#1418 · Document League startup, save recovery and per-career ownership](https://github.com/ch-leon/nrl-sim/pull/1418) | [2866c5cb](https://github.com/ch-leon/nrl-sim/commit/2866c5cbf95fa6843894b2581679818362b4f9d1) | [48982607948 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48982607948) | [48982611000 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48982611000) | [14c09008](https://github.com/ch-leon/nrl-sim/commit/14c09008ce8c89e1651a0fdbd2334cc337ce50c7) |
| [#1139](https://github.com/ch-leon/nrl-sim/issues/1139) | [#1438 · Keep Card Week choices visible on focus and fit the recovery receipt](https://github.com/ch-leon/nrl-sim/pull/1438) | `7d1863e9` locally | [48983979608 prior](https://github.com/ch-leon/nrl-sim/actions/runs/48983979608) | [48983982177 prior](https://github.com/ch-leon/nrl-sim/actions/runs/48983982177) | Closed in favour of [#1447](https://github.com/ch-leon/nrl-sim/pull/1447) |
| [#1392](https://github.com/ch-leon/nrl-sim/issues/1392) | [#1487 · Track ownership of the Drills preview through navigation](https://github.com/ch-leon/nrl-sim/pull/1487) | [b037baf1](https://github.com/ch-leon/nrl-sim/commit/b037baf1121f1ef77dc4a61d227fa6aa556f06d5) | [49038224627 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49038224627) | [49038227018 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49038227018) | Pending |
| [#1405](https://github.com/ch-leon/nrl-sim/issues/1405) | [#1442 · Skip unchanged walk-grid writes in the club grounds](https://github.com/ch-leon/nrl-sim/pull/1442) | [c09049b6](https://github.com/ch-leon/nrl-sim/commit/c09049b644063f6d3fd443fdbae163aea97947e8) | [48984462390 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48984462390) | [48984464288 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48984464288) | [9f8693aa](https://github.com/ch-leon/nrl-sim/commit/9f8693aaf8a9c6682827790f9ac574591e5249f4) |
| [#1435](https://github.com/ch-leon/nrl-sim/issues/1435) | [#1445 · Remove the duplicate validation pass for current League careers](https://github.com/ch-leon/nrl-sim/pull/1445) | [730249af](https://github.com/ch-leon/nrl-sim/commit/730249afe4df004538ba154a60926903d881a1b3) | [48984745865 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/48984745865) | [48984749615 failed](https://github.com/ch-leon/nrl-sim/actions/runs/48984749615) | [9788a102](https://github.com/ch-leon/nrl-sim/commit/9788a102405c3a47d95ef0ba2b44fee9ed6b65f8) |
| [#1439](https://github.com/ch-leon/nrl-sim/issues/1439) | [#1482 · Commit Recruit signings on tap and guard stale Player actions](https://github.com/ch-leon/nrl-sim/pull/1482) | [fb97bb6c](https://github.com/ch-leon/nrl-sim/commit/fb97bb6ccfbaba4500ddf33c13f265b26c2c2897) | [49037338782 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037338782) | [49037343425 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037343425) | Pending |
| [#1444](https://github.com/ch-leon/nrl-sim/issues/1444) | [#1490 · Update the Capacitor CLI within version 8](https://github.com/ch-leon/nrl-sim/pull/1490) | [b0c11d9b](https://github.com/ch-leon/nrl-sim/commit/b0c11d9b333ee0262f93e63b7dad3ce621688681) | [49038639592 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49038639592) | [49038643431 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49038643431) | Pending |
| [#1459](https://github.com/ch-leon/nrl-sim/issues/1459) | [#1483 · Keep the Deal contract readable on short phones with Larger text](https://github.com/ch-leon/nrl-sim/pull/1483) | [e7ececb0](https://github.com/ch-leon/nrl-sim/commit/e7ececb06ccd4c0da7e33ffb0f210adf3f383718) | [49037359507 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037359507) | [49037361911 failed](https://github.com/ch-leon/nrl-sim/actions/runs/49037361911) | Pending |
| [#1460](https://github.com/ch-leon/nrl-sim/issues/1460) | [#1495 · Keep absent and binned players out of sideline separation](https://github.com/ch-leon/nrl-sim/pull/1495) | [2e5a271e](https://github.com/ch-leon/nrl-sim/commit/2e5a271e2eb00ffa1c7d3fb53deba1042abf609f) | [49039855419 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039855419) | [49039857970 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039857970) | Pending |
| [#1461](https://github.com/ch-leon/nrl-sim/issues/1461) | [#1492 · Run the complete edge-race sample with any Vitest worker count](https://github.com/ch-leon/nrl-sim/pull/1492) | [b5ab0557](https://github.com/ch-leon/nrl-sim/commit/b5ab0557c15cc9b3cabd3c7d58238db49ae9fb4f) | [49039110862 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039110862) | [49039112765 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039112765) | Pending |
| [#1463](https://github.com/ch-leon/nrl-sim/issues/1463) | [#1496 · Restore parked match history without replaying old feedback](https://github.com/ch-leon/nrl-sim/pull/1496) | [03df6615](https://github.com/ch-leon/nrl-sim/commit/03df6615e6aae90086a95e6bf09b9ce8f6ea804b) | [49039962856 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039962856) | [49039965754 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039965754) | Pending |
| [#1464](https://github.com/ch-leon/nrl-sim/issues/1464) | [#1497 · Keep the final match clock on Skip through golden point](https://github.com/ch-leon/nrl-sim/pull/1497) | [a6e5ef40](https://github.com/ch-leon/nrl-sim/commit/a6e5ef40846f31342d3ea653dd124b1f1441891e) | [49039976286 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039976286) | [49039979837 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039979837) | Pending |
| [#1467](https://github.com/ch-leon/nrl-sim/issues/1467) | [#1488 · Keep Start and Continue available when Web Audio fails](https://github.com/ch-leon/nrl-sim/pull/1488) | [d4eedeac](https://github.com/ch-leon/nrl-sim/commit/d4eedeac60a5a0a51d27d379cda6484bc79f5fbd) | [49038238657 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49038238657) | [49038242845 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49038242845) | Pending |
| [#1468](https://github.com/ch-leon/nrl-sim/issues/1468) | [#1484 · Skip unused WebGL Pre FX targets on startup](https://github.com/ch-leon/nrl-sim/pull/1484) | [65281532](https://github.com/ch-leon/nrl-sim/commit/65281532437ceb224f832b5a45b319e6d8adc60a) | [49037373875 failed](https://github.com/ch-leon/nrl-sim/actions/runs/49037373875) | [49037376281 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/49037376281) | Pending |
| [#1470](https://github.com/ch-leon/nrl-sim/issues/1470) | Fit Ice baths and keep Card Week boosters clear of role badges on small phones | `efc9423a` locally | Pending | Pending | Pending |
| [#1471](https://github.com/ch-leon/nrl-sim/issues/1471) | [#1498 · Share the finals cutoff without the ladder import cycle](https://github.com/ch-leon/nrl-sim/pull/1498) | [f67aa494](https://github.com/ch-leon/nrl-sim/commit/f67aa494d24ab96c12ca852b23624f569508c9db) | [49040512927 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49040512927) | [49040516937 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49040516937) | Pending |
| [#1472](https://github.com/ch-leon/nrl-sim/issues/1472) | [#1499 · Separate club-loop eligibility from payout registration](https://github.com/ch-leon/nrl-sim/pull/1499) | [43bc025d](https://github.com/ch-leon/nrl-sim/commit/43bc025d5ab7dffc8025253cb53f848b7e204cc5) | [49040528035 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49040528035) | [49040532062 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49040532062) | Pending |
| [#1474](https://github.com/ch-leon/nrl-sim/issues/1474) | [#1501 · Share the season system list and prevent duplicate finance entries in QA](https://github.com/ch-leon/nrl-sim/pull/1501) | [393ef88e](https://github.com/ch-leon/nrl-sim/commit/393ef88e2b52af2418d78cb0e12d96176e8630d4) | [49041577777 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49041577777) | [49041580502 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49041580502) | Pending |
| [#1475](https://github.com/ch-leon/nrl-sim/issues/1475) | Move the build and test tools off affected Vite and Vitest versions | `b850c539` locally | Pending | Pending | Pending |
| [#1476](https://github.com/ch-leon/nrl-sim/issues/1476) | [#1486 · Serialize the career once per League chooser render](https://github.com/ch-leon/nrl-sim/pull/1486) | [6d75610c](https://github.com/ch-leon/nrl-sim/commit/6d75610c4c31fe9d4363693a43d423edc1ed7643) | [49037451208 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037451208) | [49037453663 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037453663) | Pending |
| [#1477](https://github.com/ch-leon/nrl-sim/issues/1477) | [#1502 · Share facility changes without a placement and Undo import cycle](https://github.com/ch-leon/nrl-sim/pull/1502) | [42951695](https://github.com/ch-leon/nrl-sim/commit/42951695c5ecdadebe0836376a4db411323caa77) | [49041592470 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49041592470) | [49041594341 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49041594341) | Pending |
| [#1478](https://github.com/ch-leon/nrl-sim/issues/1478) | [#1491 · Keep exact sprite and rival checks while cutting assertion cost](https://github.com/ch-leon/nrl-sim/pull/1491) | [ae26ca62](https://github.com/ch-leon/nrl-sim/commit/ae26ca62b15968af0037516e0fc2d0a26288d697) | [49038653728 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49038653728) | [49038656709 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49038656709) | Pending |
| [#1479](https://github.com/ch-leon/nrl-sim/issues/1479) | [#1494 · Reuse wrapped noise samples when painting Grounds](https://github.com/ch-leon/nrl-sim/pull/1494) | [76fe8c70](https://github.com/ch-leon/nrl-sim/commit/76fe8c70b2a6d3552dd5fef1576e18511868402f) | [49039841033 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039841033) | [49039843998 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49039843998) | Pending |
| [#1481](https://github.com/ch-leon/nrl-sim/issues/1481) | [#1485 · Test Android launch and Continue on a fresh emulator](https://github.com/ch-leon/nrl-sim/pull/1485) | [6e12a4cb](https://github.com/ch-leon/nrl-sim/commit/6e12a4cbb8feb5a8a240ebf45188de0cb541f0a7) | [49037386171 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49037386171) | [49037389933 ✓](https://github.com/ch-leon/nrl-sim/actions/runs/49037389933) | Pending |
| [#1493](https://github.com/ch-leon/nrl-sim/issues/1493) | Separate shared player rows and styles from the Recruit screen | `9bacb097` locally | Pending | Pending | Pending |
| [#1500](https://github.com/ch-leon/nrl-sim/issues/1500) | Share the five identical text-size fixtures in the WebKit checks | `49b7dc0e` locally | Pending | Pending | Pending |
| [#1504](https://github.com/ch-leon/nrl-sim/issues/1504) | [#1506 · Keep Missions and Supporters actions clear of queued notices](https://github.com/ch-leon/nrl-sim/pull/1506) | [fdafbdab](https://github.com/ch-leon/nrl-sim/commit/fdafbdabf41c1726fc553fa3dff8e127efaca3fc) | [49044304622 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49044304622) | [49044307581 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49044307581) | Pending |
| [#1507](https://github.com/ch-leon/nrl-sim/issues/1507) | [#1509 · Report League rival signings at season entry](https://github.com/ch-leon/nrl-sim/pull/1509) | [6ec022a3](https://github.com/ch-leon/nrl-sim/commit/6ec022a3f650bb662e204d6529e9882039b5af73) | [49046384186 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49046384186) | [49046388212 pending](https://github.com/ch-leon/nrl-sim/actions/runs/49046388212) | Pending |

### Local worker measurements

The opening League fixture is against Broken Hill Brollys in wind with seed 441270272. The same four measured weeks finish in three advances of 2, 1 and 1. The first ends on “The old head offers a hand” without a player match. The other two end at the Big Mick entry prompt and “Bring your gumboots”. Those two weeks have one player match each. Driver checks, UI work and worker time overlap.

The driver in [#1351](https://github.com/ch-leon/nrl-sim/pull/1351) recorded all 12 advances and 14 match requests in the local full journey. It separates the wait for each worker reply from the additional delay simulating the slower CPU. For the two timed matches the replies took 310 and 249 ms, then the driver held them for 962 and 843 ms. Individual synchronous storage operations took less than 5 ms. The journey reached season two. Both the unchanged local control and the instrumented run missed the 300 ms long-task limits for hand-off and advances on a busy Mac. The hard limits, speed, actions and simulated delays are unchanged.

| Experiment | Pairs measured | Quicker pairs | Median paired reduction |
| --- | ---: | ---: | ---: |
| Reuse Skip worker, Chromium, two replies combined | 20 | 20 | 19.6% |
| Reuse Skip worker, WebKit, two replies combined | 14 | 14 | 29.3% |
| Support selection, Chromium, simulation for 1048838976 | 32 | 23 | 11.04% |
| Support selection, Chromium, simulation for 961704938 | 32 | 24 | 9.35% |

The first experiment replayed a real Skip and two player jobs, alternating which version ran first. The second used the same worker handler with the old and new engines. A preliminary 14-pair trial had one flat order subgroup. The repeat used eight warm-ups, 32 pairs per seed and equal representation of each execution order. Both orders improved on both seeds. The two experiments measure different parts of the same work. Their percentages cannot be added or taken as savings on a complete week.

- [#1374](https://github.com/ch-leon/nrl-sim/pull/1374) reuses a loaded worker for player jobs. The opening Skip, then both timed jobs, matched the control byte for byte for both inputs and full outputs. Normal Play Week still advances a single week. Multi-week browser controls remain opt-in for these checks. Rival rounds and replay each keep their separate workers.
- [#1376](https://github.com/ch-leon/nrl-sim/pull/1376) avoids sorting the entire support group every tick. The independent review compared 12 targeted scenarios, including ties near touch, interchange and the busy-tick boundary. Four whole matches matched at every one of 32,270 snapshots. All 155 complete results matched across five fixtures, varied seeds and three weather conditions.

### Coverage and failure evidence

- [#1348](https://github.com/ch-leon/nrl-sim/pull/1348) preserves the first failing step and browser events from Drills. Review reproduced late close events and mislabeled steps on the first revision. On the second, 15 real WebKit failures reported the expected page or context closure or browser disconnection. The original cause of the two hosted exits is still unknown. No timeout or retry changed.
- [#1372](https://github.com/ch-leon/nrl-sim/pull/1372) adds two fixed AU Normal careers at seed 7919 alongside the Classic jobs. Standard used casual-weekly and Card Week used min-maxer. Locally each recorded two complete endpoints, season-two admission and reload, and zero problems. Their runs took about 68 and 57 seconds respectively. The checker tested a missing file and an unsuccessful producer. Both failed the step while retaining the remaining reports. Exploratory dismissals remain legitimate.
- [#1350](https://github.com/ch-leon/nrl-sim/issues/1350) replaces a v17 rollover case that could never run past the v27 refusal boundary. The revised selection keeps v28 at four managed weeks and v29 at a full season. Both AU and UK v32 careers reach the next-season decision through Continue. Review found a redundant manual save that could hide a missing production write. In a disposable copy with the final write disabled, both revised tests failed on reload. Week-six matches started at tick zero in the supplied files. Their tests record tick 24 on the current engine before verifying recovery. Historical fixture bytes stay intact.

### Integration and review on 13 December

The local branch combined the approved revisions for the three performance changes, both coverage checks, tool checking, lockfile, unused functions, Drills diagnostics and Card Week. A clean lockfile install, TypeScript for the tools, the production build and 99 focused tests passed. The combined browser checks below also include the new live Drills timing test. A separate scan found no new callers of the seven removed helpers in additions to any of 58 open PRs, including unmerged work.

- **Analytics.** At local integration revision `b4a3414e`, 64 checked-in tests and four disposable checks passed. Two of the latter deliberately failed the ladder hook after watched and skipped trials. Neither emitted completion. The remaining two covered a settled fixture, duplicate delivery, load without backfill and a later season. Intercepted Chromium and WebKit journeys each recorded one trial kick-off and one skipped match completion. No real analytics token or remote analytics service was used.
- **Drills.** The expanded diagnostics preserved a 667 × 375 Punt It Past the Bins tap that lost its button during the animation. The base completed 101 of 102 full screens checks. The browser and page were still connected. A disposable 1,275 ms delay returning the screenshot reproduced this on both sizes. The original test saw zero trusted clicks and the animation ended after 2,101 ms. The revised test recorded a real Skip click after 1,622 ms and 1,664 ms, followed by Applied 1 ms later. Both sizes also passed without the injected delay. A first full group with the timing change passed 102 of 102 checks in 16 sections. A further group checks the final entrance and frame conditions. The earlier remote browser exits at 844 × 390 have no confirmed cause.
- **Card Week.** [#1139](https://github.com/ch-leon/nrl-sim/issues/1139) reproduced focus on an invisible revealed card. A 30-player recovery panel at 667 × 375 with Larger text reached y=573. Keep the three most fatigued players per lane on the receipt, preserving the actual recovery for every player. Three consumers now read one lane definition. The reviewer rejected four tests that sampled short effects between browser calls. The revised tests record the effect during the real tap, then check the recorded state. The author reran the focused 63 tests and the Card Motion and Card Week WebKit journeys.
- **Reference docs.** [#1418](https://github.com/ch-leon/nrl-sim/pull/1418) separates migration from title eligibility, inspection from write authority and the career format from a match replay. First review added the fresh start, Developer settings, archive and Resume match instructions. All 62 internal links and anchors in the changed documents and both incoming references in Features resolved.

### Grounds refresh comparison

[#1405](https://github.com/ch-leon/nrl-sim/issues/1405) uses a copy of each facility ID, definition and coordinates. A fresh grid or interrupted rewrite forces a full pass. Level, kit, title, crowd, placement feedback and marker updates still use the existing render path. Type checking, a production build and 93 targeted tests passed. A separate requirements review ran 107 tests and the code-quality review found no blocker.

| Measured operation | Before, cell writes | Candidate, cell writes |
| --- | ---: | ---: |
| One direct cash update | 756 | 0 |
| Earn money through Finance | 1,512 | 0 |
| Change training focus | 756 | 0 |
| Clone the layout | 756 | 0 |
| Upgrade with Finance | 1,512 | 0 |
| Tap Build here | 2,272 | 760 |
| Tap Undo after building | 1,512 | 756 |
| Move or demolish | 1,512 | 756 |
| Undo demolition | 2,268 | 756 |
| Restart Grounds | 756 | 756 |

The controller still blocks the new building's four footprint cells. Every actual layout change rebuilt the grid once. Chromium and WebKit at 844 × 390 agreed with the control on the full blocked-cell list, manager cell, paths, cash, stand, plot markers, sprite positions and animation counts. The test used Build and Undo taps and the game's own functions for the remaining actions.

After removing the counters, twelve samples of 2,000 unchanged facility refreshes following three warm-ups gave the following medians. Each second run reversed the order. This is a microbenchmark in the dev build. It cannot establish a whole-frame or weekly speedup.

| Browser | Control first, before → after | Candidate first, before → after |
| --- | ---: | ---: |
| WebKit | 130.5 → 2.0 ms | 128.0 → 2.5 ms |
| Chromium | 95.9 → 1.75 ms | 89.45 → 2.85 ms |

In a second probe, WebKit ran production bundles at 667 × 375 and 844 × 390. The harness was corrected to use Recruit's default Cards view and choose Long Middle at kick-off. In all four runs a new club built a training paddock, signed from the first card, played the trial, used Skip and returned after the score finished counting up. The result was 11–0, week 2, $35,600. The new scene had a different grid instance but the same four blocked cells. Both before-and-after snapshots, including RNG, paths and the facility ID, matched byte for byte on both builds at both sizes.

### League input checks and whole-career comparison

[#1445](https://github.com/ch-leon/nrl-sim/pull/1445) removes the second identical current-input validation. Both the control and the change ran at the current format gate. A V8 entry counter recorded two calls becoming one on a fresh valid opening, a migrated v33 career, running Skills Camp and challenge cases with their evidence, and a repair refusal. A malformed input or one without the required evidence still failed on its first call. Cache hits and unsupported versions performed no input checks. The focused set passed 91 tests for both the author and checker.

The validation comparison used a fresh state per timed call. All 89 migration decisions matched. The comparison covered 88 historical samples and a season-two state. Each of 39 strict inputs was tested in 16 forms for 624 admission results. Both the messages and outcomes were identical, including 78 repairs refused, and the input bytes stayed intact. Six matched cases alternated the order with eight warm-up and 32 recorded pairs each. The edited validator won 171 of 192 pairs, against 97 of 192 with the same code on both sides. Individual median reductions were 34.8%, 38.3%, 30.4%, 54.7%, 45.0% and 48.0%. These figures apply only to uncached validation.

A separate Chromium run on local integration commit `ab17f4e1` included the worker, match, Grounds and save changes. It ran the instrumented weekly playthrough with 4× slowdown, a 67-second match clock window, Skip and all 12 advance stops. The 16 posted jobs, all 16 responses and final 749,806-character career were identical to the verified control. At season two, week one, the club had $163,500. The final serialized state, encoded as a JSON string, produced SHA-256 `b40a2b2aae4431be89bcfc3f95501281d794947a299630e9d796799be36b8ff8`. The local Start and week times were 1,899 and 648 ms. Host loads differed. The all-files warning remained 1,059 KiB against 590 KiB. Initial JS and CSS measured 901 KiB.

Both full WebKit screens runs with the revised Drills interaction completed 102 checks in 16 sections. The WebKit match group with the Grounds change completed 115 checks in 17 sections. Both groups recorded zero failures.

### Drill preview ownership

A disposable test at `65652ed7` captured a preview and then opened an authorised replacement in the same slot and namespace. Its name, cash and RNG differed, but the full quoted drill, including player IDs and Electrolytes, matched. Calling the command with the old object spent eight Electrolytes on that replacement. All 45 checks ran, covering namespace and slot changes, held weeks, duplicate confirmations, outside writes, a failed write, imports before reload, Settings and gear changes.

Run Drill captures and confirms in a single synchronous handler. The current player flow does not retain that preview across a replacement. Import blocks the pre-reload write, another tab’s edit fails the existing byte check and changing playtest careers reloads. Binding every preview to the installation counter would also reject valid quotes after an unrelated gear commit. Keep the defect documented at the command boundary. Before introducing an ownership helper, check any new flow that keeps a preview between interactions and preserve valid same-career updates.

### Native build tools

A second clean install on [#1391](https://github.com/ch-leon/nrl-sim/pull/1391) reproduced the [#1444](https://github.com/ch-leon/nrl-sim/issues/1444) lockfile using targeted, in-range updates to the Capacitor CLI and rimraf. The CLI changed from 8.5.3 to 8.7.1. The platform and runtime packages stayed on 8.5.3. Development audit counts fell from 14 to 10, with two critical, one high and seven moderate entries still present. Both production audits returned zero. Workbox still brings in the deprecated glob release. Vite, Vitest and their runners need a separate compatibility test before upgrading across major versions.

A clean install, dependency-tree check, 207 tests across 18 files and web, Android and iOS asset builds passed. Using the same compiled assets as input to both CLI versions yielded identical files in both native project trees. This covered 109 Android files and 110 iOS files, including generated files. Android linked no plugins. iOS kept Filesystem 8.1.5 and Share 8.0.3. Xcode 27.2 (27B52) built an unsigned Debug simulator app against the pinned packages. The Filesystem package emitted an unused-variable warning in the legacy implementation. The new iPhone 18 Pro simulator running iOS 27.2 reached New Club. Its displayed revision is the pre-commit base `e8871a09` because the build ran before committing the lockfile. This was an isolated simulator with no previous careers.

Separate UI tests in that disposable simulator created Cavehole Crushers, confirmed the League and skipped the tutorial. The club opened at season one, week one with ten players, $60,000 and an away game against Dubbo. Home, foreground, termination, launch and Continue returned to that same club. The first launch attempt missed Next within 30 seconds on a blank WebView. An initial relaunch missed Continue within 35 seconds and the title appeared afterwards. After restarting the simulator for creation and attaching to the foreground application for relaunch the checks passed. These observations do not establish a launch-time budget.

With the simulator stopped, moving just that test application's WebKit store and caches aside left the native mirror as the only copy. The next launch restored all 453,552 bytes into web storage, matching the original SHA-256 prefix `1468d2ca5813f888e11d`. Continue opened the same club and fixture. Delete and Really delete removed the career. When the web store was moved aside a second time, New Club remained available, Continue stayed absent and both deletion markers survived. The temporary simulator was removed after the checks. No physical phone, full simulator week, Android SDK build, signed package or upload was part of this run.

### Recruit signing on tap

The [#1439](https://github.com/ch-leon/nrl-sim/issues/1439) control lost a normal-motion signing after a trusted click followed by an immediate reload in mobile Chromium and WebKit. The revision at `4530894f` passed ten tap and reload trials at 667 × 375. Normal motion used delays of 0, 20 and 340 ms. Reduced motion used 0 and 20 ms. The in-handler state, pagehide state and the career after Continue agreed for all ten. The same player joined once and the squad went from ten and $60,000 to eleven and $41,600. The first zero-delay pagehide arrived after 84 ms in Chromium and 50 ms in WebKit.

Ten further browser trials covered the normal press, gauge, stamp, flight and landing, the reduced-motion fades, leaving Recruit and an immediate Undo. Undo restored ten players and $60,000. A preliminary Chromium setup tap during the opening tutorial sheet's entrance failed to start the test. Waiting for fonts and the sheet to settle before skipping the tutorial removed the setup race. A separate reviewer found that an obsolete List button could still sign a matching player in a replacement career. A failing test reproduced that charge and now covers detached buttons and same-ID replacements as well as fresh signings. All 138 focused tests in seven files, type checking, the build and the WebKit Recruit journeys passed.

### 13 December signing and Card Week retests

The final [Recruit fix](https://github.com/ch-leon/nrl-sim/issues/1439) also covers Sign on the Player page's Deal tab. A stale tap before redraw, after redraw and after closing the sheet each charged $17,100 in the regression tests before the fix. A valid new button still signs once, and Undo returns the player and the fee. On `87803f5d`, the independent acceptance check ran 198 tests in 10 files. A separate reviewer checked the final diff. The implementation run passed 155 tests in eight files, the web build and the WebKit Recruit journeys at 390 × 844, 375 × 667, 844 × 390 and 667 × 375 with all three text sizes.

The final Chromium and WebKit probes each covered normal motion at 0, 20 and 340 ms before a reload and reduced motion at 0 and 20 ms. In all ten trials the single signed player, roster of eleven and $41,600 agreed during the click, at pagehide and on Continue. A zero-delay reload reached pagehide in 55 ms on Chromium and 122 ms on WebKit. Ten further trials exercised visual completion, leaving and immediate Undo. Both motion modes restored the exact $60,000 and ten players on Undo.

[Card Week](https://github.com/ch-leon/nrl-sim/pull/1438) originally left out a recovery count and overlapped the fitness dot by 7 px. A second independent review found a 3 px overlap with a role badge after the dot cleared. The regression now assigns both roles, tests both orientations and checks the dot and badge against each other as well as the booster text. The revised WebKit checks passed at `7d1863e9`. A 30-player weekly receipt measured 132 px high at 667 × 375 with Larger text. Ice baths shows the three most fatigued players per lane and counts the rest, including on a phone with safe areas. The game still applies recovery to everyone eligible.

### Hosted measurements for the maintenance drafts

All first attempts below used the same opening AU fixture against Broken Hill Brollys in wind, seed 441270272, at CPU ×4, DPR 2 and 844 × 390. Startup and weekly limits are 2,750 and 2,250 ms. Other hard limits and the 590 KiB warning are unchanged. None of these individual PR checks counts as the three consecutive integrated runs for [#1242](https://github.com/ch-leon/nrl-sim/issues/1242).

| First performance job | Revision | Start to Grounds (ms) | Per week (ms) | Missed limits |
| --- | --- | ---: | ---: | --- |
| [#1348](https://github.com/ch-leon/nrl-sim/actions/runs/48978994022/job/150647040066) | `9c542a59` | 1729 | 1529 | None |
| [#1351](https://github.com/ch-leon/nrl-sim/actions/runs/48978856012/job/150646597786) | `be7d5266` | 2797 | 1937 | groundsMs |
| [#1374](https://github.com/ch-leon/nrl-sim/actions/runs/48979797620/job/150649726961) | `173b22b0` | 2832 | 2452 | groundsMs, weekMs |
| [#1376](https://github.com/ch-leon/nrl-sim/actions/runs/48980100866/job/150650693123) | `ec538896` | 3026 | 2631 | groundsMs, handoffMs, handoffBlockMs, weekMs |
| [#1372](https://github.com/ch-leon/nrl-sim/actions/runs/48979602385/job/150649059790) | `4f1688d9` | 3449 | 2154 | groundsMs |
| [#1381](https://github.com/ch-leon/nrl-sim/actions/runs/48980290506/job/150651314700) | `65652ed7` | 1864 | 1598 | None |
| [#1390](https://github.com/ch-leon/nrl-sim/actions/runs/48981585436/job/150655477244) | `74ff2466` | 2796 | 2487 | groundsMs, weekMs |
| [#1391](https://github.com/ch-leon/nrl-sim/actions/runs/48981600063/job/150655523622) | `e8871a09` | 3015 | 2549 | groundsMs, weekMs |
| [#1389](https://github.com/ch-leon/nrl-sim/actions/runs/48981463156/job/150655087801) | `a890b943` | 2488 | 2244 | None |
| [#1418](https://github.com/ch-leon/nrl-sim/actions/runs/48982611000/job/150658760403) | `2866c5cb` | 2221 | 1501 | None |
| [#1438](https://github.com/ch-leon/nrl-sim/actions/runs/48983982177/job/150663098890) | `0f8484fe` | 3639 | 2622 | groundsMs, handoffMs, weekMs, advanceBlockMs |
| [#1442](https://github.com/ch-leon/nrl-sim/actions/runs/48984464288/job/150664631582) | `c09049b6` | 2696 | 1785 | None |
| [#1445](https://github.com/ch-leon/nrl-sim/actions/runs/48984749615/job/150665543133) | `730249af` | 2735 | 2705 | weekMs, advanceBlockMs |

The [text failure](https://github.com/ch-leon/nrl-sim/actions/runs/48979795614/job/150649716014) on the worker branch happened before the first match. The same layout clipped in the original game. A long reserve name and two pinned action explanations left 12 px of a 44 px contract visible. [#1459](https://github.com/ch-leon/nrl-sim/issues/1459) now exercises the precise fixture. The [earlier Card Week screens failure](https://github.com/ch-leon/nrl-sim/actions/runs/48983979608/job/150663086906) was a 667 × 375 WebKit target crash in Drills. It preceded the diagnostics merged in [#1348](https://github.com/ch-leon/nrl-sim/pull/1348). A missed Skip tap and a crashed browser are distinct failure modes.

### Edge-race scheduling and sideline checks

Two local full runs with one Vitest worker completed 7,645 of 7,646 and 7,696 of 7,697 checks respectively. In each, the sole failure was the eleven-minute wait in the 301–400 test. The unscheduled 1–100 test could only start after the waiter failed. The four files passed in 99.73 seconds with two to three workers. [#1461](https://github.com/ch-leon/nrl-sim/issues/1461) tracks keeping all 400 seeds without ordering dependencies.

For [#1460](https://github.com/ch-leon/nrl-sim/issues/1460), a 20 cm starting gap gave 0 m displacement against space, 0.35 m against an active defender and 0.7 m against a held defender. Before the fix, a missing player or binned opponent caused the same 0.35 m displacement as an active defender. At normal settings a deterministic live check using Short FC seed 5 and Gulls strength 55 found the following changes to the active runner's position in one separation pass. The comparison used copies at the same tick, keeping all held on-field bodies. A difference in position alone does not establish a difference in scoring.

| Roster | Seed | Tick | Phase | Off-field body | Displacement |
| --- | ---: | ---: | --- | --- | ---: |
| Eight | 2 | 1036 | Play | Missing home slot 2 | 0.03563 m |
| Nine | 48 | 2715 | Conversion | Away slot 8 leaving | 0.03988 m |
| Nine | 106 | 1327 | Play | Home slot 7 at the sin-bin spot | 0.00323 m |

At `9fb686a4`, twelve nine-player matches with bins switched off matched the `9f8693aa` control. The comparison hashed all player positions, velocities, bin and lock timers and the event list at every one of 90,408 ticks, plus 6,226 snapshots on event ticks, every twentieth tick and at full time. It did not rely on final points alone. All three affected matches replayed identically twice on the new engine.

| Players | Seed | First different step | Control ticks | New ticks |
| --- | --- | --- | --- | --- |
| 8 | 2 | 1036 | 7074 | 7414 |
| 9 | 48 | 2715 | 7657 | 7657 |
| 9 | 106 | 704 | 7803 | 7803 |

For #1460, 153 related tests passed in eleven files. In the paired sin-bins experiment, the four bins-off rows matched apart from elapsed time. At 40 matches per cell the harness marked no differences beyond noise in any of the four scenarios. This is a test for detectable changes, not proof of equal outcomes when a player is off the field.

### Resuming and skipping a match

At `9f8693aa` two deliberately failing Node 22 tests used the real overlay, worker message handler, audio and particle callbacks, and native ticker adapter. The display, sound and device endpoints were doubles. These measurements count requests rather than sound played on a phone.

For [#1463](https://github.com/ch-leon/nrl-sim/issues/1463), seed 5 resumed at tick 6,631 with a saved ×8 speed, a hit-up call and a prior penalty. At 04:10, down 4–6, playback sent 96 old events to live listeners. They produced two try celebrations, eight big-hit rings, 61 sound requests, a GOAL banner, 22 overlay text updates, two call-total updates and a batched BIG HIT Live Activity update. The historical penalty whistle, verdicts, spoken commentary and progress writes stayed quiet. The next event, subsequent stream and complete final result matched watched play.

For [#1464](https://github.com/ch-leon/nrl-sim/issues/1464), the worker replies went through structured cloning. The score, one whistle and one finish event agreed across the three outcomes, including repeated Skip and attempted duplicate delivery. The winning second could not be recovered from the event's whole minute. The watched clock used the final simulation snapshot.

| Finish | Seed | Score | Watched | Skip in regulation | Skip in golden point |
| --- | --- | --- | --- | --- | --- |
| Regulation | 0 | 0–1 | 05:00 | 05:00 | — |
| Golden-point winner | 50 | 10–6 | 01:19 | 03:35 | 00:10 |
| Golden-point draw | 2 | 0–0 | 04:00 | 05:00 | 05:00 |

### Match and recovery verification on 13 December

The [off-field contact change](https://github.com/ch-leon/nrl-sim/issues/1460) at `c852774f` passed 284 targeted tests after tracing three changed snapshots. The standard plan measured 1,340 matches per build and the sin-bin plan 480 per build. No reported difference exceeded the harness threshold across 13 standard and four sin-bin comparisons. That leaves room for differences within a single match.

In the 577 career all 19 player match inputs were equal. Only game 16, seed 1895445406, changed from 8–12 to 8–15. At tick 6,850 the active players still agreed before separation. A binned teammate then pushed slot 6 by 0.07987 m on the old engine. The first changed event was the sixth event after the bin. Two other hashes covered opening careers including preseason. Both the 577 and 911 first trials had a sin bin. In 577 a subsequent sheet differed only in one player's Footy IQ, 39 to 38. Both sets of trial inputs reproduced all no-bin results on both builds. The opening League results, rival sheets and the entire season 911 fingerprint kept their previous values.

Engine 35 uses the existing incompatible-replay path. A match parked under engine 33 or 34 will restart at kick-off on the same seed and with the same opponents, preserving the career. A rollback needs a fresh identity. No save schema changed.

The match WebKit group on `9fb686a4` passed 108 checks and failed one in the tutorial after Undo. A separate reviewer reproduced the old Recruit landing callback disconnecting the restored card during Playwright's explicit scroll. At `87803f5d` the same card remained attached past the original deadline and the unchanged 956 × 330 walkthrough passed all 11 checks. The follow-up to `c852774f` changed tests and notes only.

For [quiet recovery](https://github.com/ch-leon/nrl-sim/issues/1463) and [the Skip clock](https://github.com/ch-leon/nrl-sim/issues/1464), both changes together passed 129 tests in 15 files. Mobile Chromium and WebKit at 667 × 375 and 844 × 390 recovered 5–0, 00:46, ×8 and last tackle on the first frame. The old client displayed 00:00 and an old try banner. The two Skip controls on the fixed client reached 11–0, with exactly one match receipt, one calendar interval and no parked record. The native ticker checks used test adapters. A physical iPhone notification was not observed.

A separate controlled Match scene test compared ten real worker replies per build on Chromium at 667 × 375 and WebKit at 844 × 390. The old build reproduced the incorrect times above. On the combined build, all ten cases agreed with the watched result, including golden point at 01:19 and 04:00 for a winner and expired draw respectively. Each case showed one exit, one full-time event and one reply. This direct scene check uses fixed team sheets. The career test above verifies settlement.

### Integration and hosted retries

Before the engine change, a paired production browser journey compared `9f8693aa` against a local integration at `66299e0e` including support selection, worker reuse, input validation, the updated QA path and UI fixes. Both used seed 441270272, Broken Hill Brollys, wind, 4× playback, two weeks then one and one, 16 worker requests and replies, Season 2 Week 1 and $163,500. The complete 749,805-character state had the same SHA-256 `19559970c7e68393de5c91febc0512b77d0ae7db2c6930e4a5a38e45fa1cca20`. These are correctness checks. A single timing pair on a shared Mac cannot establish a hosted speedup.

The following repeat jobs reran only a failed performance check on the same commit. Limits remain 2,750 ms to Grounds and 2,250 ms per week. Both attempts count.

| PR | First start / week in ms | Repeat start / week in ms | Repeat verdict |
| --- | ---: | ---: | --- |
| [#1351](https://github.com/ch-leon/nrl-sim/pull/1351) | [2797 / 1937](https://github.com/ch-leon/nrl-sim/actions/runs/48978856012/job/150646597786) | [2404 / 1606](https://github.com/ch-leon/nrl-sim/actions/runs/48978856012/job/150802417664) | Passed |
| [#1372](https://github.com/ch-leon/nrl-sim/pull/1372) | [3449 / 2154](https://github.com/ch-leon/nrl-sim/actions/runs/48979602385/job/150649059790) | [2757 / 2599](https://github.com/ch-leon/nrl-sim/actions/runs/48979602385/job/150802436046) | groundsMs, weekMs missed |
| [#1374](https://github.com/ch-leon/nrl-sim/pull/1374) | [2832 / 2452](https://github.com/ch-leon/nrl-sim/actions/runs/48979797620/job/150649726961) | [2893 / 2157](https://github.com/ch-leon/nrl-sim/actions/runs/48979797620/job/150802459321) | groundsMs missed |
| [#1390](https://github.com/ch-leon/nrl-sim/pull/1390) | [2796 / 2487](https://github.com/ch-leon/nrl-sim/actions/runs/48981585436/job/150655477244) | [2255 / 1691](https://github.com/ch-leon/nrl-sim/actions/runs/48981585436/job/150802412893) | Passed |
| [#1391](https://github.com/ch-leon/nrl-sim/pull/1391) | [3015 / 2549](https://github.com/ch-leon/nrl-sim/actions/runs/48981600063/job/150655523622) | [2328 / 2560](https://github.com/ch-leon/nrl-sim/actions/runs/48981600063/job/150802456413) | weekMs missed |

A separate maintainer merged #1381, #1389, #1351, #1391 and #1445 on the reviewed revisions. The first three passed CI and QA. The latter two merged with a performance repeat outstanding. The repeat for #1391 missed weekly time. The build problem on main is reproducible without these changes. The [v62 fixture correction](https://github.com/ch-leon/nrl-sim/pull/1458) fixes the v63 type mismatch in `normalOpenCupCareer.test.ts`. The [Cloudflare build](https://github.com/ch-leon/nrl-sim/actions/runs/49027277563/job/150802674912) and [Pages build](https://github.com/ch-leon/nrl-sim/actions/runs/49027277618/job/150804755873) failed on that assignment. This record separates merged revisions, passed checks and live releases.

### Integration follow-up on 13 December

The full local suite on `f916dbff` ran 7,733 tests in 578 files in 34m 32s. It passed 7,729 tests. Three failures were the opening snapshots and season 577 traced above. One was the historical seed-1 fallback with corner cover disabled. The 400-seed edge-race sample finished in 420.75 s in a single Vitest worker. Under engine 35 the gain was +1.435000 busts per 14 minutes. Under the previous physics it was +1.396500 for both the single-worker and four-process versions. Compare like engines when checking the harness.

At week 6 against Wagga in the corner-off fallback, both engines binned Bodhi Whitbread for offside on tick 4,301. The first difference was a 7.6 cm push to teammate Levi Tavaleosa on tick 4,306. The next tackle bust moved from tick 4,618 to 4,617. That fixture changed from 10–13 to 0–7. After later results the player club finished eighth in place of eleventh. Week 25 now has a quarter-final at Toowoomba. It uses one player seed instead of two rival score rolls. The difference is exactly one season draw through rollover. This accounts for the one additional pin in `cfd964e4`. Both tests in `potentialRng.test.ts` passed. The original, scrum-off and wind-off controls held and the weekly seeds from viewing player pages or skipping those views agreed in both AI modes for 27 weeks.

The [#1445 repeat](https://github.com/ch-leon/nrl-sim/actions/runs/48984749615/job/150802464668) took 2,997 ms to Grounds and averaged 2,598 ms per week. Handoff and advance blocking time also missed their limits. Both attempts on #1391 and #1445 missed at least one performance target. Both revisions had already merged via another session by then. Neither represents a verified performance pass.

The first combined [#1390](https://github.com/ch-leon/nrl-sim/pull/1390) tool check correctly rejected a new untyped encoder import in `scripts/skill-icon-sheet.ts`, added in #1443. The encoder declaration at `acda17ea` covers both byte arrays and clamped byte arrays. The rejection matrix on combined build `3c06fb57` covered all 18 TypeScript scripts, including the sheet. An invalid string for pixels failed TS2345. The sheet generated a 1,568 × 856 PNG outside Git. The browser, tests, nested and top-level scripts, Vite and Capacitor all rejected injected type errors, and the browser also rejected the script local and newer Promise API. The coverage project reported 101,366 non-declaration lines against 268,776 in the browser and test project.

The maintainer [closed #1438](https://github.com/ch-leon/nrl-sim/pull/1438#issuecomment-7660672942) to avoid two versions of #1139. [#1470](https://github.com/ch-leon/nrl-sim/issues/1470) is based on the selected [#1447](https://github.com/ch-leon/nrl-sim/pull/1447). Its 30-player Ice baths receipt was 657 px high on a 375 px screen and the combined captain and kicker badge overlapped the booster text by 3 px. The first correction fit both recovery panels at 132 px with 12 px safe bands. It also preserved the recovery received by every player. The independent checker then found three valid long names that showed the same prefix with an ellipsis. The first revision needs another review for that case.

### Starting without an audio device

An injected browser refusal of either the audio device or the compressor left the production game from `9f8693aa` without a first league chooser for at least 60 seconds on each mobile browser. In development a second audio context belonging to Phaser could fail first. The build already excludes that manager. The follow-up sets the same ownership in development.

In a minimal WebKit example the device started suspended. The first close resolved and reported closed one millisecond later, then 40 ms later the context went back to running. A microtask and a zero-delay timer reproduced the issue. [#1467](https://github.com/ch-leon/nrl-sim/issues/1467) handles one late start on that discarded context. It removes the listener before a final close and never retries on a working engine.

At `a9b338af`, eight browser checks covered both injected failures in Chromium and WebKit on the built game and the Vite server. Each started a new League, chose the local division, used Settings, reloaded and continued week one, with ten players, $60,000, a matching club name, and no page errors. A real late restart in WebKit ended closed in each build. Four more checks with working sound showed a single game context and one, zero, one sound requests around mute and unmute. The checker ran 86 tests, including 51 audio cases.

### Renderer and ladder checks

[Unused Pre FX resources](https://github.com/ch-leon/nrl-sim/issues/1468) accounted for 39 shared render targets on the measured software device and 75 in the measured hardware views. All disappeared along with the separate target belonging to that pipeline. The normal pipeline and a real Post FX Glow draw still worked. In the exact-source comparison at 4× slowdown, four runs per side in two ABBA blocks put the median initialization task at 142 versus 103.5 ms. Total time to usable Grounds was 1,315 versus 1,295.5 ms. The earlier mixed six-per-arm series went from 1,624.5 to 1,686.5 ms. There is a measured reduction in initialization work. Total startup speed remains unresolved.

In mobile Chromium software and hardware WebGL, forced Canvas and WebKit hardware WebGL, all four source pairs placed a Training Paddock and saw the match clock advance. Opening saves matched across all 453,755 bytes. Controlled terrain captures agreed pixel for pixel in software WebGL, Canvas and WebKit. An earlier dynamic Chromium hardware comparison differed by 20 pixels in 1,316,640. Software WebGL and Canvas both finished 0–0 and returned to week two with the paddock and $54,000.

The [ladder extraction](https://github.com/ch-leon/nrl-sim/issues/1471) removed one three-module cycle and left the other seven groups unchanged. The 551 modules had the same 3,591 static edges. Both views and History already use the conventional seeding module. Taking the count from there avoided another module. Both the builder and reviewer recalculated the graph. The builder ran 209 focused tests and the reviewer 150.

At 844 × 390 in Chromium and 956 × 330 in WebKit, both builds played trials in weeks 1 and 4 and the first League round in week 5. The opening and settled six rows matched. The club climbed one place to fourth. Both showed the top-four line, a 1–0 win, week 6, $50,400, and seed 3411630456. The same values held on the integrated `28da3a45` build, which also passed ten real-worker Skip cases and two additional parked-match returns. This combined check includes the proposed v62 fixture correction, #1447, the first #1470 version and the new CLI lockfile. The bundle was 1,085,288 compressed bytes, including 923,676 bytes in the initial load. The 590 KB total warning remains.

### Card Week and payout follow-up

The first [#1470](https://github.com/ch-leon/nrl-sim/issues/1470) review detected three similar 24-character names being cut off. At `efc9423a` the full names and +21 more fit in 186 px at 568 × 320 and 667 × 375, and 132 px at 956 × 330. The reviewer checked the recovery for all 30 players in both paths, the booster layout with captain and kicker badges, and one fixture announcement. The branch depends on the selected #1447.

On [#1472](https://github.com/ch-leon/nrl-sim/issues/1472) the first patch removed all three direct cycles. Review found three indirect return paths through stats, league data and camp availability. The new guard failed on that version. Moving the unchanged tally helpers, reputation bounds and camp rules to small modules at `6fcba563` cleared all paths from gear, sponsors and sponsor quests to weekly payouts. The count went from 32 to 29 direct cycles. Six modules left the large cycle. The reviewer found no new edge participating in a cycle, including through literal dynamic imports. All 227 targeted tests and 171 in the independent check passed. The new guard took 267 ms. The 25-checkpoint report matched the control byte for byte across three Standard League seeds, Card Week, a legacy season, same-slot refusal, rollover, gear, quests, standings, financial entries, exported state and RNG.

### Weekly system registration

The two ordered lists on game startup and in QA have the same 15 calls. Repeated QA registration cleared the tick and season hooks but left a finance listener in place. One $150 grant booked $300. On [#1474](https://github.com/ch-leon/nrl-sim/issues/1474) the new regression passed with the earlier listener removed. An independent observer still saw the grant once. The reviewer confirmed that removing QA's own subscription was safe after a full bus reset.

At `00d17134` the 30 focused checks and eight selected soak tests passed. All 19 comparison artifacts from normal and trial Classic seasons, seed 101, and the 25-interval AU League season, seed 573, matched the baseline. The latter included 16 matches, 223 receipts and four save round trips. The only deliberate difference in the separate repeated-setup probe was one $101 grant booked once. A Vite production build started, selected a league, installed the service worker and continued offline with all ten players and $60,000 in mobile Chromium and WebKit. Their stores remained 453,740 and 453,245 characters respectively.

### Build-tool migration trial

A disposable archive of `28da3a45` used Vite 7.3.8, vite-node 5.3.0 and Vitest 4.1.12 for [#1475](https://github.com/ch-leon/nrl-sim/issues/1475). This includes the proposed CLI change #1444. npm 10 failed to resolve the upgrade in one step. npm 11 produced the lock without overrides. Node 22.23.5 with npm 10.9.9 installed it using npm ci without changing the lock. Seven entries were added, six removed and 40 changed versions, all development-only. No production finding appeared. Development findings fell from ten to four moderate entries under Workbox and the PWA plugin.

A first typecheck reported 45 callable mock errors in four fixtures. Four CLI call sites used a removed subpath. Using typed callbacks and the published CLI fixed both checks and 201 tests across 11 files. The generated icon sheet retained its exact hash. The bundle measured 1,083,364 compressed bytes across 17 JavaScript and CSS files, including 922,319 initial bytes. That is still 468 KiB over the advisory budget.

A real worker update was installed in each mobile engine. From a fresh club the control build continued offline. Once online it requested the new service worker, displayed the update and waited for a genuine Reload tap. The updated build then continued online and offline. Each save matched exactly on every read. Chromium used the browser offline control. WebKit needed an explicit wait for activation and the HTTP server shut down for the offline steps. WebKit's simulated offline switch had stopped the control navigation before showing a page. The test confirmed the origin was unreachable while loading the cached build. The individual stores contained 453,810 and 453,729 characters respectively. The full test run is separate. Early evidence shows the new runner enforces the default five seconds on CPU-only tests that previously ran longer.

### The next combined build

On 13 December, the first corrected combined branch `28da3a45` passed all **7,789 tests in 582 files** in 1,356.39 seconds. The edge-race sample used both orientations of seeds 1–400 in one owner and measured +1.435 busts per 14 minutes with the revised sideline rule. The earlier four failures are linked to their individual match and RNG traces above. The combination included the pending [#1458](https://github.com/ch-leon/nrl-sim/pull/1458) v62 test fix and [#1447](https://github.com/ch-leon/nrl-sim/pull/1447) as the Card Week base. It predates the final receipt wrapping change, [#1472](https://github.com/ch-leon/nrl-sim/issues/1472), [#1474](https://github.com/ch-leon/nrl-sim/issues/1474), [#1476](https://github.com/ch-leon/nrl-sim/issues/1476) and [#1477](https://github.com/ch-leon/nrl-sim/issues/1477).

On the next private combination `8adcf78e`, all five follow-ups were included. The game, tests and tool typechecks passed. The production bundle measured 1,085,453 compressed bytes in 17 JS and CSS files, 923,843 for the initial four. This remains above the 590 KiB advisory. The generated 1,568 × 856 icon sheet was byte-identical. This is local integration evidence only.

A separate session synced [#1374](https://github.com/ch-leon/nrl-sim/pull/1374) and [#1376](https://github.com/ch-leon/nrl-sim/pull/1376) with `17aa10d9`. Their game and test patches matched the previous revisions exactly. Both new heads inherit the v62 test type error. Both drafts record the hold, the earlier timing misses and the need to check the updated revisions. No force push was used.

### League chooser work and confirmation

The [#1476](https://github.com/ch-leon/nrl-sim/issues/1476) diagnostic ran eight alternating launches on the same production bundle with the temporary change isolated to career encoding. Median chooser work was 206.5 ms before and 184.5 ms after. The first control and trial bundles from the actual source were then measured in the order ABBA BAAB, four launches per version, at 844 × 390, DPR 2, CPU ×4 and seed 441270272.

| Median in ms | Control `17aa10d9` | Candidate `cd1ec5c7` |
| --- | ---: | ---: |
| Task building the League choices | 223 | 194.5 |
| Start to chooser | 292.5 | 262 |
| First backdrop frame | 588 | 550.5 |
| Confirm to introduction | 78.5 | 78 |
| Start to first interactive Grounds frame | 1,252.5 | 1,047 |

The chooser task was shorter in all four pairs. The wider control range, 219–442 ms versus 193–198, limits how much of the overall change can be attributed to this edit. Each opening stored 453,755 bytes with identical hashes. After a change to the live object's RNG without replacing it, both built games rejected the stale choice, left the saved career intact, displayed a refreshed choice and accepted a second deliberate tap. The updated save hashes also matched. The 55 implementation checks and 47 focused review checks passed, including AU and UK annual and opening decisions. An artificial function-valued `toJSON` on the state would see a different JSON property name. There is no such game caller and a stored career cannot contain a function.

### Placement and Undo

[The shared facility operations](https://github.com/ch-leon/nrl-sim/issues/1477) preserve all 22 public placement exports. The graph has two fewer cyclic edges and no new cycle. Undo can no longer reach the controller. In 12 comparisons with fixed clocks, all 52 checkpoints and 89 event results matched, including savings, demolition, moves, replay blocks, held weeks, refunds, stored and exported slots, ledger, facilities and RNG. The catalogue has no free build, so the zero-price fixture changed only the test input. The 135 targeted tests and independent 86-case check passed.

Both browsers used real taps on builds from `17aa10d9` and `7a2b7b53`. At 844 × 390 in Chromium and 667 × 375 in WebKit the Training Paddock appeared at plot 20,13. Money fell from $60,000 to $52,000 and recovered after Undo. The plot remained empty on reload. Building intentionally consumes one random number for the facility ID. The earlier probe incorrectly expected Undo to rewind it. Both versions advanced from 1651582140 to 3483147953 and stayed there through Undo and Continue. The final documentation-only correction at `38e83d36` points to the operation that owns demolition.

### CLI and device assets on the trial toolchain

The [#1475](https://github.com/ch-leon/nrl-sim/issues/1475) trial also passed all six WebKit card layouts and the Roguelite flow using the new CLI. Each 60 m, 80 m and 100 m diagnostic bundle passed ten preview tests and built without a service worker. Android and iOS both produced complete native asset builds with their art and match workers and no web service worker. These were disposable assets. Neither app was signed or uploaded.

### Repeat the same assertions with less overhead

[#1478](https://github.com/ch-leon/nrl-sim/issues/1478) compares the exact sprite views using typed-array equality. Each seed, season, week, player and displayed stat is still visited in the ten-season rival check. A missing, non-finite or excessive stat or ceiling now fails with the values and location. The first scratch implementation delegated invalid data to a matcher that accepted a finite stat against an infinite ceiling. The final one explicitly rejects this case.

These are measurements of `17aa10d9` and `db6af0eb` using Node 22.23.5, one fork and no cache. Each run collected 15 tests. Pair B ran the candidate first. CPU is user plus system time.

| Runner | Pair | Wall seconds before → after | CPU seconds before → after |
| --- | --- | ---: | ---: |
| Vitest 2.1.9 | A | 26.59 → 3.59 | 27.14 → 4.89 |
| Vitest 2.1.9 | B | 25.37 → 3.14 | 26.70 → 4.33 |
| Vitest 4.1.12 trial | A | 31.83 → 4.84 | 30.52 → 5.93 |
| Vitest 4.1.12 trial | B | 22.42 → 4.37 | 24.78 → 5.55 |

All four candidate runs passed. Pair A on the newer runner had two control timeouts. An independent checker ran all 15 tests and changed the first included receive byte, last included recovery byte and last full pass byte in scratch copies. Each change failed. Immediately excluded bytes passed. Equal views at different offsets passed. Changing a byte or the length failed. Eight invalid stat or ceiling inputs failed with context. The deadlines and game did not change.

### Combined startup and two-tab verification

The local combination at `8adcf78e` includes the proposed fixes to game startup, Recruit, match recovery, the match worker, the chooser and the other maintenance changes. It uses the proposed fixture correction from [#1458](https://github.com/ch-leon/nrl-sim/pull/1458) and the separate Card Week change from [#1447](https://github.com/ch-leon/nrl-sim/pull/1447). This is a private compatibility build. Individual release evidence remains in the table above.

Both TypeScript projects built. The skill icon sheet matched byte for byte. The ordinary build measured 1,085,453 gzip bytes including 923,843 initial bytes. In the instrumented run the game reached season two for seed 441270272. The three timed advances covered 2 + 1 + 1 weeks in 301, 1,599 and 1,385 ms. The 4× setting advanced the clock by 68 s in 15 real seconds.

| Local measurement | Milliseconds | Limit |
| --- | ---: | ---: |
| Title | 467 | 3,500 |
| Start to Grounds | 1,297 | 2,750 |
| Match handoff | 364 | 1,000 |
| Handoff block | 259 | 300 |
| Skip | 1,082 | 5,000 |
| Skip block | 93 | 300 |
| Back to club | 136 | 1,000 |
| Week | 821 | 2,250 |
| Advance block | 130 | 300 |
| Tap during advance | 59 | 300 |

The instrumented bundle still warns at 1,089,120 gzip bytes against 590 KiB. Its four entry files total 927,506 gzip bytes. On the separate [Recruit QA run](https://github.com/ch-leon/nrl-sim/actions/runs/49031299186/job/150815685024), which predates the combined performance fixes, startup was 2,833 ms, a week 2,483 ms and the longest advance task 305 ms. That branch missed all three limits. The local result does not satisfy the three consecutive hosted checks required by [#1242](https://github.com/ch-leon/nrl-sim/issues/1242).

After adding just the three test files at `7e005ebc`, the same production assets passed a fresh two-tab test on WebKit 26.0 and Chromium 141 at 667 × 375 and DPR 2. Continue, New and Delete on the occupied career kept the title visible with a retry message, with all four original storage records unchanged. A copy in slot two remained playable. When the owner navigated away, both engines resumed fixture `au-career-3x8:trials:s1:i0:f0` with the same teams, competition and seed. The original, parked and resumed ticks were 25 → 25 → 32 on WebKit and 26 → 26 → 30 on Chromium. A separate delayed import at 844 × 390 preserved a concurrently created second club in both engines. No page errors occurred.

### Updated branches after the Championship migration fix

The TypeScript error on main cleared when [#1458](https://github.com/ch-leon/nrl-sim/pull/1458) landed at [47e49691](https://github.com/ch-leon/nrl-sim/commit/47e496911acbd649c97e465dac58196d273244bd). The historical data is still v62. The fixture constructs that version directly and checks the resulting v63 save. This was another session's merge. All 12 CI jobs had passed when observed. Two QA checks had passed and the repeat of the performance job was still in the queue.

Independent Codex reviews repeated on the revised heads. In addition to the checks logged earlier, the revised Recruit path passed 138 focused tests and the short-phone Deal page passed 19. Audio passed 55, Drills 60, League preview and commit 47, support selection 81, sideline separation and compatibility 64, resume 12 and the final clock four direct plus 15 worker tests. The reviewers also checked the ladder dependency graph and 88 related tests, 46 payout tests, repeated QA setup and 80 placement tests. These checks are local. Browser results for unchanged patches are identified in their original sections.

The [build coverage change](https://github.com/ch-leon/nrl-sim/pull/1390) now includes the icon sheet added in [#1443](https://github.com/ch-leon/nrl-sim/pull/1443). At `ffa1f9cb` all 1,151 tracked game and test TypeScript inputs and all 18 tool scripts, both configs and the PNG declaration were present in the corresponding programs. Their non-declaration files contained 267,263 and 101,172 lines respectively. The compiler rejected deliberate type errors in each of seven files, a string in place of PNG bytes, a browser reference to a script global and an API newer than the application target. Both clean programs passed. The icon sheet matched byte for byte and the web build measured 1,084,727 gzip bytes.

### Runner deadlines and compatibility

The first Vitest 4 full run on [#1475](https://github.com/ch-leon/nrl-sim/issues/1475) logged 7,758 passes, 28 five-second test timeouts and three skips after a ten-second setup timeout across 582 files. All 400 edge-race seeds passed. Two parameter values shared a timeout diagnostic. No value assertion failed. The earlier runner started its watchdog after invoking the callback. The new runner also measures elapsed time when synchronous work returns.

The trial leaves the global deadlines, existing explicit limits, all game performance assertions and CI timeouts unchanged. It supplies time limits at 55 declarations plus two setup hooks that build multiple matches. The first comparison covered three earlier hosted series and three whole local runs. Of these 55 declarations, 47 reached five seconds at least once, 45 on a hosted sample. The other eight took 4.3–4.9 seconds. The three files made faster in [#1478](https://github.com/ch-leon/nrl-sim/issues/1478) are excluded. The runner's actual sequencer assigned 193 distinct files to each of the three ordinary shards. Adding the two QA files and edge sample yielded the 582-file inventory exactly once. The list-only CLI applied exclusions but did not run that sequencer.

An independent review identified two compatibility risks. Vite 7 and vite-node 5 need Node 22.12 or newer on the Node 22 line and the inherited browser targets changed. A second candidate reinstated the exact previous JavaScript and CSS targets for ES2020, Edge 88, Firefox 78, Chrome 87 and Safari 14. The cloud predicate passed eight version cases plus the actual and missing Node cases. With npm 10.9.9, both package-lock-only install and clean install preserved the lock. The production audit reported zero, and four moderate development findings remained under glob, minimatch, Workbox build and the PWA plugin. Both typechecks, the production build and the equivalent icon sheet passed. On the same source as `7e005ebc`, the candidate web bundle was 1,098,005 gzip bytes, including 936,366 initially. That is 12,552 more overall and 12,523 more initially than the original toolchain. This compatibility cost still needs device and offline evidence.

### Integration checks on the corrected base

Twenty-one independently reviewed branches were based on [47e49691](https://github.com/ch-leon/nrl-sim/commit/47e496911acbd649c97e465dac58196d273244bd). The 94 pairs with at least one overlapping path merged without a conflict in a dry run. The functional overlaps were the CI configuration, startup, runner separation, playback, match jobs and the Player screen. The four performance changes alone passed all 84 focused tests and the production build. A [measurement of those four changes together](https://github.com/ch-leon/nrl-sim/actions/runs/49038088910) uses unchanged QA code on a dedicated branch. It is separate from the three consecutive runs required for release.

The renewed [Capacitor CLI check](https://github.com/ch-leon/nrl-sim/issues/1444) installed both lockfiles on Node 22.23.5 and npm 10.9.9. The old CLI gave 14 development findings and the new one ten. Neither production audit found an issue. All 173 focused tests in 15 files passed. The web, Android and iOS builds completed. Applying each CLI to the same obfuscated inputs produced identical 109-file Android and 110-file iOS projects. That proves asset packaging and sync. The earlier simulator result is a separate check.

For [#1475](https://github.com/ch-leon/nrl-sim/issues/1475) the compatibility candidate also passed both mobile service worker updates. Each saved club continued offline on the old build. Both engines showed the waiting update before a real tap, switched from `index-CNGdgN8s.js` to `index-m8gNr_2h.js` and continued offline again with the server stopped. Prior and subsequent save bytes matched inside each engine. WebKit kept 453,670 bytes with hash prefix `dc99ba1d0c04070c` and Chromium kept 453,274 with prefix `5103e6f47d879b90`. These were two separate starts.

The [Android PR](https://github.com/ch-leon/nrl-sim/pull/1485) removes the template assertion against `com.getcapacitor.app` and a sample addition exercise. Its Activity test checks the actual debug package, title and empty slots before starting a uniquely named club. It stops and destroys the Activity, launches a new WebView and checks that Continue reaches the same club. A Chromium profile with the obfuscated native assets passed the same DOM expressions including a full browser process restart. An occupied profile failed both fresh-data guards. The workflow passed Actionlint 1.7.12. The result check accepted one passing class and rejected missing files, the wrong class, an empty suite, a failure, an error and a skip. The Android 16 emulator job remains the native proof. This is separate from release signing and physical-device testing.

### Full suites and phone replay on 13 December

The corrected-base [400-seed check](https://github.com/ch-leon/nrl-sim/issues/1461) at `b5ab0557` gave +1.396500 busts per 14 minutes in both runs. The single worker took 462.91 seconds and the four child processes 89.18 seconds under different local loads. The nine harness tests also passed. On the separate combined branch that includes [the sideline correction](https://github.com/ch-leon/nrl-sim/issues/1460), both runners gave +1.435000. The rule changes who participates in separation. The threshold, weights and two orientations stayed the same.

| Local check | Observed result |
| --- | --- |
| Full current runner, `7e005ebc`, Vitest 2.1.9 | 7,798 passed in 583 files, 1,585.47 seconds |
| Full trial, earlier `28da3a45` integration plus the three [assertion changes](https://github.com/ch-leon/nrl-sim/pull/1491) and case deadlines, Vitest 4.1.12 | 7,789 passed in 582 files, 1,559.05 seconds. All earlier timeout cases completed. The later integration adds the club loop import test file and other regression checks. |
| Trial on `7e005ebc` with original JS and CSS browser targets | The four-process sample passed in 83.13 seconds. The sequencer assigned 194, 193 and 193 files to the three regular groups, two to QA and one to the edge sample. All 583 appeared once. |
| Two full League seasons, AU Normal, seed 7919 | Standard and Card Week reached season two admission on vite-node 2.1.9 and 5.3.0. Both JSON reports were byte-identical across versions. Their SHA-256 prefixes were `9e7169e280c1` and `fbba929e9e57`. |
| Compatibility candidate, WebKit and native assets | All six Card screen combinations and Roguelite passed. The 60, 80 and 100 metre previews each passed ten tests and built. The obfuscated Android and iOS web builds had both workers and no service worker. No emulator result is implied. |

The production web assets shared by `8adcf78e` and `7e005ebc` also passed a two-club check using only the visible controls and reading local storage. In fresh isolated 667 × 375, DPR 2 contexts on WebKit 26.0 and Chromium 141, opening slot 2 twice kept the second tab at the title with “Open in another tab. Close that tab, then retry.” It created a different club in slot 1, reloaded and saw the warning again. The owner navigated away from the opening trial at 00:03. Continue showed 00:03, tick 102 in storage, and the same competition, fixture, home and away teams and seed. The other club’s four stored records matched before and after. No page errors occurred. This was a local test. The published build has a separate verification step.

### Rough-grass repeat on 13 December

For [#1479](https://github.com/ch-leon/nrl-sim/issues/1479), build each of the two wrapped noise lattices once per rough-grass texture and reuse the interpolation weights for the two axes. This takes 1,336 noise samples including the tufts, down from 786,488, with 18 KiB of short-lived arrays. The generic terrain helper, artwork, uploads, saved game and timing limits are unchanged. The production build increased by 173 gzip bytes overall, 163 at startup.

All 51 focused tests passed. A SHA-256 test covers every pixel, including both wrapping edges. A second check counts calls. In both browser engines all 262,144 RGBA bytes and 453,755 opening save bytes matched the baseline. Texture and save SHA-256 prefixes were `4c0715427718` and `d05154ba2b11`.

The first 16 real starts gave mixed whole-journey times on a busy machine. I repeated the comparison between production builds from `47e49691` and `76fe8c70` at 844 × 390, DPR 2, keeping all 128 starts. Each engine ran 16 blocks of four fresh contexts, alternating A B B A and B A A B. The only bundle instrumentation wrapped the painter with timing marks. Each start included choosing the League and tapping Carry on.

| Median in ms | Control | Candidate | Quicker adjacent pairs |
| --- | ---: | ---: | ---: |
| Chromium 4× paint | 26.55 | 7.30 | 32/32 |
| Chromium task containing paint | 131.5 | 112.5 | 27/32 |
| Chromium Start to usable Grounds | 861.15 | 842.70 | 20/32 |
| WebKit paint | 9 | 3 | 32/32 |
| WebKit Start to usable Grounds | 354 | 339.5 | 23/32 |

Chromium's first context in a browser was slower. Comparing the same position in opposite-order blocks yielded median whole-journey differences of −18.3 ms in Chromium and −11 ms in WebKit. Neither engine showed a higher overall median or mean. The reliable saving is in the paint itself. These local trials do not establish the three hosted passes required by #1242.

The first 16 starts gave 896.65 → 925.9 ms in Chromium and 440 → 447.5 ms in WebKit, with two of four pairs faster in each. In the 128-start repeat, mean differences were −15.2 and −4.25 ms. The first Chromium context cost 1,064.45 → 1,021.25 ms at the median. All four context positions had lower medians in both engines. Bootstrapping the eight opposite-order block pairs gives indicative 95% intervals for their median mean differences of −29.12 to +2.83 ms in Chromium and −48.5 to +1.25 ms in WebKit. The whole journey remains noisy. Per-paint intervals were −20.02 to −19.25 ms and −6.25 to −5.5 ms respectively. These are paired observations on one shared machine.

### Upgrading with a parked fixture

The [sideline fix](https://github.com/ch-leon/nrl-sim/pull/1495) needs a new engine identity. In WebKit and Chromium a real trial was parked after six seconds at tick 165 on the service-worker build from [47e49691](https://github.com/ch-leon/nrl-sim/commit/47e496911acbd649c97e465dac58196d273244bd). The first probe looked for an update prompt on the title. That timed out because the in-game prompt is installed after the club opens. The verified upgrade path closed the last page after the new service worker was installed and waiting, then launched offline. WebKit used a stopped origin server and Chromium used offline mode.

Both switched to the new bundle with exactly 450,485 career bytes preserved (SHA-256 prefix `55f56b4250dce01f`). Fixture `au-career-3x8:trials:s1:i0:f0`, seed 752993019, season, week, teams, competition, slot, cash, players and elapsed intervals matched. Engine 33 to 35 restarted this fixture at 00:00. The visible notice explained the loss of in-match progress. A second offline park and Continue on 35 resumed at tick 116 from 110 in WebKit and 111 from 111 in Chromium with no second warning. Both reached 05:00 and 0–8 with one elapsed interval, one income receipt, one result screen and no parked record. This exercise used an untouched opening roster and no mid-match coach call.

### Player table and shared styles

[Issue #1493](https://github.com/ch-leon/nrl-sim/issues/1493) follows [the signing change](https://github.com/ch-leon/nrl-sim/pull/1482). There were nine UI screens importing Recruit, with Squad retaining a real navigation link. On the pair of signing builds `fb97bb6c` and `9bacb097`, the only remaining Recruit imports are from startup and Squad. The shared table and anchored menu modules have no path back to a screen. Two direct pairs and eleven cyclic edges disappeared, and none were added. All 222 CSS rules matched by selector, conditional scope and declaration. The Lineup-first test failed on the original implementation and now passes. The author ran 149 focused tests and a separate checker ran 67.

A 667 × 375 Chromium run at Large with the install message visible initially showed a 211 px Squad sheet on one build and 275 px on the other. The other 41 views and all 1,100 controls matched. Waiting for the toast to expire once timed out in the control. Tapping its visible dismissal target in both builds isolated the difference. The reserved space went from 64 px to zero and the available sheet grew from 211 to 275 px on each build. The equivalent values were 60 px on WebKit at 844 × 390 and 66 px on Chromium with Larger. No game timer or assertion changed.

The repeat opened Sponsors before Squad and Recruit on WebKit and Chromium. Each engine exercised 844 × 390 at Normal and 667 × 375 at Large and Larger, at DPR 2. All 42 panels and 1,100 rendered elements agreed, including the keyboard actions, trait messages, sort and training menus, card and list views and return from portrait. In 30 screenshots, 27,642 of 22,246,800 interior pixels differed. The largest change in any colour channel was 5 out of 255. The seven WebKit groups also passed, covering standalone cards, both roster views, Easy and Hard recruiting, tutorials, dialogs and Missions.

Ten mobile runs reloaded a real Recruit signing after a requested delay of 0, 20 or 340 ms. The accepted player joined exactly once. Cash moved from $60,000 to $41,600 and the roster grew from ten to eleven at the tap, with identical state on page hide and after Continue. Normal and reduced motion both passed. Undo returned cash to $60,000 and the roster to ten. The candidate bundle was 290 gzip bytes smaller overall and 280 smaller on initial load.

### Combined import graph

A clean archive of [47e49691](https://github.com/ch-leon/nrl-sim/commit/47e496911acbd649c97e465dac58196d273244bd) received 23 independently reviewed changes, including the proposed two-season QA coverage and the player table change. The scratch build omitted the separate Card Week branch, the dependent Ice baths fix and the major test runner update. The two overlapping files in the Skip and resume changes merged with Git’s three-way file merge without manual edits. Feature notes were excluded from this local build. Its lockfile matched [the Capacitor CLI PR](https://github.com/ch-leon/nrl-sim/pull/1490). The clean install, both TypeScript projects and production web build passed. Skill icons matched exactly. The web bundle totalled 1,085,091 gzip bytes, including 923,486 initial bytes, still over the 590 KiB advisory limit.

| Measure | Before | Combined |
| --- | ---: | ---: |
| Runtime TypeScript modules | 551 | 558 |
| Static import edges | 3,591 | 3,611 |
| Mutual import pairs | 32 | 26 |
| Multi-module cycles grouped by mutual reachability | 8 | 6 |
| Modules in those groups | 112 | 99 |
| Edges participating in cycles | 482 | 420 |
| Separate lazy imports | 13 | 13 |
| Worker entry points | 2 | 2 |

The six direct pairs removed were clubLoop with Gear, Sponsors and sponsor quests, Undo with placement, and Recruit with Player and Drills. No new cyclic edge appeared. The comparison removed type-only imports using esbuild, then counted static imports and re-exports for each source file, treating shared dependencies and re-exports as one edge between the same two files. Both passes excluded the same two JSON files and one inline CSS resource.

### WebKit text sizes on 13 December

The [five-screen fixture](https://github.com/ch-leon/nrl-sim/issues/1500) at `49b7dc0e` follows the [Drills ownership check](https://github.com/ch-leon/nrl-sim/pull/1487) at `b037baf1`. The only differences from `47e49691` are test scripts. A separate review compared all 175 pairs of helper evaluations against the original functions and Settings, including returning to Normal. The order of state changes, 1.15 and 1.3 scales, clearing the root style and waiting 200 ms matched.

All 63 sections still appear exactly once across the four CI groups. The five standalone options ran against a fresh production build with the existing test probe. All 14 checks passed. Drills had two, Scouts two, Missions one, Supporters two, Sponsor cards five and Sponsors two. The final option runs two sections. The real touches, size changes, screenshot steps and assertions are unchanged. The [Drills diagnostics](https://github.com/ch-leon/nrl-sim/pull/1348) remain in place for the separately observed WebKit exits.

### Development site and offline subpath checks

Once [the dev deployment](https://github.com/ch-leon/nrl-sim/actions/runs/49037139371) served `47e4969`, both Chromium and WebKit passed the live 667 × 375 two-tab check with isolated temporary profiles. Slot 2 stayed on the title screen with the retry message. A different slot remained available. Releasing the first tab and trying again reopened the same fixture at tick 102 and 00:03. Neither engine reported an error. These checks cover the dev deployment at the cited revision.

For the [build tools investigation](https://github.com/ch-leon/nrl-sim/issues/1475), a local preview of the Pages path `/nrl-sim/` used the same base path and environment setting as the deployment. Both builds disabled analytics. Compressed JS and CSS grew from 1,085,497 to 1,098,063 bytes. The initial load grew from 923,874 to 936,409 bytes. Both builds exceed the existing 590 KiB warning. The asset count stayed at 17.

| Browser | Save length in UTF-16 units | SHA-256 prefix | Verified sequence |
| --- | ---: | --- | --- |
| WebKit | 453,391 | `20cfe11bb47acfef` | Install the Vite 5 build, load the Vite 7 worker, Continue and reload offline |
| Chromium | 453,306 | `3af7750de54e60bd` | Install the Vite 5 build, load the Vite 7 worker, Continue and reload offline |

Both checks stopped the local server and confirmed it was unreachable before the offline reload. The original career bytes and ten-player roster survived in both browsers.

### Confirmations during a slot import

In a clean copy of [47e49691](https://github.com/ch-leon/nrl-sim/commit/47e496911acbd649c97e465dac58196d273244bd), 18 temporary cases exercised the actual `importIntoSlotForPlayer` entry point using the game's normal export format. The six operations were Drill, Gear, Recruit refresh, Outreach, sponsor sit-down and send on Mission.

- For the active slot, capture the quote before import, then try to confirm it twice before the requested reload. Repeat with a quote taken in the gap after importing. All 12 cases refused with the storage result. Neither the live state nor any storage entry changed after the import.
- For another slot, all six current-career confirmations succeeded without changing the imported bytes.
- The existing 457 cases in 17 files passed separately. These included navigation, the slot list, stale and revoked deletion, native archive changes, autosave, sign-down and calling players home.

A separate source review found no supported action that installs a replacement in the same slot while retaining an active quote from the previous club. Settings takes over the dialog and an import puts the active slot under a write guard. A held week or parked match blocks settlement. Undo and other updates within the same career recheck the terms. The earlier [low-level Drill reproduction](#drill-preview-ownership) still matters for future changes. A state installation counter alone would also invalidate unchanged prices after unrelated commits. Leave that broader change out until a player flow holds an old quote over a career change.

### Local Vitest 4 matrix

The [toolchain trial](https://github.com/ch-leon/nrl-sim/issues/1475) on the `7e005ebc` integration passed 7,798 tests across 583 files using all five selections from CI, two runner workers per command and four subprocesses for the edge-race sample. The CI groups ran locally in sequence. These are local durations under shared load.

| Selection | Files | Tests | Seconds |
| --- | ---: | ---: | ---: |
| First third | 194 | 2,626 | 407.56 |
| Second third | 193 | 2,421 | 248.62 |
| Third third | 193 | 2,620 | 399.15 |
| Corpus and soak | 2 | 130 | 408.77 |
| Edge race | 1 | 1 | 245.26 |

Both runners gave +1.435000 busts over 14 minutes on this combined version, which includes the proposed sideline change. The isolated [edge test PR](https://github.com/ch-leon/nrl-sim/pull/1492) uses the original engine and gave +1.396500. The change in result belongs to the engine variant. All 400 seeds and both orientations ran.

An independent check removed only the proposed timeout arguments in memory. All 43 affected files then matched their control byte for byte. All 62 expanded variants of the changed cases ran. Fourteen async cases could now take 30 to 120 seconds to report a hung promise. The explicit per-case limits in the frame-cache, five-season rivals and progression report tests were close to or below some earlier observed durations. Inspect the hosted version before changing any pre-existing limits.

The assignment pairs (20), challenge careers (six pairs), strict individual balance, 30 Classic runs and the 88 runs for the two-season career-agency comparison passed. One idle Hard run forfeited rounds. No entire season was forfeited. In the first 844 × 390 browser pass, the touch check recorded 32 px title swatches and the portrait check reported a fine pointer. The other 72 steps passed. Across 18 more starts on both engines, one Chromium context reported zero touch points and a fine pointer despite the mobile fixture. That view had 32 px swatches. All 17 coarse-pointer views had 44 px swatches. Keep the original result and repeat both complete browser journeys.

### Why the production build changed size

Vite 7 changed how the bundled CommonJS plugin wraps the Phaser tree. On the same source and using the same browser targets, the 7.x default produced 89 extra Phaser module records and 794 additional occurrences of the function keyword. Those records included 61 CommonJS bridges and 28 event and shader modules. Restoring the old `strictRequires: 'auto'` policy keeps conditional and circular requests wrapped and avoids the extra work for other modules.

| Production build | Gzipped JS and CSS | Initial bytes |
| --- | ---: | ---: |
| Vite 5 control | 1,085,453 | 923,843 |
| Vite 7 with its new CommonJS default | 1,098,005 | 936,366 |
| Vite 7 with the previous CommonJS policy | 1,081,680 | 920,038 |

The change recovers 16,325 bytes from the first Vite 7 trial. The new total is 3,773 bytes below the control. The bundle is still above the established size warning. The new minifier output also lost the inline Phaser notices. The trial now emits `licenses.md` using the bundler's package records. The 25,023-byte separate document contains the Phaser and DOMPurify notices, has no local paths and does not join the initial scripts, CSS or offline cache. The clean install, both TypeScript checks, build and byte-for-byte skill icon comparison passed.

A second reviewer flagged version managers selecting an older Node after setup. A simulated 22.11 shim reproduced the failure after a successful install. The candidate prepends the newly installed binary directory for setup. Seven isolated paths passed, covering 22.12, 22.23, 22.11, 22.0, 20.19, 23.0 and a missing binary. The simulations used disposable shims for system installers. A separate shell still needs a suitable Node version selected.

### Hosted combination before integration

A single [performance-only workflow](https://github.com/ch-leon/nrl-sim/actions/runs/49038088910/job/150837640707) tested the chooser, match computation, worker reuse and Phaser resource changes on [28aa9bff](https://github.com/ch-leon/nrl-sim/commit/28aa9bffbe2cfad2cd78deb99179f04f96bf3059). The browser script, performance budgets and workflow were identical to the control. The Broken Hill fixture in wind used seed 441270272. Start to Grounds took 2,116 ms. Handoff took 862 ms with a 241 ms block. Skip reached full time in 2,593 ms. The three calls advanced 2 + 1 + 1 weeks in 910, 2,885 and 2,723 ms, averaging 1,630 ms per week. The same club reached season two. The two measured worker replies used the already active match worker and took 358 and 339 ms.

The [isolated simulation PR](https://github.com/ch-leon/nrl-sim/actions/runs/49037425367/job/150835533356) reached season two on the same fixture but missed Start (3,062 ms), handoff (1,102 ms), handoff block (325 ms) and week (2,773 ms). It still used a cold background worker with 841 and 539 ms replies. Different runners make the exact contribution of each change uncertain. Neither run counts towards the required three consecutive integrated results for [#1242](https://github.com/ch-leon/nrl-sim/issues/1242).

### Testing the packaged runner update

The change for [#1475](https://github.com/ch-leon/nrl-sim/issues/1475) is local to `b850c539` on the combined `7e005ebc` trial. Its 58-file patch matches the clean test copy (SHA-256 `97cb9bef69dcb0929c5c169192add872cca0bf6addfbd214c2f290d9aa90b616`). Do not publish the private trial history. The independent reviewer checked the public CLI paths, the prior plugin defaults and each of the 57 local deadlines and ran 128 targeted cases against the commit. Retest and recheck on the final base.

- Both clean installations used Node 22.23.5 and npm 10.9.9. Both TypeScript checks and the production build passed. The skill icon sheet matched byte for byte. All 30 checks across the 60, 80 and 100 metre match previews passed. In WebKit, all six shared card layouts and the Roguelite fixture ran with the new CLI.
- On the same code after the Capacitor update, the full audit changed from seven moderate, one high and two critical findings to four moderate. Both production audits were clean. The remaining four entries are `vite-plugin-pwa` 1.3.0, `workbox-build` 7.4.1, `glob` and `minimatch`. Workbox still installs glob 11.1.0 and source-map 0.8.0-beta.0. The CLI uses a separate glob 14.0.9 through rimraf. The registry manifests for both versions 1.3.0 and 2.0.0 of the PWA plugin require `workbox-build@^7.4.1`. Its published 7.4.1 release specifies `glob@^11.0.1` and `source-map@^0.8.0-beta.0`. The audit suggested a plugin downgrade to 1.1.0. No override or forced downgrade was applied.
- Root and Pages builds installed an older game and save, activated the updated service worker, reloaded offline and continued the same club. The table gives lengths in UTF-16 code units and the first 16 hex digits of the save hashes. Each had ten players, $60,000, week one and one League entry. The Pages build changed from 1,085,497 to 1,081,725 gzipped JS and CSS bytes. Its initial load was 920,071 bytes.

| Served under | WebKit | Chromium |
| --- | --- | --- |
| `/` | 453,277 · `096c1537ea98f1a9` | 453,686 · `ec1fd3df552c7fc1` |
| `/nrl-sim/` | 453,377 · `e44a7e41107926e3` | 453,879 · `02d20db5c91c01f0` |

Both native asset builds contained the worker bundles and dependency notices, with root-relative URLs and no service worker or source maps. On the web the generated 25,023-byte `licenses.md` file includes Phaser and DOMPurify and sits outside the service worker precache. These are packaging and browser checks. The Android emulator and physical iPhone have separate evidence requirements.

### Unit tests across 23 changes

Starting with [47e49691](https://github.com/ch-leon/nrl-sim/commit/47e496911acbd649c97e465dac58196d273244bd), the combined source included the first 20 drafts in this batch, including #1376 and #1390, plus the worker warm-up, two-mode QA and shared player rows. The temporary copy applied the game, test and tooling diffs with the release notes omitted. There was no change to any deadline. Both typechecks, the production build and the preview export passed. All 7,790 tests in 581 files passed in 1,898.61 seconds. The 400-seed, both-orientations edge sample returned +1.435000.

This was a local source comparison. It excluded the Card Week motion and Ice baths follow-up and their two extra suites, the runner upgrade, the shared WebKit text helper and the later club notice fix. These explain why a different trial matrix has a different test count. Check each final revision on the host.

### Book day and Send while notices are queued

The [screens artifact for #1484](https://github.com/ch-leon/nrl-sim/actions/runs/49037373875/job/150835357857) put the +8 badge of a lineup notice over Book day at 667 × 375 with Large text. The same symptom on the unmodified base isolates this from the Phaser change.

An independent pass on each game used a real touch at the control midpoint. It queued the screenshot's lineup line and one other ordinary message on both Missions and Supporters at Normal, Large and Larger. All six controls at 667 × 375 and the Larger Missions action at 844 × 390 were covered on the old game. At the other five sizes the preview opened over the notice.

With the two action bar markers, all 12 WebKit previews opened with the original queue present. The clear gap to the notice was about 20 px. Both notice taps registered, the list allowance and lift cleared, and the original sheet heights returned. The new automated test makes the same demands on the actual controls. It checks that the preview's Cancel button and notice remain reachable. The first implementation accepted a 2.5 second automatic expiry in a three second wait. The reviewer requested a stronger check. Each specific notice now has to be removed during its own trusted click. The game without the markers and a temporary build without the body dismissal handler both failed, for different reasons.

The existing Missions check applied a visibility rule to the queue for its screenshots. Under load the hidden elements still reserved 60 px, clipping the reward line and leaving two full player rows. The test now waits for the unobstructed layout instead of changing the page style. Three real queues took 15.438, 4.148 and 5.696 seconds. That added about 25 seconds on this machine. All Missions geometry and action assertions passed in 87 seconds. The two Supporters flows passed in 19 seconds. The 12 live-notice checks run independently of those quiet measurements.

Extra Chromium stress runs with another desktop season using software rendering exposed a limitation in the test harness. After opening a real preview with the required +1, cancelling first left too little time to touch the notices. Checking and touching each notice before Cancel let WebKit reach the first dismissal in 39 to 70 ms. A heavily contended Chromium run took 3,323 ms just to check the preview at 844 × 390 Large on Supporters, and the notice expired before a later tap. The normal 3,500 ms busy limit is unchanged. The [reviewed revision](https://github.com/ch-leon/nrl-sim/commit/fdafbdabf41c1726fc553fa3dff8e127efaca3fc) passed all 12 WebKit and 12 Chromium checks with one browser running at a time. On this revision the unmodified layout and disabled-handler cases both returned exit status 1. The fixed build returned 0.

### Full seasons with the matching headless browser

The [runner update](https://github.com/ch-leon/nrl-sim/issues/1475) trial using the prior CommonJS policy completed both Chromium journeys. The 844 × 390 phone reported 44 × 44 swatches, a rotate card in portrait and an asleep game loop. The 1280 × 800 desktop reported 32 × 32 swatches and no rotate card. Both used the installed Playwright headless shell (1194).

| Profile | Steps passed | Killed and resumed at | Tick before → after | Stored speed | Imported club |
| --- | ---: | --- | --- | --- | --- |
| Phone | 72 | 00:38 | 815 → 894 | ×8 | Continued |
| Desktop | 73 | 00:53 | 1100 → 1135 | ×8 | Continued |

Neither reported layout problems, failed steps or browser errors. Each recorded the separate 12-week observation about the players available to rivals. The earlier desktop run also passed all 73 steps. The earlier phone's pointer mismatch is recorded above.

### Rival signings on the League calendar

For [#1507](https://github.com/ch-leon/nrl-sim/issues/1507), inspect the v63 after-tutorial, mid-season and after-rollover saves from each of the two browser seasons above. Sort the `club ID:player ID` pairs of 23 rivals, join with a vertical bar and compare the SHA-256 hashes. Independently count active last club spells with a matching rival owner, a signing arrival and a Season 2 Week 1 start.

| Run | Earlier club/player pairs | Same midseason hash | Midseason week | Season 2 signings | From the initial unsigned group |
| --- | ---: | --- | ---: | ---: | ---: |
| Phone | 454 | `98657a88aae4` | 14 | 12 | 10 |
| Desktop | 454 | `8a6b3f4e8f37` | 12 | 15 | 12 |

The opening membership was identical at midseason within each run. The hashes differ between careers. At rollover, the two clubs' rival populations reached 421 and 423. The structural calendar's weekly rival hook heals and develops those squads. Annual entry can pay to fill gaps after renewals and departures. The old observation assumed 12 weeks in both runs and compared the entire unsigned population to a midseason snapshot. It could not say which players the coach actually saw. There is no guaranteed number of arrivals.

### Which performance runs count

The [combined hosted trial](https://github.com/ch-leon/nrl-sim/actions/runs/49038088910/job/150837640707) and local runner check on `b850c539` both used 844 × 390 at DPR 2 with 4× CPU throttling. I compared the two JSON files in the hosted artifact against the local reports. The ZIP matched the GitHub SHA-256 digest. The opening fixture was `au-career-3x8:trials:s1:i2:f0`, against Broken Hill in wind with seed 441270272. Both played at 4× for 15 real seconds, reached full time through Skip, went back to the club and reached Season 2 Week 1 with $163,500. The matching advances settled 2 + 1 + 1 weeks. Both match replies used the already started Skip worker. The stops were The old head offers a hand, Big Mick's Break the Line and Bring your gumboots.

| Run | Start → Grounds | Handoff | Advance per week | Longest advance block | Tap while advancing |
| --- | ---: | ---: | ---: | ---: | ---: |
| Existing limits | 2,750 ms | 1,000 ms | 2,250 ms | 300 ms | 300 ms |
| Hosted trial, Ubuntu 26.04 | 2,116 ms | 862 ms | 1,630 ms | 274 ms | 251 ms |
| Local Vite 7, Chromium 141.0.7390.37 | 1,079 ms | 340 ms | 703 ms | 129 ms | 45 ms |

Both met all ten required limits and exceeded the existing 590 KB bundle warning. The platforms and changes differ. Do not infer the speed of the tool update from these two rows. The two single-week calls were 86% of the four-week hosted total. Together, the two worker replies and measured throttle waits took 2,996 ms of 6,518 ms. Prompt checks overlap that time. The 274 ms block came later, during the run to finals.

On [#1376](https://github.com/ch-leon/nrl-sim/actions/runs/49037425367/job/150835533356) and [#1488](https://github.com/ch-leon/nrl-sim/actions/runs/49038242845/job/150838136707) the two jobs instead used a cold background worker and a subsequent request to that worker. The fetched artifacts verified the same fixture, stops and endpoint. The simulation change missed four limits, as above. The audio branch took 2,550 ms to Grounds and 2,435 ms per week. The 778 ms and 547 ms worker replies incurred 2,442 and 1,746 ms of added delay. A single failure or repeat on an isolated branch cannot establish a sustained improvement.

Count three consecutive hosted runs on one integrated commit for [#1242](https://github.com/ch-leon/nrl-sim/issues/1242). Check the exact workload, worker use, playback, save outcome and every original limit as well as the workflow result. Preserve all misses.

### Unsharded runner and the five CI selections

The Vite 7 trial commit `b850c539b1a3f99d37445ed6525fe681c9532b37` passed all 7,798 tests from 583 files in a single local Vitest 4.1.12 run in 1,417.94 seconds. The edge-race case took 239.791 seconds. It ran the four ranges in its Vitest worker, used seeds 1–400 in both orientations and returned +1.435000 busts per 14 minutes. The earlier [five-part run](#local-vitest-4-matrix) exercised the other branch, with four subprocesses in that case. The counts agree across both schedules. The game version matters for that delta. The runner trial included the sideline separation experiment.

The [dependency update](https://github.com/ch-leon/nrl-sim/issues/1475) is based on the combined trial. Reapply just its patch once the CLI, script checks and expensive test changes land. Compare the patch with the reviewed version and check the rebased revision independently before publication.

### One Finance screen refresh

The earlier [Finance count](#finance-and-title-measurements) measured seven calls from other modules. Two more calls inside `nextStandGate` bypassed the imported spy. Counting inside the functions on `47e49691` gave 13 season views, nine gate projections and 22 ladders on both Week 6 saves. These are the remaining calls on the full Finance screen. A cash runway read still needs none.

A separate Codex session compared three implementations in a disposable copy on Node 22.23.5. It measured the mounted Finance screen's refresh callback against a lightweight DOM implementation. After 500 warmups it rotated the order across 17 batches of 150 refreshes. The table gives median callback milliseconds excluding layout, painting and input.

| AU career | Existing | One view per refresh | Also reuse next gate |
|---|---:|---:|---:|
| Week 6 migrated from v32 | 0.739 | 0.220 | 0.195 |
| Week 1 new v63 | 0.630 | 0.198 | 0.144 |
| Week 6 new v63 | 0.611 | 0.189 | 0.161 |

The one-view Week 6 version made one view, nine projections and ten ladders. Reusing the next gate brought that to one, seven and eight. The full models and rendered trees agreed after an advance and home gate, player sale, stand upgrade and a controlled Local to Championship promotion. The same mounted screen picked up in-place fixture and venue edits. The 90 existing Finance and economy tests passed on all three variants.

Defer the extra interface changes. The one-view version saved at most 0.52 ms per refresh here. Carry it only within a single synchronous call if a future phone trace identifies Finance or the Office tile. A cache keyed on the mutable game state would risk stale forecasts.

### League report on the revised season journey

[PR #1509](https://github.com/ch-leon/nrl-sim/pull/1509) at `6ec022a3` kept the three advances, News, the two saves and the Nines Guide check. The first pass failed four new cases on the old implementation. The revised version passed 32 focused tests, the production build and 18 Guide layouts across WebKit and Chromium. At 667 × 375 with Larger text the new paragraph used six lines, 150 px in WebKit and 152.16 px in Chromium. Each line passed its own hit and horizontal overflow check. The section heading now scrolls into view with the paragraph.

| Full Chromium season | Steps | Three advances | Midseason membership hash | Season 2 rival population | New signings | Also in original unsigned pool |
|---|---:|---|---|---:|---:|---:|
| 844 × 390 | 71 | Week 5 to 12 | `89787ba48500` | 422 | 17 | 12 |
| 1280 × 800 | 72 | Week 5 to 10 | `ce8479637cc3` | 415 | 15 | 11 |

Both runs finished with zero failed steps, layout problems or errors. The 23 rival squads held the same 454 players at the start and midpoint in each save. An independent count from the v63 rollover files verified the totals using the current club, open arrival spell, season and week. The report accepts zero arrivals and excludes renewals, the coach's club, emergency cover and junior entrants. The differing totals illustrate why the old proxy was unreliable.

### Card roles and keyboard focus

On the private combined build `7e005ebc`, check [#1470](https://github.com/ch-leon/nrl-sim/issues/1470) together with [#1447](https://github.com/ch-leon/nrl-sim/pull/1447) and the signing changes in [#1482](https://github.com/ch-leon/nrl-sim/pull/1482). I used the QA hook to offer a speed booster and real taps to play it. I then assigned the same player both jobs, just captain, just goal-kicker and neither in the fixture data, and reopened Lineup with Larger text. Each role state was checked at 375 × 667 and 667 × 375 in Chromium and WebKit.

All 16 layouts had zero booster overflow. The displayed effect was Speed 46 → 56 for the trial against Launceston. The upcoming fixture occurred once in the accessible label. The smallest separation from the badge was 1.98 px in Chromium and 2.69 px in WebKit, and the fitness dot had at least 2 px of clearance in both. The shorter side of the player's tap target was 156 px.

I paused the five-card reveal 100 ms into its animations, focused the first hidden card programmatically, then moved to the next with a browser keyboard event. Chromium used Tab. In this macOS WebKit configuration plain Tab left the buttons for the page body. Option-Tab advanced to the second button. Both browsers focused the second card at full opacity, removed the reveal layer and cancelled the deal animations in normal and reduced motion. These are browser-engine checks with emulated phone sizes.
