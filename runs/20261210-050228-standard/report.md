# Balance: standard

The always-on suite: run on every change to the match code. Even sides, a stamina gap, the defence presets, attacking styles, a 20-point rating gap, fast low-stamina fliers against slower stayers (sprint and gas), and late-game legs, all at the current knobs. The six preset rows (100 seeds, both ways) are the 45–55% check against Balanced or Slide.

**commit** b3e971fb (uncommitted changes) · **branch** claude/651-chasing-late · **started** 2026-12-10T05:02:28.878Z

20 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.3 ↓ | 5.0 ↓ | 14.2 | 0.1 | 3.3 ↓ | 4.8 ↓ | 5.3 ↓ | 2.2 ↓ | 0.1 | 7.2 | 0.5 | 0.3 | 25.0 | 5.7 | 2.5 | 0.5 | 0.3 | 0.0 | 0.1 | 1.1 | 0.3 | 0.4 | 0.2 | 0.3 | 88.7 | 0.5 | 0.0 | 0.8 | 0.1 | 0.1 | 0.2 | 0.5 | 0.4 | 0.1 | 69.4 ↓ | 0.500 | 0.050 ↓ | 0.100 ✓ | 0.000 ✓ | 0.350 | 0.1 | 0.3 | 3.0 | 0.4 | 3.1 | 0.3 | 11.7 | 50.1 | 380.7 | 40% (15% drawn) | 0.71 | 96%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.25 | 70 | 15 | 0.8 | 7.8 | 7.8 | — | 2.90 | 2.15 | 16 | 0 | 2 | 2 | 27 | 52 | 58 | 21 | 21 | 26 | 5.3 | 0.60 | 42.4 | 3.3 | 0.7 |

_Tries 2.2 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/2 | 0.0% | — | 3.5 (2) | — | 0/2 |
| baseline | 20m | 4/6 | 66.7% | 12.8 (4) | 3.3 (2) | 0/4 | 0/2 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 61 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 4.3 → 5.3 (+1.1*)

## stamina 30 v 80

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.6 ↓ | 5.9 ↓ | 15.2 | 0.1 | 3.4 ↓ | 4.8 ↓ | 5.9 ↓ | 2.4 ↓ | 0.3 | 6.3 | 0.6 | 0.6 | 30.0 | 5.8 | 2.5 | 0.5 | 0.3 | 0.0 | 0.1 | 1.4 | 0.2 | 0.3 | 0.1 | 0.7 | 90.2 | 0.5 | 0.1 | 0.5 | 0.1 | 0.1 | 0.1 | 1.3 | 0.1 | 0.1 | 71.8 ✓ | 0.700 | 0.200 ✓ | 0.000 ↓ | 0.000 ✓ | 0.500 | 0.1 | 0.1 | 3.3 | 0.3 | 3.1 | 0.5 | 12.9 | 49.3 | 382.8 | 30% (10% drawn) | 0.68 | 95%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 60 | 15 | 1.6 | 9.0 | 9.0 | — | 3.30 | 2.60 | 17 | 0 | 2 | 9 | 32 | 40 | 61 | 24 | 14 | 28 | 5.1 | 0.35 | 40.9 | 8.4 | 1.1 |

_Tries 2.3 and last tackles 7.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/3 | 0.0% | — | 9.1 (3) | — | 1/3 |
| baseline | 20m | 7/12 | 58.3% | 8.1 (7) | 10.1 (5) | 0/7 | 1/5 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 64 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 4.7 → 5.9 (+1.2*)

