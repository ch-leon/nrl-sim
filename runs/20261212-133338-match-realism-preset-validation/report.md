# Balance: match realism preset validation

Do the six styles, especially Kick-chase, and the 20-rating advantage hold up on fresh seeds? Default 60 m matches. Swap each tracked matchup and retain a neutral 60 v 60 control. Compare revisions 33 and 34 without overrides.

**commit** 459cac54 · **branch** HEAD · **started** 2026-12-12T13:33:38.821Z

400 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 6.1 ↓ | 14.4 | 0.1 | 3.0 ↓ | 4.3 ↓ | 5.5 ↓ | 3.1 ↓ | 0.3 | 16.2 | 6.6 | 0.5 | 0.5 | 37.3 | 4.8 | 2.2 | 0.4 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.2 | 0.1 | 0.8 | 74.8 | 0.5 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.2 | 0.4 | 0.1 | 73.0 ✓ | 1.100 | 0.205 ✓ | 0.037 ↓ | 0.000 ✓ | 0.858 | 0.2 | 0.3 | 2.8 | 0.4 | 2.8 | 0.4 | 50.5 | 389.1 | 1.7 | 0.4 | 0.1 | 0.1 | 49% (8% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.42 | 63 | 15 | 1.3 | 7.8 | 7.8 | — | 3.47 | 2.64 | 16 | 0 | 4 | 8 | 33 | 40 | 56 | 23 | 20 | 26 | 5.3 | 0.66 | 32.8 | 5.3 | 1.7 |

_Tries 3.1 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/54 | 1.9% | 12.4 (1) | 6.1 (53) | 0/1 | 9/53 |
| baseline | 20m | 137/250 | 54.8% | 10.4 (137) | 8.4 (113) | 4/137 | 21/113 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1562 | 6 | 6/400 (1.5%) | 3 | 0 | 0 | 1 | 0 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## grind v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 51.1 ↓ | 5.4 ↓ | 14.2 | 0.2 | 2.8 ↓ | 4.2 ↓ | 6.0 ↓ | 2.9 ↓ | 0.3 | 15.4 | 7.2 | 0.4 | 0.6 | 43.5 | 5.0 | 2.2 | 0.4 | 0.1 | 0.0 | 0.1 | 1.7 | 0.1 | 0.2 | 0.1 | 0.9 | 86.1 | 0.4 | 0.0 | 0.7 | 0.0 | 0.1 | 0.1 | 0.3 | 0.4 | 0.1 | 75.2 ✓ | 1.325 | 0.230 ✓ | 0.035 ↓ | 0.000 ✓ | 1.060 | 0.1 | 0.2 | 2.8 | 0.3 | 2.7 | 0.4 | 49.9 | 384.8 | 1.6 | 0.4 | 0.1 | 0.1 | 46% (9% drawn) | 47.0% (8.8% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.33 | 62 | 13 | 1.1 | 8.2 | 8.2 | — | 2.92 | 2.44 | 18 | 0 | 4 | 7 | 31 | 40 | 58 | 24 | 18 | 28 | 5.2 | 0.57 | 33.1 | 5.5 | 1.4 |

_Tries 2.9 and last tackles 7.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/45 | 4.4% | 10.7 (2) | 6.6 (43) | 0/2 | 14/43 |
| baseline | 20m | 183/300 | 61.0% | 10.3 (183) | 9.9 (117) | 4/183 | 34/117 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1577 | 12 | 11/400 (2.8%) | 10 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## expansive v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.8 ↓ | 5.5 ↓ | 13.9 | 0.2 | 3.4 ↓ | 4.5 ↓ | 5.2 ↓ | 2.9 ↓ | 0.2 | 15.3 | 7.1 | 0.4 | 0.6 | 42.8 | 5.1 | 2.3 | 0.4 | 0.1 | 0.0 | 0.1 | 1.6 | 0.1 | 0.2 | 0.1 | 0.7 | 71.6 | 0.4 | 0.0 | 0.5 | 0.0 | 0.1 | 0.2 | 0.3 | 0.5 | 0.1 | 73.4 ✓ | 0.943 | 0.158 ↓ | 0.045 ↓ | 0.000 ✓ | 0.740 | 0.2 | 0.2 | 2.9 | 0.4 | 2.9 | 0.5 | 50.1 | 386.8 | 1.7 | 0.4 | 0.2 | 0.0 | 41% (11% drawn) | 42.9% (9.4% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.33 | 63 | 12 | 1.2 | 8.2 | 8.2 | — | 2.98 | 2.56 | 16 | 0 | 6 | 8 | 34 | 37 | 52 | 25 | 23 | 26 | 5.4 | 0.44 | 33.0 | 4.0 | 1.0 |

_Tries 2.9 and last tackles 7.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/40 | 7.5% | 10.2 (3) | 6.0 (37) | 1/3 | 4/37 |
| baseline | 20m | 107/214 | 50.0% | 10.0 (107) | 10.1 (107) | 2/107 | 36/107 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1601 | 9 | 9/400 (2.3%) | 7 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## kick-chase v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 5.5 ↓ | 14.0 | 0.1 | 2.5 ↓ | 4.4 ↓ | 6.0 ↓ | 2.8 ↓ | 0.3 | 15.0 | 6.5 | 0.4 | 0.5 | 35.5 | 4.6 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.7 | 0.1 | 0.1 | 0.1 | 0.9 | 83.9 | 0.4 | 0.0 | 0.5 | 0.0 | 0.1 | 0.2 | 0.4 | 0.4 | 0.1 | 73.1 ✓ | 1.278 | 0.150 ↓ | 0.040 ↓ | 0.000 ✓ | 1.087 | 0.1 | 0.2 | 2.8 | 0.4 | 2.8 | 0.4 | 49.8 | 384.4 | 1.8 | 0.5 | 0.2 | 0.1 | 45% (9% drawn) | 44.8% (9.1% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.42 | 64 | 17 | 1.3 | 7.9 | 7.9 | — | 3.16 | 2.39 | 14 | 0 | 4 | 9 | 33 | 40 | 61 | 23 | 16 | 26 | 5.3 | 0.76 | 33.0 | 4.9 | 1.4 |

_Tries 2.8 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/50 | 4.0% | 11.3 (2) | 6.3 (48) | 0/2 | 8/48 |
| baseline | 20m | 183/280 | 65.4% | 9.8 (183) | 10.9 (97) | 4/183 | 31/97 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1537 | 5 | 5/400 (1.3%) | 4 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## all-out v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.7 ↓ | 6.2 ↓ | 15.5 | 0.2 | 3.9 ↓ | 4.5 ↓ | 5.0 ↓ | 3.0 ↓ | 0.2 | 16.0 | 6.7 | 0.5 | 0.6 | 43.3 | 4.6 | 2.0 | 0.4 | 0.1 | 0.0 | 0.1 | 1.7 | 0.1 | 0.1 | 0.1 | 0.8 | 65.3 | 0.5 | 0.0 | 0.5 | 0.0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.1 | 72.7 ✓ | 0.843 | 0.128 ↓ | 0.020 ↓ | 0.000 ✓ | 0.695 | 0.2 | 0.3 | 3.0 | 0.5 | 3.1 | 0.4 | 50.3 | 389.9 | 1.8 | 0.4 | 0.1 | 0.1 | 46% (9% drawn) | 46.9% (9.1% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.47 | 65 | 19 | 1.5 | 7.9 | 7.9 | — | 3.45 | 2.75 | 14 | 0 | 11 | 7 | 29 | 39 | 51 | 25 | 24 | 25 | 5.3 | 0.48 | 32.8 | 6.6 | 1.2 |

_Tries 3.0 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/60 | 5.0% | 14.5 (3) | 6.9 (57) | 0/3 | 12/57 |
| baseline | 20m | 130/219 | 59.4% | 10.7 (130) | 9.0 (89) | 6/130 | 24/89 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1608 | 6 | 6/400 (1.5%) | 3 | 0 | 0 | 1 | 0 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## rush v slide

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.8 ↓ | 5.2 ↓ | 19.7 | 0.1 | 3.1 ↓ | 4.4 ↓ | 5.5 ↓ | 3.0 ↓ | 0.3 | 16.2 | 8.8 | 0.6 | 0.6 | 41.8 | 4.6 | 2.2 | 0.3 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.2 | 0.1 | 0.8 | 77.4 | 0.7 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.4 | 0.4 | 0.1 | 73.1 ✓ | 1.040 | 0.165 ↓ | 0.030 ↓ | 0.000 ✓ | 0.845 | 0.1 | 0.2 | 2.9 | 0.4 | 2.8 | 0.4 | 50.1 | 391.1 | 1.7 | 0.4 | 0.1 | 0.0 | 50% (8% drawn) | 48.9% (7.5% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.37 | 61 | 14 | 1.3 | 7.8 | 7.8 | — | 2.88 | 2.28 | 17 | 0 | 4 | 10 | 32 | 37 | 56 | 25 | 19 | 26 | 5.2 | 0.60 | 32.7 | 5.8 | 2.1 |

_Tries 3.0 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/78 | 6.4% | 9.1 (5) | 6.2 (73) | 0/5 | 8/73 |
| baseline | 20m | 137/241 | 56.8% | 10.8 (137) | 8.7 (104) | 4/137 | 18/104 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1686 | 8 | 8/400 (2.0%) | 2 | 0 | 3 | 1 | 1 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## compressed v slide

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 5.7 ↓ | 14.4 | 0.2 | 3.0 ↓ | 4.4 ↓ | 5.7 ↓ | 3.0 ↓ | 0.3 | 16.2 | 6.7 | 0.5 | 0.5 | 37.5 | 4.6 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.2 | 0.1 | 0.7 | 76.7 | 0.4 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.4 | 0.4 | 0.1 | 73.6 ✓ | 1.075 | 0.233 ✓ | 0.037 ↓ | 0.000 ✓ | 0.805 | 0.1 | 0.2 | 2.8 | 0.3 | 2.8 | 0.4 | 49.4 | 387.7 | 1.7 | 0.4 | 0.2 | 0.1 | 40% (6% drawn) | 42.5% (7.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.44 | 60 | 17 | 1.4 | 7.7 | 7.7 | — | 3.15 | 2.60 | 18 | 0 | 4 | 9 | 32 | 36 | 59 | 23 | 18 | 26 | 5.2 | 0.63 | 32.8 | 4.5 | 1.1 |

_Tries 3.0 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/42 | 7.1% | 10.2 (3) | 5.4 (39) | 0/3 | 3/39 |
| baseline | 20m | 120/233 | 51.5% | 11.6 (120) | 9.4 (113) | 7/120 | 24/113 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1537 | 8 | 8/400 (2.0%) | 5 | 0 | 1 | 2 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## 70 v 50

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.8 ↓ | 6.0 ↓ | 14.6 | 0.4 | 3.1 ↓ | 4.4 ↓ | 5.7 ↓ | 3.2 ↓ | 0.3 | 17.1 | 6.6 | 0.4 | 0.5 | 40.0 | 4.5 | 2.0 | 0.4 | 0.1 | 0.0 | 0.1 | 1.9 | 0.1 | 0.2 | 0.1 | 0.9 | 80.1 | 0.4 | 0.0 | 0.6 | 0.0 | 0.1 | 0.1 | 0.2 | 0.5 | 0.1 | 73.6 ✓ | 1.105 | 0.172 ↓ | 0.028 ↓ | 0.000 ✓ | 0.905 | 0.2 | 0.2 | 2.8 | 0.3 | 2.8 | 0.4 | 52.7 | 390.9 | 1.9 | 0.5 | 0.2 | 0.1 | 69% (8% drawn) | 66.4% (8.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.38 | 56 | 16 | 1.2 | 7.6 | 7.6 | — | 3.30 | 2.73 | 14 | 0 | 4 | 12 | 30 | 39 | 59 | 22 | 19 | 26 | 5.2 | 0.63 | 32.8 | 7.0 | 1.5 |

_Tries 3.2 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/40 | 0.0% | — | 6.0 (40) | — | 3/40 |
| baseline | 20m | 145/258 | 56.2% | 10.6 (145) | 11.0 (113) | 5/145 | 33/113 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1597 | 8 | 8/400 (2.0%) | 4 | 0 | 1 | 3 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

_8 cells in 8804 s._
