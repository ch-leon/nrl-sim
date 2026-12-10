# Balance: ball-watching-confirm

#1203: at lapse.chance 0.35, does ball-watching leave a 20-point gap (70 v 50), an even match and the Normal player's win rate where they were? 600 seeds, both ways round, so the win shares are over 1200 matches a row.

**commit** 99b4807e · **branch** claude/exciting-ardinghelli-b029af · **started** 2026-12-10T09:19:18.116Z

600 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.4 ↓ | 6.0 ↓ | 14.1 | 0.2 | 3.0 ↓ | 4.4 ↓ | 5.6 ↓ | 3.0 ↓ | 0.2 | 15.9 | 6.7 | 0.4 | 0.5 | 37.5 | 4.6 | 2.0 | 0.4 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.1 | 0.1 | 0.9 | 75.1 | 0.4 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.1 | 0.4 | 0.1 | 73.3 ✓ | 1.170 | 0.205 ✓ | 0.038 ↓ | 0.000 ✓ | 0.927 | 0.1 | 0.2 | 2.8 | 0.4 | 2.8 | 0.4 | 50.0 | 387.6 | 1.7 | 0.4 | 0.1 | 0.0 | 46% (6% drawn) | 47.3% (5.5% drawn) | 0.69 | 96%/96% |
| off | 48.3 ↓ (-0.1) | 6.0 ↓ (+0.0) | 14.3 (+0.2) | 0.2 (+0.0) | 2.9 ↓ (-0.1) | 4.5 ↓ (+0.1) | 5.5 ↓ (-0.0) | 3.0 ↓ (-0.0) | 0.2 (+0.0) | 15.8 (-0.1) | 6.6 (-0.1) | 0.4 (-0.0) | 0.5 (-0.0) | 37.3 (-0.2) | 4.6 (+0.0) | 2.1 (+0.0) | 0.3 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.7 (-0.0) | 0.1 (+0.0) | 0.2 (+0.0) | 0.1 (+0.0) | 0.9 (-0.0) | 75.5 (+0.4) | 0.5 (+0.1) | 0.0 (+0.0) | 0.6 (-0.1) | 0.0 (+0.0) | 0.1 (+0.0) | 0.2 (+0.0) | 0.4 (+0.2*) | 0.5 (+0.0) | 0.1 (+0.0) | 72.7 ✓ (-0.6) | 1.063 (-0.1) | 0.172 ↓ (-0.0) | 0.045 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.847 (-0.1) | 0.1 (+0.0) | 0.2 (+0.0) | 2.9 (+0.1) | 0.4 (+0.0) | 2.9 (+0.0) | 0.5 (+0.1) | 49.8 (-0.3) | 388.2 (+0.6) | 0.0 (-1.7*) | 0.0 (-0.4*) | 0.0 (-0.1*) | 0.0 (-0.0*) | 44% (8% drawn) | 45.8% (8.3% drawn) | 0.69 | 96%/96% |
| on 0.2 | 48.5 ↓ (+0.1) | 6.0 ↓ (+0.0) | 14.2 (+0.1) | 0.2 (+0.0) | 2.9 ↓ (-0.1) | 4.4 ↓ (+0.0) | 5.6 ↓ (+0.0) | 2.9 ↓ (-0.1) | 0.2 (-0.0) | 15.4 (-0.4) | 6.7 (+0.0) | 0.4 (+0.0) | 0.5 (+0.0) | 37.8 (+0.3) | 4.6 (+0.0) | 2.1 (+0.0) | 0.4 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.7 (-0.1) | 0.2 (+0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 0.9 (+0.0) | 74.8 (-0.3) | 0.4 (+0.0) | 0.0 (+0.0) | 0.6 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 0.2 (-0.0) | 0.2 (+0.1) | 0.4 (+0.0) | 0.1 (+0.0) | 73.4 ✓ (+0.1) | 1.157 (-0.0) | 0.187 ↓ (-0.0) | 0.038 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.932 (+0.0) | 0.1 (+0.0) | 0.3 (+0.0) | 2.8 (-0.0) | 0.4 (+0.0) | 2.8 (-0.0) | 0.4 (+0.0) | 49.8 (-0.3) | 386.5 (-1.1) | 1.0 (-0.7*) | 0.3 (-0.1*) | 0.1 (-0.1*) | 0.0 (-0.0*) | 45% (8% drawn) | 45.9% (8.2% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.41 | 61 | 16 | 1.4 | 7.8 | 7.8 | — | 3.24 | 2.77 | 18 | 0 | 4 | 10 | 31 | 38 | 57 | 22 | 21 | 26 | 5.3 | 0.63 | 32.8 | 5.1 | 1.5 |
| off | 0.45 (+0.0) | 63 (+2.2) | 16 (-0.7) | 1.4 (+0.1) | 7.8 (-0.0) | 7.8 (-0.0) | — | 3.29 (+0.1) | 2.74 (-0.0) | 18 (+0.3) | 0 (+0.0) | 4 (+0.1) | 10 (+0.1) | 30 (-0.6) | 39 (+0.1) | 57 (-0.2) | 23 (+0.8) | 20 (-0.6) | 26 (+0.0) | 5.2 (-0.1) | 0.64 (+0.0) | 33.0 (+0.2) | 5.2 (+0.1) | 1.3 (-0.2) |
| on 0.2 | 0.41 (-0.0) | 64 (+3.5) | 17 (+0.5) | 1.3 (-0.0) | 7.9 (+0.1) | 7.9 (+0.1) | — | 3.25 (+0.0) | 2.78 (+0.0) | 19 (+1.2) | 0 (+0.0) | 4 (+0.0) | 9 (-0.1) | 31 (-0.3) | 38 (-0.8) | 56 (-0.4) | 22 (-0.0) | 21 (+0.4) | 26 (-0.1) | 5.3 (-0.0) | 0.61 (-0.0) | 32.9 (+0.1) | 4.9 (-0.2) | 1.5 (-0.0) |

_Tries 3.0 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/61 | 1.6% | 6.6 (1) | 6.5 (60) | 0/1 | 13/60 |
| baseline | 20m | 224/404 | 55.4% | 10.0 (224) | 10.5 (180) | 13/224 | 47/180 |
| off | penalty | 2/82 | 2.4% | 12.2 (2) | 7.4 (80) | 0/2 | 22/80 |
| off | 20m | 213/382 | 55.8% | 10.3 (213) | 11.1 (169) | 7/213 | 52/169 |
| on 0.2 | penalty | 1/65 | 1.5% | 6.6 (1) | 6.5 (64) | 0/1 | 12/64 |
| on 0.2 | 20m | 230/411 | 56.0% | 9.8 (230) | 10.7 (181) | 10/230 | 49/181 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2361 | 12 | 12/600 (2.0%) | 7 | 0 | 2 | 1 | 1 | 0 | 0 | 1 | 0 |
| off | 2384 | 15 | 15/600 (2.5%) | 6 | 0 | 1 | 3 | 3 | 0 | 0 | 2 | 0 |
| on 0.2 | 2318 | 13 | 13/600 (2.2%) | 8 | 0 | 0 | 3 | 0 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## 70 v 50

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.1 ↓ | 6.1 ↓ | 14.5 | 0.4 | 3.1 ↓ | 4.4 ↓ | 5.6 ↓ | 3.2 ↓ | 0.2 | 16.6 | 6.5 | 0.4 | 0.5 | 37.2 | 4.6 | 2.0 | 0.3 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.2 | 0.1 | 0.8 | 75.0 | 0.4 | 0.0 | 0.6 | 0.0 | 0.1 | 0.2 | 0.2 | 0.4 | 0.1 | 73.7 ✓ | 1.078 | 0.210 ✓ | 0.037 ↓ | 0.000 ✓ | 0.832 | 0.2 | 0.2 | 2.8 | 0.4 | 2.9 | 0.4 | 52.1 | 390.3 | 1.8 | 0.5 | 0.2 | 0.0 | 64% (8% drawn) | 64.7% (7.4% drawn) | 0.70 | 96%/96% |
| off | 48.0 ↓ (-0.0) | 6.0 ↓ (-0.0) | 14.6 (+0.0) | 0.4 (+0.0) | 3.1 ↓ (+0.0) | 4.3 ↓ (-0.0) | 5.6 ↓ (+0.0) | 3.1 ↓ (-0.0) | 0.3 (+0.0) | 16.6 (-0.1) | 6.5 (+0.1) | 0.4 (-0.0) | 0.5 (+0.0) | 38.8 (+1.7) | 4.7 (+0.1) | 2.1 (+0.1) | 0.3 (+0.0) | 0.2 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.8 (+0.0) | 0.1 (-0.0) | 0.2 (+0.0) | 0.1 (-0.0) | 0.8 (+0.0) | 76.3 (+1.4) | 0.5 (+0.0) | 0.0 (-0.0) | 0.6 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 0.2 (+0.0) | 0.2 (+0.0) | 0.4 (+0.0) | 0.1 (-0.0) | 73.9 ✓ (+0.2) | 1.087 (+0.0) | 0.202 ✓ (-0.0) | 0.032 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.853 (+0.0) | 0.2 (+0.0) | 0.2 (+0.0) | 2.8 (-0.1) | 0.4 (+0.0) | 2.8 (-0.1) | 0.4 (+0.0) | 52.1 (+0.0) | 389.9 (-0.4) | 0.0 (-1.8*) | 0.0 (-0.5*) | 0.0 (-0.2*) | 0.0 (-0.0*) | 64% (6% drawn) | 62.9% (6.3% drawn) | 0.70 | 96%/96% |
| on 0.2 | 48.1 ↓ (+0.0) | 6.1 ↓ (+0.1) | 14.5 (-0.0) | 0.4 (+0.0) | 3.0 ↓ (-0.0) | 4.3 ↓ (-0.0) | 5.5 ↓ (-0.1) | 3.1 ↓ (-0.0) | 0.3 (+0.0) | 16.6 (-0.0) | 6.5 (-0.0) | 0.4 (-0.0) | 0.5 (+0.0) | 39.7 (+2.5) | 4.7 (+0.2) | 2.0 (+0.0) | 0.4 (+0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 1.8 (+0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 0.8 (+0.0) | 75.1 (+0.1) | 0.5 (+0.0) | 0.0 (+0.0) | 0.6 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 0.2 (+0.0) | 0.3 (+0.1) | 0.4 (-0.0) | 0.1 (-0.0) | 73.5 ✓ (-0.2) | 1.132 (+0.1) | 0.212 ✓ (+0.0) | 0.043 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.877 (+0.0) | 0.2 (-0.0) | 0.3 (+0.0) | 2.8 (-0.0) | 0.4 (-0.0) | 2.8 (-0.1) | 0.4 (+0.0) | 52.1 (-0.0) | 389.8 (-0.6) | 1.0 (-0.8*) | 0.3 (-0.2*) | 0.1 (-0.1*) | 0.0 (-0.0) | 65% (7% drawn) | 63.7% (7.5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.42 | 58 | 15 | 1.2 | 7.9 | 7.9 | — | 3.22 | 2.84 | 17 | 0 | 5 | 11 | 31 | 37 | 57 | 24 | 19 | 26 | 5.2 | 0.61 | 32.8 | 5.4 | 2.1 |
| off | 0.42 (-0.0) | 57 (-1.5) | 12 (-2.5) | 1.3 (+0.1) | 7.9 (-0.0) | 7.9 (-0.0) | — | 3.27 (+0.0) | 2.75 (-0.1) | 16 (-1.0) | 0 (+0.0) | 4 (-0.2) | 10 (-0.1) | 32 (+1.4) | 37 (-0.1) | 57 (-0.6) | 24 (-0.3) | 19 (+0.9) | 26 (-0.2) | 5.2 (+0.0) | 0.65 (+0.0) | 32.9 (+0.1) | 4.8 (-0.6) | 2.2 (+0.1) |
| on 0.2 | 0.43 (+0.0) | 60 (+1.5) | 14 (-1.0) | 1.3 (+0.1) | 7.9 (-0.0) | 7.9 (-0.0) | — | 3.28 (+0.1) | 2.86 (+0.0) | 16 (-1.0) | 0 (+0.0) | 5 (+0.1) | 10 (-0.4) | 32 (+1.3) | 37 (+0.1) | 57 (-0.4) | 24 (-0.4) | 19 (+0.8) | 26 (-0.2) | 5.2 (+0.0) | 0.65 (+0.0) | 32.8 (-0.1) | 5.2 (-0.2) | 2.2 (+0.1) |

_Tries 3.2 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/84 | 3.6% | 7.3 (3) | 7.0 (81) | 0/3 | 22/81 |
| baseline | 20m | 207/355 | 58.3% | 10.1 (207) | 9.8 (148) | 8/207 | 35/148 |
| off | penalty | 2/83 | 2.4% | 10.1 (2) | 7.0 (81) | 0/2 | 18/81 |
| off | 20m | 228/370 | 61.6% | 10.2 (228) | 9.4 (142) | 8/228 | 35/142 |
| on 0.2 | penalty | 3/80 | 3.8% | 7.8 (3) | 6.9 (77) | 0/3 | 20/77 |
| on 0.2 | 20m | 219/359 | 61.0% | 10.2 (219) | 9.9 (140) | 8/219 | 35/140 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2373 | 7 | 7/600 (1.2%) | 6 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |
| off | 2350 | 18 | 17/600 (2.8%) | 13 | 0 | 2 | 1 | 0 | 0 | 0 | 2 | 0 |
| on 0.2 | 2347 | 10 | 10/600 (1.7%) | 7 | 0 | 1 | 1 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## Normal: player v rival

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.8 ↓ | 3.4 ↓ | 22.2 | 1.5 | 4.0 ↓ | 5.6 ↓ | 5.1 ↓ | 2.6 ↓ | 0.3 | 14.1 | 10.7 | 0.4 | 0.5 | 38.5 | 4.8 | 2.0 | 0.3 | 0.1 | 0.0 | 0.1 | 1.6 | 0.2 | 0.2 | 0.1 | 0.9 | 81.9 | 0.8 | 0.0 | 0.5 | 0.0 | 0.1 | 0.3 | 0.4 | 0.6 | 0.1 | 66.5 ↓ | 0.985 | 0.098 ↓ | 0.020 ↓ | 0.000 ✓ | 0.867 | 0.1 | 0.2 | 3.9 | 0.4 | 3.7 | 0.6 | 50.4 | 392.4 | 4.1 | 1.1 | 0.3 | 0.1 | 46% (7% drawn) | 46.7% (8.1% drawn) | 0.62 | 94%/94% |
| off | 50.8 ↓ (+0.1) | 3.3 ↓ (-0.1) | 22.1 (-0.0) | 1.3 (-0.2*) | 3.8 ↓ (-0.2) | 5.8 ↓ (+0.2) | 5.0 ↓ (-0.2) | 2.6 ↓ (-0.1) | 0.3 (+0.0) | 13.9 (-0.2) | 10.7 (+0.1) | 0.4 (+0.0) | 0.5 (+0.0) | 36.2 (-2.3) | 4.8 (+0.0) | 1.9 (-0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.6 (-0.0) | 0.2 (-0.0) | 0.2 (-0.1) | 0.1 (-0.0) | 0.8 (-0.0) | 79.3 (-2.6) | 0.8 (+0.0) | 0.0 (-0.0) | 0.5 (+0.0) | 0.1 (+0.0) | 0.1 (-0.0) | 0.2 (-0.1) | 0.4 (-0.0) | 0.6 (+0.0) | 0.1 (+0.0) | 66.0 ↓ (-0.4) | 1.025 (+0.0) | 0.087 ↓ (-0.0) | 0.028 ↓ (+0.0) | 0.000 ✓ (+0.0) | 0.910 (+0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 4.1 (+0.2) | 0.3 (-0.0) | 3.9 (+0.2) | 0.5 (-0.0) | 50.7 (+0.3) | 391.6 (-0.8) | 0.0 (-4.1*) | 0.0 (-1.1*) | 0.0 (-0.3*) | 0.0 (-0.1*) | 51% (7% drawn) | 48.3% (7.8% drawn) | 0.62 | 94%/94% |
| on 0.2 | 50.9 ↓ (+0.1) | 3.4 ↓ (+0.0) | 22.2 (+0.0) | 1.4 (-0.1) | 3.9 ↓ (-0.1) | 5.6 ↓ (-0.0) | 5.1 ↓ (-0.0) | 2.6 ↓ (+0.0) | 0.3 (+0.0) | 14.1 (+0.0) | 10.7 (+0.1) | 0.4 (-0.0) | 0.4 (-0.1) | 34.5 (-4.0) | 4.8 (+0.0) | 2.0 (+0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.6 (+0.0) | 0.2 (-0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 0.9 (-0.0) | 81.1 (-0.8) | 0.8 (+0.0) | 0.0 (-0.0) | 0.5 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 0.3 (-0.0) | 0.3 (-0.1) | 0.6 (+0.0) | 0.1 (+0.0) | 66.9 ↓ (+0.4) | 0.968 (-0.0) | 0.095 ↓ (-0.0) | 0.015 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.858 (-0.0) | 0.1 (+0.0) | 0.2 (-0.0) | 3.9 (+0.0) | 0.3 (-0.0) | 3.7 (+0.0) | 0.5 (-0.0) | 50.6 (+0.1) | 392.0 (-0.4) | 2.4 (-1.7*) | 0.6 (-0.4*) | 0.2 (-0.1*) | 0.1 (-0.0*) | 50% (9% drawn) | 49.5% (8.5% drawn) | 0.62 | 94%/94% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.29 | 65 | 14 | 1.0 | 8.2 | 8.2 | — | 1.84 | 1.59 | 13 | 0 | 6 | 12 | 31 | 39 | 53 | 27 | 20 | 26 | 5.3 | 0.49 | 33.1 | 6.2 | 2.2 |
| off | 0.28 (-0.0) | 63 (-1.5) | 13 (-0.3) | 1.0 (+0.0) | 8.1 (-0.2) | 8.1 (-0.2) | — | 1.84 (-0.0) | 1.50 (-0.1) | 12 (-1.2) | 0 (+0.1) | 6 (+0.3) | 13 (+1.6) | 30 (-1.3) | 39 (+0.4) | 52 (-1.7) | 27 (+0.1) | 21 (+1.7) | 26 (-0.2) | 5.3 (-0.0) | 0.53 (+0.0) | 32.8 (-0.3) | 5.5 (-0.8) | 2.5 (+0.3) |
| on 0.2 | 0.32 (+0.0) | 64 (-0.7) | 14 (-0.2) | 1.1 (+0.1) | 8.2 (-0.0) | 8.2 (-0.0) | — | 1.87 (+0.0) | 1.57 (-0.0) | 13 (-0.1) | 0 (+0.1) | 6 (-0.3) | 13 (+1.0) | 29 (-2.3) | 41 (+1.5) | 53 (-0.5) | 26 (-0.5) | 21 (+1.0) | 26 (+0.2) | 5.3 (+0.0) | 0.51 (+0.0) | 32.8 (-0.3) | 5.5 (-0.8) | 2.4 (+0.2) |

_Tries 2.6 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 13/116 | 11.2% | 9.6 (13) | 5.8 (103) | 0/13 | 7/103 |
| baseline | 20m | 193/431 | 44.8% | 9.7 (193) | 8.5 (238) | 7/193 | 50/238 |
| off | penalty | 18/134 | 13.4% | 10.6 (18) | 6.0 (116) | 1/18 | 14/116 |
| off | 20m | 209/402 | 52.0% | 10.6 (209) | 8.2 (193) | 5/209 | 38/193 |
| on 0.2 | penalty | 16/133 | 12.0% | 9.8 (16) | 5.8 (117) | 0/16 | 12/117 |
| on 0.2 | 20m | 206/425 | 48.5% | 10.1 (206) | 8.6 (219) | 7/206 | 54/219 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2658 | 10 | 10/600 (1.7%) | 8 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |
| off | 2766 | 11 | 11/600 (1.8%) | 7 | 0 | 0 | 1 | 3 | 0 | 0 | 0 | 0 |
| on 0.2 | 2662 | 11 | 11/600 (1.8%) | 6 | 1 | 1 | 0 | 2 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

## Hard: player v rival

_Side win is the tracked side over 1200 matches, both ways round. The other columns are the matchup as written (600)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 51.3 ↓ | 3.1 ↓ | 22.2 | 1.7 | 3.6 ↓ | 5.9 ↓ | 5.1 ↓ | 2.3 ↓ | 0.3 | 12.7 | 10.5 | 0.4 | 0.4 | 34.7 | 4.9 | 1.9 | 0.2 | 0.1 | 0.0 | 0.1 | 1.4 | 0.2 | 0.2 | 0.1 | 0.9 | 82.7 | 0.7 | 0.1 | 0.5 | 0.1 | 0.1 | 0.2 | 0.5 | 0.6 | 0.1 | 65.9 ↓ | 1.012 | 0.078 ↓ | 0.033 ↓ | 0.000 ✓ | 0.900 | 0.1 | 0.1 | 4.2 | 0.4 | 4.0 | 0.6 | 50.1 | 389.4 | 5.7 | 1.5 | 0.3 | 0.2 | 42% (10% drawn) | 43.9% (8.0% drawn) | 0.62 | 94%/94% |
| off | 51.4 ↓ (+0.1) | 3.0 ↓ (-0.1) | 22.2 (+0.0) | 1.6 (-0.0) | 4.0 ↓ (+0.4*) | 6.0 ↓ (+0.1) | 5.1 ↓ (+0.1) | 2.3 ↓ (+0.0) | 0.3 (+0.0) | 12.5 (-0.2) | 10.5 (-0.0) | 0.4 (+0.0) | 0.4 (-0.1) | 32.2 (-2.5) | 5.0 (+0.1) | 2.0 (+0.1) | 0.2 (-0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.4 (-0.1) | 0.1 (-0.0) | 0.2 (+0.0) | 0.1 (+0.0) | 0.8 (-0.1) | 82.7 (-0.1) | 0.8 (+0.1) | 0.0 (-0.0) | 0.5 (-0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 0.2 (+0.0) | 0.3 (-0.2) | 0.6 (-0.0) | 0.2 (+0.0) | 65.4 ↓ (-0.5) | 0.950 (-0.1) | 0.073 ↓ (-0.0) | 0.025 ↓ (-0.0) | 0.000 ✓ (+0.0) | 0.852 (-0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 4.3 (+0.1) | 0.4 (+0.0) | 4.1 (+0.1) | 0.6 (-0.0) | 50.4 (+0.3) | 389.7 (+0.3) | 0.0 (-5.7*) | 0.0 (-1.5*) | 0.0 (-0.3*) | 0.0 (-0.2*) | 50% (8% drawn) | 46.7% (9.4% drawn) | 0.62 | 94%/94% |
| on 0.2 | 51.4 ↓ (+0.1) | 3.0 ↓ (-0.0) | 22.4 (+0.3) | 1.7 (+0.0) | 3.8 ↓ (+0.2) | 5.8 ↓ (-0.1) | 4.9 ↓ (-0.2) | 2.3 ↓ (+0.0) | 0.3 (+0.0) | 12.8 (+0.1) | 10.4 (-0.1) | 0.4 (+0.0) | 0.4 (-0.0) | 34.8 (+0.2) | 5.0 (+0.1) | 2.0 (+0.1) | 0.2 (-0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 1.4 (+0.0) | 0.2 (-0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 0.8 (-0.1) | 81.1 (-1.6) | 0.8 (+0.1*) | 0.0 (-0.0) | 0.5 (-0.1) | 0.1 (-0.0) | 0.1 (+0.0) | 0.3 (+0.0) | 0.5 (+0.0) | 0.6 (+0.0) | 0.1 (+0.0) | 65.7 ↓ (-0.2) | 0.935 (-0.1) | 0.070 ↓ (-0.0) | 0.015 ↓ (-0.0*) | 0.000 ✓ (+0.0) | 0.850 (-0.1) | 0.1 (-0.0) | 0.2 (+0.0) | 4.2 (-0.1) | 0.4 (+0.0) | 4.0 (+0.0) | 0.6 (-0.0) | 50.5 (+0.4) | 390.2 (+0.8) | 3.4 (-2.4*) | 0.9 (-0.5*) | 0.2 (-0.1*) | 0.1 (-0.1*) | 47% (9% drawn) | 45.1% (9.7% drawn) | 0.62 | 94%/94% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.25 | 65 | 14 | 0.8 | 7.7 | 7.8 | — | 1.71 | 1.36 | 12 | 0 | 6 | 12 | 32 | 38 | 53 | 28 | 19 | 26 | 5.3 | 0.47 | 33.1 | 5.4 | 2.4 |
| off | 0.25 (+0.0) | 65 (-0.3) | 14 (+0.5) | 0.9 (+0.1) | 7.7 (-0.1) | 7.7 (-0.1) | — | 1.56 (-0.1) | 1.39 (+0.0) | 12 (-0.1) | 0 (+0.0) | 6 (+0.3) | 12 (+0.2) | 31 (-0.9) | 38 (+0.6) | 52 (-1.0) | 27 (-0.5) | 21 (+1.5) | 26 (-0.0) | 5.3 (+0.0) | 0.52 (+0.1) | 33.0 (-0.1) | 6.0 (+0.5) | 2.5 (+0.0) |
| on 0.2 | 0.27 (+0.0) | 69 (+4.0) | 16 (+1.5) | 0.9 (+0.1) | 7.8 (+0.1) | 7.8 (+0.1) | — | 1.65 (-0.1) | 1.40 (+0.0) | 11 (-1.3) | 0 (+0.0) | 6 (+0.3) | 13 (+1.2) | 32 (+0.0) | 37 (-0.2) | 51 (-1.5) | 28 (+0.3) | 20 (+1.2) | 26 (-0.0) | 5.4 (+0.0) | 0.45 (-0.0) | 33.0 (-0.0) | 5.2 (-0.2) | 2.5 (+0.1) |

_Tries 2.3 and last tackles 7.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/110 | 9.1% | 9.2 (10) | 6.4 (100) | 0/10 | 11/100 |
| baseline | 20m | 199/442 | 45.0% | 10.1 (199) | 8.9 (243) | 5/199 | 45/243 |
| off | penalty | 7/113 | 6.2% | 9.9 (7) | 6.4 (106) | 0/7 | 22/106 |
| off | 20m | 188/403 | 46.7% | 9.5 (188) | 8.2 (215) | 3/188 | 36/215 |
| on 0.2 | penalty | 5/114 | 4.4% | 8.4 (5) | 7.0 (109) | 0/5 | 14/109 |
| on 0.2 | 20m | 166/407 | 40.8% | 10.1 (166) | 8.8 (241) | 2/166 | 48/241 |

| Variant | Starts inside 20 | Stands of 3+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2656 | 11 | 11/600 (1.8%) | 9 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |
| off | 2742 | 8 | 8/600 (1.3%) | 5 | 0 | 2 | 1 | 0 | 0 | 0 | 0 | 0 |
| on 0.2 | 2666 | 8 | 8/600 (1.3%) | 5 | 0 | 1 | 1 | 0 | 0 | 1 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the third straight start inside the opposition 20 to its first ending._

_12 cells in 4746 s._
