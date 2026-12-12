# Balance: standard

The always-on suite: run on every change to the match code. Even sides, a stamina gap, the defence presets, attacking styles, a 20-point rating gap, fast low-stamina fliers against slower stayers (sprint and gas), and late-game legs, all at the current knobs. The six preset rows (100 seeds, both ways) are the 45–55% check against Balanced or Slide.

**commit** 7b502fc · **branch** main · **started** 2026-12-12T12:35:58.874Z

20 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.1 ↓ | 5.7 ↓ | 15.3 | 0.1 | 3.0 ↓ | 4.8 ↓ | 6.0 ↓ | 3.1 ↓ | 0.1 | 15.9 | 7.8 | 0.3 | 0.8 | 45.0 | 4.4 | 1.7 | 0.5 | 0.1 | 0.0 | 0.0 | 1.5 | 0.1 | 0.1 | 0.1 | 0.8 | 79.2 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 0.0 | 0.0 | 0.4 | 0.0 | 72.8 ✓ | 1.250 | 0.200 ✓ | 0.050 ✓ | 0.000 ✓ | 1.000 | 0.1 | 0.3 | 3.4 | 0.2 | 3.3 | 0.3 | 51.5 | 388.9 | 1.8 | 0.5 | 0.2 | 0.0 | 70% | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.25 | 50 | 5 | 0.7 | 9.1 | 9.1 | — | 3.10 | 2.55 | 21 | 0 | 5 | 13 | 24 | 38 | 62 | 19 | 19 | 27 | 5.3 | 0.60 | 32.2 | 4.5 | 0.3 |

_Tries 3.2 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/0 | — | — | — | — | — |
| baseline | 20m | 7/14 | 50.0% | 12.5 (7) | 15.2 (7) | 1/7 | 3/7 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 76 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: penalties 1.0 → 0.3 (-0.7*); baseline: sinBins 0.3 → 0.0 (-0.3*); baseline: shortMin 0.5 → 0.0 (-0.5*); baseline: binSwing 1.1 → 0.0 (-1.1*); baseline: grubberDropouts 0.5 → 0.0 (-0.5*); baseline: grubberTurnovers 0.3 → 1.0 (+0.8*)

## stamina 30 v 80

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 5.5 ↓ | 14.4 | 0.1 | 3.0 ↓ | 5.0 ↓ | 6.3 ↓ | 3.3 ↓ | 0.3 | 17.6 | 6.8 | 0.3 | 0.6 | 45.0 | 5.0 | 2.4 | 0.3 | 0.1 | 0.0 | 0.0 | 2.0 | 0.1 | 0.1 | 0.1 | 0.8 | 87.9 | 0.5 | 0.0 | 0.3 | 0.0 | 0.1 | 0.4 | -0.1 | 0.5 | 0.0 | 72.1 ✓ | 1.450 | 0.150 ↓ | 0.100 ✓ | 0.000 ✓ | 1.200 | 0.1 | 0.3 | 3.6 | 0.4 | 3.5 | 0.5 | 49.8 | 395.4 | 1.6 | 0.6 | 0.2 | 0.1 | 60% (5% drawn) | 0.68 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 55 | 30 | 1.1 | 9.4 | 9.4 | — | 3.10 | 2.35 | 23 | 0 | 3 | 9 | 31 | 34 | 60 | 20 | 20 | 26 | 5.2 | 0.70 | 32.6 | 12.4 | 0.6 |

_Tries 3.3 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/4 | 0.0% | — | 8.4 (4) | — | 1/4 |
| baseline | 20m | 8/13 | 61.5% | 8.1 (8) | 9.6 (5) | 0/8 | 1/5 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 98 | 1 | 1/20 (5.0%) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: fortyTwenties 0.3 → 0.1 (-0.3*); baseline: deadBalls 0.3 → 0.8 (+0.5*); baseline: binSwing 4.3 → -0.1 (-4.3*); baseline: grubberDropouts 0.3 → 0.0 (-0.3*); baseline: grubberTurnovers 0.6 → 1.2 (+0.6*)

