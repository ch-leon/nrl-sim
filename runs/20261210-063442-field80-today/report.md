# Balance: field80-today

Field 60 default: the code before the change (HEAD cab91da2) on the 80m field, what players have today. Run with NRL_MATCH_PREVIEW_LENGTH=80.

**commit** ? (uncommitted changes) · **branch** ? · **started** 2026-12-10T06:34:42.831Z

1000 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.2 ↓ | 5.5 ↓ | 14.1 | 0.2 | 3.0 ↓ | 4.4 ↓ | 5.8 ↓ | 1.9 ↓ | 0.1 | 6.7 | 0.6 | 0.3 | 28.6 | 4.6 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.1 | 0.1 | 0.5 | 0.2 | 0.6 | 101.7 | 0.4 | 0.0 | 0.6 | 0.0 | 0.1 | 0.1 | 0.3 | 0.4 | 0.1 | 72.4 ✓ | 0.631 | 0.099 ↓ | 0.029 ↓ | 0.000 ✓ | 0.503 | 0.1 | 0.2 | 2.8 | 0.4 | 2.8 | 0.4 | 10.0 | 50.1 | 372.6 | 45% (15% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.23 | 76 | 17 | 0.8 | 8.1 | 8.1 | — | 2.94 | 2.59 | 16 | 0 | 4 | 7 | 32 | 41 | 60 | 22 | 18 | 26 | 5.3 | 0.44 | 43.9 | 5.1 | 1.3 |

_Tries 1.9 and last tackles 7.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/72 | 8.3% | 9.5 (6) | 6.6 (66) | 0/6 | 12/66 |
| baseline | 20m | 244/454 | 53.7% | 10.9 (244) | 9.0 (210) | 8/244 | 49/210 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2654 | 11 | 11/1000 (1.1%) | 8 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## 70 v 50

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.4 ↓ | 5.9 ↓ | 14.8 | 0.4 | 2.8 ↓ | 4.4 ↓ | 5.7 ↓ | 2.2 ↓ | 0.2 | 6.5 | 0.5 | 0.4 | 30.3 | 4.6 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.3 | 0.1 | 0.5 | 0.2 | 0.5 | 97.1 | 0.5 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.1 | 72.4 ✓ | 0.674 | 0.098 ↓ | 0.022 ↓ | 0.000 ✓ | 0.554 | 0.1 | 0.2 | 2.9 | 0.4 | 2.9 | 0.4 | 11.7 | 51.6 | 378.5 | 62% (12% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.25 | 70 | 13 | 0.7 | 7.9 | 7.9 | — | 3.10 | 2.78 | 14 | 0 | 4 | 14 | 29 | 39 | 60 | 22 | 18 | 26 | 5.3 | 0.42 | 43.5 | 5.0 | 1.5 |

_Tries 2.2 and last tackles 7.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/71 | 4.2% | 11.3 (3) | 6.6 (68) | 1/3 | 14/68 |
| baseline | 20m | 225/424 | 53.1% | 10.2 (225) | 9.4 (199) | 5/225 | 53/199 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2753 | 7 | 7/1000 (0.7%) | 6 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## player v rival

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | points | possession | elapsedSeconds | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.8 ↓ | 3.3 ↓ | 22.2 | 1.4 | 4.0 ↓ | 5.8 ↓ | 5.2 ↓ | 1.8 ↓ | 0.2 | 10.6 | 0.4 | 0.3 | 27.6 | 4.8 | 2.0 | 0.2 | 0.1 | 0.0 | 0.1 | 1.1 | 0.1 | 0.5 | 0.2 | 0.6 | 102.7 | 0.8 | 0.0 | 0.5 | 0.0 | 0.1 | 0.3 | 0.3 | 0.6 | 0.1 | 65.0 ↓ | 0.594 | 0.063 ↓ | 0.017 ↓ | 0.000 ✓ | 0.514 | 0.1 | 0.1 | 4.2 | 0.4 | 4.0 | 0.6 | 10.1 | 50.9 | 384.1 | 49% (14% drawn) | 0.62 | 94%/94% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.23 | 77 | 15 | 0.7 | 8.0 | 8.0 | — | 1.75 | 1.52 | 11 | 0 | 7 | 17 | 29 | 35 | 55 | 26 | 19 | 26 | 5.4 | 0.38 | 43.3 | 6.4 | 3.0 |

_Tries 1.8 and last tackles 7.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 23/136 | 16.9% | 10.3 (23) | 7.3 (113) | 0/23 | 17/113 |
| baseline | 20m | 194/458 | 42.4% | 10.6 (194) | 8.4 (264) | 6/194 | 56/264 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 3127 | 11 | 11/1000 (1.1%) | 5 | 0 | 1 | 4 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

_3 cells in 3068 s._
