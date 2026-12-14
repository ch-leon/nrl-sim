# NRL Sim Maintenance Implementation Plan

> **For agentic workers** — Use superpowers:executing-plans or superpowers:subagent-driven-development to implement the selected issue step by step. Check off the steps as each one is verified.

**Goal** — Protect careers, keep matches and navigation responsive, measure the shipped game accurately and simplify the code most often changed.

**Architecture** — Retain strict TypeScript, Phaser scenes, DOM screens and the existing storage adapter. Separate read-only observations from owning commands, keep game rules in systems and preserve deterministic settlement. Introduce each boundary behind its current callers and test it before moving the next responsibility.

**Tech stack** — Node 22, npm, Vite, TypeScript, Vitest, Playwright Core, Phaser, Capacitor, GitHub Actions.

---

[Review and source evidence](../../status/2026-12-12-codebase-review.md) · [Eight runnable regression checks](../../status/2026-12-12-review-checks.md) · [Baseline dc7751e2](https://github.com/ch-leon/nrl-sim/tree/dc7751e22b843e17fb0fc0bf642abd82260fc8f0)

## Current release

The [previous ten changes](#remaining-maintenance-batch) reached [70a4b8b2](https://github.com/ch-leon/nrl-sim/commit/70a4b8b25ebc867748da36ebe1d5767936b5b120). The [live two-tab checks](../../status/2026-12-12-maintenance-validation.md#two-careers-and-a-parked-match-on-the-live-build) passed. [The next batch](../../status/2026-12-12-maintenance-validation.md#follow-up-on-performance-and-save-coverage) starts from [7b502fc8](https://github.com/ch-leon/nrl-sim/commit/7b502fc8aaa7cdc565f5a88150f7bc50fe983458), which includes analytics. That table records each revision, independent review, checks and merge separately.

1. **Protect a completed signing** — [#1439](https://github.com/ch-leon/nrl-sim/issues/1439) takes priority after reproducing a lost signing on immediate reload in both mobile browsers. Charge on a successful tap. Keep Undo, the animation and the existing save policy. Guard old List and Cards buttons when the career changes.
2. **Performance** — Keep [#1242](https://github.com/ch-leon/nrl-sim/issues/1242) open until three sequential hosted journeys pass on one integrated commit. Compare [advance timings](https://github.com/ch-leon/nrl-sim/pull/1351), [worker reuse](https://github.com/ch-leon/nrl-sim/pull/1374), [support selection](https://github.com/ch-leon/nrl-sim/pull/1376), [Grounds updates](https://github.com/ch-leon/nrl-sim/pull/1442) and [League checks](https://github.com/ch-leon/nrl-sim/pull/1445) against the same seed and inputs. Keep the previous series and every budget.
3. **Coverage and reliability** — [#1372](https://github.com/ch-leon/nrl-sim/pull/1372) tests both playable modes and [#1381](https://github.com/ch-leon/nrl-sim/pull/1381) covers real migration and parked-match cases. [#1348](https://github.com/ch-leon/nrl-sim/pull/1348) records Drills exits. [#1392](https://github.com/ch-leon/nrl-sim/issues/1392) separately fixes the confirmed race between a screenshot and the Skip button disappearing. Preserve both viewports and all animations. The two hosted browser exits still need a diagnosis.
4. **Card Week and cleanup** — The maintainer selected [#1447](https://github.com/ch-leon/nrl-sim/pull/1447) in place of [#1438](https://github.com/ch-leon/nrl-sim/pull/1438). Keep its Tab behaviour. [#1470](https://github.com/ch-leon/nrl-sim/issues/1470) covers Ice baths, long names and badge clearance on that base. [#1389](https://github.com/ch-leon/nrl-sim/pull/1389) removes seven unused exports. [#1418](https://github.com/ch-leon/nrl-sim/pull/1418) updates the developer and save references.
5. **Build tools** — [#1390](https://github.com/ch-leon/nrl-sim/pull/1390) checks the tools separately. [#1391](https://github.com/ch-leon/nrl-sim/pull/1391) isolates compatible transitive fixes. Test [#1444](https://github.com/ch-leon/nrl-sim/issues/1444) against that lockfile and compare both native projects before publishing. Leave major toolchain changes and broad refactors separate.
6. **Match correctness** — [#1460](https://github.com/ch-leon/nrl-sim/issues/1460) keeps missing and binned players from pushing active runners. [#1463](https://github.com/ch-leon/nrl-sim/issues/1463) restores a saved match quietly. [#1464](https://github.com/ch-leon/nrl-sim/issues/1464) fixes the golden-point clock on Skip. Test each independently and together. Check pending engine revisions before merging.
7. **Repeatable checks** — [#1459](https://github.com/ch-leon/nrl-sim/issues/1459) covers the hidden Deal contract at the Larger text size. [#1461](https://github.com/ch-leon/nrl-sim/issues/1461) runs the full 400-seed edge-race sample even with a single test worker. Keep all existing budgets and samples.
8. **Startup reliability** — [#1467](https://github.com/ch-leon/nrl-sim/issues/1467) keeps Start and Continue available when the browser refuses sound. [#1468](https://github.com/ch-leon/nrl-sim/issues/1468) skips unused Phaser WebGL resources. Compare the complete journey separately from renderer work.
9. **Remove import cycles** — [#1471](https://github.com/ch-leon/nrl-sim/issues/1471) unifies the conventional finals cutoff and eliminates the three-screen cycle. [#1472](https://github.com/ch-leon/nrl-sim/issues/1472) separates eligibility and calendar ordering from settlement.
10. **Keep QA aligned with the game** — [#1474](https://github.com/ch-leon/nrl-sim/issues/1474) shares the ordered system list and prevents a second headless setup from booking the same grant twice. Compare seasons with and without trials. [#1477](https://github.com/ch-leon/nrl-sim/issues/1477) separates Undo from the placement controller without changing charges or refund ordering.
11. **Chooser performance** — [#1476](https://github.com/ch-leon/nrl-sim/issues/1476) tests sharing serialization inside one synchronous League preview. Preserve independent validation on confirmation, even for an in-place edit. Check exact keys, saves and mobile timing against the same seed. Keep the hosted requirement in #1242.
12. **Major build updates** — Trial [#1475](https://github.com/ch-leon/nrl-sim/issues/1475) apart from the Capacitor change. Check mock signatures, CLI entry points, serial and parallel execution, offline upgrades and native assets. Record all timeouts. Preserve test coverage, samples and timing thresholds.
13. **Hot assertions** — [#1478](https://github.com/ch-leon/nrl-sim/issues/1478) keeps the sample matrices and compares packed sprite bytes directly. Preserve failure diagnostics, malformed-data rejection and both runner comparisons. Ship it before #1475.
14. **Grounds texture** — [#1479](https://github.com/ch-leon/nrl-sim/issues/1479) reuses the wrapped lattice per paint. Check exact texture, seam and saved bytes. Require a second controlled startup comparison before release. A faster drawing routine alone does not establish a faster journey.
15. **Native smoke check** — [#1481](https://github.com/ch-leon/nrl-sim/issues/1481) replaces two Android templates. Run a fresh debug emulator through a visible title, named career, stopped and destroyed activity, new WebView and Continue. Keep emulator and physical phone evidence separate.
16. **Shared player rows** — [#1493](https://github.com/ch-leon/nrl-sim/issues/1493) follows the [signing fix](https://github.com/ch-leon/nrl-sim/pull/1482). Remove the display-only dependency on Recruit in nine screens, keeping Squad’s navigation. Compare CSS order, menus, keyboard and touch, both views, rotation, large text and a signing followed by reload.
17. **WebKit text sizes** — [#1500](https://github.com/ch-leon/nrl-sim/issues/1500) follows the Drills changes in [#1487](https://github.com/ch-leon/nrl-sim/pull/1487). Keep the independent Cup Settings path and both affected CI groups.
18. **Club action bars** — [#1506](https://github.com/ch-leon/nrl-sim/pull/1506) follows a [covered button in CI](https://github.com/ch-leon/nrl-sim/actions/runs/49037373875/job/150835357857). [Both browser checks](../../status/2026-12-12-maintenance-validation.md#book-day-and-send-while-notices-are-queued) cover the queued notices, Send, Book day and Cancel at all three text sizes. Require real receipt of both notice taps and a return to normal spacing.
19. **Rival recruitment evidence** — [PR #1509](https://github.com/ch-leon/nrl-sim/pull/1509) for [#1507](https://github.com/ch-leon/nrl-sim/issues/1507) [passed both local seasons](../../status/2026-12-12-maintenance-validation.md#league-report-on-the-revised-season-journey). It replaces the obsolete weekly signing warning with the League's actual recruitment history at season change. Keep the three advances, both saves, News and finance checks. Correct the Guide and leave transfer rules alone.

## Delivery order

**Revised 12 December after [Fable’s critique and the recovery trial](../../status/2026-12-12-fable-feedback.md).** The table shows the first pass. See the [second maintenance batch](#second-maintenance-batch) for the eight merged follow-ups and their dependencies. The numbered chapters that follow are implementation notes, including deferred options. A checkbox in a deferred section carries no commitment to build it.

The review used `dc7751e2`. All eight diagnostic cases reproduced on `7a50103f`. The first implementation pass used [`e62a3769`](https://github.com/ch-leon/nrl-sim/commit/e62a3769d9651c8ffd9d52d935b56c072a8a6c27). PRs #1221, #1225, #1228 and #1229 have merged. The analytics work in [#1231](https://github.com/ch-leon/nrl-sim/pull/1231) overlaps both W1 and S1. Check its current revision before changing shared event or save code.

| Priority | Delivery | Decision and acceptance |
| --- | --- | --- |
| 1 | [W1 · Match worker](#w1--settle-every-request-when-local-fallback-throws) | One deterministic error can recur locally. Reject that request, complete its neighbours and protect rival, fast-forward and Skip callers. First release candidate. |
| 2 | [S1 · Save authority](#s1--separate-looking-at-a-save-from-gaining-permission-to-change-it) | Scope the fix to explicit loading, authorised replacement and the existing byte guard. Protect migrated originals and same-tab delete then create. Run separate from W1. |
| 3 | [Q1 · Correct the benchmark](#q1--prove-a-real-two-season-performance-journey-at-the-requested-rate) | Use the rollover fix merged in [#1228](https://github.com/ch-leon/nrl-sim/pull/1228). Prove actual speed and notice handling. Add a separate populated WebKit title and Continue measurement before optimising startup. |
| 4 | [A1 · League outcomes](#a1--track-one-settled-player-result-per-fixture) | Verify [#1231](https://github.com/ch-leon/nrl-sim/pull/1231) against the League regression and its new event contract. Open a focused follow-up only for an uncovered gap. |
| 5 | [U2 · Player dialog](#u2--close-a-players-dialog-when-leaving-its-screen) | Protect Club, Squad toggle, Back, focus, cleanup and mandatory dialogs. Keep U1, P3 and P1 small and independently releasable. |
| Independent | [T1a · Production package](#t1a--isolate-the-production-dependency-update) | Recheck the production audit and carry forward only the isolated update if still needed. |

**Effort** — Budget 1–2 engineering days for W1 including all three callers, 1–3 for the narrow S1 changes, 1–2 for Q1 plus its first WebKit measurement, half a day to verify A1 and 1–2 for U2. These rough estimates exclude CI waits, review iterations, hardware access and changes to other PRs. Re-estimate after reproducing on each base. The earlier 5–10 day projection and the full list of roughly 45 potential PRs are superseded.

### Follow-ups and stop conditions

- **Performance investigation · [#1242](https://github.com/ch-leon/nrl-sim/issues/1242).** U2 and T1a initially missed the hosted Start to Grounds and weekly advance limits. Both passed one repeat on identical commits with the same seed and weeks. The [unmodified main run](https://github.com/ch-leon/nrl-sim/actions/runs/48892227873) passed at 2,196 and 1,702 ms. Compare the [same workload across attempts](../../status/2026-12-12-maintenance-validation.md#hosted-performance-follow-up) before attributing the cost to a change. Profile the single-week stops, initial texture work and HUD. Keep the current thresholds. Address any shared regression ahead of the next cleanup batch.

- **S2 merged.** [#1257](https://github.com/ch-leon/nrl-sim/pull/1257) passes the injected browser cases. [#1256](https://github.com/ch-leon/nrl-sim/issues/1256) closed the gap between the final read and write for cooperating tabs in [#1267](https://github.com/ch-leon/nrl-sim/pull/1267). Competing rollback is a narrow timing window with serious consequences. The prefix shortcut fixed the race but broke seven existing recovery checks. Require all eight together, including mismatched and unreadable storage. Identify real browser and native writers before considering a journal. A warning alone cannot protect a write.
- **Second batch.** All eight changes merged after review and passing hosted checks. S2 and P1 passed together. Intentional legacy deletion is unchanged.
- **Measurement first.** The [populated save comparison](../../status/2026-12-12-maintenance-validation.md#finance-and-title-measurements) found faster title display and similar times from Continue to Grounds. The measured Grounds refresh work shipped in [#1442](https://github.com/ch-leon/nrl-sim/pull/1442). The renderer split remains deferred because the earlier trial moved cost to Start.
- **QA.** Retain Classic evidence while adding League checks, then compare overlap and runtime before retiring any cohort. Treat the three second-year dismissals in six careers as a question for a larger seeded sample, without tuning from that sample. Q3 remains the prerequisite for migration work.
- **Scope after retesting.** [#1258](https://github.com/ch-leon/nrl-sim/pull/1258) and [#1389](https://github.com/ch-leon/nrl-sim/pull/1389) removed all nine R1 helpers. R2 and R4 now have measured comparisons. The Settings-only move, R5 and R6 stay deferred. C1 needs a reachable stale quote and a clear reason to invalidate it. The signing and three match changes now have reproductions. See the delivery record below for individual checks.

### Execution record

The first five implementation PRs opened as drafts against [main at 786baf2e](https://github.com/ch-leon/nrl-sim/commit/786baf2ed83517f992dffc0e86635cc09b23af2a). [Validation notes and remaining work](../../status/2026-12-12-maintenance-validation.md) separate local results from hosted checks. S1 [#1241](https://github.com/ch-leon/nrl-sim/pull/1241) has since merged. The table records the five exact revisions that Opus 5.5 approved on 12 December. Each PR records the independent verdict. Any new commit requires another check. Hosted verification remains separate.

| Issue | Draft and revision | Local evidence | Hosted runs |
| --- | --- | --- | --- |
| [W1 · #1232](https://github.com/ch-leon/nrl-sim/issues/1232) | [#1236](https://github.com/ch-leon/nrl-sim/pull/1236) · [`acfa22b1`](https://github.com/ch-leon/nrl-sim/commit/acfa22b196fe105f5b7e99a0ca89feefb2c414a2) | After Opus found duplicate scoring, 64 tests passed. Throwing display callbacks now leave one result and one event stream. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48897064117) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48897067635) |
| [S1 · #1233](https://github.com/ch-leon/nrl-sim/issues/1233) | [#1241](https://github.com/ch-leon/nrl-sim/pull/1241) · [`ecfb639e`](https://github.com/ch-leon/nrl-sim/commit/ecfb639e985077be11f6b7e44e1662cfe2d727f4) | Two-tab replacement and deletion passed in both browsers. All 53 tests in four revised files passed on rerun. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48890494133) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48890487191) |
| [Q1 · #1234](https://github.com/ch-leon/nrl-sim/issues/1234) | [#1238](https://github.com/ch-leon/nrl-sim/pull/1238) · [`ce911ce0`](https://github.com/ch-leon/nrl-sim/commit/ce911ce0ef935567b7f9e6babb974d1228281988) | 76 tests passed. Control runs measured 17, 29 and 67 game seconds at 1×, 2× and 4×. Verify the runner setting and elapsed time as well as the label. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48897067088) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48897068155) |
| [U2 · #1235](https://github.com/ch-leon/nrl-sim/issues/1235) | [#1239](https://github.com/ch-leon/nrl-sim/pull/1239) · [`8eeac90c`](https://github.com/ch-leon/nrl-sim/commit/8eeac90ca6fe207ed81de64b02ea1bb3da21bf62) | 110 tests and the four navigation paths passed locally in Chromium and WebKit at two sizes. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48889326955) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48889382215) |
| [T1a · #1237](https://github.com/ch-leon/nrl-sim/issues/1237) | [#1240](https://github.com/ch-leon/nrl-sim/pull/1240) · [`6e95834f`](https://github.com/ch-leon/nrl-sim/commit/6e95834f3d9971ddae32ed73e5d9c4a5b8c0122e) | The production audit fell from one high finding to zero. The wider tooling backlog is separate. | [CI](https://github.com/ch-leon/nrl-sim/actions/runs/48889329307) · [QA](https://github.com/ch-leon/nrl-sim/actions/runs/48889382188) |

**A1 uses [#1231](https://github.com/ch-leon/nrl-sim/pull/1231).** Its 63 analytics tests and intercepted browser journeys passed on `1bede19a`. Additional tests confirmed that failed settlements and rival-only results stay silent, existing results are not backfilled, and a new season can count a reused fixture ID. Preserve both the slot guard and analytics milestone cleanup when reconciling `src/core/save.ts`.

**First-batch release notes** — The draft revisions below predate the [remaining maintenance batch](#remaining-maintenance-batch). The updated combination passed type checking, 619 targeted tests and the production build in a temporary checkout. The [hosted benchmark](https://github.com/ch-leon/nrl-sim/actions/runs/48897068155/job/150378235062) at `ce911ce0` reached Season 2 but missed the startup limit by 194 ms. Reconcile W1 and S1 with #1231 when either side lands. Keep both [match events](../../status/2026-12-12-maintenance-validation.md#combining-match-events-with-1231) and the [save guards](../../status/2026-12-12-maintenance-validation.md#resolving-the-two-overlaps-in-srccoresavets). Verify the revised combination before advancing any affected PR.

### Review and merge status

All eight follow-up PRs have merged. The separate [half-time layout fix](https://github.com/ch-leon/nrl-sim/pull/1264) also merged. The [second batch validation table](../../status/2026-12-12-maintenance-validation.md#independent-codex-review-and-integration) lists the reviewed commits, hosted checks, merge records and remaining limitations. The combined revisions passed all 7,570 tests, type checking and the production build.

### Second maintenance batch

The original eight drafts passed 7,548 tests in 566 files before independent review. The [final validation record](../../status/2026-12-12-maintenance-validation.md#independent-codex-review-and-integration) links the approved commits, CI, QA and merges. Review fixes added 22 tests. A separate PR resolved a layout bug found by WebKit.

| Issue | PR | Scope and dependencies |
| --- | --- | --- |
| [S2 · #1243](https://github.com/ch-leon/nrl-sim/issues/1243) | [Save rollback · #1257](https://github.com/ch-leon/nrl-sim/pull/1257) | Keeps another tab’s career and parked match intact when a save fails. The final write window is covered by [#1256](https://github.com/ch-leon/nrl-sim/issues/1256). |
| [P3 · #1244](https://github.com/ch-leon/nrl-sim/issues/1244) | [Finance calculations · #1250](https://github.com/ch-leon/nrl-sim/pull/1250) | Removes forecasts from reads that only need the cash runway. Full Finance still computes forecasts. |
| [U1 · #1245](https://github.com/ch-leon/nrl-sim/issues/1245) | [Guide navigation · #1251](https://github.com/ch-leon/nrl-sim/pull/1251) | Discards late success and error responses after navigation, including leaving and returning to the same screen. |
| [U3 · #1246](https://github.com/ch-leon/nrl-sim/issues/1246) | [Recruit advice · #1255](https://github.com/ch-leon/nrl-sim/pull/1255) | Uses the projected lineup for immediate starter advice. Prices and signing rules are unchanged. |
| [P1 · #1249](https://github.com/ch-leon/nrl-sim/issues/1249) | [Repeated saves on hide · #1253](https://github.com/ch-leon/nrl-sim/pull/1253) | Skips unchanged career bytes on hide and page exit after checking ownership. Merged after S2. |
| [S3 · #1247](https://github.com/ch-leon/nrl-sim/issues/1247) | [Stale delete confirmations · #1254](https://github.com/ch-leon/nrl-sim/pull/1254) | Rechecks the exact career, fallback and parked match before deleting, including after the native prompt. |
| [P2 · #1248](https://github.com/ch-leon/nrl-sim/issues/1248) | [Title slot reads · #1261](https://github.com/ch-leon/nrl-sim/pull/1261) | Shares slot inspection during one paint. Retargeted after #1254 merged. The eight-file diff stayed identical and passed the repeat checks. |
| [R3 · #1252](https://github.com/ch-leon/nrl-sim/issues/1252) | [Squad and Recruit menus · #1258](https://github.com/ch-leon/nrl-sim/pull/1258) | Shares menu placement and cleanup and removes the unused fitness rendering helpers and selectors. |

Keep the rest of R1, the Settings move in R3 and P2’s separate validation investigation open. The larger file splits remain deferred. Preserve the current legacy deletion policy. The title changes landed in order S3 → P2 while the separate half-time fix was in CI. The save changes followed in order S2 → P1. All four were tested together before release.

### Remaining maintenance batch

The [verification record](../../status/2026-12-12-maintenance-validation.md#remaining-maintenance-and-save-coordination) covers the revised PRs, the recurring timing misses and the evidence for the web worker change.

- [x] Fix the Week Start check in [#1260](https://github.com/ch-leon/nrl-sim/pull/1260) and land the corrected 4× benchmark in [#1238](https://github.com/ch-leon/nrl-sim/pull/1238).
- [x] Merge the reviewed [match worker](https://github.com/ch-leon/nrl-sim/pull/1236), [dialog and keyboard navigation](https://github.com/ch-leon/nrl-sim/pull/1239) and [DOMPurify update](https://github.com/ch-leon/nrl-sim/pull/1240) once each revision passes hosted checks.
- [x] Share the simulation between the page and match workers on the web in [#1266](https://github.com/ch-leon/nrl-sim/pull/1266). Preserve the native build, offline worker execution and seeded results. Test the standalone card renderer in addition to the Vite build.
- [x] Protect the last storage operation in [#1267](https://github.com/ch-leon/nrl-sim/pull/1267) for [#1256](https://github.com/ch-leon/nrl-sim/issues/1256). When a career is already open, keep the second tab on the title screen with a retry message. The other careers must remain available. On retry, reload the latest save and parked match. Verify lifecycle, legacy, namespace and native behaviour.
- [x] Remove redundant League retreat checks in [#1268](https://github.com/ch-leon/nrl-sim/pull/1268). Check full match results and measure repeated pairs of the original worker jobs. Keep the timing issue open until the full hosted journey passes three times.
- [x] Balance the four WebKit groups using measured section durations in [#1270](https://github.com/ch-leon/nrl-sim/pull/1270). Preserve every section once, the recording and all dedicated CLI modes. Compare the [projected and actual times](../../status/2026-12-12-maintenance-validation.md#webkit-group-timings).
- [x] Make the [Contracts renewal test](https://github.com/ch-leon/nrl-sim/pull/1282) use a real eligible player and keep the same coordinates for the second tap. Verify the combined change at both larger text sizes.
- [ ] Meet the unchanged performance limits in all three consecutive hosted runs for [#1242](https://github.com/ch-leon/nrl-sim/issues/1242). The [three recorded runs](../../status/2026-12-12-maintenance-validation.md#three-consecutive-hosted-runs) all passed startup and reached season 2. One met the 2,250 ms weekly target. Measure the two advances with a background match on the same runner against a control before repeating the series. The initial worker CPU experiment was slower on both measured fixtures and was discarded.

## How to run each item

Checked steps describe local work. Keep each **Done when** box open until verification on the proposed revision and independent review are complete.

- [ ] Read `AGENTS.md`, `CLAUDE.md`, `docs/hub/README.md`, the owning spec and the linked finding. Compare the current main revision and open work with the pinned evidence. Reproduce on the current base before assigning a bug. Close duplicates with evidence.
- [ ] Use a clean branch based on current main. Leave local design work in place. Record the issue, its one-sentence done condition, the initial measurement and the allowed behaviour change. Recheck live PRs and neighbouring changes before touching shared files.
- [ ] Copy only the related example from the [check appendix](../../status/2026-12-12-review-checks.md) into the specified test home. For a bug, run it first and confirm the expected failure. For a refactor, capture passing behaviour and exact output before moving code. For a profile, save a matched control first.
- [ ] Make the smallest change, rerun the focused command and compare results. Complete the [shared release checklist](#shared-release-checklist) for each PR. Never commit the entire diagnostic file with unrelated failing cases.

## 1. Protect progress

### W1 · Settle every request when local fallback throws

**Files** — `src/systems/matchJobs.ts`, `src/systems/fixtures.ts`, `src/systems/matchday.ts`, `src/core/time.ts`, `src/scenes/MatchScene.ts`, `src/match/view/livePlayback.ts` and `tests/systems/matchWorker.test.ts`.

- [x] Add W1 for error and timeout on each lane. Check late messages, worker constructor failure and a failed post. After a bad job, submit a successful one on a new worker.
- [x] Add `reject: (error: unknown) => void` to `Pending`. Pass the promise reject callback when enqueueing. In `abandonWorker` keep the current lane-identity guard, remove and terminate that worker, then isolate failures per request.

```ts
const pending = s.queue.splice(0);
for (const p of pending) clearTimeout(p.timer);
for (const p of pending) {
  try { p.resolve(p.jobs.map(playMatchFallback)); }
  catch (error) { p.reject(error); }
}
```

- [x] Exercise the consumers with a computation failure and a throw after committing a result. A worker infrastructure error may fall back once. Avoid another deterministic retry in rival handling and Skip. Verify that all three consumers leave the hold or paused state and explain failure without overwriting a checkpoint. Verify one release, no repeated payments, no partial fixture and a visible recoverable advance error.
- [x] Run `npx vitest run tests/systems/matchWorker.test.ts tests/systems/matchJobsField.test.ts tests/systems/leagueCareerCallbacks.test.ts tests/systems/matchday.test.ts tests/systems/fixtures.test.ts tests/core/time.test.ts`.
- [x] **Done when** W1 yields `['error','ok']`, both lanes recover, settled callers cannot be invoked twice and successful worker results still match the existing seeded local output.

### S1 · Separate looking at a save from gaining permission to change it

**Files** — `src/core/save.ts`, `src/core/storage/local.ts`, `src/core/state.ts`, `src/main.ts`, `src/fx/audio.ts`. Prefer the existing store and slot approval map. Add no new session module unless a test proves it necessary. Update `docs/specs/save-validation.md`.

- [x] Put the three S1 cases in `tests/core/autosave.test.ts` and `tests/core/saveRecovery.test.ts`. Add cases for title listing, a cancelled replacement, a player switching slots twice, and a legitimate first save into an empty slot. Check both the full payload and its parked match.
- [x] Trace `approveOriginal`, `captureSlot`, `loadSlot`, `loadCareer`, `writeSlot`, `persistSlot` and each call to `loadState`. Record which callers install a career, which only inspect it and which update the active career. Remove the write-authority side effect from classification. Keep necessary preservation before exposing repaired state.
- [x] Reuse the store and slot’s expected bytes. A read through listing, import preflight or reward retry cannot authorise an existing session to save over the inspected career. Grant authority at deliberate load or successful write, and keep explicit replacement authority scoped to that operation. Preserve the source before migration or repair.
- [x] Refuse an externally emptied slot when an occupied source was expected. Clear authority after successful local deletion. Cover empty first save, delete then create, failed import, successful replacement, namespace changes, holds, pending writes, replay and native recovery. Preserve the existing conflict notification and reopen/export route.
- [x] Run `npx vitest run tests/core/autosave.test.ts tests/core/saveRecovery.test.ts tests/core/save.test.ts tests/core/bootRecovery.test.ts tests/core/classicNativeDurability.test.ts tests/core/nativeMirror.test.ts tests/labs/devCareer.test.ts tests/ui/title.test.ts`.
- [x] **Done when** inspecting, unsuccessfully importing, retrying rewards and hiding an old session cannot change a newer or deleted slot, and accepted new games, commands, restored saves and migrations still persist.

### S2 · Keep a competing career and its parked match intact during rollback

**Files** — `src/core/storage/local.ts`, `src/core/save.ts`, `tests/core/saveStore.test.ts` and `tests/core/competitionRewardsMigration.test.ts`.

- [x] Add S2 plus four interleavings with missing, identical, changed and unreadable parked records. Inject a failure before writing the payload, after it, during verification and during recovery. Assert the final payload, parked record, original recovery bytes and metadata revision.
- [x] Capture the previous pair. On verification failure, re-read both keys. Restore only when the failed operation demonstrably owns the affected data. A caller leaving the match key untouched cannot use that key as proof. Keep another valid writer's bytes together. Preserve existing recovery of a known truncated write.
- [x] If the state is ambiguous, keep an independently verified recovery copy, report a conflict and prevent future automatic writes until resolved. Queue metadata only on a successful commit. Test two pages of the same origin with forced ordering, plus the existing native verified-write adapter. If the read/write gap still loses data, split out a journal or writer-coordination issue before declaring full cross-tab safety.
- [x] Run `npx vitest run tests/core/saveStore.test.ts tests/core/competitionRewardsMigration.test.ts tests/core/challengeSidecarRecovery.test.ts tests/core/nativeMirror.test.ts tests/core/saveRecovery.test.ts`.
- [x] **Done when** the injected B remains byte-identical, the truncation test still recovers A, no failed write publishes a revision and a reload cannot pair one career with another's match in the cooperating two-tab cases.

[Verified scope](../../status/2026-12-12-maintenance-validation.md#coordinating-two-tabs) covers updated tabs in one browser storage partition using Web Locks. Older tabs and browsers without Web Locks retain the original limits. A crash between separate storage writes can still require recovery. The native mirror is asynchronous and has no cross-device writer lock.

### S3 · Bind delete to the career shown at confirmation

**Files** — `src/ui/title.ts`, `src/core/save.ts`, `src/core/storage/local.ts`, `tests/ui/title.test.ts` and `tests/core/saveStore.test.ts`.

- [ ] Use the S3 recipe. Cover a slot replaced between taps, replacement during native archive confirmation and a distinct future-version legacy record. Include identical legacy duplicates, storage quota and an interrupted delete.
- [x] Capture the numbered and fallback sources, parked record and namespace at first confirmation. Recheck the same target after awaits and before deletion. On change, cancel and redraw. Discard confirmation when leaving the screen.
- **Deferred policy question.** Document whether deleting a club should preserve a different legacy save. Recommended behaviour is to archive and verify distinct bytes, then clear the fallback key. If archival fails, keep both sources. Change the mismatched-legacy test alongside that decision.
- [x] Run `npx vitest run tests/ui/title.test.ts tests/ui/titleClassicShared.test.ts tests/core/saveStore.test.ts tests/core/classicRetirement.test.ts tests/core/classicNativeDurability.test.ts`.
- [x] **Done when** a stale confirmation never removes a replacement and the current intentional-delete behaviour is unchanged.

### T1a · Isolate the production dependency update

**Files** — `package-lock.json` and `package.json` for reference. The isolated trial required one lockfile entry to change. Start independently of the save work.

- [x] Run `npm audit --json` and `npm audit --omit=dev --json` on current main. Review the [audit findings and advisory links](../../status/2026-12-12-codebase-review.md#t1a--dependency-audit-and-isolated-update). Confirm the dependency path with `npm ls dompurify`.
- [x] If still applicable, run `npm update dompurify --package-lock-only --ignore-scripts`. Inspect `git diff -- package-lock.json`. The reviewed snapshot resolved 3.4.17 to 3.5.1 within the existing PostHog range. Investigate additional changes before including them.
- [x] Run `npm ci`, `npm audit --omit=dev`, `npx vitest run tests/analytics`, `npm run build` and `npm run e2e:analytics -- --webkit`. Confirm disabled analytics still causes no request.
- [x] Triage the full-tree critical and high entries immediately. Group related test-runner and bundler changes as compatibility work under T1b, checking the affected CI and build routes. Preserve the real version and severity report in the PR evidence.
- [x] **Done when** the production finding is resolved, the runtime dependency change is isolated and the separate toolchain findings have owners and verification steps.

## 2. Fix the measurement and QA gaps

### Q1 · Prove a real two-season performance journey at the requested rate

**Files** — `scripts/e2e-perf.mjs`, `scripts/e2e-season.mjs`, `scripts/e2e-webkit/common.mjs`, `tests/match/view/kickLayer.test.ts` and `scripts/perf-budget.json` for reference.

- [x] In a separate measurement, compare clean title and three populated slots in WebKit at 844 × 390, scale 2. Use the three migrated fixtures in the appendix, validate slot identities and Continue to a usable HUD, and collect medians and ranges over at least five cold and warm samples. Measure title and Continue separately. Record browser version and storage setup. Keep physical iPhone results separate.
- [x] Compare [#1228](https://github.com/ch-leon/nrl-sim/pull/1228) with the current driver. Reuse its year-two fix where present. Record the visible prompt, season, week and active screen on any timeout. Guard the prompt loop against repeated choices without progress.
- [x] Before sampling, call `await setMatchSpeed(page, 4)` using the existing helper. Read `data-speed` and the playback setting every frame. Require the runner to reach 4× and the seeded fixture clock to progress by more than two seconds per elapsed second. Mark a stalled, paused or wrong-speed window invalid. Preserve the handoff → sample → Skip order and update the script-contract test to check the actual control and result.
- [x] Replace the summary-only timeout with explicit outcomes for Standard Week Start, Card Week summary, optional notices off, notices held and an active blocking prompt. Time the game action separately from navigation waits. Verify no double dismiss or forced skip of a player's choice.
- [x] Run the kick layer, week summary and playback validity tests. Check the production performance journey after #1228.
- [x] Pass three consecutive local two-season journeys with no competing test suites. Record the three concurrent runs as well.
- [x] Confirm the separate season journey on the reviewed revision in hosted QA. For a local repeat, run these commands from a Node 22 checkout with dependencies installed.

```sh
export CHROMIUM_PATH="$(node -p "require('playwright-core').chromium.executablePath()")"
npm run e2e:perf -- --budget
npm run e2e:season
```

- [x] **Done when** three consecutive local runs reach season two, record real 4× playback and advancing clocks, have no recurring ten-second summary misses, and meet all existing timing limits. A failed journey must remain failed even if every numeric limit passes.

### Q2 · Cover both playable career paths in nightly QA

**Files** — `.github/workflows/qa.yml`, `scripts/soak.ts`, `src/qa/personas/league.ts`, `tests/qa/soakCli.test.ts`, `tests/qa/leagueCareer.test.ts` and `tests/qa/cardWeekPersonaRecovery.test.ts`.

- [x] Label the two legacy cohorts and preserve their fixed seeds, thresholds and reports. Keep the existing production League reload tests. Start with these small independent runs of the shipped paths.

```sh
npm run soak -- --personas casual-weekly --career-mode league --difficulties normal --seasons 2 --seeds 1 --json e2e-output/review/standard.json
npm run soak -- --personas min-maxer --career-mode league --card-week --difficulties normal --seasons 2 --seeds 1 --json e2e-output/review/cards.json
```

The current control completed two Standard seasons with `casual-weekly` and two Card Week seasons with `min-maxer` on the first seed. A broader observation run used `--personas newcomer,min-maxer,casual-weekly --career-mode league --card-week --difficulties normal --seasons 2 --seeds 2 --jobs 3`. Three of the six ended in a valid second-year dismissal. Report dismissals separately and review changes to fixed outcomes against approved balance changes.

- [x] For this acceptance cohort assert the requested mode, nonempty expected run count, two `complete` endpoints, season-two admission and an empty problems array. In recovery tests compare save identity, next choice, paid slot, parked match, RNG and calendar after reload. Preserve observational runs where dismissal or a partial season is a legitimate endpoint.
- [x] Introduce a dedicated CLI acceptance flag or separate result checker with passing, partial, sacked, wrong-mode and empty-input fixtures. Test it using `npx vitest run tests/qa/soakCli.test.ts tests/qa/leagueCareer.test.ts tests/qa/cardWeekPersonaRecovery.test.ts tests/qa/careerAgency.test.ts`. Upload both reports even on failure. Expand the pack/seed matrix after observing runtime.
- [ ] **Done when** nightly QA reports both playable modes separately, missing coverage fails the new gate, and historical agency comparisons retain their meaning.

### Q3 · Make migration coverage explicit

**Files** — `tests/qa/corpus.test.ts`, new `tests/qa/saveCases.ts`, `tests/core/leagueCareerMigration.test.ts`, `tests/core/challengeSidecarRecovery.test.ts` and `tests/fixtures/saves/`.

- [x] Add an assertion exposing the current empty eligible middle-rollover set. Replace version arithmetic with named fixture roles. Preserve the top-level refusal inventory and immutable source bytes.
- [x] Cover v28 and v29, nested `league-career/v32-au-week-19.json`, `v32-uk-week-19.json`, both week-six live-match pairs, and at least one compressed Card Week fixture such as `v40-card-week-half-pick.json.gz`. Route each through the correct loader and existing career runner. Include a current-format, a malformed and a future case.
- [x] Assert the actual season boundary and next decision after saving and reloading. Check named group counts and refuse an empty required group. Verify the pre-finance cutoff and the intentional v51 → v53 jump.
- [x] Run `npx vitest run tests/qa/corpus.test.ts tests/core/leagueCareerMigration.test.ts tests/core/saveValidation.test.ts tests/core/saveValidationReview.test.ts tests/core/challengeSidecarRecovery.test.ts`.
- [x] **Done when** output names the eligible rollover, both League packs, Card Week, parked records and refusals, and no historical input is rewritten.

### A1 · Track one settled player result per fixture

The checks against #1231 passed. Two additional fault tests failed the ladder hook in watched and skipped play. Both kept the week blocked and recorded no result. The [analytics evidence](../../status/2026-12-12-maintenance-validation.md#a1--analytics-verification) separates permanent coverage from the extra probes. Recheck the new contract after any change to the publisher. The implementation steps below apply only if the existing work leaves a gap.

**Files** — `src/analytics/gameEvents.ts`, `src/analytics/index.ts`, `src/systems/competitionCalendar.ts`, `tests/analytics/analytics.test.ts` and `scripts/e2e-analytics.mjs`.

- [x] Exercise A1 with a rival-only update, two competitions in the same round, a forfeit, a repeated notification, a restored save, a failed settlement and a new season. Check the property allowlist.
- [ ] If #1231 changes, keep the extra failure, rival, reload and season cases with the publisher tests. Repeat the intercepted journey.
- [x] Compare qualified player fixture transitions in the structural calendar. Use a previous snapshot containing just identity and played state or a common successful-settlement signal. Keep the legacy fixture path for its current consumers. Ignore imports and initialise the starting set without sending historical outcomes.
- [x] Use season, competition and fixture only for local deduplication. Preserve the analytics consent/config gates and event schema. Extend the intercepted browser journey to finish a match using Skip. Check watched, worker and headless settlement in tests.
- [x] Run `npx vitest run tests/analytics/analytics.test.ts`, `npm run e2e:analytics` and `npm run e2e:analytics -- --webkit` using the existing fake endpoint.
- [x] **Done when** one eligible new result emits one `match_finished` with the right outcome, and imports, duplicates, failed results and disabled analytics emit none.

## 3. Fix navigation and signing advice

### U1 · Keep a slow Guide request from taking over a newer screen

**Files** — `src/ui/lazyScreen.ts`, `src/ui/nav.ts` and `tests/ui/lazyScreen.test.ts`.

- [x] Port U1. Add navigation before and after the delay, navigation away and back to the same screen, two rapid opens, stale failure and retry.
- [x] Use the same request, screen and navigation checks in the delay, success and failure handlers. Keep a successful module cached and clear a failed pending load.
- [x] Run `npx vitest run tests/ui/lazyScreen.test.ts tests/ui/nav.test.ts` and repeat with a delayed Guide response in WebKit.
- [x] **Done when** stale loads never replace the active screen or show an unrelated error, and a subsequent explicit tap opens or retries normally.

### U2 · Close a player's dialog when leaving its screen

**Files** — `src/ui/dom.ts`, `src/ui/nav.ts`, `src/ui/screens/player.ts`, `tests/ui/nav.test.ts`, `tests/ui/regionDialog.test.ts` and `scripts/e2e-webkit/screens/squadCards.mjs`.

- [x] Automate the U2 reproduction using accessible controls. Test Club, same-tab toggle, switching tabs and Back. Add one mandatory region that must survive ordinary navigation.
- [x] Associate a drill-in dialog with its source screen. Make removal idempotent. On teardown unsubscribe from state, cancel waits, run the close callback once and restore focus to a connected control. Avoid blanket modal closure. Keep Back within Squad working.
- [x] Run the focused navigation, dialog and player tests. Verify the four Squad paths in WebKit and Chromium at both sizes.
- [x] Confirm the full `npm run e2e:webkit -- --group screens` result in CI.
- [x] **Done when** neither Club nor toggling Squad leaves a player panel, stale focus or listener, and mandatory prompts remain protected at 844 × 390 and 667 × 375.

### U3 · Make Recruit's immediate-starter advice agree with signing

**Files** — `src/ui/recruitShortlist.ts`, `src/systems/lineup.ts`, `src/systems/freeagency.ts`, `tests/ui/recruitShortlist.test.ts` and `docs/specs/recruit-redesign.md`.

- [x] Add the injured and suspended centre cases from the appendix to the existing fixture builders. Cover ties, an empty position, an unavailable incumbent, an away player, bench-only placement and nobody available.
- [x] Use the existing selection and signing projection. Keep the projection pure and reuse the resolved lineup for one shortlist. Separate the right to sign a player from the ability to start now. Preserve fee and id ordering for eligible ties. Keep long-term prospects in the appropriate lists with accurate availability wording.
- [x] Run `npx vitest run tests/ui/recruitShortlist.test.ts tests/ui/recruitScreen.test.ts tests/systems/lineup.test.ts tests/systems/freeagency.test.ts` and verify the Cards and table presentations in `scripts/e2e-webkit/screens/recruitCards.mjs`.
- [x] **Done when** the available 65-rated centre is the immediate pick in both examples, the 80-rated player is still discoverable, and no ineligible player is promised a start. No signing rules or costs change.

### U4 · Separate accepting a signing from animating the result

**Files** — `src/ui/screens/recruit.ts`, `src/systems/undo.ts`, `tests/ui/recruitScreen.test.ts` and `scripts/e2e-webkit/screens/recruit.mjs`.

- [x] Use fake timers around the 120 ms delay. Switch screens, change career, tap twice or undo in the interval. Repeat with Reduced Motion and a signing that becomes unaffordable.
- [x] Validate the current quote and commit once at acceptance. Reserve timers for animation. On departure, cancel visual work and avoid detached DOM writes. Preserve one redraw, one undo record and one feedback message for a successful signing.
- [x] Run `npx vitest run tests/ui/recruitScreen.test.ts tests/ui/recruitScouts.test.ts tests/systems/undo.test.ts tests/systems/freeagency.test.ts`.
- [x] **Done when** motion settings produce the same action, balance, roster and undo result and the callback cannot mutate a replacement career.

[Signing evidence](../../status/2026-12-12-maintenance-validation.md#13-december-signing-and-card-week-retests) includes reloads at three offsets, Undo and the equivalent Player page action. Verify the published build before closing.

### C1 · Establish common preview ownership after S1

**Files** — New `src/systems/previewOwner.ts` and `src/systems/{drill,mission,outreach,recruitRefresh,sponsor,gear}Commit.ts`.

- [x] Reproduce the drill case. Decide which updates within a single career keep an unchanged quote valid and which actions replace the career. Test a different career with the same player ids, slot and currency, a namespace switch, held week, repeated confirmation and failed persistence.
- [x] Review [the low-level Drill case](../../status/2026-12-12-maintenance-validation.md#drill-preview-ownership) and audit every action that retains a quote. No player action held a quote across an installed replacement. A new installation counter would invalidate legitimate unchanged quotes. Do not add a new identifier or split the commit functions on this evidence.
- [x] Run Drill, Gear, Missions, Outreach, sponsor and Recruit refresh checks with the slot, autosave and archive suites. The [457 existing cases and 18 import probes](../../status/2026-12-12-maintenance-validation.md#confirmations-during-a-slot-import) passed.
- **Reopen if** an in-app route retains an actionable quote over a career replacement. Require a failing tap-through case before extracting ownership. The low-level replacement test remains a warning for future commands.

## 4. Reduce repeated work and startup cost

### P3 · Remove Finance from the frequent runway reads

**Files** — `src/main.ts`, `src/ui/screens/board.ts`, `src/ui/screens/finance.ts`, `src/ui/hud.ts` and `src/ui/weekSummary.ts`.

- [x] Run the P3 counter recipe. Add assertions to `tests/ui/hud.test.ts` and `tests/ui/screens/board.test.ts` that the runway-only path does not build a Finance model. Capture the board status, money tile wording and weekly snapshot before the edit.
- [x] Use the shared `runwayWeeks` policy in `src/systems/runway.ts` and remove the Board call to `financeSummary`. Retain the full weekly net calculation for its actual consumer. Keep the pure HUD tests for non-null values.
- [x] [Measure view reuse](../../status/2026-12-12-maintenance-validation.md#one-finance-screen-refresh) after an advance, sale, home fixture, venue upgrade and promotion. One shared view cut 12 builds and saved up to 0.52 ms per Finance refresh in the local test. Defer changing the interface until a phone profile warrants it.
- [x] Run `npx vitest run tests/ui/hud.test.ts tests/ui/weekSummary.test.ts tests/ui/screens/board.test.ts tests/ui/screens/finance.test.ts tests/systems/economy.test.ts`.
- [x] **Done when** no runway-only call invokes Finance or its 22 nested ladder calls in the reference case, all visible outputs agree and opening Finance still forecasts correctly.

### P1 · Avoid duplicate lifecycle persistence

**Files** — `src/core/save.ts` and `tests/core/autosave.test.ts`. Depends on S1 and S2.

- [x] Port P1. Count slot writes and metadata revisions with no edit, one edit before hiding and a second edit before pagehide. Cover profile repair, a pending checkpoint and a held match.
- [x] Share `saveIfDifferent` with the guarded end-of-week save. Use it on hidden visibility and for pagehide, including listener removal. Leave the pre-week save and explicit writes intact. Keep the authority check before the byte comparison.
- [x] Run `npx vitest run tests/core/autosave.test.ts tests/core/saveStore.test.ts tests/core/nativeMirror.test.ts tests/core/saveRecovery.test.ts`.
- [x] **Done when** unchanged bytes cause at most one write across both events, changed bytes remain durable, and an external conflict or a held week never becomes an accepted save.

### P2 · Share one read-only slot view during a title render

**Files** — `src/ui/title.ts`, `src/core/save.ts`, `src/core/saveValidation.ts`, `src/systems/leagueEntryValidation.ts`, new `tests/core/slotInspection.test.ts` and `tests/ui/title.test.ts`. Depends on S1.

- [x] The [three-slot comparison](../../status/2026-12-12-maintenance-validation.md#finance-and-title-measurements) fell from 27 or 24 full-payload parses to six with either metadata state. Repeat checks cover replacement after inspection, rejected writes, version mismatches, rank, parked records, recovery and the hidden legacy source.
- [x] After retirement, derive one read-only slot entry per source for the current paint. Reuse the decoded version, classification and metadata across listing, free-slot choice and display. End its lifetime when the paint finishes. Re-read on player action or external change.
- [x] In a separate validation PR, trace current-format admission with running camps and challenges. Remove the repeated equivalent input check only if both error precedence and repairs remain identical. Keep distinct checks around historical migrations and strict League admission.
- [x] Run `npx vitest run tests/core/slotInspection.test.ts tests/core/saveValidation.test.ts tests/core/leagueEntryRuntimeCache.test.ts tests/ui/title.test.ts tests/ui/titleClassicShared.test.ts tests/core/bootRecovery.test.ts` and repeat the counter probe with and without matching metadata.
- [x] **Done when** there is one classification per healthy slot per paint, at least 50% fewer full-payload parses than the matched 27/24 baselines after #1241, no new write authority and no lost recovery, rank or Continue behaviour.

### P4 · Redraw only the affected parts of the grounds

**Files** — `src/scenes/GroundsScene.ts`, `src/scenes/groundsLife.ts`, `src/data/club.ts`, new `tests/scenes/groundsRefresh.test.ts` and `tests/world/footpaths.test.ts`.

- [x] Count `renderFacilities`, `syncWalkGrid`, `setBlocked`, path rebuilds and stand or marker updates for a money change, training, placement, move, upgrade, demolition and undo. Record scripting time and a scene restart.
- [x] If material, compare stable facility id, definition and coordinates for topology. Include level in the separate sprite comparison. Update signatures after a successful refresh and reset them at scene creation. Avoid reference-only assumptions until the mutation paths prove them safe.
- [x] Keep stand occupancy, kit change, title pennant, placement ghost, valid spot tint, walking character relocation and build effects refreshed on their real inputs. Verify that a double notification still produces just one build animation.
- [x] Run `npx vitest run tests/scenes/groundsRefresh.test.ts tests/world/footpaths.test.ts tests/world/groundsLife.test.ts tests/world/groundsMatchWeek.test.ts tests/world/placement.test.ts tests/systems/undo.test.ts`. Exercise build, move, undo and return from a match on a phone viewport.
- [x] **Done when** unrelated state changes cause zero grid writes, a placement rebuilds once, and movement, visuals and pathfinding match the control. Retain the simpler version if there is no measurable benefit.

### P5 · Prove the renderer split improves a real journey

**Deferred.** Reopen only if the populated WebKit baseline shows a bottleneck on the path the split would improve.

**Files** — `src/main.ts`, new `src/gameRenderer.ts`, `vite.config.ts`, `scripts/bundle-size.mjs`, `scripts/e2e-perf.mjs`, `tests/qa/bundleSize.test.ts`, `tests/qa/phaserSlim.test.ts` and `tests/scenes/matchArtAhead.test.ts`.

- [ ] After Q1, build the same commit twice with the same environment. Clear the analytics key in the isolated benchmark environment. Capture transferred bytes, initial JS evaluation, service-worker activity, title, Start and Continue to grounds, first-match handoff and longest frame. Use at least five cold and five warm runs for each candidate. Compare medians, ranges and individual failures.
- [ ] Move the runtime Phaser import, Boot, Grounds, Match and Individual Challenge scenes, density/config creation and match art setup into `gameRenderer.ts`. Keep type-only references in main. Reproduce the measured trial using `await import('./gameRenderer')` after title selection, before installing gameplay hooks. Warm artwork once the renderer is available.
- [ ] Preserve the native mirror before any save reads. Keep title Settings, audio unlock, orientation, developer labs and failed-load recovery reachable without the renderer. Retry a rejected import without repeating a new-club write or registering duplicate hooks.
- [ ] Compare on-demand loading with idle prefetch after title paint. Keep the faster complete journey. Test offline Continue after a completed install, a cold first visit, an update from the previous web build and a failed chunk followed by retry. Check both Pages base paths, both packs and native bundling.
- [ ] Run the commands below on both revisions. Use the [existing playback profile](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/docs/specs/646-match-playback-profile.md) for the full-match comparison, including 1× and 4× playback, CPU slowdown and texture counts. Capture frame p95, p99 and counts over 100 ms.

```sh
VITE_DEV_SETTINGS=0 VITE_RELEASE=1 VITE_APP_ENV=prod VITE_POSTHOG_KEY='' npm run build
node scripts/bundle-size.mjs dist
npx vitest run tests/qa/bundleSize.test.ts tests/qa/phaserSlim.test.ts tests/scenes/matchArtAhead.test.ts tests/ui/firstClubBackdrop.test.ts
npm run e2e:perf -- --budget
npm run e2e:webkit -- --group match
npm run e2e:webkit -- --group portrait
```

- [ ] **Done when** the proposed initial limit of 650 KiB gzip is met, total compressed JS and CSS do not grow beyond the matched control, and the cold title improves without a repeatable Start, Continue or first-match regression. Investigate any median regression above 5% and collect more samples for borderline results. Keep the current all-files warning visible. If delay moves to Start or offline play fails, revert the import boundary and retain the measurements.

## 5. Cut redundant code and reduce coupling

**Scope.** R1 shipped in two changes. R2 and R4 are checked against the [combined import graph](../../status/2026-12-12-maintenance-validation.md#combined-import-graph). R3 retains the proven menu work. The save and gameplay splits in R5 and R6 remain proposals.

### R1 · Remove the nine verified unused helpers

**Files** — `src/data/plays.ts`, `src/labs/devCareer.ts`, `src/systems/cardWeek.ts`, `src/systems/economy.ts`, `src/ui/screens/history.ts`, `src/ui/screens/playerAssignments.ts`, `src/ui/screens/recruit.ts` and `src/ui/parts.ts`.

- [x] Recheck consumers on the current main branch with `git grep -nE 'playsOfStyle|inTestCareer|isCardWeekCareer|reputationGrant|latestHistoryEntry|campAvailability|campAbsenceText|fitColour|fitnessCell|nrl-fit(-bar|-pct)?\b'`. Check tools, tests and generated entry points. Leave any newly used symbol in place.
- [x] Remove just the listed declarations, private `CampState` alias, orphaned import, old fitness markup styles and outdated comment. Retain shared fit colours and `weeklyIncome`. Avoid unrelated formatting.
- [x] Repeat the isolated deletion trial's focused command, then the full suite and a build. The seven-helper change passed 799 tests in 47 focused files. The full integration at `7e005ebc` passed all 7,798 tests, including 205 in the nine listed files.

```sh
npx vitest run tests/systems/economy.test.ts tests/labs/devCareer.test.ts tests/ui/recruitScreen.test.ts tests/ui/squadPlace.test.ts tests/ui/recruitScouts.test.ts tests/ui/screens/playerAssignments.test.ts tests/ui/parts.test.ts tests/ui/screens/history.test.ts tests/ui/recruitShortlist.test.ts
```

- [x] **Done when** the candidate declarations are gone, no consumers or dangling selectors remain and the current Squad, Recruit and camps flows look and behave the same. Treat the 53-byte initial saving as incidental.

### R2 · Move shared UI values and row helpers into leaves

**Files** — `src/ui/weeklyFatigue.ts`, `src/ui/screens/{lineup,fixtures,matchReport,fullTimeLadder,recruit,squad}.ts`, `src/match/view/commentary.ts` and the new modules below.

- [x] **PR 1.** Move `LANES` to `src/ui/lineupLanes.ts`. Import directly from Lineup and fatigue rendering. Preserve the existing row order, keyboard focus and return behaviour. Coordinate with [#1139](https://github.com/ch-leon/nrl-sim/issues/1139).
- [x] **PR 2.** Import `shortName` in Fixtures directly from commentary. Use `FINALS_PLACES` at the conventional seeding rule in `src/systems/fixtures.ts` for History and both ladder views. All three already import this module. Check consumers before removing re-exports. Preserve published League order, initial ties, finals cutoff and the interval-start snapshot.
- [x] **PR 3.** In [#1493](https://github.com/ch-leon/nrl-sim/issues/1493), keep `POSITION_SHORT` in `src/data/player.ts`, share rows and style setup in `src/ui/playerTable.ts` and put the menu in `src/ui/anchoredMenu.ts`. Only Squad still needs a direct navigation link to Recruit. Confirm style order, first use and rotation in [both browser engines](../../status/2026-12-12-maintenance-validation.md#player-table-and-shared-styles).
- [x] Run the relevant subset of `npx vitest run tests/ui/fatiguePreview.test.ts tests/ui/screens/lineup.test.ts tests/ui/screens/fixtures.test.ts tests/ui/screens/fullTimeLadder.test.ts tests/ui/screens/matchReport.test.ts tests/ui/recruitScreen.test.ts tests/ui/squadPlace.test.ts`. The initial combination covered 121 tests in these seven files. The extraction also passed 149 targeted tests and the reviewer repeated 67.
- [x] **Done when** fatigue has no runtime import of Lineup, the three fixture screens no longer form a cycle and screens using only row primitives no longer load Recruit for those helpers.

### R3 · Give menus and Settings clear lifetimes

The 13 December review found one Settings initialisation per boot and no reproduced listener leak. Moving it alone leaves the eager import in main and has no demonstrated startup benefit. Defer the extraction until that boundary changes. [#1488](https://github.com/ch-leon/nrl-sim/pull/1488) separately addresses a failed sound device preventing career startup.

**Files** — `src/ui/screens/squad.ts`, `src/ui/screens/recruit.ts`, new `src/ui/anchoredMenu.ts`, `src/fx/audio.ts`, new `src/ui/settings.ts`, `src/ui/title.ts` and `src/main.ts`.

- [x] **PR 1.** Test an open tray with outside pointer, Escape, selection, tab switch, resize and detached trigger. Extract anchor positioning and a single idempotent listener disposer. Preserve `menuitemradio`, checked state and focus restoration. Keep filtering and sorting decisions in each screen.
- [ ] **PR 2.** Move the Settings sheet, archive and import controls and their styles into the UI module. Leave sound generation, mix policy, mute state and gesture unlock in audio. Redirect title and in-game callers to a single Settings implementation. Recheck the module graph before claiming any new lazy-loading saving.
- [ ] Run `npx vitest run tests/ui/squadPlace.test.ts tests/ui/recruitScreen.test.ts tests/fx/audio.test.ts tests/fx/titleSettings.test.ts tests/ui/title.test.ts tests/core/saveRecovery.test.ts`. Add direct menu disposal tests in `tests/ui/anchoredMenu.test.ts`.
- [ ] **Done when** repeatedly opening and closing menus leaves no extra listener, Settings works before and after starting a career, and first-gesture audio and recovery flows still work.

### R4 · Share small rules and the ordered system list

**Files** — `src/systems/{clubLoop,gear,sponsorQuests,sponsors,undo}.ts`, `src/world/placement.ts`, `src/main.ts` and `src/qa/soak.ts`.

- [x] **PR 1.** Move `clubLoopOn`, `slotAfter` and their type-only inputs into `src/systems/clubLoopRules.ts`. Point the three consumers there. Test Standard versus Card Week and the last paid slot at rollover. Preserve payout order.
- [x] **PR 2.** [#1477](https://github.com/ch-leon/nrl-sim/issues/1477) shares site checks, prices and demolition through `src/world/facilityOperations.ts`. Keep `offerBuild` in the player command path. The [browser and state comparisons](../../status/2026-12-12-maintenance-validation.md#placement-and-undo) cover moving, refunds, refusals, expiry and saved state.
- [x] **PR 3.** Create `src/systems/registerGameSystems.ts` with the 15 system registrations in exactly the runtime order. Invoke it from boot and the QA helper. Leave hook resets in QA, autosave and UI registration in boot. Compare hook order, trial flags and one seeded season before and after.
- [x] Run `npx vitest run tests/core/clubLoopPayout.test.ts tests/systems/clubLoop.test.ts tests/systems/gearEffects.test.ts tests/systems/sponsors.test.ts tests/systems/undo.test.ts tests/world/placement.test.ts tests/core/time.test.ts tests/qa/leagueCareer.test.ts`. All 114 tests in the eight files passed in the first full integration.
- [x] **Done when** the three direct payout cycles and the Undo/placement pair are gone, both runners use one ordered list, and paid balances, fixture outcomes, save bytes and RNG state are unchanged.

### R5 · Decompose save handling after the protection and corpus work

**Files** — `src/core/save.ts`, `src/core/saveVersions.ts`, `src/core/saveValidation.ts`, `src/core/storage/local.ts`, `src/qa/soak.ts` and `docs/specs/save-validation.md`. Requires S1–S3, P1, P2 and Q3.

- [ ] Record a compatibility table for every exported save entry point, refusal reason, version, side effect, metadata change and preserved source. Capture fixture outputs as assertions. Keep the current import surface throughout the split.
- [ ] **PR 1.** Move format decoding and supported transitions into `src/core/saveCodec.ts` and `src/core/saveMigrations.ts`. Keep the League v32 special path, v38 repair and v51 → v53 jump. Verify ordering and unique origins. Avoid changing data shape, property order or error precedence.
- [ ] **PR 2.** Place historical transitions below the live cutoff in `tests/fixtures/historicalMigrations.ts` or a QA-only module. Search all `MIGRATIONS` and `OLD_VERSIONS` consumers first. Preserve the record used by `tests/systems/setPlaysClub.test.ts`, `tests/core/saveValidation.test.ts` and the soak inventory. Keep actual historical save bytes immutable.
- [ ] **PR 3 onward.** Extract read-only slot presentation into `src/core/slotInspection.ts`, archival and recovery into `src/core/saveRecovery.ts` and transfer orchestration into `src/core/saveTransfer.ts`, one concern per PR. Keep the adapter responsible for physical writes and the session guard responsible for authority. Remove reverse imports into the public facade.
- [ ] Run `npx vitest run tests/core tests/qa/corpus.test.ts tests/systems/setPlaysClub.test.ts tests/qa/leagueCareer.test.ts tests/labs/devCareer.test.ts tests/ui/title.test.ts` after each extraction. Repeat S1–S3 and check current saves across the web and native adapters.
- [ ] **Done when** each supported fixture still reaches its expected outcome, every refused input stays intact, the live path excludes historical transforms and no new cycle crosses the extracted modules. No save-version bump is warranted for a pure move.

### R6 · Split large gameplay files only at proven boundaries

**Files** — `src/systems/cardWeek.ts`, `src/core/time.ts`, `src/ui/screens/matchOverlay.ts`, `src/ui/dom.ts` and `src/scenes/MatchScene.ts`.

- [ ] First characterise seeded Card Week offers, payment, reroll, pick history, staff effects and rollover. Extract `src/systems/cardWeekOffers.ts`, then `src/systems/cardWeekActions.ts`, then `src/systems/cardWeekSettlement.ts` as independent PRs. Keep a stable public module and preserve RNG consumption exactly.
- [ ] Separately, capture interval settlement with a held match, failed worker, failed persistence, pending save, replay and retry. Extract a pure calculation into `src/core/intervalSettlement.ts` only if storage writes and event publication can stay in their original order. Keep one owner of those effects.
- [ ] During the next substantive overlay change under [#527](https://github.com/ch-leon/nrl-sim/issues/527), separate accumulated match data from DOM writes and scene lifecycle. Preserve per-frame write limits and existing scene-reset checks. Do not bundle an overlay redesign, DOM replacement or edition split into this work.
- [ ] Run `npx vitest run tests/systems/cardWeek.test.ts tests/systems/cardWeekStaffIntegration.test.ts tests/qa/cardWeekPersonaRecovery.test.ts tests/core/time.test.ts tests/ui/screens/matchOverlayAccumulator.test.ts tests/ui/screens/matchOverlayWrites.test.ts tests/scenes/matchSceneReset.test.ts`. Repeat Q2 for the affected mode.
- [ ] **Done when** the same seeds produce the same history, calendar, RNG, payments and next offers. Stop if the extraction only shuffles files or widens the public API.

### Check that each extraction helped

For R2–R6, compare both revisions with the same graph procedure. Enumerate non-declaration TypeScript files in `src`. Transpile each with esbuild using `loader: 'ts'`, `format: 'esm'` and `target: 'esnext'` to drop types. Read relative imports and re-exports from the resulting module syntax. Resolve sibling files and directory indexes. Count each mutual import pair once and group files that can reach one another through static imports. Report lazy imports and worker roots separately. Check the production bundle independently because a reachable module can still be tree-shaken.

At the reviewed revision this produced 542 modules, 32 direct pairs and eight multi-file groups. For a CI guard, report the added edges first. Reject a new cycle in an extracted leaf and avoid making unrelated work pay down the entire old graph.

## 6. Validate match risks and improve delivery

### M1 · Test sideline separation before changing match physics

**Files** — `src/match/league/live/base.ts`, `src/match/league/live/positioning.ts`, `src/match/core/body.ts` and `src/systems/matchEngineIdentity.ts`.

- [x] In `tests/match/league/shortHanded.test.ts` and `tests/match/league/sinbin.test.ts` place an active runner near an absent or temporarily binned player. Compare displacement with an empty sideline and with an active defender. Verify actual game positioning can reach the case.
- [x] Run `npx vitest run tests/match/league/shortHanded.test.ts tests/match/league/sinbin.test.ts tests/match/core/core.test.ts`. If no unwanted movement is demonstrated, document the result and stop.
- [x] For a confirmed error, exclude only genuinely off-field bodies from separation. Preserve held on-field contact. Review the owning rules, bump `MATCH_ENGINE_REVISION` if reconstruction changes and use `.claude/skills/balance-experiments/SKILL.md`, `balance/README.md` and the existing harness. Compare the approved seeded control and the match lab. No tuning in the same PR.
- [x] **Done when** the overlap has an explained test outcome, full-strength seeded matches retain parity for this fix, and any altered short-handed outcome has explicit replay and balance evidence.

[Sideline evidence](../../status/2026-12-12-maintenance-validation.md#edge-race-scheduling-and-sideline-checks) includes spontaneous contact as well as controlled tests. The [paired replay and balance check](../../status/2026-12-12-maintenance-validation.md#match-and-recovery-verification-on-13-december) passed. Retain the kick-off restart notice for any fixture parked on an older engine at rollout.

### M2 · Verify that resuming a match restores history quietly

**Files** — `src/match/view/livePlayback.ts`, `src/scenes/MatchScene.ts`, `tests/match/view/livePlaybackKeyMoments.test.ts` and `tests/systems/matchRecovery.test.ts`.

- [x] Resume late with a try, penalty, calls and a saved speed. Count historical commentary, effects, audio, ticker updates and UI writes. Compare current time, score, new events and final result to uninterrupted play.
- [x] If confirmed, hydrate the overlay and recorder from catch-up without emitting transient effects. Profile the catch-up block before considering time slicing. Keep the running simulation, controls and saved inputs unchanged.
- [x] Run `npx vitest run tests/match/view/livePlaybackKeyMoments.test.ts tests/match/view/watchedResult.test.ts tests/systems/matchRecovery.test.ts tests/native/liveMatchTicker.test.ts tests/fx/voiceCommentary.test.ts`.
- [x] **Done when** state and the complete event record match uninterrupted play, no old celebrations replay and the first new event arrives once.

[Resume and Skip evidence](../../status/2026-12-12-maintenance-validation.md#resuming-and-skipping-a-match) distinguishes stored history from audible or visible effects.

### M3 · Give Skip and watch the same final clock

**Files** — `src/match/view/livePlayback.ts`, `src/sim/events.ts` if contract evidence requires it, `tests/match/view/skipFromRecord.test.ts` and `tests/match/league/goldenPoint.test.ts`.

- [x] Use a production-shaped worker result to compare regulation, golden-point winner and expired draw. Cover skipping before and during extra time and a repeated late completion. Verify clock, period, final whistle and final score.
- [x] Prefer the existing authoritative final time if sufficient. If missing, define the smallest optional timing field and verify round-trip, old-result fallback and engine identity implications. Preserve match duration and result rules.
- [x] Run `npx vitest run tests/match/view/skipFromRecord.test.ts tests/match/league/goldenPoint.test.ts tests/systems/finalsGoldenPoint.test.ts tests/match/view/watchedResult.test.ts`.
- [x] **Done when** watch and Skip show the same final period and time in all three cases with exactly one finish event.

### T1 · Spend CI time on coverage

**Files** — `.github/workflows/ci.yml`, `package.json`, `tsconfig.json`, `scripts/e2e-webkit.mjs` and `scripts/e2e-webkit/common.mjs`.

- [x] **PR 1.** Check TypeScript once in the build job. Retain the public `npm run build` safety check. Extend coverage to `scripts/**/*.ts`, `vite.config.ts` and `capacitor.config.ts` with Node types scoped to tooling if practical. The combined trial passed with Node and Vitest globals. Avoid letting Node globals become accepted browser APIs.
- [x] **PR 2.** Compare section durations from complete and timed-out runs and redistribute whole sections in [#1270](https://github.com/ch-leon/nrl-sim/pull/1270). Keep [#1229](https://github.com/ch-leon/nrl-sim/pull/1229), the exactly-once guard, dedicated modes and required `webkit` aggregate. The [timing evidence](../../status/2026-12-12-maintenance-validation.md#webkit-group-timings) includes four historical projections and the measured PR result.
- [x] Confirm at least 20% timeout headroom across five actual post-change CI runs, including setup and uploads. The [seven completed workflows](../../status/2026-12-12-maintenance-validation.md#post-merge-ci-and-timeout-margins) had at least 54.8% remaining, including the repeated jobs. Main passed 846 WebKit checks across all 62 sections.
- [x] Preserve evidence for the [two 844 × 390 Drills exits](../../status/2026-12-12-maintenance-validation.md#intermittent-webkit-drills-failure) in [#1348](https://github.com/ch-leon/nrl-sim/pull/1348). [#1487](https://github.com/ch-leon/nrl-sim/pull/1487) reproduces and fixes a separate race in which a screenshot delayed the Skip tap. The earlier page exits still lack a confirmed cause.
- [x] **PR 3.** [#1500](https://github.com/ch-leon/nrl-sim/issues/1500) shares only the five identical text-size helpers in Drills, Scouts, Supporters, Sponsors and Missions. Check all sizes, 200 ms waits, standalone commands and groups. [All five WebKit commands passed](../../status/2026-12-12-maintenance-validation.md#webkit-text-sizes-on-13-december).
- [ ] Run `npm run build`, `npx vitest run tests/qa/shard.test.ts tests/qa/bundleSize.test.ts` and each affected `npm run e2e:webkit -- --group screens` or equivalent group. Confirm the hosted job matrix and aggregate pass on the same head.
- [ ] **Done when** scripts are checked, duplicate checking is gone, every browser section runs once and measured job durations and failure rates are visible.

### T1b · Maintain the build dependencies without changing the game

- [x] Test Vitest, vite-node and Vite together after the compatible lock fixes. The [five-part trial](../../status/2026-12-12-maintenance-validation.md#local-vitest-4-matrix) and the [unsharded run](../../status/2026-12-12-maintenance-validation.md#unsharded-runner-and-the-five-ci-selections) each covered all 7,798 cases in 583 files. Keep the prior JS and CSS targets and CommonJS behaviour. [The controlled rebuild](../../status/2026-12-12-maintenance-validation.md#why-the-production-build-changed-size) is smaller than the baseline.
- [x] Trace the lockfile with `npm ls uuid glob source-map`. [The CLI update](https://github.com/ch-leon/nrl-sim/pull/1490) moves its copy of glob. Both Vite PWA 1.3.0 and 2.0.0 still require the same Workbox family. [The runner trial](../../status/2026-12-12-maintenance-validation.md#testing-the-packaged-runner-update) leaves four moderate development findings and no production findings. Revisit when Workbox changes its supported dependencies.
- [x] Check `scripts/export-art-preview.mjs` before changing font packages. If moving preview-only fonts, verify `node scripts/export-art-preview.mjs "${TMPDIR:-/tmp}/nrl-art-preview.html"` from an install with development dependencies and compare the preview. Check production fonts separately. Retain the three preview fonts. Exported HTML was byte-identical across the control, player table change and 23-change integration. Moving them would not reduce the shipped game.
- [ ] **Done when** each dependency change has a clean `npm ci`, a reviewed lockfile diff, a passing web build and its affected offline or native checks. Record unavoidable upstream warnings and the parent package that owns them.

### T2 · Replace generated native examples with launch and persistence checks

- [x] Replace `android/app/src/androidTest/java/com/getcapacitor/myapp/ExampleInstrumentedTest.java` with `android/app/src/androidTest/java/au/straightcooked/bigrugbycoach/LaunchTest.java`. Assert the intended debug package including `.test` and a successfully displayed title. Remove `android/app/src/test/java/com/getcapacitor/myapp/ExampleUnitTest.java` if no equivalent native behaviour belongs there. [#1485](https://github.com/ch-leon/nrl-sim/pull/1485) checks a named club in a distinct WebView after activity recreation.
- [ ] In a clean Android build environment run `npm run build:android`, `npx cap sync android` and `./android/gradlew -p android testDebugUnitTest connectedDebugAndroidTest` against an emulator with isolated app data. Start, save, background, relaunch and Continue. Give the emulator task its own CI job if needed. Keep signing and publishing separate.
- [ ] For affected iOS changes run `npx vitest run tests/iosProject.test.ts tests/core/nativeMirror.test.ts tests/core/classicNativeDurability.test.ts tests/native` and `npm run build:ios`. Follow `docs/ios-test-build.md` with a disposable test career for background, storage recovery, offline Continue and ticker teardown.
- [ ] **Done when** native evidence identifies the build, OS and exercised behaviour. Keep emulator and physical-device results distinct.

### T3 · Update the reference docs

- [x] Align `docs/ARCHITECTURE.md` and `docs/specs/save-validation.md` with `src/core/state.ts`, `src/core/saveVersions.ts` and `src/core/save.ts`. Explain the refusal boundary, version gaps, League branch, original preservation and session ownership.
- [x] Reconcile `docs/hub/overview.md` with `docs/deployment.md`, `src/ui/orientation.ts`, `src/ui/nav.ts` and `src/ui/fonts.css`. Identify planned features as proposals. Link to the authoritative code or workflow where values change often.
- [x] **Done when** a new contributor can identify the supported format, start the current career, find the correct dev build and run the right checks from the hub without conflicting guidance.

## Shared release checklist

- [ ] Keep one change per branch, issue and PR. Include baseline, done condition, relevant reproduction, before/after evidence, known limits and a rollback instruction. Commit only intended source, tests and docs. Keep screenshots and large reports in PRs or CI artifacts.
- [ ] Update `docs/hub/features.md` under Recently added for game changes, `docs/hub/roadmap.md` when scope changes and the owning spec for changed behaviour. Keep the public save shape and RNG order stable unless the issue explicitly changes them.
- [ ] Check the diff and run the repository baseline on the proposed commit.

```sh
git diff --check
npx tsc --noEmit
npx vitest run
npm run build
node scripts/bundle-size.mjs dist
```

- [ ] Have each change reviewed independently. Opus reviewed the first batch. Leon requested separate Codex sessions for the second batch. Check each issue and actual diff at the proposed commit. Require `CHECKER VERDICT: APPROVE` and green `check`, all `webkit (<group>)` jobs, `webkit` and QA. Verify the evidence belongs to the proposed revision. Use the normal PM merge flow.
- [ ] Confirm the deployed revision on [Pages](https://ch-leon.github.io/nrl-sim/) or the [development build](https://nrl-sim-dev.pages.dev/) before requesting play-testing. Give one action to try, such as opening a saved club, backgrounding, reopening and continuing through a match. Use disposable test data for conflict checks.
- [ ] Revert a failed performance or UI change as its own commit. For a persistence regression, preserve the affected store and recovery data first, stop further automatic writes, and verify any previous client can read the stored version before rolling back. No production tag or release is part of this plan.