## slide v rush

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 5.0 ↓ | 19.9 | 0.1 | 3.6 ↓ | 4.7 ↓ | 5.3 ↓ | 3.6 ↓ | 0.1 | 19.3 | 8.8 | 0.9 | 0.6 | 30.0 | 5.3 | 2.4 | 0.7 | 0.3 | 0.0 | 0.1 | 2.3 | 0.1 | 0.3 | 0.2 | 0.5 | 60.5 | 0.9 | 0.1 | 0.5 | 0.1 | 0.1 | 0.4 | 0.9 | 0.4 | 0.1 | 74.7 ✓ | 0.850 | 0.250 ✓ | 0.050 ✓ | 0.000 ✓ | 0.550 | 0.1 | 0.2 | 2.6 | 0.6 | 2.9 | 0.3 | 53.2 | 400.6 | 1.7 | 0.5 | 0.1 | 0.1 | 50% (5% drawn) | 0.68 | 97%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.45 | 55 | 15 | 2.2 | 8.8 | 8.8 | — | 2.90 | 2.15 | 11 | 0 | 3 | 8 | 35 | 43 | 52 | 27 | 22 | 24 | 5.4 | 0.60 | 31.4 | 2.3 | 0.2 |

_Tries 3.6 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/2 | 0.0% | — | 3.3 (2) | — | 0/2 |
| baseline | 20m | 2/6 | 33.3% | 9.0 (2) | 11.6 (4) | 0/2 | 0/4 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 100 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: grubberDropouts 0.4 → 0.0 (-0.4*)

