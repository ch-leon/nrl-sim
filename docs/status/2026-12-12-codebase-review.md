# NRL Sim codebase review

12 December 2026 · [Reviewed revision dc7751e2](https://github.com/ch-leon/nrl-sim/commit/dc7751e22b843e17fb0fc0bf642abd82260fc8f0) · [Implementation plan](../superpowers/plans/2026-12-12-nrl-sim-maintenance.md) · [Reproducible checks](2026-12-12-review-checks.md)

## Decision

[Evidence](#what-was-reviewed) · [Career safety](#1-career-integrity-and-match-completion) · [QA](#2-what-the-tests-and-performance-numbers-actually-tell-us) · [Player experience](#3-player-experience-and-command-ownership) · [Performance](#4-optimisation-opportunities-in-order-of-implementation-safety) · [Refactoring](#5-redundancy-and-architecture) · [Match and platform](#6-match-tooling-and-device-follow-up)

**Fix stale saves first.** A harmless read can grant a running career permission to overwrite a newer one. A separate rollback path can undo another writer's successful save. Both were reproduced with real, migrated career data in an in-memory store. Neither test establishes that a player has lost a save.

**Then make the performance results trustworthy and remove work from common actions.** The quickest return is to stop calculating the whole Finance screen for an always-empty runway value. The largest measured startup opportunity is to defer the match renderer. An isolated production build reduced initial compressed JavaScript and CSS by **280,216 bytes (30.9%)**. It still needs timing on a phone through the first match.

| Order | Change | Reason to prioritise it | Evidence |
| --- | --- | --- | --- |
| 1 | S1–S3, protect saves, restore and delete | A lost career can be irreversible | Fault injection, storage calls and title code |
| 2 | W1, settle every match request even if fallback fails | A held week can wait indefinitely | Two pending promises after both timeouts |
| 3 | T1a, refresh the production dependency and assess tooling | A targeted update cleared the production audit in a trial | Lockfile comparison, fresh install, build, 56 analytics tests |
| 4 | Q1–Q3, fix the performance journey and exercise playable modes | The benchmark stopped before year two and measured the wrong speed | Local browser run and QA path trace |
| 5 | U1–U3 and A1, fix navigation, signing advice and result tracking | Visible mistakes and missing League outcomes | Two browsers, fixtures and a mock client |
| 6 | P1–P4, remove duplicate writes, parsing, forecasts and grid work | Small changes with clear counters and behaviour checks | Counts for P1–P3, static trace for P4 |
| 7 | P5, move rendering behind the title | Biggest measured reduction in first-load bytes | Matched builds and browser smoke tests |
| 8 | R1–R6, reduce coupling and retire unused code | Fewer files to understand when changing a rule | Import graph, change frequency, duplication scan and deletion trial |
| 9 | C1, U4, M1–M3 and platform work | Resolve policy questions and test suspected edge cases before changing behaviour | Mixed, detailed below |

The first three changes I would start are S1, S2 and W1. The T1a lockfile fix can proceed independently. For Q1, check the existing performance PR first. Keep the current TypeScript, Phaser, Vite and DOM design. A framework migration would leave the storage and simulation problems in place.

## What was reviewed

The open checkout was `codex/career-opportunities-design` at `e08b07d1`. It had one extra design commit, was 483 commits behind upstream and contained local work. There were 476 changed source paths between the tips. I used clean archives of the verified upstream main revision for the code, experiments and tests. All source references in this review point to that snapshot. Local designs and prototypes are outside the production assessment.

- **Breadth.** The inventory covered all tracked source, tests, scripts, web and native build files, workflows and documentation. There were 553 files under `src`, 689 under `tests` including 564 test files, 117 under `scripts`, 44 Android files, 43 iOS files, nine workflows and 492 documents. Manual review concentrated on high-risk paths, repeated work, dependency cycles, large files and frequently changed modules. Individual assets, historical documents and every line did not receive separate manual sign-off.
- **Method.** I mapped relative imports after stripping TypeScript-only imports, followed literal dynamic imports and worker entry points, looked for repeated blocks and unreferenced exports, and counted changes over 150 first-parent commits. I traced save, career, match, UI, analytics and release paths and ran isolated reproductions. Static reachability cannot see all build-time, indirect or tool-only consumers.
- **Scale.** 121,229 source lines across 551 code and style files, including comments, generated content and blanks. UI accounts for 32,804, match for 23,912, systems for 18,407, art for 9,506, QA for 6,644, core for 6,597 and scenes for 5,151. Tests add 104,426 lines of code and scripts 20,080. These counts describe what has to be maintained. They do not measure execution time or test coverage.

### Verification record

| Check | Result at the reviewed revision |
| --- | --- |
| Fresh install, Node 22.23.5, `npx tsc --noEmit`, `npm run build` | Passed. A separate strict TypeScript check including scripts and both root TypeScript configs also passed |
| `npx vitest run`, unmodified archive | **7,481 tests passed across 564 files** in 363.64 seconds |
| [Hosted CI on the same commit](https://github.com/ch-leon/nrl-sim/actions/runs/48810876384) | All 12 jobs successful, including five unit parts, build, four WebKit groups and both aggregates |
| `npm run e2e:perf -- --budget` | Exited 1. Ten numeric timing limits met. The year-two journey timed out. The size warning also fired |
| Eight new diagnostic tests | Eight reproduced failures against proposed expectations, including one for excessive writes. Kept outside the existing suite |
| Separate browser and build trials | Chromium and WebKit title → new AU club → grounds. Chromium also continued offline. Focused navigation checks reproduced U2 |
| Combined scratch trial of W1, U1, P1 and P3 | The three relevant diagnostic tests went from red to green. Type-checking and 237 existing tests in 11 files passed. This was a separate experimental copy |
| Playable career CLI | Standard and Card Week were exercised through year two using the existing persona runner. See Q2 for endpoints |
| Outside this review | Full hosted QA on this SHA, signed native builds, physical phone performance, device durability, balance experiments and production telemetry |

## 1. Career integrity and match completion

### S1 · Critical · A read can give the wrong session permission to write

**Reproduced.** Load career A in slot 1. Replace that slot with career B from another writer. An ordinary save from A correctly refuses. Now attempt to import C through Settings and fail the payload write with a quota error. B survives the failed import, but a subsequent page hide writes A over B. Reading the slot to retry profile rewards produces the same overwrite. In a third test, deleting the slot externally and hiding the old page brought A back.

[Approval map](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L76-L83), [write guard](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L824-L861), [profile retry](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L1034-L1043), [capture and classification](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L1118-L1163), [import](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L1736-L1761) and [Settings](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/fx/audio.ts#L1051-L1069) explain the sequence. Classification approves bytes for a store and slot. It cannot distinguish a diagnostic read from taking ownership of a career. The occupied-slot guard also lets a newly empty slot through.

Separate inspection, deliberate replacement and active ownership. Bind normal autosave to the last source accepted by the active career or the last successful write by that career. Include the namespace and distinguish an authorised initial empty slot from an unexpected deletion. Preserve the original and show a recoverable conflict if the source changes. Test real navigation between slots, native storage, retries and internal state replacement before changing this contract.

### S2 · Critical · Import rollback can overwrite a competing save

**Reproduced independently of S1.** During a verified import of C, inject B after the payload write but before verification. With no parked match, the import correctly reports failure and then puts A back over B. The [rollback condition](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/storage/local.ts#L128-L170) treats an absent or matching parked-match record as evidence that the writer still owns the payload. The [existing race test](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/tests/core/competitionRewardsMigration.test.ts#L305-L321) covers a different replacement match.

Check the career and its parked-match record as a pair before restoring either. Retain the [truncated-write recovery case](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/tests/core/saveStore.test.ts#L61-L101). Ambiguous failures need a recoverable copy and a visible error. Web storage cannot make a multi-key comparison and write atomic. If writers can still interleave across contexts, add a coordinated writer or journal in its own change and test that guarantee explicitly.

### S3 · High · Delete can target a different career

**Reproduced at the storage API.** The [title confirmation](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/title.ts#L560-L575) carries a slot number. Replacing A with B before calling the [delete path](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L1404-L1429) deleted B. Separately, deleting slot one cleared a distinct legacy record with a future version that had been available through recovery. [Current tests](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/tests/core/saveStore.test.ts#L116-L125) deliberately expect that legacy cleanup.

Capture what the user saw, recheck it after any native wait and immediately before removal, then cancel and refresh on change. Preserving a different legacy record is a **proposed policy change**. Archive it in a verified recovery location before clearing its fallback key, so it cannot reappear as the active club.

### W1 · High · A failing worker and a failing fallback can strand the queue

**Reproduced with injected faults.** Queue two requests, fire the worker error callback and throw on the first local simulation. The exception escapes. After two timeout periods, both callers remain pending. [The worker is removed before the fallback loop](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/matchJobs.ts#L33-L87), so later timers cannot drain it. [Pending calls](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/matchJobs.ts#L186-L205) have no rejection callback. This can leave [rival](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/fixtures.ts#L715-L733) or [player](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/matchday.ts#L480-L488) advance holds outstanding.

Drain a detached queue, clear timers and resolve or reject each request independently. Verify late replies, both lanes, identical seeded successful results, failure propagation and exactly one release. This requires both failures. A routine worker exception alone already has a fallback.

## 2. What the tests and performance numbers actually tell us

### Q1 · The performance run needs three corrections

The local Chromium run used an 844 × 390 viewport, device scale 2 and 4× CPU throttling. The following are single observations, useful for locating work. They are too few for performance claims on a particular phone.

| Journey | Elapsed | Longest block | Existing elapsed limit |
| --- | ---: | ---: | ---: |
| Navigate → title | 403 ms | 219 ms | 3,500 ms |
| Start → painted grounds and HUD | 1,224 ms | 422 ms | 2,750 ms |
| Advance → match | 318 ms | 136 ms | 1,000 ms |
| Skip → full time | 899 ms | 88 ms | 5,000 ms |
| Return → grounds | 84 ms | 50 ms | 1,000 ms |
| Week across seven measured weeks | 631 ms mean | 106 ms peak during advances | 2,250 ms |
| Mid-advance tap | 34 ms | — | 300 ms |
| Choose League → season two | 60,644 ms, timed out | — | Journey incomplete |

1. **Year two.** The failure page at season 1 week 25 contained `[data-contract-expiry-continue]`. [The season driver](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/e2e-season.mjs#L436) handles this. [PR #1228](https://github.com/ch-leon/nrl-sim/pull/1228) already addresses rollover and receipt timing. Verify its final diff first. A stalled driver here does not establish a stalled game.
2. **Playback rate.** [The frame sampler](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/e2e-perf.mjs#L452-L475) assumes 4× playback. [Fresh matches start at 1×](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/match/view/livePlayback.ts#L79-L80). The captured screens showed 1× and the clock went from 00:00 to 00:18 in 15 seconds. The recorded 25 ms maximum frame gap cannot support a claim about 4×. CPU throttling and match speed are independent. Explicitly select and read back speed using the [existing helper](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/e2e-webkit/common.mjs#L251-L255). Detect paused decisions and report actual clock movement.
3. **Weekly notices.** [The waiter](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/e2e-perf.mjs#L220-L222) looks for `[data-week-summary]` even when [Standard League routes to Week Start](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/weekSummary.ts#L467-L485). Eleven misses at ten seconds account for roughly 110 seconds outside measured actions. Handle the active mode, disabled summaries, holds and deferred notices explicitly. Preserve the Card Week path.

### Q2–Q3 · Aim more of the long-running checks at the shipped career

The [44 paired agency cases](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/.github/workflows/qa.yml#L49-L55) and [three-season, ten-seed soak](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/.github/workflows/qa.yml#L86-L91) currently select the older Classic path. The [CLI](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/soak.ts#L77-L85) requires personas for League or Card Week. [Agency cases](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/qa/careerAgency.ts#L17-L21) omit that mode, and the [default runner](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/qa/soak.ts#L761-L763) starts a Classic game. There is valuable League coverage in [production career tests](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/tests/qa/leagueCareer.test.ts#L1-L30), persona tests and browser journeys. The gap is what these particular expensive jobs establish. Preserve historical comparison thresholds, label them clearly and add small seeded Standard and Card Week gates. Assert completion because [the CLI exit code](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/soak.ts#L188-L210) checks problems and the runner also has partial and dismissed endpoints.

**Local check of the proposed QA jobs.** At Normal difficulty in AU, seed 7919, `casual-weekly` completed two Standard seasons. In Card Week that persona completed season one and was dismissed in season two. Both commands exited zero with 50 intervals and no reported problems. A repeat across three Card Week personas on seeds 7919 and 15838 produced three two-season completions and three second-season dismissals. The `min-maxer` persona completed both seasons for both seeds. Use it for a fixed completion check. Keep dismissal as a separately reported, legitimate gameplay outcome. This small sample cannot establish balance.

The [generic save corpus](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/tests/qa/corpus.test.ts#L15-L25) globs 49 top-level files. Only v28 and v29 pass the pre-finance cutoff. Its extremes are v9 and v29, and its special middle rollover is v17. [Refusal happens first](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/tests/qa/corpus.test.ts#L43-L69), so that middle branch never runs. Nested League fixtures already serve other tests. Define explicit supported migration, live record, rollover and refusal cases. Assert the selected case counts so the next format change cannot silently erase a category.

### A1 · League matches do not reach the completion counter in the tested path

**Reproduced.** A migrated AU week-six club completed a 10–6 fixture. Repeating `state:changed` twice produced only `career_started` in a fake client. [The listener](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/analytics/gameEvents.ts#L42-L54) watches `league.fixtures`, which was empty. League Career stores the [actual result](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/fixtures.ts#L231-L238) in [competition instances](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/competitionCalendar.ts#L248-L263). [Current tests](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/tests/analytics/analytics.test.ts#L291-L341) construct the older shape.

Observe one newly settled, qualified player fixture. Suppress reloads, imports, rival fixtures and failed settlements. Deduplicate locally by season, competition and fixture, keeping the existing event fields. A presentation-only callback would miss some fast-forward paths. Validate with the fake client and [browser analytics journey](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/e2e-analytics.mjs#L156) before using match completion to assess retention. No production event counts were inspected.

## 3. Player experience and command ownership

| Finding | What happened | Recommended change |
| --- | --- | --- |
| **U1 · Reproduced with fake time** | Start loading Guide, switch to Squad before 150 ms, let the import resolve. [The timer](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/lazyScreen.ts#L49-L71) checks the request number but overwrites the newer screen with its placeholder. The completion then sees its own placeholder and opens Guide | Check navigation ownership before showing loading, handling failure and opening. Preserve retry and module caching |
| **U2 · Reproduced in Chromium and WebKit** | Squad → Cards → player → Club, or tap Squad again. After 400 ms the Squad screen was gone and the player dialog remained. [Club](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/nav.ts#L257-L261) and [tab toggle](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/nav.ts#L322-L328) close the screen. [Screen teardown](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/dom.ts#L196-L218) and the [player dialog](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/player.ts#L841-L851) have separate lifetimes | Close dialogs owned by the outgoing screen, release subscriptions and restore focus. Respect mandatory dialogs, Back and transitions to another player |
| **U3 · Reproduced with fixtures** | [Recruit](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/recruitShortlist.ts#L72-L87) picked an 80-rated injured centre over a fit 65-rated centre and promised a start at +30. A suspension produced the same result. [Placement](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/lineup.ts#L398-L418) returned `out` | Project the real signing and availability rules. Keep unavailable players discoverable, label their current status and reserve immediate-starter advice for eligible players |
| **U4 · Code risk** | [Signing](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/recruit.ts#L879-L924) can wait for a 120 ms animation. The command runs before the connected check. Reduced Motion takes a different route | Agree on when the tap commits. Recommended default is one synchronous, revalidated command, followed by cancellable visual feedback. Test rapid taps, tab switches, undo and replacement careers |
| **C1 · Hardening proposal** | A captured drill spent eight electrolytes after replacing the in-memory state with a clone in the same slot. [Gear](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/gearCommit.ts#L9-L39) checks an installation identifier. Drill, mission, outreach, refresh and sponsor previews use narrower ownership | Define a shared career identity. Specify which in-career updates may keep a preview valid. Keep the quote, cost and eligibility checks in each feature |

C1 is an API-level observation. A state installation can also be a legitimate command within one session. Invalidating every preview or autosave on every `loadState` would break valid flows. Cross-career UI exposure has yet to be demonstrated.

## 4. Optimisation opportunities in order of implementation safety

### P1 · Avoid identical lifecycle writes

An unchanged career received two full payload writes and reached metadata revision two when hidden and then unloaded. [Lifecycle hooks](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L1836-L1851) already use an identical-byte guard for week completion. Apply it to these events after S1 and S2. Still persist a real edit between events, preserve required migration copies and honour failed or held intervals. This reduces writes. Serialisation cost needs separate measurement.

### P2 · Inspect title slots once per render

Three migrated saves were 508,898, 438,198 and 407,795 bytes. Running the core calls from [title startup](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/title.ts#L1111-L1117) and [slot rendering](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/title.ts#L601-L626) performed **36 full-payload parses** without metadata or **33** with matching metadata, and **18 input validations** in either case. These are counts for the reconstructed call sequence, excluding DOM work. They are not timings.

After Classic retirement, take one read-only snapshot for the render. Share [summaries](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L774-L787), metadata, version and classification. Re-read on Continue, restore, import and delete. [League admission](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/leagueEntryValidation.ts#L19-L25) calls the input checker before [current validation](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/saveValidation.ts#L859-L860) calls it again. Consolidate only the proven equivalent current-format path. Preserve repair and migration validation on both sides of a conversion.

### P3 · Stop building Finance for a constant

[Main](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/main.ts#L350-L369) supplies HUD and week summary with `financeSummary(s).runwayWeeks`. [Board](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/board.ts#L86-L90) does the same. [Finance](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/finance.ts#L98-L138) always returns null for this value under today's economy. One call on the migrated AU week-six fixture generated **13 season views, seven home-gate calculations and 22 ladder calls**. These include nested calls and cannot be added as independent time costs.

Pass null from a shared lightweight function or use existing defaults. Keep [the real weekly net calculation](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/main.ts#L428) and Finance forecasts. Then profile one Finance render and reuse a season view within that render if worthwhile. A long-lived cache over mutable career data would carry a stale-data risk.

### P4 · Avoid rebuilding the grounds for unrelated changes

[GroundsScene](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/scenes/GroundsScene.ts#L171-L177) listens to placement and every state change. [Facility rendering](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/scenes/GroundsScene.ts#L502-L515) also [rewrites 36 × 21 walk cells](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/scenes/GroundsScene.ts#L599-L606). [Building](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/data/club.ts#L52-L54) can notify twice. This is 756 cell updates per pass by inspection. The time cost has yet to be profiled.

Count updates first. Key the walk grid and paths on footprint changes, sprites on location and level, and keep kit, pennant, stand, character relocation and placement feedback independently correct. Verify undo and scene restart. Profile [crowd updates](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/scenes/groundsLife.ts#L116-L178) only after the simpler skip is measured.

### P5 · Defer the Phaser runtime and scenes until the title is ready

[Boot](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/main.ts#L4-L28) imports the renderer and four scenes, [constructs the configuration](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/main.ts#L103-L115) and [warms match artwork](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/main.ts#L167) before the player needs the game canvas. A temporary Vite transform moved those imports, density handling, match art and configuration behind one dynamic import after the title, before [system registration and scene startup](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/main.ts#L270-L294). Both builds used identical release flags and no analytics token.

| Compressed JS + CSS | Control | Deferred renderer | Difference |
| --- | ---: | ---: | ---: |
| Initial entry, preloads and styles | 908,192 B | 627,976 B | 280,216 B smaller |
| All JS and CSS | 1,147,586 B | 1,146,387 B | 1,199 B smaller |
| JS and CSS files | 15 | 18 | 3 more |

The ordinary unmodified build measured 887 KiB initial and 1,121 KiB overall. The [bundle tool](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/bundle-size.mjs#L1-L38) reports script and style bytes. Fonts, HTML, service-worker activity and an early art worker are outside the initial figure. The unmodified web build also precached 28 entries totalling 3,706.72 KiB before transfer compression. The all-files warning is 590 KiB, exceeded by 531 KiB. Splitting the renderer barely changes that total. League setup data, Guide and analytics already have separate loading paths.

Both versions reached the grounds from a new AU club in Chromium and WebKit at 844 × 390, scale 2. Both continued an existing club offline in Chromium after the service worker was ready. **This is a byte reduction.** The effect on Start, Continue, match-art readiness and first-match latency remains open. Check cold, cached, offline, update and failed-chunk recovery before adoption. Use the [existing whole-match profile](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/docs/specs/646-match-playback-profile.md) and [#646](https://github.com/ch-leon/nrl-sim/issues/646) for the combined phone profile.

## 5. Redundancy and architecture

### R1 · A small, tested deletion list

A temporary deletion trial passed type-checking, a release-flag build and 185 focused tests across nine files. It saved just 53 compressed bytes on the initial entry and 44 overall versus the matching control. Most of the gain is readability.

| Source | Removal candidate |
| --- | --- |
| [Plays](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/data/plays.ts#L245-L248), [developer career](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/labs/devCareer.ts#L245-L248) | `playsOfStyle`, `inTestCareer` and its unused import |
| [Card Week](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/cardWeek.ts#L63-L66), [economy](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/economy.ts#L64) | `isCardWeekCareer`, `reputationGrant`. Keep `weeklyIncome` |
| [History](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/history.ts#L397-L402) | `latestHistoryEntry` |
| [Player assignments](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/playerAssignments.ts#L19-L30) | `CampState`, `campAvailability`, `campAbsenceText` |
| [Recruit fitness markup](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/recruit.ts#L426-L439), [old styles](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/recruit.ts#L140-L144) | `fitColour`, `fitnessCell`, their selectors and the stale [comment](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/parts.ts#L42). Keep current fitness tones and shared variables |

An exact-block scan used eight or more adjacent non-comment lines and at least 250 characters. The useful duplication in the application was the [Squad tray](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/squad.ts#L120-L133) and [Recruit tray](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/recruit.ts#L516-L529), including positioning and listener cleanup. Test driver duplication was more widespread. The matching name lists in [the content pack](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/content/au.ts#L118) and [versioned intake data](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/content/career/intakeNames.v1.ts#L3) protect reproducible careers. Keep the frozen data independent.

### R2–R6 · Break cycles where different parts change together

The source graph had 542 TypeScript modules, 3,568 static import edges and **32 direct two-way dependencies**. From main, 458 modules were statically reachable. With literal lazy imports and both workers, 497 were reachable. Eight groups could reach themselves through multiple modules. The biggest group links 84 modules across save, state, time, validation and gameplay. The next links ten UI modules. The other groups span four finance screens, four AI modules, three fixture screens and three pairs.

| Priority | Problem | First extraction and reason |
| --- | --- | --- |
| R2 | Small UI imports pull in complete screens | Move [LANES](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/weeklyFatigue.ts#L11) into a UI leaf. Move [FINALS_PLACES](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/fixtures.ts#L143) and use the existing commentary name helper to break the fixtures → report → [ladder](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/ui/screens/fullTimeLadder.ts#L9) loop. Nine screens import Recruit. Move common player labels and table styles first |
| R3 | Repeated browser behaviour and settings mixed with sound | Share tray placement, dismissal, focus and disposer code. Extract [Settings and recovery UI](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/fx/audio.ts#L931-L1356) from the audio engine. Keep first-gesture audio unlock eager |
| R4 | Shared rules depend on the systems that execute them | Move [clubLoopOn and slotAfter](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/clubLoop.ts#L9-L36) to a leaf used by gear, sponsors and quests. Extract reversible placement operations from [Undo](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/undo.ts#L28) and [placement](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/world/placement.ts#L33). Share the identical 15 registrations in [runtime](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/main.ts#L272-L286) and [QA](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/qa/soak.ts#L290-L308) |
| R5 | The save boundary combines unrelated responsibilities | Split pure decoding and supported migrations, slot inspection, recovery, session writes and import/export behind the current API. [Pre-v28 history](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L238-L437) is bypassed by [the refusal cutoff](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/save.ts#L622-L625) but still used by tests. Keep a documented historical registry and golden fixtures |
| R6 | Large files concentrate risk | Split [Card Week offers](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/systems/cardWeek.ts#L386-L515), commands and rollover in stages. Isolate settlement inputs and outputs around [the week transaction](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/time.ts#L463-L578) only after parity tests. Split the overlay when it next changes as planned in [#527](https://github.com/ch-leon/nrl-sim/issues/527) |

Over 150 first-parent commits, `state.ts` changed 17 times, `main.ts` 16, `time.ts` and `saveValidation.ts` 15 each, `dom.ts` 14 and `recruit.ts` 12. The 2,227-line match overlay changed four times. Prioritise the smaller interfaces that affect many changes before a rewrite of a large stable file. Measure the import graph after each extraction and keep an eye on dependency direction, boot size and tests.

**Keep deliberate boundaries.** The 45 modules outside the app traversal include QA tools, balance work, build-time art and future integration contracts. Review `storage/conflict.ts`, RevenueCat and release content against their consumers before retirement. [Art preview tooling](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/scripts/export-art-preview.mjs#L13-L15) still loads three older fonts. They can become development dependencies if preview builds install them. Preserve Classic archive/export and format rejection under [#819](https://github.com/ch-leon/nrl-sim/issues/819). Keep [the existing architecture decision](https://github.com/ch-leon/nrl-sim/issues/521), [Preact discussion](https://github.com/ch-leon/nrl-sim/issues/528) and [separate edition proposal](https://github.com/ch-leon/nrl-sim/issues/1067) distinct from this cleanup.

## 6. Match, tooling and device follow-up

### T1a · Dependency audit and isolated update

On the reviewed lockfile, npm 10.9.9 reported 25 affected package entries across the whole dependency tree, including three critical, nine high, 12 moderate and one low. The three critical entries were `vitest`, `tinypool` and `cross-spawn` in tooling. [npm's audit documentation](https://docs.npmjs.com/cli/v10/commands/npm-audit/) explains how dependency findings can include parent packages. Treat these counts as a triage list. They cannot establish runtime exploitability.

`npm audit --omit=dev` reported one high entry for `dompurify@3.4.17` via `posthog-js@1.447.3`. The [first advisory](https://github.com/advisories/GHSA-qm7q-q8h9-jg8q) and [second advisory](https://github.com/advisories/GHSA-hrxw-jjj6-2g2j) describe specific usage conditions. The release bundle inventory showed PostHog's slim distribution and no distinct DOMPurify module. Exposure in the shipped game is unconfirmed.

A temporary `npm update dompurify --package-lock-only --ignore-scripts` changed only `node_modules/dompurify` in the lockfile, to 3.5.1. A fresh install then passed the build and 56 analytics tests and returned zero production audit entries. Prioritise that small update and triage the tooling findings separately. The repository lockfile is unchanged.

### Remaining checks

Test the following source-review findings before changing gameplay, replay behaviour or deployment.

- **M1, sideline collisions.** [Missing players](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/match/league/live/base.ts#L474-L495) are parked near the sideline with [an infinite bin timer](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/match/league/live/base.ts#L524-L525). [Separation](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/match/league/live/positioning.ts#L874-L878) receives all bodies and [a skipped body can still displace its neighbour](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/match/core/body.ts#L119-L145). Isolate a real overlap and compare short-handed and sin-bin cases. Handle any mechanics change through the match identity and balance process.
- **M2, resumed playback.** [Synchronous catch-up](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/match/view/livePlayback.ts#L415-L419) steps from the start. [Historical match events](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/match/view/livePlayback.ts#L1063-L1067) still reach subscribers. Check for replayed commentary, sound and other effects, plus late-resume blocking time. Preserve score, calls and the deterministic event record.
- **M3, Skip and extra time.** [The finish path](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/match/view/livePlayback.ts#L861-L875) leaves a golden-point winner's prior clock in place and otherwise sets regulation time. Compare the final clock after watch and Skip for a winner and an expired extra-time draw before changing the result contract.
- **T1, CI.** [CI](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/.github/workflows/ci.yml#L33-L37) checks TypeScript twice because [build](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/package.json#L10-L17) already includes it. [The root config](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/tsconfig.json#L1-L18) excludes TypeScript scripts and build config. Check them once on the build runner. Measure and rebalance the screens shard. [PR #1229](https://github.com/ch-leon/nrl-sim/pull/1229) proposes a longer timeout. Shared text-size setup in the WebKit drills, supporters and sponsors journeys is an easy consolidation.
- **T1b, dependency upkeep.** The clean install warned about `uuid@7.0.3` under Capacitor CLI → xcode, and `glob@11.1.0` and `source-map@0.8.0-beta.0` under Vite PWA → Workbox. Confirmed with `npm ls`. Track these through parent updates with native and offline checks. The warnings alone do not establish runtime exposure.
- **T2, mobile.** [The Android instrumentation test](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/android/app/src/androidTest/java/com/getcapacitor/myapp/ExampleInstrumentedTest.java#L24) expects `com.getcapacitor.app`. [Gradle](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/android/app/build.gradle#L32-L35) uses `au.straightcooked.bigrugbycoach` with a [debug suffix](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/android/app/build.gradle#L76). [The unit example](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/android/app/src/test/java/com/getcapacitor/myapp/ExampleUnitTest.java#L16) tests addition. Replace the examples with launch, package and saved-club checks. Verify iOS mirror recovery and match ticker on hardware for relevant changes.
- **T3, documentation.** [Architecture](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/docs/ARCHITECTURE.md#L245-L258) says v36 while [state](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/state.ts#L279) and [the version constants](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/src/core/saveVersions.ts#L41) reach v62. [The historical validation notes](https://github.com/ch-leon/nrl-sim/blob/dc7751e22b843e17fb0fc0bf642abd82260fc8f0/docs/specs/save-validation.md#L88-L93) omit the newer cutoff. Align the hub overview, orientation, typography and deployment guidance with the current implementation. Link changing constants to their owners.

## Scope of the recommendations

The [plan](../superpowers/plans/2026-12-12-nrl-sim-maintenance.md) proposes issue-sized changes, acceptance tests and stop conditions. No game files, stored careers, GitHub issues, builds in distribution or deployed settings were changed. The new code in the [check appendix](2026-12-12-review-checks.md) runs only when explicitly extracted into a temporary checkout.
