# Balance: standard

The always-on suite: run on every change to the match code. Even sides, a stamina gap, the defence presets, attacking styles, a 20-point rating gap, fast low-stamina fliers against slower stayers (sprint and gas), and late-game legs, all at the current knobs. The six preset rows (100 seeds, both ways) are the 45–55% check against Balanced or Slide.

**commit** cab91da2 (uncommitted changes) · **branch** claude/field-60-default · **started** 2026-12-10T06:59:17.430Z

20 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.1 ↓ | 6.3 ↓ | 14.3 | 0.1 | 2.7 ↓ | 4.2 ↓ | 5.2 ↓ | 3.4 ↓ | 0.4 | 7.4 | 0.3 | 0.6 | 35.0 | 5.1 | 1.9 | 0.5 | 0.1 | 0.0 | 0.0 | 1.8 | 0.1 | 0.3 | 0.1 | 0.8 | 66.0 | 0.4 | 0.1 | 0.5 | 0.1 | 0.0 | 0.0 | 0.0 | 0.5 | 0.0 | 74.0 ✓ | 1.150 | 0.200 ✓ | 0.000 ↓ | 0.000 ✓ | 0.950 | 0.1 | 0.2 | 2.7 | 0.3 | 2.7 | 0.3 | 17.6 | 51.4 | 392.3 | 65% (5% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 60 | 10 | 1.8 | 8.4 | 8.4 | — | 3.35 | 2.90 | 25 | 0 | 0 | 12 | 24 | 39 | 56 | 20 | 24 | 26 | 5.3 | 0.45 | 31.9 | 5.7 | 0.7 |

_Tries 3.3 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/0 | — | — | — | — | — |
| baseline | 20m | 7/11 | 63.6% | 11.8 (7) | 10.2 (4) | 1/7 | 0/4 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 77 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tries 2.2 → 3.4 (+1.1*); baseline: deadBalls 0.3 → 0.8 (+0.5*); baseline: kickMetres 88.7 → 66.0 (-22.7*); baseline: grubbers 0.5 → 1.1 (+0.6*); baseline: grubberTurnovers 0.3 → 0.9 (+0.6*); baseline: points 11.7 → 17.6 (+5.9*)

## stamina 30 v 80

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.0 ↓ | 6.4 ↓ | 14.5 | 0.1 | 2.5 ↓ | 4.5 ↓ | 5.5 ↓ | 3.5 ↓ | 0.4 | 6.8 | 0.5 | 0.8 | 55.0 | 5.1 | 2.3 | 0.4 | 0.1 | 0.0 | 0.0 | 2.2 | 0.1 | 0.2 | 0.1 | 0.5 | 76.1 | 0.6 | 0.0 | 0.3 | 0.0 | 0.1 | 0.3 | -0.1 | 0.5 | 0.0 | 72.9 ✓ | 0.950 | 0.200 ✓ | 0.000 ↓ | 0.000 ✓ | 0.750 | 0.1 | 0.3 | 3.1 | 0.4 | 3.1 | 0.4 | 18.9 | 49.5 | 398.6 | 60% (10% drawn) | 0.68 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 50 | 20 | 1.6 | 9.2 | 9.2 | — | 3.25 | 3.15 | 19 | 0 | 1 | 9 | 41 | 30 | 59 | 23 | 18 | 28 | 5.2 | 0.35 | 32.2 | 3.5 | 0.8 |

_Tries 3.5 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/3 | 0.0% | — | 5.7 (3) | — | 0/3 |
| baseline | 20m | 3/8 | 37.5% | 7.1 (3) | 7.8 (5) | 0/3 | 1/5 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 85 | 1 | 1/20 (5.0%) | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tries 2.4 → 3.5 (+1.1*); baseline: lostInContact 0.1 → 0.5 (+0.4*); baseline: points 12.9 → 18.9 (+6.0*)

## slide v rush

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 5.2 ↓ | 19.9 | 0.1 | 3.4 ↓ | 4.5 ↓ | 5.3 ↓ | 3.5 ↓ | 0.3 | 9.4 | 0.8 | 0.6 | 50.0 | 5.5 | 2.1 | 0.5 | 0.3 | 0.0 | 0.1 | 2.0 | 0.1 | 0.5 | 0.1 | 0.6 | 70.2 | 1.3 | 0.1 | 0.6 | 0.1 | 0.1 | 0.4 | -0.1 | 0.3 | 0.1 | 71.9 ✓ | 0.850 | 0.200 ✓ | 0.050 ✓ | 0.000 ✓ | 0.600 | 0.3 | 0.3 | 2.9 | 0.3 | 3.0 | 0.3 | 18.4 | 50.1 | 402.7 | 45% | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 55 | 15 | 1.1 | 6.4 | 6.4 | — | 2.75 | 2.40 | 14 | 0 | 4 | 10 | 30 | 41 | 56 | 19 | 24 | 25 | 5.4 | 0.40 | 33.2 | 2.8 | 0.1 |

_Tries 3.4 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/8 | 0.0% | — | 4.2 (8) | — | 1/8 |
| baseline | 20m | 2/9 | 22.2% | 5.9 (2) | 10.9 (7) | 0/2 | 2/7 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 95 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: penalties 0.7 → 1.3 (+0.7*); baseline: scrumSteals 0.7 → 0.3 (-0.4*)

## expansive v grind

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 52.5 ↓ | 5.2 ↓ | 15.8 | 0.2 | 4.3 ↓ | 4.2 ↓ | 5.3 ↓ | 3.1 ↓ | 0.3 | 6.7 | 0.5 | 0.6 | 50.0 | 6.0 | 2.9 | 0.5 | 0.3 | 0.0 | 0.3 | 1.7 | 0.1 | 0.2 | 0.1 | 0.7 | 83.1 | 0.6 | 0.0 | 1.0 | 0.0 | 0.1 | 0.2 | -0.5 | 0.7 | 0.3 | 73.0 ✓ | 1.000 | 0.200 ✓ | 0.100 ✓ | 0.000 ✓ | 0.700 | 0.0 | 0.3 | 2.2 | 0.6 | 2.3 | 0.5 | 16.4 | 50.6 | 389.0 | 55% (15% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.25 | 50 | 0 | 0.8 | 7.6 | 7.6 | — | 2.85 | 2.30 | 10 | 0 | 6 | 13 | 30 | 41 | 56 | 19 | 26 | 26 | 5.4 | 0.35 | 33.1 | 3.4 | 2.7 |

_Tries 3.2 and last tackles 7.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/3 | 0.0% | — | 9.1 (3) | — | 0/3 |
| baseline | 20m | 5/11 | 45.5% | 10.2 (5) | 14.0 (6) | 0/5 | 2/6 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 86 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: offloads 2.1 → 4.3 (+2.1*); baseline: tries 1.9 → 3.1 (+1.3*); baseline: bigHits 8.3 → 6.7 (-1.7*); baseline: goals 0.9 → 1.7 (+0.8*); baseline: touchFinds 0.5 → 0.2 (-0.3*); baseline: grubbers 0.5 → 1.0 (+0.5*); baseline: grubberTurnovers 0.3 → 0.7 (+0.4*); baseline: points 9.6 → 16.4 (+6.8*); baseline: elapsedSeconds 372.3 → 389.0 (+16.7*)

## grind v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.3 ↓ | 5.8 ↓ | 13.9 | 0.2 | 2.6 ↓ | 4.2 ↓ | 5.5 ↓ | 3.0 ↓ | 0.3 | 6.8 | 0.4 | 0.5 | 35.0 | 4.8 | 2.0 | 0.3 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.2 | 0.1 | 0.8 | 79.8 | 0.5 | 0.0 | 1.0 | 0.0 | 0.1 | 0.2 | 0.2 | 0.4 | 0.1 | 74.6 ✓ | 1.170 | 0.170 ↓ | 0.030 ↓ | 0.000 ✓ | 0.970 | 0.1 | 0.2 | 2.7 | 0.5 | 2.8 | 0.3 | 16.2 | 49.4 | 388.2 | 36% (4% drawn) | 43.0% (6.0% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.36 | 57 | 15 | 1.1 | 7.5 | 7.5 | — | 3.03 | 2.80 | 16 | 0 | 3 | 10 | 31 | 40 | 58 | 25 | 18 | 27 | 5.2 | 0.48 | 33.3 | 3.9 | 1.3 |

_Tries 3.0 and last tackles 7.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/15 | 0.0% | — | 7.3 (15) | — | 3/15 |
| baseline | 20m | 33/58 | 56.9% | 9.6 (33) | 9.3 (25) | 0/33 | 8/25 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 393 | 1 | 1/100 (1.0%) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: lineBreaks 5.1 → 5.8 (+0.8*); baseline: kicks 6.3 → 5.5 (-0.8*); baseline: tries 1.8 → 3.0 (+1.3*); baseline: bonusTries 0.1 → 0.3 (+0.2*); baseline: goals 1.1 → 1.8 (+0.7*); baseline: touchFinds 0.6 → 0.2 (-0.4*); baseline: kickMetres 113.6 → 79.8 (-33.8*); baseline: sixAgains 0.7 → 1.0 (+0.4*); baseline: grubbers 0.8 → 1.2 (+0.3*); baseline: grubberTurnovers 0.7 → 1.0 (+0.3*); baseline: points 9.6 → 16.2 (+6.6*); baseline: elapsedSeconds 370.7 → 388.2 (+17.5*)

## expansive v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.1 ↓ | 6.5 ↓ | 14.3 | 0.1 | 3.5 ↓ | 4.0 ↓ | 5.1 ↓ | 3.1 ↓ | 0.2 | 6.7 | 0.5 | 0.5 | 43.0 | 4.8 | 2.2 | 0.4 | 0.2 | 0.0 | 0.1 | 1.7 | 0.1 | 0.2 | 0.1 | 0.9 | 71.4 | 0.5 | 0.0 | 0.7 | 0.0 | 0.1 | 0.2 | 0.4 | 0.5 | 0.1 | 74.1 ✓ | 1.060 | 0.150 ↓ | 0.050 ✓ | 0.000 ✓ | 0.860 | 0.2 | 0.3 | 2.5 | 0.3 | 2.6 | 0.3 | 16.2 | 49.9 | 390.4 | 39% (11% drawn) | 42.5% (10.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.40 | 64 | 19 | 1.4 | 7.8 | 7.8 | — | 3.25 | 3.21 | 15 | 0 | 5 | 12 | 31 | 37 | 54 | 26 | 20 | 26 | 5.3 | 0.52 | 33.0 | 5.7 | 1.7 |

_Tries 3.1 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/12 | 0.0% | — | 8.8 (12) | — | 4/12 |
| baseline | 20m | 31/68 | 45.6% | 10.7 (31) | 14.6 (37) | 2/31 | 15/37 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 378 | 1 | 1/100 (1.0%) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: lineBreaks 5.7 → 6.5 (+0.8*); baseline: tries 2.1 → 3.1 (+1.1*); baseline: goals 1.2 → 1.7 (+0.5*); baseline: touchFinds 0.4 → 0.2 (-0.2*); baseline: deadBalls 0.3 → 0.9 (+0.5*); baseline: kickMetres 94.1 → 71.4 (-22.7*); baseline: grubbers 0.5 → 1.1 (+0.6*); baseline: grubberTurnovers 0.4 → 0.9 (+0.5*); baseline: trySavers 0.1 → 0.2 (+0.1*); baseline: scrumSteals 0.5 → 0.3 (-0.2*); baseline: points 10.9 → 16.2 (+5.3*); baseline: elapsedSeconds 375.1 → 390.4 (+15.4*)

## kick-chase v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.3 ↓ | 5.4 ↓ | 13.8 | 0.1 | 2.4 ↓ | 4.6 ↓ | 5.8 ↓ | 2.7 ↓ | 0.3 | 6.5 | 0.4 | 0.6 | 41.0 | 5.0 | 2.2 | 0.3 | 0.1 | 0.0 | 0.1 | 1.7 | 0.1 | 0.1 | 0.1 | 0.9 | 84.3 | 0.6 | 0.0 | 0.6 | 0.0 | 0.1 | 0.1 | 0.2 | 0.3 | 0.1 | 72.4 ✓ | 1.440 | 0.160 ↓ | 0.080 ✓ | 0.000 ✓ | 1.200 | 0.2 | 0.2 | 2.9 | 0.5 | 3.0 | 0.5 | 14.5 | 49.2 | 384.0 | 44% (8% drawn) | 45.0% (9.0% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.38 | 74 | 14 | 1.3 | 7.7 | 7.7 | — | 3.10 | 2.30 | 13 | 0 | 4 | 6 | 34 | 43 | 63 | 23 | 14 | 26 | 5.2 | 0.79 | 33.1 | 4.4 | 1.4 |

_Tries 2.7 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/15 | 0.0% | — | 4.8 (15) | — | 0/15 |
| baseline | 20m | 46/71 | 64.8% | 10.5 (46) | 8.0 (25) | 4/46 | 6/25 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 382 | 1 | 1/100 (1.0%) | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tries 1.6 → 2.7 (+1.1*); baseline: bonusTries 0.1 → 0.3 (+0.2*); baseline: heldUp 0.3 → 0.6 (+0.2*); baseline: goals 0.8 → 1.7 (+0.8*); baseline: touchFinds 0.3 → 0.1 (-0.2*); baseline: kickMetres 108.4 → 84.3 (-24.1*); baseline: penaltyGoals 0.0 → 0.0 (+0.0*); baseline: grubbers 0.8 → 1.4 (+0.6*); baseline: grubberTurnovers 0.6 → 1.2 (+0.6*); baseline: trySavers 0.1 → 0.2 (+0.1*); baseline: points 8.2 → 14.5 (+6.4*); baseline: elapsedSeconds 367.9 → 384.0 (+16.1*)

## all-out v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.6 ↓ | 6.3 ↓ | 14.9 | 0.1 | 3.7 ↓ | 4.5 ↓ | 5.2 ↓ | 3.1 ↓ | 0.3 | 6.6 | 0.5 | 0.5 | 40.0 | 4.9 | 2.2 | 0.4 | 0.2 | 0.0 | 0.0 | 1.6 | 0.1 | 0.2 | 0.1 | 0.8 | 66.3 | 0.4 | 0.0 | 0.6 | 0.0 | 0.1 | 0.1 | -0.0 | 0.5 | 0.0 | 72.6 ✓ | 1.040 | 0.170 ↓ | 0.050 ✓ | 0.000 ✓ | 0.820 | 0.2 | 0.3 | 2.8 | 0.4 | 2.8 | 0.4 | 15.9 | 50.1 | 387.5 | 48% (8% drawn) | 47.5% (7.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.33 | 56 | 8 | 1.1 | 8.3 | 8.3 | — | 3.30 | 2.97 | 16 | 0 | 9 | 13 | 29 | 34 | 52 | 24 | 24 | 26 | 5.4 | 0.50 | 33.1 | 8.0 | 2.5 |

_Tries 3.1 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/13 | 0.0% | — | 4.7 (13) | — | 1/13 |
| baseline | 20m | 30/54 | 55.6% | 10.0 (30) | 11.5 (24) | 1/30 | 7/24 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 361 | 3 | 3/100 (3.0%) | 1 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tries 2.1 → 3.1 (+1.0*); baseline: bonusTries 0.1 → 0.3 (+0.2*); baseline: goals 1.2 → 1.6 (+0.4*); baseline: touchFinds 0.4 → 0.2 (-0.3*); baseline: deadBalls 0.6 → 0.8 (+0.2*); baseline: kickMetres 88.0 → 66.3 (-21.7*); baseline: binSwing 0.6 → -0.0 (-0.6*); baseline: grubbers 0.6 → 1.0 (+0.5*); baseline: grubberRepeats 0.0 → 0.1 (+0.1*); baseline: grubberTurnovers 0.5 → 0.8 (+0.3*); baseline: coverMisses 0.2 → 0.3 (+0.1*); baseline: points 10.9 → 15.9 (+5.0*); baseline: elapsedSeconds 376.6 → 387.5 (+10.9*)

## rush v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.8 ↓ | 5.4 ↓ | 20.2 | 0.1 | 3.4 ↓ | 4.5 ↓ | 5.4 ↓ | 3.1 ↓ | 0.2 | 8.8 | 0.7 | 0.5 | 36.0 | 4.8 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.7 | 0.1 | 0.2 | 0.1 | 0.8 | 73.7 | 0.8 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.1 | 73.0 ✓ | 1.040 | 0.170 ↓ | 0.010 ↓ | 0.000 ✓ | 0.860 | 0.2 | 0.3 | 2.9 | 0.5 | 2.9 | 0.5 | 16.4 | 48.2 | 393.2 | 46% (5% drawn) | 51.5% (4.0% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.39 | 61 | 16 | 1.1 | 7.4 | 7.4 | — | 2.76 | 2.68 | 17 | 0 | 5 | 10 | 26 | 41 | 53 | 24 | 23 | 27 | 5.2 | 0.68 | 32.9 | 3.9 | 1.2 |

_Tries 3.1 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/19 | 5.3% | 10.4 (1) | 8.5 (18) | 0/1 | 5/18 |
| baseline | 20m | 35/64 | 54.7% | 11.2 (35) | 9.6 (29) | 1/35 | 6/29 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 435 | 6 | 6/100 (6.0%) | 5 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 6.2 → 5.4 (-0.8*); baseline: tries 2.1 → 3.1 (+1.0*); baseline: goals 1.2 → 1.7 (+0.5*); baseline: touchFinds 0.5 → 0.2 (-0.3*); baseline: kickMetres 105.1 → 73.7 (-31.4*); baseline: grubbers 0.7 → 1.0 (+0.4*); baseline: grubberTries 0.1 → 0.2 (+0.1*); baseline: grubberTurnovers 0.6 → 0.9 (+0.3*); baseline: trySavers 0.1 → 0.2 (+0.1*); baseline: points 11.3 → 16.4 (+5.1*); baseline: elapsedSeconds 380.2 → 393.2 (+13.0*)

## compressed v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 5.8 ↓ | 14.5 | 0.1 | 2.8 ↓ | 4.5 ↓ | 5.2 ↓ | 2.9 ↓ | 0.2 | 6.4 | 0.4 | 0.5 | 34.0 | 4.9 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.7 | 0.1 | 0.1 | 0.1 | 0.9 | 69.8 | 0.5 | 0.0 | 0.6 | 0.0 | 0.0 | 0.1 | 0.1 | 0.4 | 0.1 | 73.2 ✓ | 1.000 | 0.180 ↓ | 0.020 ↓ | 0.000 ✓ | 0.800 | 0.2 | 0.2 | 2.7 | 0.4 | 2.8 | 0.4 | 15.5 | 49.9 | 386.7 | 47% (13% drawn) | 49.0% (11.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.25 | 67 | 10 | 0.9 | 8.0 | 8.0 | — | 3.02 | 2.78 | 16 | 0 | 3 | 11 | 31 | 38 | 54 | 24 | 22 | 26 | 5.2 | 0.63 | 33.0 | 5.0 | 1.1 |

_Tries 2.9 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/14 | 0.0% | — | 9.1 (14) | — | 5/14 |
| baseline | 20m | 38/65 | 58.5% | 11.0 (38) | 10.4 (27) | 1/38 | 7/27 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 384 | 1 | 1/100 (1.0%) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: kicks 6.1 → 5.2 (-0.9*); baseline: tries 2.0 → 2.9 (+0.9*); baseline: goals 1.1 → 1.7 (+0.6*); baseline: touchFinds 0.4 → 0.1 (-0.3*); baseline: fortyTwenties 0.2 → 0.1 (-0.1*); baseline: deadBalls 0.6 → 0.9 (+0.2*); baseline: kickMetres 105.2 → 69.8 (-35.4*); baseline: points 10.5 → 15.5 (+5.0*); baseline: elapsedSeconds 373.7 → 386.7 (+12.9*)

## 70 v 50

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.9 ↓ | 6.2 ↓ | 14.7 | 0.7 | 2.4 ↓ | 4.5 ↓ | 5.4 ↓ | 3.3 ↓ | 0.4 | 6.0 | 0.3 | 0.3 | 30.0 | 4.8 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 1.9 | 0.0 | 0.1 | 0.1 | 1.1 | 72.8 | 0.5 | 0.0 | 0.3 | 0.0 | 0.1 | 0.0 | 0.5 | 0.4 | 0.1 | 72.9 ✓ | 1.100 | 0.150 ↓ | 0.000 ↓ | 0.000 ✓ | 0.950 | 0.1 | 0.4 | 3.0 | 0.6 | 3.0 | 0.5 | 17.3 | 52.7 | 393.6 | 75% (10% drawn) | 0.70 | 97%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.35 | 55 | 10 | 1.6 | 8.5 | 8.5 | — | 3.50 | 2.70 | 12 | 0 | 5 | 9 | 23 | 51 | 54 | 28 | 18 | 26 | 5.3 | 0.35 | 32.2 | 10.7 | 0.3 |

_Tries 3.3 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/3 | 0.0% | — | 11.4 (3) | — | 3/3 |
| baseline | 20m | 4/14 | 28.6% | 10.6 (4) | 7.5 (10) | 0/4 | 2/10 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 71 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tries 2.2 → 3.3 (+1.0*); baseline: goals 1.1 → 1.9 (+0.8*); baseline: touchFinds 0.8 → 0.1 (-0.7*); baseline: fortyTwenties 0.3 → 0.1 (-0.3*); baseline: deadBalls 0.6 → 1.1 (+0.5*); baseline: sixAgains 1.0 → 0.3 (-0.7*); baseline: grubbers 0.5 → 1.1 (+0.7*); baseline: grubberTurnovers 0.3 → 0.9 (+0.6*); baseline: points 11.4 → 17.3 (+5.9*)

## fliers v stayers

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.1 ↓ | 8.3 ↓ | 15.3 | 0.0 | 2.4 ↓ | 4.5 ↓ | 5.6 ↓ | 4.5 ✓ | 0.5 | 5.5 | 0.8 | 0.7 | 50.0 | 4.5 | 2.4 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.1 | 0.1 | 0.8 | 76.1 | 0.6 | 0.0 | 0.6 | 0.1 | 0.1 | 0.1 | 0.9 | 0.3 | 0.1 | 75.1 ✓ | 1.000 | 0.150 ↓ | 0.000 ↓ | 0.000 ✓ | 0.850 | 0.3 | 0.4 | 3.0 | 0.3 | 3.0 | 0.3 | 23.3 | 49.4 | 410.1 | 50% | 0.68 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 40 | 15 | 1.8 | 7.0 | 7.0 | — | 4.10 | 4.15 | 15 | 0 | 1 | 20 | 24 | 40 | 61 | 23 | 17 | 26 | 5.1 | 0.65 | 33.6 | 3.4 | 4.3 |

_Tries 4.5 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/1 | 0.0% | — | 5.2 (1) | — | 0/1 |
| baseline | 20m | 8/11 | 72.7% | 9.9 (8) | 9.4 (3) | 0/8 | 1/3 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 80 | 1 | 1/20 (5.0%) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tries 3.0 → 4.5 (+1.5*); baseline: points 15.7 → 23.3 (+7.6*); baseline: elapsedSeconds 388.6 → 410.1 (+21.5*)

## last 6 min on late legs

_6-minute stretch, counts scaled to 5._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.7 ↓ | 5.0 ↓ | 15.9 | 1.8 | 2.5 ↓ | 5.1 ↓ | 5.4 ↓ | 3.3 ↓ | 0.5 | 5.0 | 0.4 | 0.5 | 40.0 | 5.0 | 2.0 | 0.3 | 0.2 | 0.1 | 13.9 | 2.1 | 0.1 | 0.2 | 0.1 | 1.2 | 78.4 | 0.5 | 0.0 | 0.3 | 0.0 | 0.0 | 0.2 | 0.3 | 0.6 | 0.1 | 70.3 ✓ | 1.083 | 0.125 ↓ | 0.083 ✓ | 0.000 ✓ | 0.875 | 0.2 | 0.2 | 3.2 | 0.6 | 3.1 | 0.6 | 17.8 | 49.7 | 412.2 | 55% (10% drawn) | 0.68 | 71%/70% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.42 | 60 | 15 | 1.7 | 9.2 | 7.2 | 18.3 | 2.85 | 3.20 | 14 | 0 | 6 | 12 | 27 | 41 | 58 | 25 | 17 | 26 | 5.6 | 0.38 | 32.4 | 4.4 | 1.3 |

_Tries 3.3 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/6 | 33.3% | 12.5 (2) | 3.5 (4) | 1/2 | 0/4 |
| baseline | 20m | 1/22 | 4.5% | 8.8 (1) | 8.4 (21) | 0/1 | 4/21 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 100 | 0 | 0/20 (0.0%) | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tries 1.9 → 3.3 (+1.4*); baseline: heldUp 0.1 → 0.5 (+0.5*); baseline: heldUpMatches 10.0 → 40.0 (+30.0*); baseline: goals 1.2 → 2.1 (+0.9*); baseline: touchFinds 0.6 → 0.2 (-0.5*); baseline: deadBalls 0.3 → 1.2 (+0.8*); baseline: kickMetres 125.8 → 78.4 (-47.4*); baseline: points 10.2 → 17.8 (+7.7*); baseline: elapsedSeconds 385.9 → 412.2 (+26.3*)

_13 cells in 310 s._