## slide v rush

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.2 ↓ | 5.8 ↓ | 20.6 | 0.1 | 3.0 ↓ | 5.2 ↓ | 5.2 ↓ | 2.6 ↓ | 0.1 | 8.3 | 0.8 | 0.4 | 40.0 | 4.8 | 2.5 | 0.3 | 0.1 | 0.0 | 0.0 | 1.8 | 0.1 | 0.2 | 0.1 | 0.6 | 98.0 | 0.7 | 0.1 | 0.4 | 0.1 | 0.1 | 0.2 | 0.0 | 0.6 | 0.0 | 67.3 ↓ | 0.700 | 0.150 ↓ | 0.000 ↓ | 0.000 ✓ | 0.550 | 0.3 | 0.1 | 3.4 | 0.4 | 3.1 | 0.7 | 14.3 | 51.0 | 387.6 | 40% (20% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 85 | 15 | 0.9 | 7.9 | 7.9 | — | 3.25 | 2.50 | 12 | 0 | 2 | 17 | 31 | 38 | 59 | 22 | 19 | 24 | 5.3 | 0.35 | 42.8 | 3.5 | 4.5 |

_Tries 2.6 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/2 | 0.0% | — | 3.1 (2) | — | 0/2 |
| baseline | 20m | 6/11 | 54.5% | 11.7 (6) | 14.1 (5) | 0/6 | 1/5 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 63 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** nothing beyond noise.

## expansive v grind

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 53.0 ↓ | 5.3 ↓ | 14.5 | 0.1 | 2.1 ↓ | 4.3 ↓ | 5.3 ↓ | 1.9 ↓ | 0.1 | 8.3 | 0.8 | 0.3 | 30.0 | 5.0 | 2.5 | 0.2 | 0.1 | 0.0 | 0.1 | 0.9 | 0.1 | 0.5 | 0.2 | 0.4 | 94.0 | 0.6 | 0.1 | 0.6 | 0.0 | 0.0 | 0.0 | 0.0 | 0.5 | 0.1 | 74.3 ✓ | 0.500 | 0.150 ↓ | 0.050 ✓ | 0.000 ✓ | 0.300 | 0.0 | 0.3 | 2.6 | 0.6 | 2.5 | 0.6 | 9.6 | 48.6 | 372.3 | 45% (10% drawn) | 0.68 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.10 | 75 | 5 | 0.5 | 8.2 | 8.2 | — | 3.20 | 2.05 | 13 | 0 | 5 | 13 | 32 | 37 | 51 | 27 | 21 | 28 | 5.3 | 0.35 | 45.2 | 6.6 | 0.8 |

_Tries 1.9 and last tackles 8.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/0 | — | — | — | — | — |
| baseline | 20m | 3/5 | 60.0% | 12.1 (3) | 16.2 (2) | 0/3 | 1/2 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** nothing beyond noise.

## grind v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.8 ↓ | 5.1 ↓ | 14.2 | 0.2 | 2.9 ↓ | 4.4 ↓ | 6.3 ↓ | 1.8 ↓ | 0.1 | 7.4 | 0.4 | 0.4 | 32.0 | 4.9 | 2.1 | 0.3 | 0.1 | 0.0 | 0.0 | 1.1 | 0.1 | 0.6 | 0.2 | 0.6 | 113.6 | 0.5 | 0.0 | 0.7 | 0.0 | 0.1 | 0.1 | 0.2 | 0.6 | 0.1 | 72.7 ✓ | 0.820 | 0.120 ↓ | 0.000 ↓ | 0.000 ✓ | 0.700 | 0.1 | 0.1 | 2.9 | 0.3 | 2.7 | 0.5 | 9.6 | 49.4 | 370.7 | 49% (9% drawn) | 46.5% (12.0% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.25 | 83 | 21 | 1.0 | 7.5 | 7.5 | — | 2.77 | 2.31 | 15 | 0 | 3 | 11 | 32 | 39 | 62 | 23 | 15 | 27 | 5.3 | 0.48 | 44.5 | 4.2 | 0.9 |

_Tries 1.8 and last tackles 8.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/5 | 0.0% | — | 5.8 (5) | — | 1/5 |
| baseline | 20m | 33/49 | 67.3% | 9.2 (33) | 9.4 (16) | 1/33 | 1/16 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 268 | 2 | 2/100 (2.0%) | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 5.3 → 6.3 (+1.0*)

## expansive v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.0 ↓ | 5.7 ↓ | 14.3 | 0.2 | 3.4 ↓ | 4.3 ↓ | 5.4 ↓ | 2.1 ↓ | 0.1 | 6.9 | 0.4 | 0.5 | 36.0 | 4.8 | 2.2 | 0.4 | 0.1 | 0.0 | 0.1 | 1.2 | 0.1 | 0.4 | 0.2 | 0.3 | 94.1 | 0.6 | 0.0 | 0.7 | 0.0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.1 | 72.7 ✓ | 0.480 | 0.080 ↓ | 0.040 ↓ | 0.000 ✓ | 0.360 | 0.1 | 0.2 | 2.8 | 0.4 | 2.7 | 0.5 | 10.9 | 49.8 | 375.1 | 46% (14% drawn) | 44.0% (13.5% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.29 | 83 | 23 | 0.8 | 8.5 | 8.5 | — | 3.09 | 2.58 | 11 | 0 | 5 | 8 | 34 | 42 | 55 | 25 | 19 | 27 | 5.4 | 0.34 | 43.3 | 4.8 | 1.6 |

_Tries 2.1 and last tackles 7.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/9 | 11.1% | 11.8 (1) | 9.0 (8) | 0/1 | 4/8 |
| baseline | 20m | 13/29 | 44.8% | 10.1 (13) | 9.3 (16) | 0/13 | 5/16 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 285 | 2 | 2/100 (2.0%) | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** nothing beyond noise.

## kick-chase v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.2 ↓ | 5.2 ↓ | 13.9 | 0.2 | 2.4 ↓ | 4.5 ↓ | 6.0 ↓ | 1.6 ↓ | 0.1 | 6.8 | 0.5 | 0.3 | 29.0 | 4.5 | 2.1 | 0.3 | 0.1 | 0.0 | 0.1 | 0.8 | 0.2 | 0.3 | 0.1 | 0.7 | 108.4 | 0.4 | 0.0 | 0.7 | 0.0 | 0.0 | 0.1 | 0.2 | 0.5 | 0.1 | 71.4 ✓ | 0.830 | 0.160 ↓ | 0.030 ↓ | 0.000 ✓ | 0.640 | 0.1 | 0.1 | 3.0 | 0.4 | 2.9 | 0.5 | 8.2 | 50.1 | 367.9 | 38% (16% drawn) | 42.5% (12.5% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.17 | 79 | 17 | 0.5 | 8.0 | 8.0 | — | 2.89 | 2.29 | 23 | 0 | 5 | 6 | 28 | 38 | 62 | 23 | 15 | 26 | 5.2 | 0.64 | 44.2 | 6.3 | 0.9 |

_Tries 1.5 and last tackles 7.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/0 | — | — | — | — | — |
| baseline | 20m | 25/48 | 52.1% | 8.9 (25) | 9.4 (23) | 1/25 | 7/23 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 232 | 0 | 0/100 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 5.0 → 6.0 (+1.0*)

## all-out v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.4 ↓ | 5.8 ↓ | 14.5 | 0.2 | 3.6 ↓ | 4.5 ↓ | 5.4 ↓ | 2.1 ↓ | 0.1 | 6.5 | 0.5 | 0.3 | 27.0 | 4.7 | 2.3 | 0.4 | 0.2 | 0.0 | 0.1 | 1.2 | 0.1 | 0.4 | 0.2 | 0.6 | 88.0 | 0.6 | 0.1 | 0.6 | 0.0 | 0.1 | 0.2 | 0.6 | 0.4 | 0.1 | 70.9 ✓ | 0.580 | 0.100 ↓ | 0.000 ↓ | 0.000 ✓ | 0.480 | 0.1 | 0.2 | 3.0 | 0.4 | 2.9 | 0.5 | 10.9 | 50.7 | 376.6 | 46% (15% drawn) | 48.0% (16.0% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.21 | 78 | 16 | 0.7 | 8.0 | 8.0 | — | 2.97 | 2.82 | 16 | 0 | 13 | 6 | 32 | 33 | 58 | 23 | 19 | 26 | 5.4 | 0.40 | 43.6 | 4.9 | 2.9 |

_Tries 2.1 and last tackles 7.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/10 | 0.0% | — | 6.8 (10) | — | 0/10 |
| baseline | 20m | 19/42 | 45.2% | 9.0 (19) | 9.3 (23) | 1/19 | 7/23 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 278 | 0 | 0/100 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 4.4 → 5.4 (+1.0*)

## rush v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 5.0 ↓ | 19.3 | 0.1 | 3.1 ↓ | 4.7 ↓ | 6.2 ↓ | 2.1 ↓ | 0.2 | 9.0 | 0.8 | 0.4 | 29.0 | 5.1 | 2.1 | 0.3 | 0.1 | 0.0 | 0.1 | 1.2 | 0.1 | 0.5 | 0.2 | 0.7 | 105.1 | 0.8 | 0.1 | 0.5 | 0.0 | 0.1 | 0.2 | 0.1 | 0.5 | 0.1 | 72.2 ✓ | 0.660 | 0.060 ↓ | 0.030 ↓ | 0.000 ✓ | 0.570 | 0.1 | 0.2 | 3.1 | 0.3 | 3.0 | 0.4 | 11.3 | 49.8 | 380.2 | 46% (10% drawn) | 45.0% (12.0% drawn) | 0.67 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.26 | 70 | 19 | 0.9 | 7.6 | 7.6 | — | 2.55 | 2.42 | 14 | 0 | 3 | 9 | 31 | 42 | 64 | 20 | 15 | 27 | 5.3 | 0.44 | 43.7 | 4.1 | 1.6 |

_Tries 2.1 and last tackles 7.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/16 | 12.5% | 9.8 (2) | 4.9 (14) | 0/2 | 1/14 |
| baseline | 20m | 31/53 | 58.5% | 12.1 (31) | 10.3 (22) | 2/31 | 3/22 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 298 | 2 | 2/100 (2.0%) | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 5.0 → 6.2 (+1.2*)

## compressed v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.2 ↓ | 5.7 ↓ | 14.1 | 0.1 | 2.8 ↓ | 4.2 ↓ | 6.1 ↓ | 2.0 ↓ | 0.1 | 6.6 | 0.6 | 0.4 | 29.0 | 4.9 | 2.1 | 0.3 | 0.1 | 0.0 | 0.1 | 1.1 | 0.1 | 0.4 | 0.2 | 0.6 | 105.2 | 0.5 | 0.0 | 0.6 | 0.0 | 0.1 | 0.1 | 0.2 | 0.4 | 0.1 | 73.9 ✓ | 0.850 | 0.150 ↓ | 0.040 ↓ | 0.000 ✓ | 0.660 | 0.2 | 0.2 | 2.7 | 0.3 | 2.7 | 0.3 | 10.5 | 50.8 | 373.7 | 42% (18% drawn) | 39.0% (16.5% drawn) | 0.68 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.24 | 77 | 18 | 0.8 | 8.6 | 8.6 | — | 3.11 | 2.61 | 17 | 0 | 6 | 8 | 28 | 41 | 63 | 20 | 16 | 27 | 5.3 | 0.45 | 43.9 | 5.1 | 1.1 |

_Tries 2.0 and last tackles 7.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/15 | 13.3% | 9.3 (2) | 8.2 (13) | 0/2 | 3/13 |
| baseline | 20m | 29/60 | 48.3% | 10.9 (29) | 8.4 (31) | 0/29 | 7/31 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 278 | 3 | 3/100 (3.0%) | 1 | 0 | 0 | 0 | 2 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 5.2 → 6.1 (+0.9*)

## 70 v 50

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.3 ↓ | 5.2 ↓ | 15.4 | 0.3 | 2.5 ↓ | 4.8 ↓ | 6.0 ↓ | 2.2 ↓ | 0.1 | 5.9 | 0.2 | 0.5 | 40.0 | 4.7 | 2.0 | 0.2 | 0.1 | 0.0 | 0.2 | 1.1 | 0.1 | 0.8 | 0.3 | 0.6 | 103.0 | 0.5 | 0.0 | 1.0 | 0.0 | 0.1 | 0.1 | 0.5 | 0.2 | 0.2 | 71.9 ✓ | 0.450 | 0.100 ↓ | 0.000 ↓ | 0.000 ✓ | 0.350 | 0.1 | 0.1 | 3.3 | 0.3 | 2.9 | 0.8 | 11.4 | 50.9 | 382.8 | 50% (20% drawn) | 0.68 | 96%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.10 | 65 | 20 | 0.4 | 7.6 | 7.6 | — | 2.50 | 2.70 | 9 | 0 | 2 | 11 | 32 | 45 | 63 | 18 | 19 | 27 | 5.2 | 0.30 | 43.3 | 5.5 | 1.4 |

_Tries 2.2 and last tackles 7.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/2 | 0.0% | — | 4.1 (2) | — | 0/2 |
| baseline | 20m | 4/8 | 50.0% | 15.5 (4) | 10.7 (4) | 0/4 | 0/4 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 60 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** nothing beyond noise.

## fliers v stayers

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.4 ↓ | 9.2 ↓ | 15.7 | 0.0 | 2.6 ↓ | 5.0 ↓ | 5.5 ↓ | 3.0 ↓ | 0.3 | 6.2 | 0.7 | 0.4 | 35.0 | 5.3 | 2.3 | 0.7 | 0.3 | 0.0 | 0.0 | 1.6 | 0.1 | 0.5 | 0.1 | 0.5 | 90.0 | 0.4 | 0.0 | 0.4 | 0.1 | 0.1 | 0.2 | 0.7 | 0.6 | 0.0 | 71.2 ✓ | 0.900 | 0.050 ↓ | 0.100 ✓ | 0.000 ✓ | 0.750 | 0.1 | 0.4 | 3.3 | 0.3 | 3.0 | 0.6 | 15.7 | 50.0 | 388.6 | 45% (10% drawn) | 0.70 | 94%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.20 | 40 | 5 | 0.8 | 8.3 | 8.3 | — | 4.60 | 4.60 | 8 | 0 | 3 | 20 | 18 | 50 | 59 | 20 | 21 | 25 | 5.3 | 0.85 | 43.8 | 9.1 | 0.1 |

_Tries 3.0 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/3 | 0.0% | — | 7.3 (3) | — | 1/3 |
| baseline | 20m | 3/6 | 50.0% | 14.1 (3) | 10.0 (3) | 0/3 | 1/3 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 51 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** nothing beyond noise.

## last 6 min on late legs

_6-minute stretch, counts scaled to 5._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.9 ↓ | 5.0 ↓ | 15.2 | 2.1 | 2.5 ↓ | 4.3 ↓ | 5.8 ↓ | 1.9 ↓ | 0.2 | 4.8 | 0.3 | 0.1 | 10.0 | 5.2 | 2.3 | 0.5 | 0.0 | 0.3 | 13.8 | 1.2 | 0.1 | 0.6 | 0.2 | 0.3 | 125.8 | 0.5 | 0.0 | 0.6 | 0.0 | 0.0 | 0.0 | 0.0 | 0.3 | 0.0 | 71.9 ✓ | 0.792 | 0.125 ↓ | 0.000 ↓ | 0.000 ✓ | 0.667 | 0.1 | 0.2 | 3.0 | 0.4 | 2.9 | 0.5 | 10.2 | 50.0 | 385.9 | 60% (10% drawn) | 0.66 | 64%/64% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.29 | 65 | 15 | 1.4 | 10.5 | 7.1 | 21.0 | 2.95 | 3.05 | 7 | 0 | 4 | 13 | 29 | 47 | 63 | 21 | 15 | 26 | 5.7 | 0.46 | 46.4 | 3.7 | 2.2 |

_Tries 1.9 and last tackles 8.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/2 | 0.0% | — | 3.0 (2) | — | 0/2 |
| baseline | 20m | 0/6 | 0.0% | — | 8.0 (6) | — | 0/6 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 56 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** nothing beyond noise.

_13 cells in 443 s._