## expansive v grind

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 53.3 ↓ | 5.2 ↓ | 14.9 | 0.2 | 3.9 ↓ | 4.5 ↓ | 6.0 ↓ | 2.6 ↓ | 0.2 | 13.2 | 7.9 | 0.4 | 0.6 | 45.0 | 4.5 | 2.0 | 0.3 | 0.0 | 0.0 | 0.3 | 1.2 | 0.1 | 0.1 | 0.1 | 0.7 | 93.7 | 0.7 | 0.0 | 0.8 | 0.1 | 0.1 | 0.1 | 0.4 | 0.4 | 0.3 | 75.4 ✓ | 0.900 | 0.300 ✓ | 0.050 ✓ | 0.000 ✓ | 0.550 | 0.1 | 0.3 | 2.9 | 0.5 | 2.7 | 0.6 | 49.7 | 384.6 | 1.6 | 0.3 | 0.2 | 0.1 | 30% (5% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 70 | 20 | 1.1 | 8.8 | 8.8 | — | 2.90 | 2.30 | 19 | 0 | 0 | 8 | 33 | 40 | 61 | 24 | 16 | 28 | 5.2 | 0.55 | 34.5 | 7.5 | 2.0 |

_Tries 2.6 and last tackles 7.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/4 | 25.0% | 10.2 (1) | 11.9 (3) | 0/1 | 0/3 |
| baseline | 20m | 6/11 | 54.5% | 9.7 (6) | 10.7 (5) | 0/6 | 1/5 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 78 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: touchFinds 0.7 → 0.1 (-0.5*); baseline: fortyTwenties 0.3 → 0.1 (-0.3*); baseline: sinBins 0.3 → 0.1 (-0.3*); baseline: grubberDropouts 0.8 → 0.0 (-0.8*)

## grind v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.6 ↓ | 5.4 ↓ | 14.6 | 0.2 | 2.7 ↓ | 4.4 ↓ | 5.5 ↓ | 3.0 ↓ | 0.3 | 15.8 | 7.1 | 0.5 | 0.5 | 40.0 | 4.6 | 2.2 | 0.4 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.2 | 0.1 | 0.8 | 82.4 | 0.5 | 0.0 | 0.8 | 0.0 | 0.1 | 0.1 | 0.1 | 0.4 | 0.1 | 73.5 ✓ | 1.250 | 0.150 ↓ | 0.050 ✓ | 0.000 ✓ | 1.050 | 0.1 | 0.2 | 2.8 | 0.5 | 2.8 | 0.4 | 50.1 | 386.4 | 1.6 | 0.3 | 0.1 | 0.0 | 53% (7% drawn) | 50.5% (7.5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.39 | 64 | 10 | 1.0 | 7.7 | 7.7 | — | 3.04 | 2.39 | 17 | 0 | 5 | 9 | 30 | 40 | 59 | 22 | 19 | 28 | 5.1 | 0.49 | 33.8 | 3.8 | 1.7 |

_Tries 3.0 and last tackles 7.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/14 | 0.0% | — | 8.6 (14) | — | 3/14 |
| baseline | 20m | 41/66 | 62.1% | 9.1 (41) | 7.5 (25) | 1/41 | 4/25 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 387 | 0 | 0/100 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: touchFinds 0.5 → 0.2 (-0.3*); baseline: fortyTwenties 0.4 → 0.1 (-0.3*); baseline: kickMetres 66.4 → 82.4 (+16.0*); baseline: penalties 0.8 → 0.5 (-0.3*); baseline: sinBins 0.3 → 0.1 (-0.3*); baseline: shortMin 0.7 → 0.1 (-0.5*); baseline: grubberDropouts 0.5 → 0.0 (-0.5*); baseline: grubberTurnovers 0.5 → 1.1 (+0.6*); baseline: elapsedSeconds 397.4 → 386.4 (-10.9*)

## expansive v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.2 ↓ | 5.9 ↓ | 14.1 | 0.2 | 3.5 ↓ | 4.3 ↓ | 5.2 ↓ | 3.1 ↓ | 0.3 | 16.4 | 6.6 | 0.4 | 0.6 | 48.0 | 4.7 | 2.2 | 0.4 | 0.2 | 0.0 | 0.1 | 1.7 | 0.1 | 0.2 | 0.1 | 0.8 | 67.6 | 0.4 | 0.0 | 0.7 | 0.0 | 0.1 | 0.1 | 0.4 | 0.4 | 0.2 | 73.1 ✓ | 0.860 | 0.110 ↓ | 0.020 ↓ | 0.000 ✓ | 0.730 | 0.1 | 0.3 | 2.7 | 0.4 | 2.7 | 0.4 | 49.3 | 390.9 | 1.6 | 0.3 | 0.1 | 0.0 | 42% (9% drawn) | 44.0% (11.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 57 | 16 | 1.0 | 8.5 | 8.5 | — | 3.25 | 2.65 | 18 | 0 | 5 | 12 | 30 | 35 | 52 | 28 | 20 | 26 | 5.3 | 0.48 | 33.0 | 6.7 | 1.0 |

_Tries 3.2 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/9 | 0.0% | — | 8.5 (9) | — | 2/9 |
| baseline | 20m | 30/65 | 46.2% | 10.8 (30) | 12.5 (35) | 2/30 | 13/35 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 402 | 1 | 1/100 (1.0%) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: breaks 15.3 → 14.1 (-1.2*); baseline: touchFinds 0.5 → 0.2 (-0.3*); baseline: fortyTwenties 0.3 → 0.1 (-0.2*); baseline: penalties 0.7 → 0.4 (-0.3*); baseline: penaltyGoals 0.1 → 0.0 (-0.1*); baseline: sinBins 0.3 → 0.1 (-0.3*); baseline: shortMin 0.7 → 0.1 (-0.6*); baseline: grubberDropouts 0.3 → 0.0 (-0.3*); baseline: grubberTurnovers 0.3 → 0.7 (+0.4*); baseline: trySavers 0.3 → 0.1 (-0.2*)

## kick-chase v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.7 ↓ | 5.7 ↓ | 14.8 | 0.1 | 2.3 ↓ | 4.2 ↓ | 6.0 ↓ | 2.7 ↓ | 0.1 | 14.3 | 6.5 | 0.4 | 0.6 | 40.0 | 4.7 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.6 | 0.1 | 0.1 | 0.0 | 1.0 | 87.1 | 0.4 | 0.0 | 0.5 | 0.0 | 0.1 | 0.1 | -0.0 | 0.3 | 0.1 | 73.9 ✓ | 1.370 | 0.170 ↓ | 0.070 ✓ | 0.000 ✓ | 1.130 | 0.1 | 0.2 | 2.6 | 0.5 | 2.7 | 0.4 | 49.2 | 383.2 | 1.7 | 0.4 | 0.2 | 0.1 | 48% (8% drawn) | 41.5% (9.5% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.45 | 71 | 14 | 1.3 | 8.0 | 8.0 | — | 3.26 | 2.46 | 18 | 0 | 3 | 6 | 34 | 39 | 62 | 24 | 14 | 27 | 5.3 | 0.79 | 33.5 | 5.0 | 1.0 |

_Tries 2.7 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/12 | 0.0% | — | 5.6 (12) | — | 1/12 |
| baseline | 20m | 51/79 | 64.6% | 10.7 (51) | 7.7 (28) | 1/51 | 8/28 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 372 | 0 | 0/100 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 47.5 → 48.7 (+1.1*); baseline: touchFinds 0.3 → 0.1 (-0.3*); baseline: fortyTwenties 0.3 → 0.0 (-0.2*); baseline: penalties 0.8 → 0.4 (-0.4*); baseline: sinBins 0.4 → 0.1 (-0.3*); baseline: shortMin 0.8 → 0.1 (-0.7*); baseline: binSwing 2.1 → -0.0 (-2.1*); baseline: grubberDropouts 0.7 → 0.0 (-0.7*); baseline: grubberTurnovers 0.4 → 1.1 (+0.7*); baseline: elapsedSeconds 393.0 → 383.2 (-9.9*)

## all-out v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.8 ↓ | 6.0 ↓ | 15.3 | 0.2 | 3.5 ↓ | 4.7 ↓ | 4.8 ↓ | 3.0 ↓ | 0.3 | 16.0 | 6.9 | 0.5 | 0.6 | 40.0 | 4.7 | 2.2 | 0.4 | 0.2 | 0.0 | 0.1 | 1.7 | 0.0 | 0.2 | 0.1 | 0.8 | 62.9 | 0.4 | 0.0 | 0.7 | 0.0 | 0.0 | 0.1 | 0.1 | 0.4 | 0.1 | 70.8 ✓ | 0.830 | 0.120 ↓ | 0.030 ↓ | 0.000 ✓ | 0.680 | 0.3 | 0.3 | 3.0 | 0.4 | 3.0 | 0.4 | 50.4 | 388.0 | 1.7 | 0.4 | 0.2 | 0.1 | 52% (6% drawn) | 48.0% (8.5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.36 | 61 | 14 | 1.2 | 8.2 | 8.2 | — | 3.28 | 2.68 | 13 | 0 | 11 | 9 | 32 | 35 | 49 | 24 | 27 | 26 | 5.4 | 0.43 | 32.9 | 7.1 | 0.9 |

_Tries 3.0 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/11 | 9.1% | 8.9 (1) | 6.9 (10) | 0/1 | 2/10 |
| baseline | 20m | 30/52 | 57.7% | 9.6 (30) | 11.4 (22) | 0/30 | 6/22 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 367 | 2 | 2/100 (2.0%) | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: offloads 4.2 → 3.5 (-0.7*); baseline: bigHits 6.1 → 6.9 (+0.8*); baseline: touchFinds 0.4 → 0.2 (-0.2*); baseline: fortyTwenties 0.3 → 0.1 (-0.2*); baseline: penalties 0.7 → 0.4 (-0.3*); baseline: sinBins 0.3 → 0.0 (-0.3*); baseline: shortMin 0.8 → 0.1 (-0.7*); baseline: grubberDropouts 0.3 → 0.0 (-0.3*); baseline: grubberTurnovers 0.4 → 0.7 (+0.3*)

## rush v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.2 ↓ | 5.2 ↓ | 19.7 | 0.1 | 3.1 ↓ | 4.6 ↓ | 5.3 ↓ | 3.0 ↓ | 0.3 | 16.0 | 8.8 | 0.5 | 0.6 | 39.0 | 4.6 | 2.1 | 0.3 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.3 | 0.1 | 0.8 | 74.6 | 0.8 | 0.0 | 0.5 | 0.0 | 0.1 | 0.2 | 0.5 | 0.4 | 0.1 | 72.9 ✓ | 0.960 | 0.200 ✓ | 0.040 ↓ | 0.000 ✓ | 0.720 | 0.2 | 0.3 | 2.9 | 0.4 | 2.9 | 0.4 | 49.8 | 390.5 | 1.6 | 0.5 | 0.1 | 0.1 | 46% (14% drawn) | 47.5% (10.5% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.40 | 65 | 14 | 1.1 | 7.8 | 7.8 | — | 2.76 | 2.43 | 17 | 0 | 8 | 8 | 24 | 42 | 53 | 27 | 20 | 28 | 5.2 | 0.58 | 33.1 | 4.3 | 1.7 |

_Tries 3.0 and last tackles 7.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/25 | 0.0% | — | 6.5 (25) | — | 3/25 |
| baseline | 20m | 36/58 | 62.1% | 10.9 (36) | 8.0 (22) | 0/36 | 4/22 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 426 | 2 | 2/100 (2.0%) | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 47.8 → 49.2 (+1.4*); baseline: touchFinds 0.7 → 0.3 (-0.4*); baseline: fortyTwenties 0.5 → 0.1 (-0.3*); baseline: sinBins 0.4 → 0.1 (-0.3*); baseline: shortMin 0.9 → 0.2 (-0.7*); baseline: grubberDropouts 0.5 → 0.0 (-0.5*); baseline: grubberTurnovers 0.5 → 0.7 (+0.2*); baseline: elapsedSeconds 400.0 → 390.5 (-9.5*)

## compressed v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 5.4 ↓ | 14.1 | 0.1 | 3.3 ↓ | 4.4 ↓ | 5.8 ↓ | 3.0 ↓ | 0.2 | 15.6 | 6.3 | 0.4 | 0.5 | 38.0 | 4.8 | 2.1 | 0.3 | 0.1 | 0.0 | 0.1 | 1.6 | 0.1 | 0.2 | 0.1 | 0.9 | 74.9 | 0.6 | 0.0 | 0.5 | 0.0 | 0.0 | 0.1 | 0.0 | 0.4 | 0.1 | 73.7 ✓ | 1.110 | 0.280 ✓ | 0.020 ↓ | 0.000 ✓ | 0.810 | 0.2 | 0.2 | 2.7 | 0.4 | 2.7 | 0.3 | 49.4 | 387.4 | 1.7 | 0.4 | 0.2 | 0.1 | 41% (10% drawn) | 46.5% (7.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.32 | 59 | 13 | 1.1 | 8.5 | 8.5 | — | 2.82 | 2.54 | 21 | 0 | 3 | 6 | 33 | 36 | 58 | 25 | 17 | 26 | 5.3 | 0.75 | 32.9 | 4.5 | 1.4 |

_Tries 3.0 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/15 | 6.7% | 10.7 (1) | 7.5 (14) | 0/1 | 4/14 |
| baseline | 20m | 34/61 | 55.7% | 11.0 (34) | 10.4 (27) | 1/34 | 7/27 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 410 | 2 | 2/100 (2.0%) | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: touchFinds 0.5 → 0.2 (-0.3*); baseline: fortyTwenties 0.3 → 0.1 (-0.2*); baseline: sinBins 0.2 → 0.0 (-0.2*); baseline: shortMin 0.5 → 0.1 (-0.4*); baseline: grubberDropouts 0.3 → 0.0 (-0.3*); baseline: grubberTurnovers 0.4 → 0.8 (+0.4*); baseline: trySavers 0.4 → 0.2 (-0.2*)

## 70 v 50

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.3 ↓ | 6.5 ↓ | 14.9 | 0.6 | 2.8 ↓ | 4.4 ↓ | 6.2 ↓ | 3.5 ↓ | 0.3 | 17.9 | 6.1 | 0.5 | 0.8 | 55.0 | 5.2 | 2.5 | 0.6 | 0.2 | 0.0 | 0.1 | 1.9 | 0.0 | 0.3 | 0.1 | 1.1 | 75.9 | 0.3 | 0.0 | 0.6 | 0.0 | 0.0 | 0.0 | 0.0 | 0.4 | 0.1 | 76.1 ✓ | 1.000 | 0.300 ✓ | 0.050 ✓ | 0.000 ✓ | 0.650 | 0.2 | 0.4 | 2.8 | 0.3 | 2.5 | 0.5 | 51.8 | 396.7 | 2.1 | 0.6 | 0.3 | 0.1 | 65% | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.35 | 60 | 15 | 2.7 | 7.7 | 7.8 | — | 3.40 | 3.05 | 25 | 0 | 7 | 7 | 23 | 38 | 57 | 25 | 18 | 26 | 5.3 | 0.70 | 32.7 | 5.0 | 0.1 |

_Tries 3.5 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/2 | 0.0% | — | 10.2 (2) | — | 1/2 |
| baseline | 20m | 6/12 | 50.0% | 9.7 (6) | 10.3 (6) | 0/6 | 2/6 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 82 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: touchFinds 0.8 → 0.3 (-0.5*); baseline: fortyTwenties 0.6 → 0.1 (-0.5*); baseline: penalties 0.9 → 0.3 (-0.6*); baseline: sinBins 0.3 → 0.0 (-0.3*); baseline: shortMin 0.9 → 0.0 (-0.9*); baseline: grubberDropouts 0.2 → 0.0 (-0.2*)

## fliers v stayers

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.4 ↓ | 8.6 ↓ | 15.9 | 0.0 | 3.6 ↓ | 4.0 ↓ | 4.8 ↓ | 4.6 ✓ | 0.6 | 24.3 | 6.5 | 0.7 | 0.7 | 50.0 | 4.3 | 2.3 | 0.4 | 0.1 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.0 | 0.6 | 67.9 | 0.5 | 0.0 | 0.5 | 0.1 | 0.1 | 0.3 | 1.4 | 0.5 | 0.1 | 74.0 ✓ | 0.950 | 0.100 ↓ | 0.050 ✓ | 0.000 ✓ | 0.800 | 0.3 | 0.3 | 2.5 | 0.3 | 2.6 | 0.3 | 49.6 | 407.4 | 1.6 | 0.3 | 0.1 | 0.1 | 50% (5% drawn) | 0.68 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 40 | 15 | 1.8 | 9.1 | 9.1 | — | 4.55 | 4.05 | 11 | 0 | 2 | 28 | 17 | 41 | 52 | 25 | 23 | 24 | 5.3 | 0.80 | 33.2 | 4.6 | 3.5 |

_Tries 4.6 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/2 | 0.0% | — | 5.2 (2) | — | 0/2 |
| baseline | 20m | 3/6 | 50.0% | 14.4 (3) | 10.8 (3) | 0/3 | 2/3 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 73 | 1 | 1/20 (5.0%) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: offloads 2.3 → 3.6 (+1.3*); baseline: goals 3.6 → 2.5 (-1.1*); baseline: fortyTwenties 0.5 → 0.0 (-0.5*); baseline: penalties 1.3 → 0.5 (-0.8*); baseline: sinBins 0.6 → 0.1 (-0.5*); baseline: shortMin 1.1 → 0.3 (-0.8*); baseline: grubberTries 0.4 → 0.1 (-0.3*); baseline: grubberDropouts 0.3 → 0.0 (-0.3*); baseline: possession 54.3 → 49.6 (-4.6*); baseline: elapsedSeconds 428.6 → 407.4 (-21.2*); baseline: lapsesCaught 0.8 → 0.3 (-0.5*); baseline: lapseBreaks 0.4 → 0.1 (-0.3*)

## last 6 min on late legs

_6-minute stretch, counts scaled to 5._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.5 ↓ | 4.6 ↓ | 14.5 | 1.7 | 3.5 ↓ | 4.5 ↓ | 5.9 ↓ | 3.0 ↓ | 0.5 | 16.6 | 5.4 | 0.2 | 0.5 | 45.0 | 5.0 | 2.3 | 0.3 | 0.2 | 0.3 | 13.5 | 2.0 | 0.1 | 0.3 | 0.2 | 0.9 | 87.4 | 0.3 | 0.0 | 0.5 | 0.0 | 0.1 | 0.3 | 0.8 | 0.6 | 0.1 | 69.5 ↓ | 1.208 | 0.208 ✓ | 0.000 ↓ | 0.000 ✓ | 1.000 | 0.2 | 0.1 | 2.9 | 0.5 | 2.9 | 0.5 | 48.2 | 404.7 | 2.1 | 0.4 | 0.1 | 0.0 | 60% (5% drawn) | 0.68 | 69%/68% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.46 | 55 | 30 | 1.4 | 9.8 | 8.6 | 15.0 | 2.95 | 2.55 | 22 | 0 | 7 | 6 | 18 | 47 | 58 | 25 | 17 | 26 | 5.4 | 0.37 | 33.2 | 6.8 | 1.1 |

_Tries 3.0 and last tackles 8.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/5 | 20.0% | 5.4 (1) | 6.4 (4) | 0/1 | 0/4 |
| baseline | 20m | 4/14 | 28.6% | 9.8 (4) | 7.3 (10) | 0/4 | 1/10 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 107 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: offloads 2.3 → 3.5 (+1.2*); baseline: penalties 0.8 → 0.3 (-0.5*); baseline: grubberDropouts 0.4 → 0.0 (-0.4*); baseline: grubberTurnovers 0.5 → 1.0 (+0.5*)

_13 cells in 746 s._
