# Playing and testing Roguelite

**12 December 2026 · [Recruitment #1271](https://github.com/ch-leon/nrl-sim/issues/1271) · [Cards #1289](https://github.com/ch-leon/nrl-sim/issues/1289)**

## A normal run

Pick an empty slot. From **New club → Start**, choose **Roguelite → Local**. [Management remains the default](../specs/1313-roguelite-start.md). You can choose Academy once earned. Your eight founding cards are yours. Look at a recruit's price, what your current squad can use and which other card could make a partnership. You can wait to play a card.

Enter the League and try to win the [first five regular fixtures](../specs/1278-roguelite-record.md). Keep playing even if you lose. Match offers, growing a hand, improving duplicate cards, an occasional Decree and completing the season all matter. A completed season banks eligible cards. A later run can bring up to three library picks.

The [expanded deck](../specs/1290-roguelite-deck.md) belongs to new Australian Local and Academy Roguelite careers. Older careers keep their saved pools, including those created in earlier waves. Regular Card Week, Management, Classic, authored scenarios and shared openings do not receive the extra cards.

## Coach tests

Use the same revision for both sides of a comparison. Keep the facilitator's answer sheet out of view. Use anonymous IDs and leave choices free. These tests still need coaches.

1. [Silver City, #1272](2026-12-silver-city-trials.md). Use a testing build with `?labs=1`. Enable Card Week in Labs. Choose **Roguelite** and each of the two Silver City presets, with no library picks. Leave every extra cue off. Give only four of eight coaches the spoken note. Vary which club goes first. A coach must explain a changed signing or camp decision in terms of a need identified before the reveal. Try the in-game warning if at least three briefed coaches qualify and more qualify than in the other group. If both groups adapt equally, keep the existing opening. If purchasing every recruit or pursuing the unlock dominates, try the last keep before altering fees.
2. [Two Local saves, #1276](2026-12-winger-playtest.md). Run after the first test. Import A and B into two empty slots in a separate profile. Vary the order. Ask for both decisions, predicted moves and sacrifices before showing either outcome. Watch who actually receives the ball. A scripted match cannot tell us which signing a coach would choose.

## Optional follow-ups

All links below refer to testing builds. Use one at a time, outside the two coach tests. Trial switches cannot turn a Management, Classic or regular Card Week save into a Roguelite career.

| What the coach struggles with | Development link | Try it |
| --- | --- | --- |
| Missing the derby before flipping cards | `?labs=1&derbyTrial=warning` | [#1273](../specs/silver-city-trials.md) on a fresh Silver City preset before the reveal. |
| Missing cover freed by signing elsewhere | `?labs=1&derbyTrial=cover` | [#1274](../specs/silver-city-trials.md) on a revealed recruit while the decision is open. |
| Identifying the actual starter | `?labs=1&derbyTrial=recap` | [#1275](../specs/silver-city-trials.md) in the Round 2 derby report. |
| Knowing the partner needed but rarely finding one | `?labs=1&scoutTrial=1` | [#1277](../specs/1277-scout-trial.md) before earning a match offer. Inspect a recruit, price and cancellation. |
| Recognising a returning recruit | `?labs=1&memoryTrial=1` | [#1279](1279-recruit-memory-trial.md) after a League knockout start in a different eligible career. Clear the history on the device. |
| Comparing different opening luck | `?labs=1&weeklyTrial=1` | [#1280](../specs/1280-weekly-roguelite.md) in an empty slot. Tap Local explicitly. Compare week codes after five League fixtures. |

## Release boundary

With `VITE_RELEASE=1`, the normal Roguelite entry remains. URL parameters and stored developer preferences cannot reveal Silver City cues, create a weekly challenge, offer targeted scouting or read or write recruit memories. Existing saves retain their identity. Reload a saved weekly challenge to continue the same week. Switch to another slot and check its data and controls.

The ordinary first-five record can be evaluated independently. The recruitment experiments stay in draft for evidence and separate review. Record actual coach results on the relevant issues before making any adoption decision.
