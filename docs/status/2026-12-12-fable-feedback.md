# Fable feedback on the NRL Sim maintenance plan

12 December 2026 · [Original review](2026-12-12-codebase-review.md) · [Implementation plan](../superpowers/plans/2026-12-12-nrl-sim-maintenance.md) · [Diagnostic tests](2026-12-12-review-checks.md)

**Private session** — Claude Code → NRL SIM → **NRL Sim maintenance review**, Fable 5.2 High. This is a summary of Fable’s critique, followed by separate verification by Codex. The original documents are unchanged.

## Fable’s verdict

**Fix the match worker first and narrow the initial save work.** Fable confirmed the mechanisms behind the save approval and rollback defects, worker queue failure, benchmark speed mismatch, redundant Finance calls, late Guide navigation and missing League results in the analytics listener. Its main disagreement was priority. The save faults can be severe, but the reproduced overwrites require another writer. One player on one device could encounter the worker failure.

Fable read the three documents and inspected selected source at [dc7751e2](https://github.com/ch-leon/nrl-sim/commit/dc7751e22b843e17fb0fc0bf642abd82260fc8f0). It ran no tests and took the browser reproductions, timing, bundle and graph measurements from the review. It did not assess the native mirror, later commits or pending PRs.

### Fable’s first five changes

| Order | Work | Why |
| --- | --- | --- |
| 1 | **W1 · Match worker** | A deterministic exception can recur when the fallback runs the same inputs. Settle each queued request, release the week and decide what the player sees when retrying cannot work. |
| 2 | **S1 · Save ownership** | Grant permission when a career is installed or deliberately replaced. Protect a slot that disappears underneath an active session. Clear stale authority on an intentional delete. Fable suggested including a narrow S2 rollback fix here. |
| 3 | **Q1 · Benchmark** | Verify the actual match speed, handle the right weekly notice and measure title and Continue in WebKit with three real careers. The existing empty-title Chromium timing is a poor guide to returning players’ experience. |
| 4 | **A1 · League analytics** | The listener reads the old fixture list. Repair the missing completion signal before using it to assess player behaviour. |
| 5 | **U2 · Squad navigation** | A player dialog remains open after its parent closes in both browsers. Move U1 Guide navigation, P3 Finance reads and P1 duplicate lifecycle writes forward as small follow-ups. |

### Where Fable would reduce scope

- **Change the risk ratings.** Fable rates S1 high, S2 low because the competing write must land between adjacent storage operations, and S3 medium because a replacement must occur between confirmations. These are judgements about likelihood. The potential loss of a career remains serious.
- **Protect legitimate replacements.** Removing automatic approval on reads can break [new-club replacement](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/systems/leagueCareerSetup.ts#L159-L170), import, preservation of [pre-migration originals](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/core/save.ts#L840-L848) and creating a club immediately after [an intentional delete](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/core/save.ts#L1404-L1416). Identify actual writers, including the native mirror, before designing a journal or new ownership module.
- **Defer P5.** The renderer experiment cut initial bytes by 30.9%. The existing Start → grounds step already had the longest block at 422 ms. Check that moving Phaser would improve the whole journey on a real device.
- **Spend less time on standalone refactors.** Fable would drop the separate nine-helper cleanup and broad save and Card Week splits from this delivery. Extract smaller shared modules as surrounding features change. Revisit speculative match and signing issues when a reproducible player path exists.
- **Question QA priorities.** If retiring Classic coverage, consider reallocating its runtime to the playable modes. Investigate the three second-season dismissals in six Card Week runs with a larger sample before drawing balance conclusions.
- **Re-estimate the shortlist.** Fable counted roughly 45 potential PRs if all proposals were split out. Its concern was repeated CI, review and release effort. The original 5–10 engineering days applied only to the first six items and excluded those waits. The revised order needs its own estimate.

## Codex follow-up checks and recommendations

I compared the reviewed revision to [main at 7a50103f](https://github.com/ch-leon/nrl-sim/compare/dc7751e22b843e17fb0fc0bf642abd82260fc8f0...7a50103f5ef3f6f995e1097f0fab5b674175dbe6). [#1229](https://github.com/ch-leon/nrl-sim/pull/1229) increased the WebKit screens timeout and [#1225](https://github.com/ch-leon/nrl-sim/pull/1225) changed event registration. All eight diagnostic cases still reproduced on the newer revision in a clean temporary copy. These are the separate review probes, outside the project’s passing baseline suite.

**Move W1 first.** The [worker](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/systems/matchWorker.ts#L12-L20) and [local fallback](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/systems/matchJobs.ts#L22-L25) both call the same simulation. This makes a repeatable exception a plausible common cause. The test used injected faults, so the frequency in real careers is unknown. Cover the [rival retry](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/systems/fixtures.ts#L716-L734), [player fast-forward](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/systems/matchday.ts#L480-L488) and a third consumer, [Skip](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/match/view/livePlayback.ts#L825-L835), which falls back to stepping the runner locally. Guard against repeating a failed calculation or applying an outcome twice.

**Keep S2 separate and retain its regression tests.** Fable proposed restoring only when the stored value is the attempted payload or a prefix of it. In a scratch copy I added that condition to the [existing rollback guard](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/src/core/storage/local.ts#L139-L150). It protected the competing career in S2, but **all seven existing readback tests failed**. The tests model arbitrary corruption, mismatched reads and exceptions as well as normal writes. A prefix check cannot establish ownership when storage returns unexpected data or cannot be read.

| Disposable test run on 7a50103f | S2 competing save | [Existing readback tests](https://github.com/ch-leon/nrl-sim/blob/7a50103f5ef3f6f995e1097f0fab5b674175dbe6/tests/core/saveStore.test.ts#L61-L101) |
| --- | --- | --- |
| Original behaviour | Failed | 7 passed |
| Additional prefix condition | Passed | 7 failed |

**Adopt a shorter first delivery.** Use Fable’s order for the gameplay work, keep the small production dependency update independent, and preserve the existing Classic comparison until equivalent League coverage is proven. Keep one concern per PR. A cross-tab warning can help players, but it cannot guarantee that stored bytes still belong to the writer. Require the conflict case and all seven recovery checks to pass together before adopting a rollback change.
