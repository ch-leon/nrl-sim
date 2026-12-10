# Balance: ball-watching-confirm

#1203: at lapse.chance 0.35, does ball-watching leave a 20-point gap (70 v 50), an even match and the Normal player's win rate where they were? 600 seeds, both ways round, so the win shares are over 1200 matches a row.

**commit** fd0bc61e · **branch** claude/exciting-ardinghelli-b029af · **started** 2026-12-10T05:50:59.018Z

600 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.3 ↓ | 5.8 ↓ | 14.2 | 0.2 | 2.8 ↓ | 4.1 ↓ | 4.9 ↓ | 1.9 ↓ | 0.2 | 10.2 | 6.8 | 0.6 | 0.4 | 30.2 | 4.9 | 2.2 | 0.4 | 0.1 | 0.0 | 0.1 | 1.1 | 0.1 | 0.5 | 0.2 | 0.6 | 101.3 | 0.4 | 0.0 | 0.6 | 0.0 | 0.1 | 0.1 | 0.2 | 0.4 | 0.1 | 71.1 ✓ | 0.718 | 0.135 ↓ | 0.023 ↓ | 0.000 ✓ | 0.560 | 0.1 | 0.2 | 2.8 | 0.4 | 2.8 | 0.4 | 50.3 | 373.4 | 0.0 | 0.0 | 0.0 | 0.0 | 44% (13% drawn) | 43.4% (13.2% drawn) | 0.69 | 95%/95% |
| on 0.2 | 49.2 ↓ (-0.1) | 5.9 ↓ (+0.1) | 14.2 (-0.0) | 0.2 (-0.0) | 2.8 ↓ (+0.0) | 4.2 ↓ (+0.0) | 4.9 ↓ (+0.0) | 2.0 ↓ (+0.0) | 0.1 (-0.0) | 10.4 (+0.2) | 6.7 (-0.0) | 0.6 (-0.0) | 0.4 (+0.0) | 29.5 (-0.7) | 4.7 (-0.1) | 2.1 (-0.0) | 0.4 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.1 (+0.1) | 0.1 (+0.0) | 0.5 (-0.0) | 0.2 (-0.0) | 0.6 (-0.0) | 103.2 (+1.9) | 0.4 (+0.0) | 0.0 (+0.0) | 0.6 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.4 (-0.0) | 0.1 (+0.0) | 71.1 ✓ (-0.0) | 0.715 (-0.0) | 0.107 ↓ (-0.0) | 0.025 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.583 (+0.0) | 0.1 (-0.0) | 0.2 (+0.0) | 2.8 (+0.0) | 0.4 (+0.0) | 2.8 (+0.0) | 0.4 (+0.0) | 50.3 (+0.0) | 373.8 (+0.4) | 1.0 (+1.0*) | 0.2 (+0.2*) | 0.1 (+0.1*) | 0.0 (+0.0*) | 42% (13% drawn) | 43.5% (13.0% drawn) | 0.69 | 95%/95% |
| on 0.35 | 49.1 ↓ (-0.2) | 5.9 ↓ (+0.1) | 14.1 (-0.0) | 0.2 (-0.0) | 2.8 ↓ (-0.0) | 4.2 ↓ (+0.1) | 5.0 ↓ (+0.1) | 2.0 ↓ (+0.0) | 0.1 (-0.0) | 10.4 (+0.3) | 6.7 (-0.1) | 0.6 (-0.0) | 0.4 (-0.0) | 29.2 (-1.0) | 4.7 (-0.2) | 2.1 (-0.0) | 0.4 (-0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.1 (+0.1) | 0.1 (+0.0) | 0.5 (-0.0) | 0.2 (-0.0) | 0.6 (-0.0) | 103.3 (+2.0) | 0.5 (+0.1) | 0.0 (+0.0) | 0.6 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 0.2 (+0.0) | 0.2 (+0.1) | 0.4 (+0.0) | 0.1 (+0.0) | 70.9 ✓ (-0.2) | 0.708 (-0.0) | 0.110 ↓ (-0.0) | 0.030 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.568 (+0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 2.8 (+0.1) | 0.4 (-0.0) | 2.9 (+0.1) | 0.4 (-0.0) | 50.5 (+0.2) | 374.5 (+1.1) | 1.7 (+1.7*) | 0.4 (+0.4*) | 0.2 (+0.2*) | 0.0 (+0.0*) | 45% (14% drawn) | 43.1% (13.8% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.22 | 77 | 16 | 0.8 | 7.8 | 7.8 | — | 3.02 | 2.78 | 16 | 0 | 5 | 8 | 33 | 38 | 60 | 23 | 18 | 26 | 5.3 | 0.31 | 44.1 | 5.5 | 1.5 |
| on 0.2 | 0.22 (-0.0) | 76 (-1.8) | 13 (-2.2) | 0.7 (-0.1) | 7.8 (-0.0) | 7.8 (-0.0) | — | 3.15 (+0.1) | 2.72 (-0.1) | 13 (-2.3) | 0 (+0.0) | 5 (+0.1) | 8 (-0.4) | 32 (-0.4) | 41 (+2.9) | 60 (+0.6) | 22 (-0.2) | 17 (-0.5) | 27 (+0.2) | 5.3 (-0.0) | 0.33 (+0.0) | 44.1 (-0.1) | 5.4 (-0.1) | 1.5 (+0.1) |
| on 0.35 | 0.25 (+0.0) | 76 (-1.7) | 15 (-0.2) | 0.8 (+0.0) | 7.9 (+0.1) | 7.9 (+0.1) | — | 3.13 (+0.1) | 2.75 (-0.0) | 13 (-2.9) | 0 (+0.0) | 5 (-0.4) | 7 (-1.0) | 34 (+1.2) | 41 (+3.2) | 61 (+1.6) | 22 (-0.6) | 17 (-1.0) | 26 (+0.0) | 5.3 (+0.0) | 0.30 (-0.0) | 44.1 (-0.1) | 6.0 (+0.5) | 1.7 (+0.2) |

_Tries 1.9 and last tackles 7.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/45 | 4.4% | 10.3 (2) | 5.7 (43) | 0/2 | 6/43 |
| baseline | 20m | 144/262 | 55.0% | 10.3 (144) | 8.6 (118) | 3/144 | 22/118 |
| on 0.2 | penalty | 0/44 | 0.0% | — | 6.5 (44) | — | 5/44 |
| on 0.2 | 20m | 142/258 | 55.0% | 10.3 (142) | 10.1 (116) | 4/142 | 32/116 |
| on 0.35 | penalty | 0/45 | 0.0% | — | 6.6 (45) | — | 4/45 |
| on 0.35 | 20m | 137/252 | 54.4% | 10.3 (137) | 9.7 (115) | 1/137 | 31/115 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1581 | 3 | 3/600 (0.5%) | 2 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| on 0.2 | 1580 | 1 | 1/600 (0.2%) | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| on 0.35 | 1589 | 1 | 1/600 (0.2%) | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## 70 v 50

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 6.1 ↓ | 14.6 | 0.4 | 2.8 ↓ | 4.1 ↓ | 4.7 ↓ | 2.2 ↓ | 0.2 | 11.5 | 6.7 | 0.5 | 0.3 | 28.8 | 4.8 | 2.2 | 0.4 | 0.1 | 0.0 | 0.1 | 1.2 | 0.1 | 0.4 | 0.2 | 0.6 | 98.2 | 0.5 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.3 | 0.4 | 0.1 | 71.2 ✓ | 0.728 | 0.147 ↓ | 0.030 ↓ | 0.000 ✓ | 0.552 | 0.1 | 0.2 | 2.7 | 0.4 | 2.7 | 0.4 | 51.9 | 376.9 | 0.0 | 0.0 | 0.0 | 0.0 | 64% (13% drawn) | 63.2% (14.7% drawn) | 0.69 | 95%/95% |
| on 0.2 | 49.1 ↓ (+0.2) | 6.0 ↓ (-0.1) | 14.9 (+0.3) | 0.5 (+0.0) | 2.7 ↓ (-0.0) | 4.1 ↓ (-0.1) | 4.8 ↓ (+0.1) | 2.2 ↓ (+0.0) | 0.2 (-0.0) | 11.5 (+0.0) | 6.7 (-0.0) | 0.5 (+0.0) | 0.3 (-0.0) | 28.3 (-0.5) | 4.7 (-0.0) | 2.1 (-0.1) | 0.4 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.2 (-0.0) | 0.1 (-0.0) | 0.4 (+0.0) | 0.2 (-0.0) | 0.6 (-0.0) | 100.8 (+2.6) | 0.5 (-0.1) | 0.0 (+0.0) | 0.6 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.4 (+0.1) | 0.4 (+0.0) | 0.1 (-0.0) | 71.5 ✓ (+0.3) | 0.740 (+0.0) | 0.148 ↓ (+0.0) | 0.035 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.557 (+0.0) | 0.2 (+0.0) | 0.2 (-0.1) | 2.7 (-0.0) | 0.4 (-0.0) | 2.7 (-0.0) | 0.4 (-0.0) | 51.8 (-0.1) | 376.3 (-0.6) | 1.0 (+1.0*) | 0.3 (+0.3*) | 0.1 (+0.1*) | 0.0 (+0.0*) | 63% (14% drawn) | 61.8% (13.8% drawn) | 0.69 | 95%/95% |
| on 0.35 | 49.0 ↓ (+0.0) | 6.1 ↓ (-0.0) | 14.9 (+0.3) | 0.5 (+0.0) | 2.6 ↓ (-0.1) | 4.1 ↓ (-0.1) | 4.9 ↓ (+0.2) | 2.2 ↓ (+0.0) | 0.2 (+0.0) | 11.7 (+0.3) | 6.6 (-0.1) | 0.5 (+0.0) | 0.3 (+0.0) | 28.7 (-0.2) | 4.7 (-0.0) | 2.1 (-0.1) | 0.4 (-0.1) | 0.1 (-0.0*) | 0.0 (+0.0) | 0.1 (+0.0) | 1.3 (+0.0) | 0.1 (-0.0) | 0.5 (+0.1) | 0.2 (+0.0) | 0.5 (-0.0) | 102.1 (+3.9) | 0.5 (-0.1) | 0.0 (+0.0) | 0.6 (+0.1) | 0.0 (-0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.3 (+0.0) | 0.4 (+0.0) | 0.1 (+0.0) | 71.5 ✓ (+0.4) | 0.730 (+0.0) | 0.152 ↓ (+0.0) | 0.030 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.548 (-0.0) | 0.2 (+0.0) | 0.2 (-0.0) | 2.6 (-0.1) | 0.4 (+0.0) | 2.7 (-0.0) | 0.4 (-0.0) | 51.8 (-0.1) | 377.0 (+0.1) | 1.8 (+1.8*) | 0.5 (+0.5*) | 0.2 (+0.2*) | 0.0 (+0.0*) | 64% (13% drawn) | 61.4% (13.6% drawn) | 0.69 | 95%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.21 | 71 | 14 | 0.7 | 7.8 | 7.8 | — | 3.17 | 2.96 | 12 | 0 | 4 | 13 | 29 | 41 | 59 | 23 | 18 | 26 | 5.3 | 0.29 | 43.9 | 4.9 | 1.6 |
| on 0.2 | 0.21 (-0.0) | 71 (+0.2) | 14 (-1.0) | 0.7 (+0.0) | 7.9 (+0.0) | 7.9 (+0.0) | — | 3.17 (+0.0) | 2.85 (-0.1) | 13 (+1.0) | 0 (+0.0) | 4 (-0.1) | 14 (+0.0) | 30 (+0.5) | 39 (-1.4) | 59 (+0.0) | 23 (-0.1) | 18 (+0.1) | 26 (-0.5) | 5.3 (+0.0) | 0.30 (+0.0) | 44.1 (+0.2) | 5.2 (+0.2) | 1.5 (-0.1) |
| on 0.35 | 0.20 (-0.0) | 69 (-1.3) | 14 (-0.5) | 0.7 (+0.0) | 7.8 (+0.0) | 7.8 (+0.0) | — | 3.24 (+0.1) | 2.87 (-0.1) | 14 (+1.7) | 0 (+0.0) | 4 (-0.2) | 13 (-0.7) | 30 (+1.0) | 39 (-1.8) | 60 (+1.5) | 22 (-0.7) | 18 (-0.8) | 27 (+0.1) | 5.3 (+0.0) | 0.29 (-0.0) | 44.1 (+0.2) | 5.4 (+0.5) | 1.6 (-0.0) |

_Tries 2.2 and last tackles 7.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/60 | 5.0% | 10.1 (3) | 7.1 (57) | 0/3 | 14/57 |
| baseline | 20m | 134/262 | 51.1% | 11.5 (134) | 8.9 (128) | 7/134 | 31/128 |
| on 0.2 | penalty | 1/58 | 1.7% | 10.1 (1) | 6.6 (57) | 0/1 | 8/57 |
| on 0.2 | 20m | 132/263 | 50.2% | 11.3 (132) | 8.7 (131) | 4/132 | 25/131 |
| on 0.35 | penalty | 0/59 | 0.0% | — | 6.3 (59) | — | 7/59 |
| on 0.35 | 20m | 124/247 | 50.2% | 11.0 (124) | 9.8 (123) | 3/124 | 24/123 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1537 | 2 | 2/600 (0.3%) | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| on 0.2 | 1573 | 2 | 2/600 (0.3%) | 1 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |
| on 0.35 | 1568 | 2 | 2/600 (0.3%) | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## Normal: player v rival

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 51.2 ↓ | 3.3 ↓ | 22.3 | 1.3 | 3.7 ↓ | 5.7 ↓ | 4.5 ↓ | 1.8 ↓ | 0.2 | 10.0 | 10.5 | 0.5 | 0.3 | 29.3 | 4.9 | 2.0 | 0.2 | 0.1 | 0.0 | 0.1 | 1.1 | 0.1 | 0.5 | 0.2 | 0.6 | 100.9 | 0.8 | 0.0 | 0.4 | 0.1 | 0.1 | 0.2 | 0.3 | 0.6 | 0.1 | 63.6 ↓ | 0.642 | 0.068 ↓ | 0.010 ↓ | 0.000 ✓ | 0.563 | 0.1 | 0.1 | 4.1 | 0.4 | 3.9 | 0.5 | 51.0 | 383.4 | 0.0 | 0.0 | 0.0 | 0.0 | 47% (15% drawn) | 47.3% (14.2% drawn) | 0.62 | 94%/94% |
| on 0.2 | 51.2 ↓ (+0.0) | 3.3 ↓ (+0.0) | 22.1 (-0.1) | 1.4 (+0.1) | 3.6 ↓ (-0.1) | 5.8 ↓ (+0.2) | 4.5 ↓ (-0.0) | 1.8 ↓ (-0.0) | 0.2 (+0.0) | 10.0 (-0.0) | 10.5 (+0.0) | 0.5 (+0.0) | 0.3 (+0.0) | 27.7 (-1.7) | 4.9 (+0.0) | 2.0 (+0.0) | 0.3 (+0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.1 (+0.0) | 0.1 (-0.0) | 0.5 (-0.0) | 0.2 (+0.0) | 0.6 (-0.0) | 100.7 (-0.3) | 0.8 (+0.0) | 0.0 (+0.0) | 0.5 (+0.0) | 0.1 (+0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.3 (-0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 62.9 ↓ (-0.7) | 0.613 (-0.0) | 0.073 ↓ (+0.0) | 0.015 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.525 (-0.0) | 0.1 (-0.0) | 0.1 (+0.0) | 4.2 (+0.1) | 0.4 (+0.0) | 4.0 (+0.1) | 0.6 (+0.0) | 50.7 (-0.2) | 384.3 (+0.9) | 2.3 (+2.3*) | 0.5 (+0.5*) | 0.1 (+0.1*) | 0.0 (+0.0*) | 47% (15% drawn) | 45.8% (14.8% drawn) | 0.62 | 94%/94% |
| on 0.35 | 51.0 ↓ (-0.2) | 3.4 ↓ (+0.1) | 22.3 (-0.0) | 1.4 (+0.1) | 3.5 ↓ (-0.2) | 5.7 ↓ (+0.0) | 4.5 ↓ (-0.1) | 1.9 ↓ (+0.1) | 0.2 (+0.0) | 10.4 (+0.3) | 10.6 (+0.1) | 0.5 (+0.0) | 0.3 (-0.0) | 26.0 (-3.3) | 4.8 (-0.1) | 1.9 (-0.1) | 0.2 (-0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.2 (+0.0) | 0.2 (+0.0) | 0.5 (+0.0) | 0.2 (+0.0) | 0.6 (-0.0) | 97.1 (-3.9) | 0.8 (+0.0) | 0.0 (-0.0) | 0.4 (+0.0) | 0.0 (-0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.4 (+0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 63.7 ↓ (+0.1) | 0.645 (+0.0) | 0.077 ↓ (+0.0) | 0.013 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.555 (-0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 4.1 (+0.0) | 0.4 (-0.0) | 3.9 (-0.0) | 0.6 (+0.0) | 51.0 (+0.0) | 385.1 (+1.7) | 4.2 (+4.2*) | 0.9 (+0.9*) | 0.2 (+0.2*) | 0.1 (+0.1*) | 49% (13% drawn) | 47.7% (14.0% drawn) | 0.62 | 94%/93% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.18 | 75 | 16 | 0.7 | 8.1 | 8.1 | — | 1.73 | 1.61 | 11 | 0 | 6 | 19 | 30 | 35 | 56 | 26 | 18 | 26 | 5.4 | 0.27 | 43.5 | 6.2 | 3.0 |
| on 0.2 | 0.19 (+0.0) | 74 (-1.0) | 13 (-2.5) | 0.6 (-0.1) | 7.6 (-0.5*) | 7.6 (-0.5*) | — | 1.72 (-0.0) | 1.62 (+0.0) | 11 (-0.0) | 0 (+0.0) | 7 (+1.2) | 18 (-1.0) | 29 (-1.1) | 36 (+0.9) | 57 (+0.7) | 26 (-0.1) | 17 (-0.7) | 26 (+0.4) | 5.4 (-0.0) | 0.24 (-0.0) | 43.6 (+0.1) | 6.3 (+0.1) | 2.8 (-0.2) |
| on 0.35 | 0.22 (+0.0) | 75 (-0.5) | 17 (+1.2) | 0.7 (+0.1) | 7.8 (-0.2) | 7.8 (-0.2) | — | 1.81 (+0.1) | 1.58 (-0.0) | 11 (+0.1) | 0 (+0.0) | 8 (+2.1*) | 19 (-0.1) | 28 (-1.7) | 34 (-0.4) | 56 (-0.0) | 27 (+0.5) | 17 (-0.4) | 26 (+0.1) | 5.4 (+0.0) | 0.25 (-0.0) | 43.5 (-0.0) | 6.7 (+0.5) | 2.7 (-0.3) |

_Tries 1.8 and last tackles 7.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/79 | 11.4% | 9.7 (9) | 6.1 (70) | 0/9 | 8/70 |
| baseline | 20m | 128/301 | 42.5% | 11.1 (128) | 8.9 (173) | 6/128 | 37/173 |
| on 0.2 | penalty | 10/73 | 13.7% | 10.1 (10) | 5.4 (63) | 0/10 | 8/63 |
| on 0.2 | 20m | 119/288 | 41.3% | 11.8 (119) | 9.7 (169) | 7/119 | 49/169 |
| on 0.35 | penalty | 8/72 | 11.1% | 10.6 (8) | 5.5 (64) | 0/8 | 8/64 |
| on 0.35 | 20m | 135/282 | 47.9% | 10.4 (135) | 9.7 (147) | 2/135 | 32/147 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1855 | 2 | 2/600 (0.3%) | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| on 0.2 | 1806 | 3 | 3/600 (0.5%) | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| on 0.35 | 1838 | 3 | 3/600 (0.5%) | 2 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## Hard: player v rival

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 51.8 ↓ | 2.7 ↓ | 22.1 | 1.6 | 3.5 ↓ | 5.8 ↓ | 4.5 ↓ | 1.7 ↓ | 0.2 | 9.3 | 10.8 | 0.4 | 0.3 | 24.5 | 4.9 | 1.9 | 0.2 | 0.1 | 0.0 | 0.1 | 1.0 | 0.1 | 0.6 | 0.2 | 0.6 | 101.4 | 0.8 | 0.0 | 0.4 | 0.0 | 0.1 | 0.3 | 0.4 | 0.6 | 0.1 | 63.7 ↓ | 0.618 | 0.055 ↓ | 0.022 ↓ | 0.000 ✓ | 0.542 | 0.1 | 0.1 | 4.2 | 0.4 | 4.0 | 0.6 | 50.7 | 382.3 | 0.0 | 0.0 | 0.0 | 0.0 | 46% (16% drawn) | 46.2% (13.5% drawn) | 0.62 | 94%/93% |
| on 0.2 | 51.7 ↓ (-0.2) | 2.9 ↓ (+0.1) | 22.0 (-0.2) | 1.6 (+0.0) | 3.4 ↓ (-0.0) | 5.7 ↓ (-0.0) | 4.5 ↓ (-0.0) | 1.8 ↓ (+0.1) | 0.3 (+0.0) | 9.8 (+0.5) | 10.8 (+0.0) | 0.4 (+0.0) | 0.3 (-0.0) | 25.2 (+0.7) | 4.8 (-0.1) | 2.0 (+0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.1 (+0.0) | 0.2 (+0.0) | 0.6 (-0.1) | 0.2 (-0.0) | 0.6 (+0.0) | 102.3 (+0.8) | 0.7 (-0.1) | 0.0 (+0.0) | 0.5 (+0.0) | 0.0 (-0.0) | 0.1 (-0.0*) | 0.2 (-0.1) | 0.2 (-0.2) | 0.6 (-0.1) | 0.1 (+0.0) | 63.5 ↓ (-0.2) | 0.583 (-0.0) | 0.053 ↓ (-0.0) | 0.013 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.517 (-0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 4.2 (+0.0) | 0.4 (+0.0) | 4.0 (+0.0) | 0.6 (+0.0) | 50.9 (+0.3) | 383.3 (+1.1) | 3.4 (+3.4*) | 0.8 (+0.8*) | 0.2 (+0.2*) | 0.0 (+0.0*) | 48% (16% drawn) | 46.8% (16.3% drawn) | 0.62 | 94%/94% |
| on 0.35 | 51.8 ↓ (-0.1) | 2.9 ↓ (+0.2) | 22.4 (+0.3) | 1.7 (+0.1) | 3.3 ↓ (-0.1) | 5.8 ↓ (-0.0) | 4.4 ↓ (-0.1) | 1.8 ↓ (+0.1) | 0.2 (+0.0) | 9.8 (+0.5) | 10.6 (-0.2) | 0.4 (+0.1) | 0.3 (-0.0) | 24.2 (-0.3) | 4.8 (-0.1) | 1.9 (-0.1) | 0.2 (-0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.1 (+0.0) | 0.2 (+0.0) | 0.6 (-0.1) | 0.2 (-0.0) | 0.5 (-0.0) | 98.8 (-2.6) | 0.8 (+0.0) | 0.0 (+0.0) | 0.4 (+0.0) | 0.0 (-0.0) | 0.1 (-0.0) | 0.2 (-0.0) | 0.4 (-0.0) | 0.6 (-0.0) | 0.1 (+0.0) | 63.5 ↓ (-0.2) | 0.550 (-0.1) | 0.050 ↓ (-0.0) | 0.020 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.480 (-0.1) | 0.0 (-0.0) | 0.1 (+0.0) | 4.2 (+0.1) | 0.4 (+0.0) | 4.0 (+0.1) | 0.6 (-0.0) | 50.9 (+0.3) | 384.7 (+2.4) | 5.9 (+5.9*) | 1.4 (+1.4*) | 0.3 (+0.3*) | 0.1 (+0.1*) | 46% (18% drawn) | 44.5% (16.8% drawn) | 0.62 | 94%/94% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.15 | 78 | 15 | 0.5 | 8.1 | 8.1 | — | 1.49 | 1.25 | 10 | 0 | 6 | 18 | 32 | 34 | 55 | 27 | 18 | 26 | 5.4 | 0.26 | 43.3 | 6.2 | 2.7 |
| on 0.2 | 0.18 (+0.0) | 77 (-1.3) | 17 (+1.8) | 0.6 (+0.1) | 8.1 (-0.0) | 8.1 (-0.0) | — | 1.52 (+0.0) | 1.34 (+0.1) | 9 (-1.1) | 0 (-0.1) | 6 (-0.7) | 17 (-0.9) | 32 (+0.3) | 36 (+2.5) | 56 (+0.6) | 27 (+0.3) | 17 (-0.9) | 26 (+0.1) | 5.4 (-0.0) | 0.25 (-0.0) | 43.3 (+0.0) | 7.2 (+1.0) | 2.6 (-0.1) |
| on 0.35 | 0.21 (+0.1*) | 77 (-1.3) | 16 (+0.2) | 0.8 (+0.3*) | 8.1 (+0.0) | 8.1 (+0.0) | — | 1.55 (+0.1) | 1.36 (+0.1) | 9 (-0.8) | 0 (-0.2) | 5 (-1.0) | 18 (-0.2) | 31 (-0.6) | 37 (+2.8) | 54 (-0.6) | 27 (+0.8) | 18 (-0.2) | 26 (+0.1) | 5.4 (-0.0) | 0.27 (+0.0) | 43.6 (+0.3) | 6.5 (+0.3) | 2.4 (-0.2) |

_Tries 1.7 and last tackles 8.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/80 | 15.0% | 11.1 (12) | 7.1 (68) | 1/12 | 8/68 |
| baseline | 20m | 121/290 | 41.7% | 10.1 (121) | 8.3 (169) | 2/121 | 23/169 |
| on 0.2 | penalty | 3/63 | 4.8% | 11.1 (3) | 6.0 (60) | 0/3 | 7/60 |
| on 0.2 | 20m | 119/298 | 39.9% | 9.8 (119) | 9.4 (179) | 0/119 | 37/179 |
| on 0.35 | penalty | 12/85 | 14.1% | 11.1 (12) | 6.7 (73) | 0/12 | 10/73 |
| on 0.35 | 20m | 117/278 | 42.1% | 10.2 (117) | 8.7 (161) | 1/117 | 27/161 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1820 | 3 | 3/600 (0.5%) | 1 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| on 0.2 | 1783 | 1 | 1/600 (0.2%) | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| on 0.35 | 1840 | 4 | 4/600 (0.7%) | 2 | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

_12 cells in 7067 s._
