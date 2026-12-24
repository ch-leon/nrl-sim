# Set plays: build plan

**Issue:** [#326](https://github.com/ch-leon/nrl-sim/issues/326) · **Spec:** [spec](../specs/326-set-plays-that-work.md) · **Written:** 23 December 2026

This replaces phases 4 and 5 of the November plan. Nine issues, one pull request each. The match engine work goes one at a time, because every step moves the same pinned matches. The on-screen work can run beside it once the second issue has merged.

## Order

| Step | Issue | Blocked by | Size | Changes match results |
|---|---|---|---|---|
| 1 | [#1813 · Measure how every play ends](https://github.com/ch-leon/nrl-sim/issues/1813) | nothing | M | no |
| 2 | [#1814 · Let the wide plays finish](https://github.com/ch-leon/nrl-sim/issues/1814) | 1 | M | yes |
| 3 | [#1815 · Pick the play that suits the moment](https://github.com/ch-leon/nrl-sim/issues/1815) | 2 | S | yes |
| 4 | [#1816 · Bring the kick-pass back into line](https://github.com/ch-leon/nrl-sim/issues/1816) | 3 | S | yes |
| 5 | [#1817 · Make the direct and razzle plays worth running](https://github.com/ch-leon/nrl-sim/issues/1817) | 3 | L | yes |
| 6 | [#1818 · Make low footy IQ cost you](https://github.com/ch-leon/nrl-sim/issues/1818) | 4, 5 | M | yes |
| 7 | [#1819 · Tell the coach how each play ended](https://github.com/ch-leon/nrl-sim/issues/1819) | 2 | M | adds events only |
| 8 | [#1820 · Show your plays in What won it](https://github.com/ch-leon/nrl-sim/issues/1820) | 7 | S | no |
| 9 | [#1821 · Rivals run plays by difficulty](https://github.com/ch-leon/nrl-sim/issues/1821) | 3, 4, 5, 6 | M | yes |

```
1 ─ 2 ─┬─ 3 ─┬─ 4 ─┬─ 6 ─ 9
       │     └─ 5 ─┘
       └─ 7 ─ 8
```

4 and 5 don't depend on each other's result, but they move the same pins, so build one and then the other.

## Why this order

- **Measure first.** Nothing in the repo reports how a play ends, and every later target needs that.
- **Finish the wide plays before choosing between plays.** The new picking rule will send more matches to the second and third play. Two of those barely work today.
- **Choose before balancing.** The picking rule changes how often each play runs. Balancing first would mean doing it twice.
- **Balance before IQ.** The cost of low IQ is measured from where a side with the right IQ lands.
- **Rivals last.** They should get plays that work and are fair.

## Files each step touches

| Step | Main files |
|---|---|
| 1 | `live/base.ts`, `live/setPlays.ts`, `live/play.ts`, `src/match/balance/measure.ts` and `report.ts`, new `balance/plans/plays.json` |
| 2 | `plays.ts`, `live/setPlays.ts`, `live/positioning.ts`, `live/restarts.ts` if the dummy-half's early decision needs it |
| 3 | `plays.ts` (`pickAutoPlay`), `lineup.ts`, `playbook.ts`, `guide/pages.ts` |
| 4 | `src/data/plays.ts`, `plays.ts` |
| 5 | `src/data/plays.ts`, `plays.ts`, `live/play.ts` |
| 6 | `src/data/plays.ts`, `plays.ts`, `live/contact.ts` (`interceptThrow`) |
| 7 | `events.ts`, `live/setPlays.ts`, `live/play.ts`, `calls.ts`, `view/popups.ts`, commentary, the match tray |
| 8 | `whatWon.ts`, `match.ts` (`MatchRecorder`), `whatWonIt.ts`, `matchReport.ts` |
| 9 | `rivalRound.ts`, `plays.ts` (`rivalPlays`), the pre-match read, `src/qa/soak.ts` |

## Every match-changing pull request

- Bump `MATCH_ENGINE_REVISION` and re-record the two plays-on pins. The Balanced and Expansive pins must not move.
- Re-record the launch demo's pinned finals in `tests/prologue/final.test.ts` if they move, and check the demo still plays out.
- Run `balance/plans/plays.json` before and after, and `card-week-combinations.json` for steps 2, 4, 5 and 6. Publish the runs to `balance-log`.
- Update the tuning reference §37, this plan's spec, `docs/hub/features.md` and the roadmap.
- Pass the usual CI and an independent review.

## Work in flight to watch (23 December 2026)

| Work | Why it matters | What to do |
|---|---|---|
| [#1796](https://github.com/ch-leon/nrl-sim/pull/1796), ready for review | Changes `positioning.ts`, the engine revision, the balance pins and `final.test.ts` | Let it merge before step 2 records new pins |
| [#1321](https://github.com/ch-leon/nrl-sim/issues/1321), the launch demo. Its three pull requests merged on 23 December | The demo's final runs a set play and has pinned scores | Step 2 re-records them and plays the demo through |
| [#1798](https://github.com/ch-leon/nrl-sim/pull/1798), draft | Edits `events.ts`, `live/base.ts` and `match.ts` | Expect conflicts in steps 1, 7 and 8 |
| [#1608](https://github.com/ch-leon/nrl-sim/issues/1608) | The balance harness reports success when a cell crashes | Check every row is in the report |
| [#649](https://github.com/ch-leon/nrl-sim/issues/649), [#322](https://github.com/ch-leon/nrl-sim/issues/322) | Both could change what an ordinary run is worth | Re-run `plays.json` if either lands |
| [#1810](https://github.com/ch-leon/nrl-sim/issues/1810) | The playbook phone check can fail on a slow runner | A single failure there may not be yours. Read the log before re-running |
| [#825](https://github.com/ch-leon/nrl-sim/issues/825) | Owns the feel of the tap and the pay-off | Step 7 adds messages only |

## Risks

| Risk | What we do about it |
|---|---|
| Plays get stronger in Card Week and Roguelite, where cards raise their level | Run the card plan before and after, and keep the paired cut-out ahead of the unpaired one |
| Block shift finishes more but launches rarely (0.6 a match in the trial) | Step 3 gives it a turn. If it still hardly runs, step 5 loosens when it fits |
| Matches between good sides turn on plays alone | No play above 56% on its own, and four a half at most |
| New messages clutter a phone at ×2 | A muted pop-up for plays that fall apart, and none for "tackled first" |
| More work per ruck slows fast-forward | Compare headless match time before and after step 2 |

## Decisions for Leon

None of these stop step 1.

| Decision | Default | Needed by |
|---|---|---|
| How much should low IQ cost? | 46–50% of points with every man ten short | step 6 |
| How far should the needs drop? | Block play by 8, inside ball by 6 | step 6 |
| Do rivals in Card Week and Roguelite careers get plays? | No, until measured | step 9 |
| Does a called play feel right at ×1 and ×2? | Your phone check, still open from phase 3 | closing [#326](https://github.com/ch-leon/nrl-sim/issues/326) |
