# Balance: ball-watching-confirm

#1203: at lapse.chance 0.35, does ball-watching leave a 20-point gap (70 v 50), an even match and the Normal player's win rate where they were? 600 seeds, both ways round, so the win shares are over 1200 matches a row.

**commit** bff68de3 · **branch** claude/exciting-ardinghelli-b029af · **started** 2026-12-10T08:32:30.938Z

600 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.7 ↓ | 5.9 ↓ | 14.2 | 0.2 | 3.0 ↓ | 4.4 ↓ | 5.7 ↓ | 2.0 ↓ | 0.1 | 10.5 | 6.8 | 0.6 | 0.3 | 28.7 | 4.6 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.1 | 0.1 | 0.4 | 0.2 | 0.6 | 99.8 | 0.5 | 0.0 | 0.6 | 0.0 | 0.1 | 0.1 | 0.2 | 0.4 | 0.1 | 72.4 ✓ | 0.700 | 0.123 ↓ | 0.020 ↓ | 0.000 ✓ | 0.557 | 0.1 | 0.2 | 2.8 | 0.4 | 2.9 | 0.4 | 50.2 | 374.7 | 1.7 | 0.4 | 0.2 | 0.0 | 43% (13% drawn) | 43.4% (13.2% drawn) | 0.69 | 95%/95% |
| off | 48.7 ↓ (-0.1) | 5.6 ↓ (-0.2) | 14.1 (-0.1) | 0.2 (+0.0) | 3.0 ↓ (-0.0) | 4.4 ↓ (+0.0) | 5.7 ↓ (-0.0) | 2.0 ↓ (-0.0) | 0.2 (+0.0) | 10.4 (-0.1) | 6.8 (+0.0) | 0.6 (+0.0) | 0.4 (+0.0) | 29.0 (+0.3) | 4.8 (+0.2) | 2.1 (+0.1) | 0.4 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.1 (-0.0) | 0.1 (-0.0) | 0.5 (+0.0) | 0.2 (+0.0) | 0.6 (+0.0) | 98.5 (-1.3) | 0.4 (-0.0) | 0.0 (-0.0) | 0.6 (-0.0) | 0.0 (-0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 0.2 (-0.1) | 0.4 (-0.1) | 0.1 (-0.0) | 72.1 ✓ (-0.4) | 0.700 (+0.0) | 0.125 ↓ (+0.0) | 0.020 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.555 (-0.0) | 0.1 (+0.0) | 0.2 (-0.0) | 2.9 (+0.0) | 0.4 (+0.0) | 2.9 (+0.1) | 0.4 (-0.0) | 50.1 (-0.1) | 374.2 (-0.4) | 0.0 (-1.7*) | 0.0 (-0.4*) | 0.0 (-0.2*) | 0.0 (-0.0*) | 45% (12% drawn) | 43.8% (12.3% drawn) | 0.69 | 95%/95% |
| on 0.2 | 48.6 ↓ (-0.1) | 5.8 ↓ (-0.0) | 14.0 (-0.2) | 0.2 (-0.0) | 3.1 ↓ (+0.0) | 4.3 ↓ (-0.0) | 5.7 ↓ (-0.0) | 2.0 ↓ (-0.0) | 0.2 (+0.0) | 10.5 (-0.0) | 6.8 (+0.0) | 0.6 (+0.0) | 0.4 (+0.0) | 29.5 (+0.8) | 4.7 (+0.0) | 2.1 (-0.0) | 0.4 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.1 (-0.0) | 0.1 (+0.0) | 0.5 (+0.0) | 0.2 (+0.0) | 0.6 (+0.0) | 100.0 (+0.3) | 0.4 (-0.0) | 0.0 (-0.0) | 0.6 (-0.0) | 0.0 (-0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 0.1 (-0.1) | 0.4 (-0.1) | 0.1 (-0.0) | 72.5 ✓ (+0.1) | 0.703 (+0.0) | 0.098 ↓ (-0.0) | 0.018 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.587 (+0.0) | 0.1 (+0.0) | 0.2 (+0.0) | 2.8 (-0.0) | 0.5 (+0.0) | 2.9 (+0.0) | 0.4 (+0.0) | 50.2 (-0.1) | 374.4 (-0.3) | 1.0 (-0.7*) | 0.2 (-0.2*) | 0.1 (-0.1*) | 0.0 (-0.0) | 44% (13% drawn) | 43.6% (12.8% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.25 | 76 | 16 | 0.9 | 7.9 | 7.9 | — | 3.13 | 2.73 | 16 | 0 | 5 | 8 | 32 | 40 | 60 | 22 | 17 | 26 | 5.3 | 0.46 | 43.7 | 5.4 | 1.6 |
| off | 0.21 (-0.0) | 76 (+0.0) | 17 (+1.2) | 0.8 (-0.1) | 7.8 (-0.1) | 7.8 (-0.1) | — | 3.01 (-0.1) | 2.63 (-0.1) | 17 (+0.8) | 0 (+0.0) | 4 (-0.5) | 9 (+0.6) | 32 (+0.2) | 38 (-1.1) | 59 (-1.2) | 23 (+0.5) | 18 (+0.7) | 26 (+0.1) | 5.3 (-0.0) | 0.46 (+0.0) | 43.7 (+0.0) | 4.8 (-0.6) | 1.4 (-0.2) |
| on 0.2 | 0.22 (-0.0) | 75 (-0.8) | 15 (-0.7) | 0.8 (-0.1) | 7.7 (-0.2) | 7.7 (-0.2) | — | 3.13 (+0.0) | 2.69 (-0.0) | 15 (-1.2) | 0 (+0.0) | 5 (+0.6) | 9 (+0.7) | 31 (-1.0) | 40 (+0.8) | 60 (-0.8) | 22 (+0.0) | 18 (+0.7) | 26 (+0.2) | 5.3 (-0.0) | 0.46 (+0.0) | 43.7 (+0.0) | 5.0 (-0.4) | 1.6 (-0.0) |

_Tries 2.0 and last tackles 7.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/48 | 0.0% | — | 6.5 (48) | — | 5/48 |
| baseline | 20m | 148/272 | 54.4% | 10.2 (148) | 9.6 (124) | 3/148 | 35/124 |
| off | penalty | 0/45 | 0.0% | — | 5.6 (45) | — | 6/45 |
| off | 20m | 156/278 | 56.1% | 10.6 (156) | 8.2 (122) | 3/156 | 21/122 |
| on 0.2 | penalty | 0/46 | 0.0% | — | 5.9 (46) | — | 7/46 |
| on 0.2 | 20m | 152/275 | 55.3% | 10.1 (152) | 9.4 (123) | 2/152 | 33/123 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1617 | 3 | 3/600 (0.5%) | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 1 | 0 |
| off | 1620 | 5 | 5/600 (0.8%) | 2 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 |
| on 0.2 | 1592 | 2 | 2/600 (0.3%) | 0 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## 70 v 50

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 5.9 ↓ | 14.7 | 0.5 | 2.9 ↓ | 4.2 ↓ | 5.8 ↓ | 2.3 ↓ | 0.2 | 12.1 | 6.7 | 0.5 | 0.4 | 29.5 | 4.6 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.3 | 0.1 | 0.4 | 0.2 | 0.5 | 99.9 | 0.5 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.1 | 73.2 ✓ | 0.715 | 0.133 ↓ | 0.040 ↓ | 0.000 ✓ | 0.542 | 0.2 | 0.2 | 2.7 | 0.4 | 2.7 | 0.4 | 51.8 | 378.0 | 1.8 | 0.5 | 0.2 | 0.0 | 65% (11% drawn) | 62.0% (12.9% drawn) | 0.69 | 95%/95% |
| off | 48.5 ↓ (+0.0) | 6.0 ↓ (+0.0) | 14.5 (-0.2) | 0.4 (-0.1) | 3.0 ↓ (+0.2) | 4.3 ↓ (+0.1) | 5.6 ↓ (-0.2) | 2.2 ↓ (-0.1) | 0.2 (+0.0) | 11.6 (-0.4) | 6.7 (-0.0) | 0.5 (+0.0) | 0.3 (-0.0) | 27.3 (-2.2) | 4.6 (+0.0) | 2.1 (+0.1) | 0.4 (+0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.3 (-0.1) | 0.1 (+0.0) | 0.4 (-0.1) | 0.1 (-0.0*) | 0.6 (+0.1) | 96.8 (-3.1) | 0.5 (+0.0) | 0.0 (+0.0) | 0.6 (-0.0) | 0.0 (-0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.3 (-0.0) | 0.4 (-0.0) | 0.1 (-0.0) | 72.5 ✓ (-0.6) | 0.750 (+0.0) | 0.143 ↓ (+0.0) | 0.032 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.575 (+0.0) | 0.1 (-0.0) | 0.2 (+0.0) | 2.8 (+0.1) | 0.4 (-0.0) | 2.8 (+0.1) | 0.4 (+0.0) | 51.8 (+0.1) | 377.4 (-0.6) | 0.0 (-1.8*) | 0.0 (-0.5*) | 0.0 (-0.2*) | 0.0 (-0.0*) | 65% (11% drawn) | 64.1% (13.1% drawn) | 0.69 | 95%/95% |
| on 0.2 | 48.6 ↓ (+0.1) | 5.9 ↓ (-0.1) | 14.8 (+0.0) | 0.4 (-0.0) | 2.9 ↓ (+0.0) | 4.3 ↓ (+0.1) | 5.6 ↓ (-0.2) | 2.3 ↓ (-0.0) | 0.2 (+0.0) | 11.9 (-0.1) | 6.7 (+0.1) | 0.5 (+0.0) | 0.3 (-0.0) | 27.8 (-1.7) | 4.6 (-0.0) | 2.1 (-0.0) | 0.4 (+0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.3 (-0.0) | 0.1 (+0.0) | 0.4 (-0.1) | 0.1 (-0.0) | 0.6 (+0.0) | 98.0 (-1.9) | 0.5 (-0.0) | 0.0 (+0.0) | 0.6 (-0.0) | 0.0 (-0.0) | 0.1 (-0.0) | 0.2 (+0.0) | 0.4 (+0.0) | 0.4 (-0.0) | 0.1 (-0.0) | 72.6 ✓ (-0.6) | 0.717 (+0.0) | 0.140 ↓ (+0.0) | 0.037 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.540 (-0.0) | 0.1 (-0.0) | 0.2 (+0.0) | 2.8 (+0.1) | 0.4 (-0.0) | 2.7 (+0.1) | 0.4 (+0.0) | 51.9 (+0.1) | 377.7 (-0.3) | 1.0 (-0.8*) | 0.3 (-0.2*) | 0.1 (-0.1*) | 0.0 (-0.0) | 64% (13% drawn) | 62.6% (13.9% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.24 | 69 | 15 | 0.8 | 7.7 | 7.7 | — | 3.25 | 2.70 | 16 | 0 | 4 | 13 | 30 | 37 | 60 | 22 | 18 | 27 | 5.3 | 0.45 | 43.6 | 5.2 | 1.5 |
| off | 0.24 (-0.0) | 71 (+1.3) | 16 (+0.5) | 0.8 (-0.0) | 7.8 (+0.1) | 7.8 (+0.1) | — | 3.18 (-0.1) | 2.79 (+0.1) | 15 (-1.2) | 0 (+0.0) | 4 (-0.0) | 12 (-0.2) | 28 (-1.5) | 40 (+2.9) | 59 (-1.2) | 23 (+0.6) | 18 (+0.5) | 26 (-0.1) | 5.3 (+0.0) | 0.46 (+0.0) | 43.6 (-0.0) | 4.8 (-0.4) | 1.3 (-0.2) |
| on 0.2 | 0.26 (+0.0) | 71 (+1.5) | 17 (+1.8) | 0.8 (+0.0) | 7.8 (+0.1) | 7.8 (+0.1) | — | 3.17 (-0.1) | 2.69 (-0.0) | 16 (-0.3) | 0 (+0.0) | 4 (-0.2) | 14 (+1.0) | 29 (-0.5) | 37 (+0.1) | 59 (-1.6) | 23 (+1.1) | 18 (+0.5) | 26 (-0.5) | 5.3 (+0.0) | 0.44 (-0.0) | 43.6 (-0.0) | 5.2 (+0.0) | 1.4 (-0.0) |

_Tries 2.3 and last tackles 7.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/64 | 3.1% | 9.8 (2) | 6.7 (62) | 0/2 | 11/62 |
| baseline | 20m | 133/246 | 54.1% | 10.5 (133) | 10.0 (113) | 3/133 | 25/113 |
| off | penalty | 4/58 | 6.9% | 10.1 (4) | 7.9 (54) | 0/4 | 13/54 |
| off | 20m | 143/269 | 53.2% | 11.3 (143) | 8.7 (126) | 7/143 | 32/126 |
| on 0.2 | penalty | 2/63 | 3.2% | 10.1 (2) | 6.9 (61) | 0/2 | 11/61 |
| on 0.2 | 20m | 127/260 | 48.8% | 11.4 (127) | 8.3 (133) | 4/127 | 26/133 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1624 | 3 | 3/600 (0.5%) | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |
| off | 1575 | 3 | 3/600 (0.5%) | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |
| on 0.2 | 1642 | 7 | 7/600 (1.2%) | 3 | 0 | 0 | 1 | 1 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## Normal: player v rival

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.5 ↓ | 3.4 ↓ | 22.2 | 1.4 | 3.8 ↓ | 5.8 ↓ | 5.1 ↓ | 1.9 ↓ | 0.2 | 10.4 | 10.6 | 0.5 | 0.3 | 27.0 | 4.6 | 1.9 | 0.2 | 0.1 | 0.0 | 0.1 | 1.2 | 0.1 | 0.5 | 0.2 | 0.6 | 97.9 | 0.8 | 0.0 | 0.4 | 0.0 | 0.1 | 0.2 | 0.3 | 0.7 | 0.1 | 64.9 ↓ | 0.620 | 0.068 ↓ | 0.013 ↓ | 0.000 ✓ | 0.538 | 0.1 | 0.1 | 4.1 | 0.4 | 3.9 | 0.6 | 51.1 | 385.2 | 4.2 | 0.9 | 0.2 | 0.1 | 50% (13% drawn) | 48.7% (12.9% drawn) | 0.62 | 94%/93% |
| off | 50.7 ↓ (+0.2) | 3.3 ↓ (-0.1) | 22.1 (-0.1) | 1.3 (-0.1) | 3.9 ↓ (+0.1) | 5.8 ↓ (-0.0) | 5.3 ↓ (+0.1) | 1.9 ↓ (-0.0) | 0.2 (+0.0) | 10.3 (-0.1) | 10.3 (-0.3) | 0.5 (+0.0) | 0.4 (+0.0) | 29.7 (+2.7) | 4.8 (+0.2) | 1.9 (+0.1) | 0.2 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.2 (-0.0) | 0.1 (-0.0) | 0.5 (-0.0) | 0.2 (-0.0) | 0.6 (+0.0) | 101.5 (+3.7) | 0.8 (+0.0) | 0.0 (-0.0) | 0.5 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 0.2 (+0.0) | 0.4 (+0.1) | 0.6 (-0.0) | 0.1 (+0.0) | 64.8 ↓ (-0.1) | 0.620 (+0.0) | 0.058 ↓ (-0.0) | 0.005 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.557 (+0.0) | 0.1 (+0.0) | 0.1 (-0.0) | 4.1 (-0.0) | 0.4 (+0.0) | 4.0 (+0.0) | 0.5 (-0.0) | 50.8 (-0.3) | 384.5 (-0.7) | 0.0 (-4.2*) | 0.0 (-0.9*) | 0.0 (-0.2*) | 0.0 (-0.1*) | 48% (13% drawn) | 47.7% (12.7% drawn) | 0.62 | 94%/94% |
| on 0.2 | 50.7 ↓ (+0.2) | 3.4 ↓ (-0.0) | 22.0 (-0.2) | 1.4 (+0.0) | 3.8 ↓ (+0.0) | 6.0 ↓ (+0.1) | 5.2 ↓ (+0.1) | 1.9 ↓ (-0.0) | 0.2 (-0.0) | 10.4 (-0.0) | 10.4 (-0.2) | 0.5 (+0.0) | 0.3 (+0.0) | 26.8 (-0.2) | 4.7 (+0.1) | 1.9 (+0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.2 (+0.0) | 0.1 (-0.0) | 0.4 (-0.0) | 0.2 (-0.0) | 0.6 (+0.0) | 100.9 (+3.0) | 0.9 (+0.1) | 0.0 (-0.0) | 0.5 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.3 (-0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 64.6 ↓ (-0.3) | 0.597 (-0.0) | 0.063 ↓ (-0.0) | 0.015 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.518 (-0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 4.2 (+0.1) | 0.4 (+0.0) | 4.1 (+0.1) | 0.6 (-0.0) | 50.6 (-0.5) | 385.8 (+0.6) | 2.3 (-1.9*) | 0.5 (-0.4*) | 0.1 (-0.1*) | 0.0 (-0.0*) | 46% (14% drawn) | 46.1% (13.6% drawn) | 0.62 | 94%/94% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.20 | 74 | 15 | 0.7 | 7.8 | 7.8 | — | 1.81 | 1.56 | 12 | 0 | 9 | 19 | 27 | 34 | 56 | 27 | 18 | 26 | 5.4 | 0.35 | 43.2 | 6.8 | 2.7 |
| off | 0.19 (-0.0) | 76 (+1.3) | 15 (-0.5) | 0.6 (-0.1) | 7.8 (+0.0) | 7.8 (+0.0) | — | 1.75 (-0.1) | 1.57 (+0.0) | 11 (-1.0) | 0 (+0.0) | 6 (-2.8*) | 19 (-0.1) | 29 (+2.6) | 35 (+1.3) | 56 (-0.1) | 27 (+0.2) | 18 (-0.1) | 26 (-0.1) | 5.4 (+0.0) | 0.37 (+0.0) | 43.3 (+0.2) | 6.5 (-0.2) | 3.0 (+0.4) |
| on 0.2 | 0.22 (+0.0) | 74 (-0.8) | 16 (+0.2) | 0.7 (-0.0) | 7.7 (-0.1) | 7.7 (-0.1) | — | 1.73 (-0.1) | 1.64 (+0.1) | 12 (+0.3) | 0 (+0.0) | 7 (-1.6) | 18 (-0.7) | 28 (+0.8) | 35 (+1.2) | 57 (+0.8) | 26 (-0.3) | 17 (-0.5) | 26 (+0.4) | 5.4 (-0.0) | 0.36 (+0.0) | 43.4 (+0.2) | 6.4 (-0.4) | 3.0 (+0.4) |

_Tries 1.9 and last tackles 7.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/75 | 9.3% | 10.7 (7) | 5.7 (68) | 0/7 | 7/68 |
| baseline | 20m | 142/275 | 51.6% | 10.1 (142) | 9.0 (133) | 2/142 | 28/133 |
| off | penalty | 11/82 | 13.4% | 9.2 (11) | 6.3 (71) | 0/11 | 10/71 |
| off | 20m | 131/301 | 43.5% | 10.8 (131) | 8.4 (170) | 5/131 | 35/170 |
| on 0.2 | penalty | 14/83 | 16.9% | 9.1 (14) | 5.8 (69) | 0/14 | 8/69 |
| on 0.2 | 20m | 135/294 | 45.9% | 11.3 (135) | 9.6 (159) | 8/135 | 44/159 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1864 | 6 | 6/600 (1.0%) | 3 | 0 | 1 | 1 | 1 | 0 | 0 | 0 | 0 |
| off | 1901 | 2 | 2/600 (0.3%) | 1 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| on 0.2 | 1835 | 8 | 8/600 (1.3%) | 3 | 0 | 3 | 1 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## Hard: player v rival

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 51.4 ↓ | 2.9 ↓ | 22.2 | 1.6 | 3.6 ↓ | 5.9 ↓ | 5.1 ↓ | 1.8 ↓ | 0.2 | 10.0 | 10.7 | 0.4 | 0.3 | 24.8 | 4.7 | 1.9 | 0.2 | 0.1 | 0.0 | 0.1 | 1.2 | 0.2 | 0.5 | 0.2 | 0.6 | 99.0 | 0.8 | 0.0 | 0.5 | 0.0 | 0.1 | 0.2 | 0.4 | 0.6 | 0.1 | 64.7 ↓ | 0.555 | 0.060 ↓ | 0.020 ↓ | 0.000 ✓ | 0.475 | 0.0 | 0.1 | 4.3 | 0.4 | 4.1 | 0.5 | 50.9 | 384.4 | 5.9 | 1.4 | 0.3 | 0.1 | 46% (16% drawn) | 44.2% (16.4% drawn) | 0.62 | 94%/94% |
| off | 51.3 ↓ (-0.0) | 2.7 ↓ (-0.2) | 22.1 (-0.1) | 1.6 (-0.0) | 3.7 ↓ (+0.1) | 5.9 ↓ (-0.0) | 5.2 ↓ (+0.2) | 1.7 ↓ (-0.1) | 0.2 (+0.0) | 9.4 (-0.5) | 10.7 (+0.1) | 0.4 (-0.0) | 0.3 (+0.0) | 24.3 (-0.5) | 4.9 (+0.2) | 1.9 (+0.0) | 0.2 (+0.1*) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.1 (-0.1) | 0.1 (-0.0) | 0.6 (+0.1*) | 0.2 (+0.0) | 0.6 (-0.0) | 103.4 (+4.4) | 0.8 (-0.0) | 0.0 (-0.0) | 0.5 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 0.2 (+0.0) | 0.4 (-0.0) | 0.6 (+0.0) | 0.1 (-0.0) | 65.0 ↓ (+0.3) | 0.600 (+0.0) | 0.052 ↓ (-0.0) | 0.018 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.530 (+0.1) | 0.1 (+0.0*) | 0.1 (+0.0) | 4.2 (-0.0) | 0.3 (-0.0) | 4.0 (-0.1) | 0.6 (+0.1) | 50.7 (-0.2) | 382.1 (-2.2) | 0.0 (-5.9*) | 0.0 (-1.4*) | 0.0 (-0.3*) | 0.0 (-0.1*) | 46% (15% drawn) | 45.8% (14.1% drawn) | 0.62 | 94%/93% |
| on 0.2 | 51.3 ↓ (-0.0) | 2.8 ↓ (-0.1) | 22.0 (-0.2) | 1.5 (-0.1) | 3.8 ↓ (+0.2) | 5.8 ↓ (-0.0) | 5.2 ↓ (+0.1) | 1.8 ↓ (+0.0) | 0.2 (+0.0) | 9.9 (-0.1) | 10.8 (+0.1) | 0.4 (-0.0) | 0.3 (-0.0) | 25.2 (+0.3) | 4.8 (+0.1) | 2.0 (+0.1) | 0.2 (+0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.1 (-0.1) | 0.2 (+0.0) | 0.5 (+0.0) | 0.2 (-0.0) | 0.6 (-0.0) | 102.8 (+3.8) | 0.7 (-0.1) | 0.0 (+0.0) | 0.5 (-0.0) | 0.0 (-0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.3 (-0.1) | 0.6 (+0.0) | 0.1 (-0.0) | 64.8 ↓ (+0.0) | 0.567 (+0.0) | 0.053 ↓ (-0.0) | 0.017 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.497 (+0.0) | 0.1 (+0.0*) | 0.1 (+0.0) | 4.2 (-0.1) | 0.4 (+0.0) | 4.0 (-0.1) | 0.6 (+0.1) | 51.0 (+0.0) | 383.3 (-1.0) | 3.4 (-2.5*) | 0.8 (-0.5*) | 0.2 (-0.1*) | 0.0 (-0.0*) | 48% (14% drawn) | 46.1% (15.0% drawn) | 0.62 | 94%/94% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.21 | 78 | 14 | 0.7 | 8.2 | 8.2 | — | 1.56 | 1.34 | 10 | 0 | 6 | 18 | 29 | 37 | 54 | 27 | 18 | 26 | 5.4 | 0.37 | 43.1 | 6.5 | 2.5 |
| off | 0.15 (-0.1*) | 78 (+0.2) | 15 (+1.3) | 0.6 (-0.2) | 8.0 (-0.2) | 8.0 (-0.2) | — | 1.48 (-0.1) | 1.23 (-0.1) | 11 (+0.3) | 0 (+0.2) | 6 (+0.3) | 18 (-0.3) | 31 (+1.5) | 35 (-2.0) | 55 (+1.1) | 26 (-1.3) | 19 (+0.3) | 26 (+0.1) | 5.4 (-0.0) | 0.34 (-0.0) | 43.0 (-0.1) | 6.1 (-0.4) | 2.5 (-0.0) |
| on 0.2 | 0.17 (-0.0) | 76 (-2.2) | 16 (+2.5) | 0.6 (-0.1) | 8.1 (-0.0) | 8.1 (-0.0) | — | 1.50 (-0.1) | 1.32 (-0.0) | 10 (-0.6) | 0 (+0.1) | 6 (+0.7) | 17 (-0.8) | 31 (+1.5) | 35 (-1.1) | 55 (+0.7) | 27 (-0.8) | 18 (+0.1) | 26 (-0.3) | 5.3 (-0.0) | 0.35 (-0.0) | 43.0 (-0.1) | 6.7 (+0.2) | 2.2 (-0.4) |

_Tries 1.8 and last tackles 7.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/88 | 12.5% | 11.5 (11) | 6.9 (77) | 0/11 | 12/77 |
| baseline | 20m | 135/300 | 45.0% | 9.8 (135) | 8.3 (165) | 3/135 | 24/165 |
| off | penalty | 14/80 | 17.5% | 11.9 (14) | 6.7 (66) | 1/14 | 5/66 |
| off | 20m | 121/280 | 43.2% | 10.3 (121) | 8.2 (159) | 3/121 | 22/159 |
| on 0.2 | penalty | 4/70 | 5.7% | 11.1 (4) | 6.3 (66) | 0/4 | 9/66 |
| on 0.2 | 20m | 121/297 | 40.7% | 9.3 (121) | 8.9 (176) | 0/121 | 34/176 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1856 | 5 | 5/600 (0.8%) | 2 | 0 | 0 | 3 | 0 | 0 | 0 | 0 | 0 |
| off | 1833 | 4 | 4/600 (0.7%) | 2 | 0 | 0 | 1 | 1 | 0 | 0 | 0 | 0 |
| on 0.2 | 1835 | 3 | 3/600 (0.5%) | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

_12 cells in 4825 s._
