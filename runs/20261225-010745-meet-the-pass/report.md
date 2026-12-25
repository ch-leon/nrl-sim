# Balance: meet-the-pass

Near the try line the nearest defender goes to meet the receiver while a pass is in the air (#1629). The baseline is the game as it plays; 'before' turns it off. Does it move the attack and defence styles, sides with set plays, or a better side against a weaker one?

**commit** 31bfa63 · **branch** claude/project-thread-s3iy0h · **started** 2026-12-25T01:07:45.199Z

400 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## Set plays

Points share is the tracked side's wins plus half its draws. The endings are shares of the launches. Metres run to the end of the play and set each launch beside ordinary plays off the same restart, tackle and 10 m of field, by the side itself and by the other side; ± is one standard error. Kick plays have no metres. The rules are in balance/README.md.

| Scenario | Variant | Side | Play | Points share | Launches a match | Came off | Broke down | Intercepted | Tackled first | Fell apart | Metres | Ordinary, same side | Ordinary, other side | Try | Ordinary try, same side | Ordinary try, other side |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Balanced, direct plays, IQ 60 | baseline | home | Block play | 53.2% ± 1.7% | 2.98 | 75.9% | 8.1% | 0.6% | 8.9% | 6.5% | 10.5 ± 0.2 | 8.6 ± 0.2 | 8.8 ± 0.1 | 5.8% | 2.2% | 2.6% |
| Balanced, direct plays, IQ 60 | baseline | home | Inside ball | 53.2% ± 1.7% | 2.18 | 74.9% | 7.2% | 0.5% | 9.5% | 8.0% | 8.5 ± 0.2 | 7.2 ± 0.2 | 7.2 ± 0.1 | 13.6% | 10.4% | 10.7% |
| Balanced, direct plays, IQ 60 | baseline | home | Short-side raid | 53.2% ± 1.7% | 0.81 | 69.9% | 8.4% | 0.3% | 11.0% | 10.3% | 9.4 ± 0.4 | 7.4 ± 0.1 | 7.6 ± 0.1 | 15.3% | 8.8% | 9.4% |
| Tight, direct plays, IQ 60 | baseline | home | Block play | 50.5% ± 1.7% | 3.15 | 78.4% | 4.3% | 0.2% | 9.6% | 7.4% | 10.7 ± 0.2 | 8.1 ± 0.2 | 8.1 ± 0.1 | 5.9% | 2.9% | 2.2% |
| Tight, direct plays, IQ 60 | baseline | home | Inside ball | 50.5% ± 1.7% | 2.13 | 78.7% | 5.0% | 0.2% | 9.5% | 6.6% | 8.6 ± 0.2 | 7.2 ± 0.2 | 6.9 ± 0.1 | 13.3% | 9.9% | 9.5% |
| Tight, direct plays, IQ 60 | baseline | home | Short-side raid | 50.5% ± 1.7% | 0.83 | 66.9% | 9.5% | 0.2% | 13.1% | 10.4% | 8.5 ± 0.3 | 7.3 ± 0.1 | 7.2 ± 0.1 | 11.0% | 8.0% | 7.7% |
| Expansive, width plays, IQ 60 | baseline | home | Second-man play | 52.3% ± 1.7% | 2.85 | 46.5% | 10.1% | 0.8% | 24.1% | 18.4% | 8.2 ± 0.2 | 7.9 ± 0.2 | 7.8 ± 0.1 | 4.7% | 4.9% | 5.1% |
| Expansive, width plays, IQ 60 | baseline | home | Cut-out to the winger | 52.3% ± 1.7% | 2.20 | 64.5% | 13.5% | 1.3% | 8.8% | 11.9% | 12.3 ± 0.2 | 7.9 ± 0.2 | 7.6 ± 0.1 | 8.7% | 6.7% | 6.6% |
| Expansive, width plays, IQ 60 | baseline | home | Block shift | 52.3% ± 1.7% | 0.58 | 41.6% | 15.9% | 1.5% | 22.7% | 18.2% | 7.5 ± 0.4 | 7.1 ± 0.2 | 7.0 ± 0.1 | 10.9% | 11.0% | 10.7% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Kick-pass to the corner | 52.3% ± 1.7% | 0.84 | 84.2% | 11.8% | 0.0% | 0.0% | 4.0% | — | — | — | 20.6% | 17.6% | 17.2% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Chip and chase | 52.3% ± 1.7% | 1.78 | 81.4% | 14.2% | 0.0% | 0.0% | 4.4% | — | — | — | 1.1% | 1.1% | 2.1% |
| All-out, razzle plays, IQ 60 | baseline | home | The long ball | 50.7% ± 1.7% | 3.52 | 67.5% | 17.8% | 1.6% | 5.9% | 7.2% | 10.3 ± 0.2 | 8.1 ± 0.2 | 8.1 ± 0.1 | 7.5% | 6.7% | 6.5% |
| All-out, razzle plays, IQ 60 | baseline | home | The Rambo | 50.7% ± 1.7% | 0.73 | 85.3% | 13.5% | 0.0% | 0.0% | 1.2% | 7.1 ± 0.3 | 7.3 ± 0.6 | 7.3 ± 0.2 | 17.9% | 20.3% | 18.6% |
| Balanced, direct plays, IQ 60 | before | home | Block play | 51.6% ± 1.7% | 3.03 | 76.8% | 8.3% | 0.4% | 8.4% | 6.2% | 10.2 ± 0.2 | 8.8 ± 0.2 | 8.8 ± 0.1 | 4.7% | 2.5% | 3.0% |
| Balanced, direct plays, IQ 60 | before | home | Inside ball | 51.6% ± 1.7% | 2.20 | 75.6% | 7.5% | 0.6% | 8.3% | 8.0% | 8.4 ± 0.2 | 7.3 ± 0.2 | 7.3 ± 0.1 | 15.4% | 12.9% | 13.0% |
| Balanced, direct plays, IQ 60 | before | home | Short-side raid | 51.6% ± 1.7% | 0.77 | 74.6% | 7.0% | 0.3% | 7.8% | 10.4% | 9.8 ± 0.4 | 7.6 ± 0.2 | 7.7 ± 0.1 | 18.8% | 10.9% | 11.1% |
| Tight, direct plays, IQ 60 | before | home | Block play | 52.2% ± 1.7% | 3.19 | 78.0% | 4.0% | 0.1% | 10.8% | 7.1% | 10.8 ± 0.2 | 8.0 ± 0.2 | 8.1 ± 0.1 | 5.4% | 2.0% | 2.5% |
| Tight, direct plays, IQ 60 | before | home | Inside ball | 52.2% ± 1.7% | 2.14 | 79.9% | 4.1% | 0.1% | 8.6% | 7.4% | 8.7 ± 0.2 | 7.0 ± 0.2 | 7.0 ± 0.1 | 15.1% | 9.7% | 10.4% |
| Tight, direct plays, IQ 60 | before | home | Short-side raid | 52.2% ± 1.7% | 0.83 | 69.1% | 9.4% | 0.4% | 9.1% | 11.8% | 8.9 ± 0.3 | 7.4 ± 0.1 | 7.3 ± 0.1 | 12.9% | 8.1% | 8.7% |
| Expansive, width plays, IQ 60 | before | home | Cut-out to the winger | 52.6% ± 1.7% | 2.22 | 66.2% | 12.4% | 1.3% | 7.3% | 12.9% | 12.6 ± 0.2 | 8.0 ± 0.2 | 7.8 ± 0.1 | 11.2% | 6.5% | 6.8% |
| Expansive, width plays, IQ 60 | before | home | Second-man play | 52.6% ± 1.7% | 2.82 | 47.2% | 10.1% | 0.5% | 24.2% | 17.9% | 8.3 ± 0.2 | 8.0 ± 0.2 | 7.8 ± 0.1 | 5.3% | 5.1% | 5.1% |
| Expansive, width plays, IQ 60 | before | home | Block shift | 52.6% ± 1.7% | 0.59 | 47.1% | 17.8% | 0.2% | 21.0% | 13.8% | 7.8 ± 0.4 | 6.8 ± 0.1 | 7.0 ± 0.1 | 15.1% | 12.7% | 13.1% |
| Kick-chase, kicking plays, IQ 60 | before | home | Chip and chase | 54.4% ± 1.7% | 1.81 | 81.2% | 13.7% | 0.0% | 0.0% | 5.1% | — | — | — | 1.3% | 2.0% | 2.9% |
| Kick-chase, kicking plays, IQ 60 | before | home | Kick-pass to the corner | 54.4% ± 1.7% | 0.77 | 84.4% | 11.7% | 0.0% | 0.0% | 3.9% | — | — | — | 21.0% | 13.1% | 17.0% |
| All-out, razzle plays, IQ 60 | before | home | The long ball | 51.7% ± 1.7% | 3.52 | 68.9% | 16.5% | 2.2% | 6.1% | 6.4% | 10.4 ± 0.2 | 8.3 ± 0.2 | 8.0 ± 0.1 | 7.4% | 6.3% | 6.5% |
| All-out, razzle plays, IQ 60 | before | home | The Rambo | 51.7% ± 1.7% | 0.70 | 87.4% | 10.4% | 0.4% | 0.0% | 1.8% | 7.1 ± 0.3 | 7.6 ± 0.6 | 7.7 ± 0.2 | 18.4% | 19.1% | 22.8% |

## even 60 v 60

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.7 ↓ | 2.3 | 15.3 | 0.1 | 2.5 ↓ | 4.3 ↓ | 5.0 ↓ | 4.6 ✓ | 0.2 | 23.4 | 6.0 | 0.5 | 0.7 | 48.3 | 4.9 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.2 | 0.6 | 54.9 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 75.1 ✓ | 1.212 | 0.313 ↑ | 0.048 ↓ | 0.323 ↑ | 0.530 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.7 | 0.5 | 0.7 | 0.4 | 0.8 | 0.4 | 0.5 | 2.9 | 1.5 | 0.2 | 0.4 | 0.2 | 2.8 | 0.1 | 2.5 | 0.4 | 50.3 | 418.1 | 1.6 | 0.5 | 0.2 | 0.1 | 51% (6% drawn) | 0.67 | 97%/97% |
| before | 43.7 ↓ (-0.3) | 7.8 ↓ (+0.1) | 2.3 (+0.0) | 14.8 (-0.4) | 0.1 (+0.0) | 2.3 ↓ (-0.2) | 4.1 ↓ (-0.2) | 4.8 ↓ (-0.2) | 4.8 ✓ (+0.3*) | 0.3 (+0.0) | 24.8 (+1.3) | 5.9 (-0.1) | 0.5 (+0.0) | 0.7 (+0.0) | 49.8 (+1.5) | 4.8 (-0.1) | 2.2 (-0.0) | 0.6 (+0.1) | 0.2 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 2.5 (+0.1) | 0.1 (-0.0) | 0.3 (-0.0) | 0.1 (-0.0) | 0.5 (-0.1) | 54.6 (-0.4) | 1.0 (-0.0) | 0.0 (+0.0) | 0.5 (-0.0) | 0.0 (-0.0) | 0.3 (-0.0) | 0.8 (-0.1) | 0.5 (-0.1) | 1.5 (-0.1) | 0.4 (+0.0) | 0.1 (+0.0) | 75.9 ✓ (+0.8) | 1.120 (-0.1) | 0.233 ✓ (-0.1*) | 0.037 ↓ (-0.0) | 0.258 ↑ (-0.1) | 0.593 (+0.1) | 0.3 (-0.0) | 0.1 (-0.0) | 0.7 (+0.0) | 0.1 (-0.0) | 0.1 (+0.0) | 1.5 (+0.0) | 0.2 (-0.0) | 0.8 (-0.1) | 0.6 (-0.1) | 0.5 (+0.0) | 0.7 (+0.0) | 0.4 (-0.0) | 0.8 (-0.1) | 0.4 (+0.0) | 0.4 (-0.0) | 2.8 (-0.1) | 1.5 (-0.1) | 0.2 (-0.0) | 0.4 (-0.0) | 0.2 (+0.0) | 2.7 (-0.1) | 0.2 (+0.0) | 2.5 (-0.0) | 0.3 (-0.1) | 49.9 (-0.4) | 421.8 (+3.8) | 1.6 (-0.0) | 0.5 (-0.0) | 0.2 (-0.0) | 0.1 (+0.0) | 47% (8% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 48 | 15 | 2.0 | 8.0 | 8.0 | — | 3.98 | 3.73 | 16 | 0 | 5 | 15 | 12 | 52 | 56 | 24 | 20 | 22 | 5.7 | 0.76 | 32.7 | 5.2 | 2.7 |
| before | 0.60 (+0.1) | 45 (-3.0) | 17 (+1.8) | 1.9 (-0.1) | 8.0 (-0.0) | 8.0 (-0.0) | — | 4.16 (+0.2) | 3.67 (-0.1) | 13 (-2.9*) | 0 (+0.0) | 4 (-0.9) | 14 (-1.0) | 20 (+7.5*) | 49 (-2.7) | 55 (-1.4) | 23 (-1.1) | 22 (+2.6*) | 23 (+0.7) | 5.5 (-0.1*) | 0.68 (-0.1) | 32.7 (+0.0) | 9.1 (+4.0) | 2.4 (-0.2) |

_Tries 4.6 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/142 | 7.0% | 12.6 (10) | 7.6 (132) | 1/10 | 31/132 |
| baseline | 20m | 17/42 | 40.5% | 11.1 (17) | 14.8 (25) | 0/17 | 13/25 |
| before | penalty | 11/133 | 8.3% | 10.1 (11) | 7.7 (122) | 0/11 | 36/122 |
| before | 20m | 11/24 | 45.8% | 11.5 (11) | 13.3 (13) | 0/11 | 7/13 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1630 | 2 | 149 | 128/400 (32.0%) | 94 | 0 | 14 | 15 | 20 | 0 | 0 | 6 | 0 |
| before | 1586 | 2 | 137 | 119/400 (29.8%) | 89 | 0 | 14 | 11 | 11 | 0 | 1 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 50.5% | 23.450 | 4.560 | 0.427 | 0.113 | 0.720 | 0.372 | 0.510 | 0.843 | 0.163 | 0.420 | 0.458 | 0.705 | 0.468 | 0.725 | 0.835 | 0.405 | 56.2% | 24.3% | 19.5% |
| After | 400 | 50.5% | 23.450 | 4.560 | 0.427 | 0.113 | 0.720 | 0.372 | 0.510 | 0.843 | 0.163 | 0.420 | 0.458 | 0.705 | 0.468 | 0.725 | 0.835 | 0.405 | 56.2% | 24.3% | 19.5% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 46.5% | 24.790 | 4.820 | 0.400 | 0.110 | 0.725 | 0.343 | 0.443 | 0.775 | 0.150 | 0.430 | 0.435 | 0.645 | 0.485 | 0.725 | 0.775 | 0.362 | 54.7% | 23.2% | 22.1% |
| After | 400 | 46.5% | 24.790 | 4.820 | 0.400 | 0.110 | 0.725 | 0.343 | 0.443 | 0.775 | 0.150 | 0.430 | 0.435 | 0.645 | 0.485 | 0.725 | 0.775 | 0.362 | 54.7% | 23.2% | 22.1% |

**Changed since the previous run:** nothing beyond noise.

## 65 v 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.1 ↓ | 8.5 ↓ | 2.6 | 14.9 | 0.0 | 2.4 ↓ | 3.9 ↓ | 5.1 ↓ | 5.0 ✓ | 0.3 | 25.8 | 5.9 | 0.5 | 0.8 | 52.5 | 4.9 | 2.2 | 0.7 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.2 | 0.6 | 54.3 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.5 | 0.3 | 0.1 | 76.5 ✓ | 1.248 | 0.300 ✓ | 0.040 ↓ | 0.340 ↑ | 0.568 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 0.7 | 0.4 | 0.8 | 0.4 | 0.9 | 0.4 | 0.4 | 2.9 | 1.5 | 0.2 | 0.5 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.5 | 423.1 | 0.9 | 0.3 | 0.1 | 0.1 | 51% (5% drawn) | 53.3% (5.0% drawn) | 0.67 | 97%/97% |
| before | 42.7 ↓ (-0.4) | 8.7 ↓ (+0.1) | 2.5 (-0.0) | 14.4 (-0.5) | 0.0 (+0.0) | 2.3 ↓ (-0.1) | 3.9 ↓ (+0.0) | 5.0 ↓ (-0.1) | 4.9 ✓ (-0.0) | 0.3 (+0.1) | 25.8 (+0.1) | 5.7 (-0.2) | 0.5 (+0.0) | 0.8 (+0.0) | 54.3 (+1.8) | 4.7 (-0.1) | 2.1 (-0.1) | 0.6 (-0.1) | 0.3 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.8 (+0.1) | 0.1 (+0.0) | 0.3 (+0.0) | 0.2 (+0.0) | 0.6 (-0.0) | 54.0 (-0.3) | 0.9 (-0.1) | 0.0 (+0.0) | 0.5 (+0.0) | 0.0 (+0.0) | 0.2 (-0.1*) | 0.6 (-0.1*) | 0.6 (+0.1) | 1.5 (-0.1) | 0.4 (+0.1) | 0.1 (-0.0) | 76.2 ✓ (-0.3) | 1.208 (-0.0) | 0.258 ✓ (-0.0) | 0.043 ↓ (+0.0) | 0.313 ↑ (-0.0) | 0.595 (+0.0) | 0.3 (-0.0) | 0.1 (-0.0) | 0.7 (-0.0) | 0.1 (-0.0) | 0.1 (+0.0) | 1.4 (-0.1) | 0.2 (-0.0) | 0.9 (-0.1) | 0.6 (-0.0) | 0.4 (-0.0) | 0.7 (-0.0) | 0.5 (+0.0) | 0.9 (-0.0) | 0.4 (-0.0) | 0.4 (+0.0) | 2.8 (-0.1) | 1.5 (+0.0) | 0.2 (-0.0) | 0.5 (+0.0) | 0.2 (+0.0) | 2.5 (-0.0) | 0.2 (+0.0) | 2.4 (+0.0) | 0.3 (-0.0) | 50.6 (+0.1) | 422.0 (-1.1) | 0.9 (+0.0) | 0.3 (-0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 55% (5% drawn) | 54.4% (4.6% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 45 | 12 | 2.2 | 7.7 | 7.7 | — | 4.29 | 4.24 | 15 | 0 | 4 | 18 | 12 | 51 | 57 | 22 | 21 | 23 | 5.6 | 0.72 | 32.9 | 10.2 | 3.5 |
| before | 0.58 (+0.0) | 46 (+1.0) | 14 (+2.5) | 2.0 (-0.2) | 7.8 (+0.1) | 7.8 (+0.1) | — | 4.46 (+0.2) | 4.21 (-0.0) | 14 (-0.9) | 0 (+0.0) | 3 (-0.9) | 19 (+0.7) | 16 (+3.7*) | 48 (-2.6) | 58 (+0.4) | 22 (-0.3) | 21 (-0.1) | 23 (+0.2) | 5.5 (-0.1*) | 0.66 (-0.1) | 32.7 (-0.1) | 8.7 (-1.5) | 2.4 (-1.1) |

_Tries 5.0 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/142 | 8.5% | 12.3 (12) | 8.6 (130) | 1/12 | 29/130 |
| baseline | 20m | 8/31 | 25.8% | 19.1 (8) | 10.1 (23) | 1/8 | 8/23 |
| before | penalty | 12/121 | 9.9% | 10.6 (12) | 8.4 (109) | 0/12 | 28/109 |
| before | 20m | 14/34 | 41.2% | 15.6 (14) | 10.3 (20) | 1/14 | 6/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1602 | 2 | 135 | 116/400 (29.0%) | 79 | 3 | 10 | 20 | 14 | 0 | 1 | 8 | 0 |
| before | 1531 | 2 | 132 | 120/400 (30.0%) | 74 | 5 | 13 | 15 | 17 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 51.0% | 25.755 | 4.987 | 0.455 | 0.128 | 0.792 | 0.338 | 0.505 | 0.780 | 0.160 | 0.410 | 0.435 | 0.655 | 0.440 | 0.760 | 0.922 | 0.422 | 57.1% | 21.9% | 20.9% |
| After | 400 | 51.0% | 25.755 | 4.987 | 0.455 | 0.128 | 0.792 | 0.338 | 0.505 | 0.780 | 0.160 | 0.410 | 0.435 | 0.655 | 0.440 | 0.760 | 0.922 | 0.422 | 57.1% | 21.9% | 20.9% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 54.5% | 25.832 | 4.942 | 0.458 | 0.117 | 0.800 | 0.330 | 0.485 | 0.647 | 0.165 | 0.390 | 0.445 | 0.635 | 0.422 | 0.728 | 0.897 | 0.455 | 57.5% | 21.6% | 20.9% |
| After | 400 | 54.5% | 25.832 | 4.942 | 0.458 | 0.117 | 0.800 | 0.330 | 0.485 | 0.647 | 0.165 | 0.390 | 0.445 | 0.635 | 0.422 | 0.728 | 0.897 | 0.455 | 57.5% | 21.6% | 20.9% |

**Changed since the previous run:** nothing beyond noise.

## 70 v 50

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.8 ↓ | 2.2 | 14.9 | 0.3 | 2.7 ↓ | 4.0 ↓ | 4.9 ↓ | 4.6 ✓ | 0.2 | 23.6 | 6.1 | 0.4 | 0.7 | 45.8 | 4.8 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 56.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.4 | 0.4 | 0.1 | 75.7 ✓ | 1.163 | 0.287 ✓ | 0.030 ↓ | 0.318 ↑ | 0.527 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.5 | 2.8 | 1.5 | 0.2 | 0.4 | 0.3 | 2.7 | 0.2 | 2.5 | 0.4 | 52.6 | 417.2 | 1.7 | 0.5 | 0.2 | 0.1 | 71% (6% drawn) | 69.5% (4.9% drawn) | 0.66 | 97%/96% |
| before | 43.6 ↓ (-0.4) | 7.9 ↓ (+0.1) | 2.3 (+0.1) | 14.7 (-0.2) | 0.3 (-0.0) | 2.4 ↓ (-0.3*) | 4.1 ↓ (+0.1) | 5.1 ↓ (+0.2) | 4.7 ✓ (+0.1) | 0.3 (+0.0) | 24.1 (+0.5) | 6.0 (-0.1) | 0.5 (+0.0) | 0.7 (+0.0) | 50.0 (+4.3) | 4.9 (+0.0) | 2.1 (-0.1) | 0.6 (+0.0) | 0.2 (-0.0) | 0.0 (+0.0) | 0.0 (-0.0) | 2.4 (-0.1) | 0.1 (-0.0) | 0.3 (+0.0) | 0.2 (+0.0) | 0.6 (-0.0) | 59.0 (+2.9) | 0.9 (-0.0) | 0.0 (+0.0) | 0.5 (+0.0) | 0.0 (+0.0) | 0.2 (+0.0) | 0.7 (+0.0) | 0.6 (-0.0) | 1.1 (-0.3) | 0.3 (-0.0) | 0.0 (-0.0) | 75.6 ✓ (-0.1) | 1.073 (-0.1) | 0.258 ✓ (-0.0) | 0.030 ↓ (+0.0) | 0.265 ↑ (-0.1) | 0.520 (-0.0) | 0.3 (-0.1) | 0.1 (-0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 0.1 (-0.0) | 1.4 (+0.0) | 0.1 (-0.0) | 0.8 (-0.0) | 0.8 (+0.1) | 0.5 (+0.0) | 0.8 (+0.0) | 0.4 (-0.0) | 0.7 (-0.1) | 0.4 (+0.0) | 0.5 (+0.0) | 2.8 (-0.0) | 1.5 (+0.0) | 0.2 (-0.0) | 0.4 (-0.0) | 0.2 (-0.0) | 2.7 (+0.1) | 0.2 (-0.0) | 2.5 (+0.0) | 0.4 (+0.0) | 52.3 (-0.3) | 420.0 (+2.8) | 1.7 (+0.0) | 0.6 (+0.0) | 0.2 (+0.0) | 0.1 (+0.0) | 70% (4% drawn) | 68.4% (5.1% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.47 | 45 | 13 | 1.9 | 7.7 | 7.7 | — | 4.06 | 3.75 | 14 | 0 | 5 | 17 | 13 | 51 | 54 | 25 | 20 | 22 | 5.7 | 0.71 | 32.9 | 9.2 | 4.0 |
| before | 0.54 (+0.1) | 44 (-1.8) | 14 (+1.5) | 1.9 (-0.0) | 7.7 (-0.1) | 7.7 (-0.1) | — | 4.09 (+0.0) | 3.82 (+0.1) | 14 (-0.5) | 0 (+0.0) | 5 (-0.9) | 17 (-0.1) | 16 (+3.1*) | 49 (-1.6) | 56 (+1.9) | 23 (-2.5) | 21 (+0.6) | 22 (-0.2) | 5.6 (-0.1) | 0.72 (+0.0) | 32.9 (-0.1) | 7.1 (-2.1) | 2.4 (-1.6) |

_Tries 4.6 and last tackles 5.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/118 | 5.9% | 10.4 (7) | 8.9 (111) | 1/7 | 35/111 |
| baseline | 20m | 9/30 | 30.0% | 12.1 (9) | 13.3 (21) | 0/9 | 11/21 |
| before | penalty | 10/122 | 8.2% | 11.5 (10) | 9.7 (112) | 2/10 | 47/112 |
| before | 20m | 9/32 | 28.1% | 11.5 (9) | 14.8 (23) | 0/9 | 15/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1579 | 2 | 148 | 127/400 (31.8%) | 82 | 2 | 18 | 18 | 12 | 0 | 0 | 16 | 0 |
| before | 1595 | 2 | 117 | 107/400 (26.8%) | 71 | 1 | 17 | 22 | 4 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 70.8% | 23.605 | 4.563 | 0.430 | 0.110 | 0.650 | 0.370 | 0.507 | 0.695 | 0.182 | 0.357 | 0.450 | 0.743 | 0.412 | 0.745 | 0.795 | 0.417 | 54.2% | 25.3% | 20.5% |
| After | 400 | 70.8% | 23.605 | 4.563 | 0.430 | 0.110 | 0.650 | 0.370 | 0.507 | 0.695 | 0.182 | 0.357 | 0.450 | 0.743 | 0.412 | 0.745 | 0.795 | 0.417 | 54.2% | 25.3% | 20.5% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 70.0% | 24.080 | 4.702 | 0.388 | 0.092 | 0.688 | 0.292 | 0.460 | 0.728 | 0.182 | 0.383 | 0.480 | 0.848 | 0.450 | 0.772 | 0.720 | 0.398 | 56.1% | 22.9% | 21.0% |
| After | 400 | 70.0% | 24.080 | 4.702 | 0.388 | 0.092 | 0.688 | 0.292 | 0.460 | 0.728 | 0.182 | 0.383 | 0.480 | 0.848 | 0.450 | 0.772 | 0.720 | 0.398 | 56.1% | 22.9% | 21.0% |

**Changed since the previous run:** nothing beyond noise.

## grind v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.0 ↓ | 7.5 ↓ | 2.2 | 15.1 | 0.1 | 2.2 ↓ | 3.7 ↓ | 5.2 ↓ | 4.4 ✓ | 0.2 | 22.5 | 6.5 | 0.5 | 0.8 | 52.0 | 5.2 | 2.4 | 0.7 | 0.3 | 0.0 | 0.1 | 2.3 | 0.1 | 0.4 | 0.3 | 0.7 | 63.5 | 0.9 | 0.0 | 0.6 | 0.1 | 0.3 | 0.7 | 0.5 | 0.9 | 0.4 | 0.1 | 77.4 ✓ | 1.365 | 0.313 ↑ | 0.050 ✓ | 0.412 ↑ | 0.590 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 1.0 | 0.5 | 0.7 | 0.4 | 1.1 | 0.4 | 0.4 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 49.7 | 413.9 | 1.5 | 0.4 | 0.1 | 0.1 | 47% (6% drawn) | 45.6% (5.6% drawn) | 0.67 | 96%/96% |
| before | 46.6 ↓ (-0.4) | 7.3 ↓ (-0.2) | 2.0 (-0.1) | 14.3 (-0.8*) | 0.1 (+0.0) | 2.1 ↓ (-0.1) | 3.8 ↓ (+0.0) | 5.2 ↓ (+0.0) | 4.5 ✓ (+0.1) | 0.3 (+0.1) | 23.3 (+0.8) | 6.3 (-0.1) | 0.4 (-0.0) | 0.7 (-0.0) | 53.0 (+1.0) | 5.4 (+0.2) | 2.5 (+0.0) | 0.7 (+0.0) | 0.3 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.4 (+0.1) | 0.1 (-0.0) | 0.4 (-0.0) | 0.2 (-0.0) | 0.7 (-0.0) | 64.0 (+0.6) | 0.9 (-0.0) | 0.0 (+0.0) | 0.5 (-0.1) | 0.0 (-0.0) | 0.3 (+0.0) | 0.7 (-0.0) | 0.5 (+0.0) | 1.0 (+0.1) | 0.4 (+0.0) | 0.1 (-0.0) | 77.8 ✓ (+0.5) | 1.323 (-0.0) | 0.315 ↑ (+0.0) | 0.037 ↓ (-0.0) | 0.325 ↑ (-0.1*) | 0.645 (+0.1) | 0.3 (+0.0) | 0.1 (-0.0) | 0.7 (+0.0) | 0.1 (-0.0) | 0.1 (+0.0) | 1.5 (+0.1) | 0.2 (-0.0) | 0.9 (-0.0) | 1.0 (-0.0) | 0.5 (+0.0) | 0.7 (-0.0) | 0.4 (+0.0) | 1.1 (-0.0) | 0.5 (+0.0) | 0.4 (-0.0) | 2.9 (-0.0) | 1.5 (-0.0) | 0.2 (-0.0) | 0.4 (-0.0) | 0.2 (+0.0) | 2.5 (+0.0) | 0.1 (-0.0) | 2.3 (+0.0) | 0.3 (+0.0) | 49.4 (-0.3) | 415.0 (+1.1) | 1.5 (+0.0) | 0.4 (+0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 42% (6% drawn) | 43.8% (4.8% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.48 | 51 | 14 | 1.7 | 8.4 | 8.4 | — | 3.67 | 3.80 | 15 | 0 | 5 | 17 | 13 | 50 | 56 | 26 | 18 | 23 | 5.7 | 0.61 | 33.2 | 8.8 | 2.1 |
| before | 0.49 (+0.0) | 47 (-4.3) | 12 (-2.0) | 1.6 (-0.1) | 8.1 (-0.2) | 8.1 (-0.2) | — | 3.71 (+0.0) | 3.61 (-0.2) | 15 (+0.1) | 0 (+0.0) | 4 (-0.6) | 14 (-2.5*) | 19 (+6.0*) | 47 (-3.0) | 57 (+0.7) | 26 (-0.0) | 17 (-0.6) | 23 (-0.1) | 5.6 (-0.1) | 0.55 (-0.1) | 33.5 (+0.3) | 6.4 (-2.4) | 2.5 (+0.4) |

_Tries 4.4 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 13/117 | 11.1% | 13.0 (13) | 8.4 (104) | 2/13 | 32/104 |
| baseline | 20m | 13/35 | 37.1% | 13.0 (13) | 12.4 (22) | 1/13 | 9/22 |
| before | penalty | 16/126 | 12.7% | 11.6 (16) | 7.9 (110) | 1/16 | 26/110 |
| before | 20m | 17/38 | 44.7% | 12.2 (17) | 13.4 (21) | 2/17 | 7/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1566 | 2 | 121 | 107/400 (26.8%) | 65 | 2 | 10 | 18 | 14 | 0 | 0 | 12 | 0 |
| before | 1574 | 2 | 123 | 107/400 (26.8%) | 72 | 3 | 20 | 7 | 13 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 47.0% | 22.540 | 4.380 | 0.420 | 0.122 | 0.762 | 0.302 | 0.580 | 0.748 | 0.265 | 0.427 | 0.440 | 0.973 | 0.482 | 0.713 | 1.080 | 0.360 | 56.1% | 26.2% | 17.7% |
| After | 400 | 47.0% | 22.540 | 4.380 | 0.420 | 0.122 | 0.762 | 0.302 | 0.580 | 0.748 | 0.265 | 0.427 | 0.440 | 0.973 | 0.482 | 0.713 | 1.080 | 0.360 | 56.1% | 26.2% | 17.7% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 41.8% | 23.297 | 4.510 | 0.385 | 0.083 | 0.738 | 0.307 | 0.545 | 0.743 | 0.245 | 0.453 | 0.393 | 0.970 | 0.497 | 0.703 | 1.077 | 0.362 | 56.7% | 26.1% | 17.1% |
| After | 400 | 41.8% | 23.297 | 4.510 | 0.385 | 0.083 | 0.738 | 0.307 | 0.545 | 0.743 | 0.245 | 0.453 | 0.393 | 0.970 | 0.497 | 0.703 | 1.077 | 0.362 | 56.7% | 26.1% | 17.1% |

**Changed since the previous run:** nothing beyond noise.

## expansive v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.5 ↓ | 7.6 ↓ | 2.3 | 15.0 | 0.1 | 2.8 ↓ | 4.0 ↓ | 4.8 ↓ | 4.5 ✓ | 0.2 | 22.8 | 6.1 | 0.5 | 0.7 | 53.5 | 5.1 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.3 | 0.2 | 0.5 | 56.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.1 | 0.4 | 0.1 | 75.6 ✓ | 0.990 | 0.215 ✓ | 0.033 ↓ | 0.237 ↑ | 0.505 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.9 | 0.4 | 0.8 | 0.3 | 0.6 | 2.8 | 1.5 | 0.2 | 0.4 | 0.3 | 2.8 | 0.1 | 2.6 | 0.4 | 49.6 | 415.6 | 1.5 | 0.5 | 0.2 | 0.1 | 42% (5% drawn) | 43.9% (5.1% drawn) | 0.66 | 97%/97% |
| before | 45.0 ↓ (-0.4) | 7.6 ↓ (+0.0) | 2.4 (+0.1) | 14.7 (-0.3) | 0.1 (+0.0) | 2.7 ↓ (-0.1) | 3.9 ↓ (-0.1) | 4.7 ↓ (-0.1) | 4.7 ✓ (+0.3) | 0.3 (+0.1*) | 24.4 (+1.7*) | 6.3 (+0.2) | 0.4 (-0.0) | 0.8 (+0.0) | 54.5 (+1.0) | 5.1 (+0.0) | 2.2 (-0.1) | 0.7 (+0.0) | 0.3 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.6 (+0.3*) | 0.1 (-0.0) | 0.3 (+0.0) | 0.2 (+0.0) | 0.5 (-0.0) | 54.5 (-2.3) | 0.8 (-0.1) | 0.0 (-0.0) | 0.5 (+0.0) | 0.0 (+0.0) | 0.2 (-0.0) | 0.7 (-0.1) | 0.4 (-0.1) | 1.2 (+0.1) | 0.4 (+0.0) | 0.1 (-0.0) | 76.4 ✓ (+0.8) | 1.040 (+0.1) | 0.233 ✓ (+0.0) | 0.043 ↓ (+0.0) | 0.258 ↑ (+0.0) | 0.507 (+0.0) | 0.3 (-0.0) | 0.1 (+0.0) | 0.7 (-0.0) | 0.1 (-0.0) | 0.1 (+0.0) | 1.3 (-0.1) | 0.2 (-0.0) | 0.8 (-0.0) | 0.7 (-0.0) | 0.4 (-0.0) | 0.9 (-0.1) | 0.4 (+0.0) | 0.8 (+0.0) | 0.3 (-0.0) | 0.5 (-0.1) | 2.7 (-0.1) | 1.4 (-0.0) | 0.2 (+0.0) | 0.4 (+0.0) | 0.3 (+0.0) | 2.6 (-0.2) | 0.1 (+0.0) | 2.4 (-0.1) | 0.3 (-0.0) | 49.8 (+0.2) | 417.7 (+2.1) | 1.6 (+0.1) | 0.4 (-0.0) | 0.1 (-0.1) | 0.1 (-0.0) | 46% (4% drawn) | 46.4% (4.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 50 | 15 | 2.0 | 8.1 | 8.1 | — | 3.96 | 3.60 | 14 | 0 | 5 | 17 | 14 | 51 | 53 | 26 | 21 | 22 | 5.9 | 0.55 | 33.1 | 10.1 | 2.4 |
| before | 0.58 (+0.1) | 48 (-2.7) | 17 (+2.5) | 2.3 (+0.3) | 7.8 (-0.3) | 7.8 (-0.3) | — | 3.85 (-0.1) | 3.73 (+0.1) | 13 (-1.3) | 0 (+0.0) | 5 (+0.7) | 16 (-0.9) | 18 (+4.1*) | 48 (-2.7) | 53 (+0.1) | 24 (-1.7) | 23 (+1.6) | 22 (-0.1) | 5.8 (-0.0) | 0.57 (+0.0) | 32.7 (-0.4) | 10.4 (+0.3) | 3.2 (+0.8) |

_Tries 4.5 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/140 | 6.4% | 11.3 (9) | 9.4 (131) | 0/9 | 42/131 |
| baseline | 20m | 7/23 | 30.4% | 17.8 (7) | 14.5 (16) | 2/7 | 10/16 |
| before | penalty | 10/128 | 7.8% | 10.8 (10) | 9.1 (118) | 0/10 | 35/118 |
| before | 20m | 11/31 | 35.5% | 16.2 (11) | 15.6 (20) | 1/11 | 15/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1565 | 2 | 128 | 115/400 (28.7%) | 86 | 3 | 13 | 11 | 9 | 0 | 1 | 5 | 0 |
| before | 1534 | 2 | 112 | 105/400 (26.3%) | 69 | 1 | 15 | 12 | 8 | 0 | 1 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 42.3% | 22.753 | 4.460 | 0.395 | 0.098 | 0.705 | 0.320 | 0.455 | 0.807 | 0.180 | 0.343 | 0.557 | 0.715 | 0.412 | 0.950 | 0.765 | 0.385 | 52.7% | 25.9% | 21.4% |
| After | 400 | 42.3% | 22.753 | 4.460 | 0.395 | 0.098 | 0.705 | 0.320 | 0.455 | 0.807 | 0.180 | 0.343 | 0.557 | 0.715 | 0.412 | 0.950 | 0.765 | 0.385 | 52.7% | 25.9% | 21.4% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 46.0% | 24.425 | 4.713 | 0.427 | 0.138 | 0.750 | 0.280 | 0.412 | 0.710 | 0.215 | 0.340 | 0.485 | 0.713 | 0.383 | 0.877 | 0.785 | 0.420 | 52.8% | 24.2% | 23.0% |
| After | 400 | 46.0% | 24.425 | 4.713 | 0.427 | 0.138 | 0.750 | 0.280 | 0.412 | 0.710 | 0.215 | 0.340 | 0.485 | 0.713 | 0.383 | 0.877 | 0.785 | 0.420 | 52.8% | 24.2% | 23.0% |

**Changed since the previous run:** nothing beyond noise.

## kick-chase v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.9 ↓ | 7.3 ↓ | 2.1 | 14.9 | 0.1 | 2.1 ↓ | 4.2 ↓ | 5.3 ↓ | 4.3 ✓ | 0.2 | 22.1 | 5.8 | 0.5 | 0.7 | 49.3 | 4.7 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.2 | 0.1 | 0.7 | 65.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.4 | 1.2 | 0.4 | 0.1 | 75.6 ✓ | 1.360 | 0.217 ✓ | 0.043 ↓ | 0.417 ↑ | 0.682 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 0.8 | 0.6 | 0.6 | 0.4 | 0.9 | 0.5 | 0.4 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 49.7 | 413.9 | 1.6 | 0.6 | 0.2 | 0.1 | 45% (6% drawn) | 45.1% (5.1% drawn) | 0.67 | 97%/97% |
| before | 43.4 ↓ (-0.5) | 7.3 ↓ (+0.0) | 2.2 (+0.1) | 14.3 (-0.6) | 0.1 (+0.0) | 2.0 ↓ (-0.1) | 4.2 ↓ (-0.0) | 5.2 ↓ (-0.1) | 4.6 ✓ (+0.3*) | 0.3 (+0.0) | 23.8 (+1.7*) | 5.8 (-0.0) | 0.5 (-0.0) | 0.7 (+0.0) | 50.8 (+1.5) | 4.7 (+0.0) | 2.1 (+0.1) | 0.6 (+0.0) | 0.3 (+0.0) | 0.0 (+0.0) | 0.0 (-0.0) | 2.5 (+0.2*) | 0.1 (+0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 0.6 (-0.1*) | 63.7 (-1.4) | 0.9 (+0.0) | 0.0 (-0.0) | 0.6 (+0.0) | 0.0 (-0.0) | 0.3 (-0.0) | 0.7 (-0.0) | 0.5 (+0.0) | 1.6 (+0.4) | 0.4 (-0.0) | 0.0 (-0.0) | 75.4 ✓ (-0.2) | 1.282 (-0.1) | 0.195 ↓ (-0.0) | 0.048 ↓ (+0.0) | 0.383 ↑ (-0.0) | 0.657 (-0.0) | 0.3 (+0.1) | 0.1 (+0.0) | 0.7 (+0.0) | 0.2 (+0.0) | 0.1 (-0.0) | 1.5 (+0.1) | 0.2 (-0.0) | 0.9 (-0.0) | 0.8 (-0.0) | 0.6 (+0.1) | 0.6 (+0.0) | 0.3 (-0.1*) | 0.9 (-0.0) | 0.6 (+0.1) | 0.4 (+0.0) | 2.9 (-0.0) | 1.6 (-0.0) | 0.2 (+0.0) | 0.4 (-0.0) | 0.2 (-0.0) | 2.8 (-0.0) | 0.2 (-0.0) | 2.6 (-0.0) | 0.4 (-0.0) | 49.0 (-0.7) | 417.6 (+3.7) | 1.6 (-0.0) | 0.5 (-0.1) | 0.2 (-0.0) | 0.1 (-0.0) | 45% (4% drawn) | 44.0% (4.6% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 50 | 13 | 1.6 | 7.9 | 7.9 | — | 3.91 | 3.40 | 14 | 0 | 4 | 17 | 13 | 53 | 61 | 23 | 16 | 23 | 5.6 | 0.86 | 32.8 | 8.8 | 3.4 |
| before | 0.59 (+0.1) | 48 (-2.7) | 14 (+1.2) | 2.0 (+0.4) | 7.8 (-0.0) | 7.8 (-0.0) | — | 3.87 (-0.0) | 3.48 (+0.1) | 13 (-1.4) | 0 (+0.0) | 4 (+0.3) | 16 (-0.6) | 18 (+5.1*) | 50 (-3.4*) | 60 (-0.3) | 23 (-0.3) | 17 (+0.6) | 23 (-0.0) | 5.5 (-0.0) | 0.82 (-0.0) | 32.6 (-0.2) | 9.1 (+0.3) | 3.7 (+0.3) |

_Tries 4.3 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/120 | 4.2% | 10.2 (5) | 7.6 (115) | 0/5 | 32/115 |
| baseline | 20m | 14/45 | 31.1% | 12.8 (14) | 14.9 (31) | 1/14 | 17/31 |
| before | penalty | 7/119 | 5.9% | 11.0 (7) | 7.8 (112) | 0/7 | 32/112 |
| before | 20m | 8/27 | 29.6% | 12.8 (8) | 17.8 (19) | 1/8 | 11/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1564 | 2 | 113 | 98/400 (24.5%) | 64 | 0 | 17 | 10 | 15 | 0 | 0 | 7 | 0 |
| before | 1610 | 2 | 135 | 119/400 (29.8%) | 87 | 0 | 20 | 12 | 11 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 44.5% | 22.133 | 4.275 | 0.393 | 0.095 | 0.710 | 0.282 | 0.618 | 0.757 | 0.150 | 0.495 | 0.385 | 0.850 | 0.557 | 0.613 | 0.935 | 0.420 | 60.6% | 23.0% | 16.4% |
| After | 400 | 44.5% | 22.133 | 4.275 | 0.393 | 0.095 | 0.710 | 0.282 | 0.618 | 0.757 | 0.150 | 0.495 | 0.385 | 0.850 | 0.557 | 0.613 | 0.935 | 0.420 | 60.6% | 23.0% | 16.4% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 45.0% | 23.793 | 4.580 | 0.370 | 0.107 | 0.710 | 0.338 | 0.537 | 0.718 | 0.140 | 0.555 | 0.395 | 0.800 | 0.632 | 0.630 | 0.887 | 0.333 | 60.3% | 22.7% | 17.0% |
| After | 400 | 45.0% | 23.793 | 4.580 | 0.370 | 0.107 | 0.710 | 0.338 | 0.537 | 0.718 | 0.140 | 0.555 | 0.395 | 0.800 | 0.632 | 0.630 | 0.887 | 0.333 | 60.3% | 22.7% | 17.0% |

**Changed since the previous run:** nothing beyond noise.

## all-out v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.2 ↓ | 8.1 ↓ | 2.3 | 16.2 | 0.1 | 3.1 ↓ | 4.2 ↓ | 4.3 ↓ | 4.8 ✓ | 0.3 | 24.8 | 6.0 | 0.5 | 0.7 | 56.0 | 4.5 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.5 | 44.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 74.4 ✓ | 0.955 | 0.225 ✓ | 0.033 ↓ | 0.255 ↑ | 0.443 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.7 | 0.4 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 49.9 | 421.0 | 1.6 | 0.6 | 0.2 | 0.1 | 48% (6% drawn) | 45.0% (4.1% drawn) | 0.67 | 97%/97% |
| before | 42.8 ↓ (-0.4) | 8.1 ↓ (-0.0) | 2.4 (+0.1) | 15.6 (-0.6) | 0.1 (-0.0*) | 3.0 ↓ (-0.1) | 4.3 ↓ (+0.1) | 4.4 ↓ (+0.1) | 5.0 ✓ (+0.2) | 0.3 (+0.0) | 25.4 (+0.6) | 6.0 (-0.0) | 0.5 (+0.0) | 0.8 (+0.1) | 58.3 (+2.3) | 4.7 (+0.2) | 2.1 (+0.1) | 0.6 (+0.0) | 0.3 (+0.1*) | 0.0 (+0.0) | 0.1 (+0.0) | 2.6 (+0.0) | 0.0 (-0.0) | 0.2 (+0.0) | 0.2 (+0.0) | 0.5 (-0.0) | 45.1 (+1.0) | 0.9 (-0.0) | 0.0 (-0.0) | 0.5 (+0.0) | 0.0 (-0.0) | 0.3 (-0.0) | 0.7 (-0.1) | 0.5 (+0.1) | 1.4 (-0.0) | 0.4 (+0.0) | 0.1 (+0.0) | 74.0 ✓ (-0.4) | 0.915 (-0.0) | 0.217 ✓ (-0.0) | 0.033 ↓ (+0.0) | 0.233 ↑ (-0.0) | 0.432 (-0.0) | 0.3 (-0.0) | 0.1 (+0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 1.3 (+0.1) | 0.2 (+0.0) | 0.8 (+0.1) | 0.6 (+0.1) | 0.4 (+0.0) | 0.6 (-0.0) | 0.4 (-0.0) | 0.7 (-0.0) | 0.3 (+0.0) | 0.4 (-0.1) | 2.6 (+0.1) | 1.4 (+0.1) | 0.1 (-0.0) | 0.4 (+0.0) | 0.2 (-0.0) | 2.9 (+0.1) | 0.2 (-0.0) | 2.7 (+0.1) | 0.4 (+0.0) | 50.0 (+0.0) | 424.3 (+3.3) | 1.6 (-0.0) | 0.5 (-0.1) | 0.2 (-0.0) | 0.1 (-0.0) | 50% (5% drawn) | 44.3% (5.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 50 | 17 | 2.1 | 7.9 | 7.9 | — | 4.25 | 3.85 | 13 | 0 | 10 | 15 | 11 | 50 | 48 | 28 | 24 | 21 | 5.7 | 0.56 | 32.5 | 9.3 | 5.0 |
| before | 0.51 (-0.1) | 45 (-4.8) | 14 (-2.5) | 1.9 (-0.3) | 8.2 (+0.3) | 8.2 (+0.3) | — | 4.24 (-0.0) | 3.86 (+0.0) | 13 (-0.2) | 0 (+0.0) | 9 (-1.3) | 15 (-0.1) | 15 (+3.5*) | 49 (-1.9) | 49 (+1.4) | 26 (-2.0) | 25 (+0.5) | 22 (+0.3) | 5.6 (-0.1) | 0.56 (+0.0) | 32.7 (+0.2) | 7.0 (-2.2) | 4.7 (-0.3) |

_Tries 4.8 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/120 | 8.3% | 10.8 (10) | 8.8 (110) | 0/10 | 38/110 |
| baseline | 20m | 12/34 | 35.3% | 13.7 (12) | 17.7 (22) | 0/12 | 14/22 |
| before | penalty | 3/121 | 2.5% | 10.9 (3) | 9.3 (118) | 0/3 | 44/118 |
| before | 20m | 16/42 | 38.1% | 15.0 (16) | 17.7 (26) | 0/16 | 13/26 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1588 | 2 | 135 | 123/400 (30.8%) | 77 | 5 | 18 | 9 | 17 | 0 | 0 | 9 | 0 |
| before | 1626 | 2 | 129 | 113/400 (28.2%) | 82 | 1 | 17 | 14 | 11 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 48.0% | 24.777 | 4.810 | 0.410 | 0.102 | 0.740 | 0.338 | 0.443 | 0.815 | 0.140 | 0.325 | 0.453 | 0.525 | 0.347 | 0.655 | 0.703 | 0.403 | 47.9% | 27.7% | 24.4% |
| After | 400 | 48.0% | 24.777 | 4.810 | 0.410 | 0.102 | 0.740 | 0.338 | 0.443 | 0.815 | 0.140 | 0.325 | 0.453 | 0.525 | 0.347 | 0.655 | 0.703 | 0.403 | 47.9% | 27.7% | 24.4% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 49.5% | 25.425 | 4.963 | 0.438 | 0.128 | 0.848 | 0.323 | 0.383 | 0.735 | 0.165 | 0.330 | 0.388 | 0.590 | 0.360 | 0.630 | 0.680 | 0.395 | 49.4% | 25.7% | 24.9% |
| After | 400 | 49.5% | 25.425 | 4.963 | 0.438 | 0.128 | 0.848 | 0.323 | 0.383 | 0.735 | 0.165 | 0.330 | 0.388 | 0.590 | 0.360 | 0.630 | 0.680 | 0.395 | 49.4% | 25.7% | 24.9% |

**Changed since the previous run:** nothing beyond noise.

## rush v slide

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.3 ↓ | 7.3 ↓ | 1.8 | 20.6 | 0.1 | 2.6 ↓ | 4.2 ↓ | 5.1 ↓ | 4.7 ✓ | 0.3 | 24.6 | 8.0 | 0.5 | 0.7 | 49.0 | 4.6 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.3 | 0.2 | 0.6 | 59.0 | 1.2 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.5 | 0.1 | 74.9 ✓ | 1.265 | 0.295 ✓ | 0.045 ↓ | 0.297 ↑ | 0.627 | 0.4 | 0.1 | 0.6 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.9 | 0.4 | 0.7 | 0.4 | 0.9 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.1 | 421.7 | 1.6 | 0.5 | 0.1 | 0.1 | 51% (5% drawn) | 48.8% (4.3% drawn) | 0.65 | 97%/97% |
| before | 43.8 ↓ (-0.5) | 7.3 ↓ (+0.0) | 1.8 (+0.0) | 20.1 (-0.5) | 0.1 (+0.0) | 2.6 ↓ (+0.0) | 4.0 ↓ (-0.2) | 5.0 ↓ (-0.2) | 5.0 ✓ (+0.2) | 0.3 (-0.0) | 25.8 (+1.1) | 8.0 (+0.1) | 0.5 (+0.1) | 0.7 (+0.0) | 50.3 (+1.3) | 4.8 (+0.1) | 2.2 (+0.2) | 0.6 (+0.0) | 0.3 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 2.7 (+0.1) | 0.1 (+0.0) | 0.3 (-0.0) | 0.2 (-0.0) | 0.5 (-0.1) | 56.2 (-2.8) | 1.2 (-0.0) | 0.1 (+0.0) | 0.5 (+0.1) | 0.0 (+0.0) | 0.3 (-0.0) | 0.8 (+0.0) | 0.6 (+0.0) | 1.5 (-0.1) | 0.4 (-0.1) | 0.1 (+0.0) | 75.9 ✓ (+1.1) | 1.040 (-0.2*) | 0.217 ✓ (-0.1*) | 0.022 ↓ (-0.0) | 0.237 ↑ (-0.1) | 0.563 (-0.1) | 0.4 (+0.0) | 0.1 (-0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 1.4 (+0.1) | 0.2 (+0.0) | 0.8 (-0.0) | 0.9 (-0.0) | 0.4 (-0.0) | 0.7 (+0.0) | 0.4 (-0.0) | 0.7 (-0.2*) | 0.4 (+0.0) | 0.4 (-0.0) | 2.8 (+0.0) | 1.5 (+0.0) | 0.1 (-0.0) | 0.4 (+0.0) | 0.2 (-0.0) | 2.6 (-0.1) | 0.2 (+0.0) | 2.5 (-0.0) | 0.3 (-0.1) | 50.4 (+0.3) | 425.2 (+3.5) | 1.6 (-0.0) | 0.5 (-0.0) | 0.2 (+0.0) | 0.1 (-0.0) | 49% (6% drawn) | 47.6% (5.5% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 46 | 17 | 2.3 | 8.0 | 8.0 | — | 3.84 | 3.46 | 15 | 0 | 5 | 21 | 11 | 49 | 57 | 22 | 20 | 23 | 5.6 | 0.65 | 32.8 | 7.5 | 1.8 |
| before | 0.59 (+0.0) | 44 (-2.8) | 11 (-6.3*) | 1.9 (-0.4) | 7.9 (-0.1) | 7.9 (-0.1) | — | 3.77 (-0.1) | 3.54 (+0.1) | 13 (-1.6) | 0 (+0.0) | 5 (+0.3) | 18 (-2.7*) | 16 (+5.6*) | 47 (-1.5) | 56 (-1.1) | 22 (-0.0) | 21 (+1.1) | 22 (-0.8) | 5.6 (+0.0) | 0.65 (+0.0) | 32.3 (-0.5) | 8.7 (+1.2) | 2.4 (+0.5) |

_Tries 4.7 and last tackles 5.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/149 | 8.1% | 11.3 (12) | 8.0 (137) | 0/12 | 21/137 |
| baseline | 20m | 10/31 | 32.3% | 17.4 (10) | 8.5 (21) | 1/10 | 1/21 |
| before | penalty | 11/146 | 7.5% | 10.9 (11) | 8.3 (135) | 0/11 | 26/135 |
| before | 20m | 4/26 | 15.4% | 15.6 (4) | 11.0 (22) | 0/4 | 6/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1707 | 2 | 150 | 120/400 (30.0%) | 89 | 1 | 17 | 16 | 19 | 0 | 0 | 8 | 0 |
| before | 1696 | 2 | 158 | 139/400 (34.8%) | 107 | 2 | 9 | 15 | 17 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 50.7% | 24.635 | 4.718 | 0.340 | 0.107 | 0.708 | 0.375 | 0.490 | 0.843 | 0.212 | 0.370 | 0.440 | 0.863 | 0.430 | 0.688 | 0.943 | 0.420 | 57.5% | 22.4% | 20.1% |
| After | 400 | 50.7% | 24.635 | 4.718 | 0.340 | 0.107 | 0.708 | 0.375 | 0.490 | 0.843 | 0.212 | 0.370 | 0.440 | 0.863 | 0.430 | 0.688 | 0.943 | 0.420 | 57.5% | 22.4% | 20.1% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 48.8% | 25.777 | 4.960 | 0.380 | 0.105 | 0.748 | 0.395 | 0.450 | 0.843 | 0.198 | 0.370 | 0.435 | 0.853 | 0.425 | 0.728 | 0.718 | 0.417 | 56.4% | 22.4% | 21.2% |
| After | 400 | 48.8% | 25.777 | 4.960 | 0.380 | 0.105 | 0.748 | 0.395 | 0.450 | 0.843 | 0.198 | 0.370 | 0.435 | 0.853 | 0.425 | 0.728 | 0.718 | 0.417 | 56.4% | 22.4% | 21.2% |

**Changed since the previous run:** nothing beyond noise.

## compressed v slide

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.2 ↓ | 7.8 ↓ | 2.3 | 15.8 | 0.1 | 2.5 ↓ | 4.0 ↓ | 5.1 ↓ | 4.5 ✓ | 0.2 | 23.3 | 6.0 | 0.5 | 0.7 | 50.0 | 4.7 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.7 | 57.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.6 | 0.4 | 0.1 | 76.1 ✓ | 1.242 | 0.255 ✓ | 0.040 ↓ | 0.340 ↑ | 0.608 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 0.7 | 0.4 | 0.8 | 0.4 | 0.9 | 0.4 | 0.5 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.3 | 417.5 | 1.6 | 0.5 | 0.2 | 0.1 | 49% (4% drawn) | 47.4% (5.0% drawn) | 0.67 | 97%/97% |
| before | 43.8 ↓ (-0.4) | 7.7 ↓ (-0.0) | 2.3 (-0.0) | 15.1 (-0.7*) | 0.1 (-0.0) | 2.5 ↓ (-0.0) | 4.1 ↓ (+0.0) | 5.0 ↓ (-0.1) | 4.6 ✓ (+0.1) | 0.3 (+0.1*) | 24.0 (+0.7) | 5.8 (-0.2) | 0.5 (-0.1) | 0.8 (+0.1) | 55.8 (+5.8) | 4.9 (+0.1) | 2.1 (+0.1) | 0.6 (-0.0) | 0.2 (-0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 2.5 (+0.1) | 0.1 (-0.0) | 0.3 (+0.1) | 0.2 (+0.0) | 0.6 (-0.0) | 56.8 (-0.8) | 0.8 (-0.1) | 0.0 (+0.0) | 0.5 (-0.0) | 0.0 (-0.0) | 0.2 (-0.1) | 0.7 (-0.1) | 0.5 (+0.0) | 1.2 (-0.4) | 0.4 (-0.0) | 0.1 (-0.0) | 75.8 ✓ (-0.3) | 1.123 (-0.1) | 0.217 ✓ (-0.0) | 0.035 ↓ (-0.0) | 0.313 ↑ (-0.0) | 0.557 (-0.1) | 0.3 (-0.1) | 0.1 (+0.0) | 0.7 (-0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 1.5 (+0.1) | 0.2 (-0.0) | 0.9 (+0.0) | 0.8 (+0.1) | 0.4 (-0.0) | 0.8 (-0.1) | 0.5 (+0.0) | 0.8 (-0.1) | 0.3 (-0.0) | 0.5 (-0.0) | 2.9 (+0.0) | 1.5 (-0.0) | 0.2 (+0.0) | 0.4 (-0.0) | 0.2 (+0.0) | 2.7 (+0.1) | 0.2 (-0.0) | 2.5 (+0.0) | 0.3 (+0.0) | 50.0 (-0.4) | 418.7 (+1.2) | 1.6 (-0.0) | 0.5 (-0.0) | 0.2 (+0.0) | 0.1 (+0.0) | 48% (4% drawn) | 45.6% (4.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 48 | 14 | 1.9 | 8.2 | 8.2 | — | 4.13 | 3.62 | 16 | 0 | 4 | 17 | 12 | 51 | 57 | 23 | 20 | 22 | 5.6 | 0.70 | 33.1 | 7.2 | 4.8 |
| before | 0.58 (+0.1) | 48 (+0.5) | 16 (+2.3) | 1.9 (-0.0) | 8.0 (-0.1) | 8.0 (-0.1) | — | 3.97 (-0.2) | 3.75 (+0.1) | 14 (-1.9) | 0 (+0.0) | 5 (+0.6) | 15 (-1.5) | 18 (+5.8*) | 48 (-3.1) | 56 (-0.9) | 23 (-0.5) | 21 (+1.4) | 23 (+0.7) | 5.5 (-0.1) | 0.68 (-0.0) | 32.5 (-0.6) | 7.9 (+0.7) | 3.5 (-1.3) |

_Tries 4.5 and last tackles 5.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/118 | 5.9% | 9.2 (7) | 8.2 (111) | 0/7 | 31/111 |
| baseline | 20m | 11/32 | 34.4% | 12.4 (11) | 14.1 (21) | 0/11 | 9/21 |
| before | penalty | 5/99 | 5.1% | 11.3 (5) | 8.0 (94) | 0/5 | 29/94 |
| before | 20m | 9/26 | 34.6% | 15.4 (9) | 18.0 (17) | 1/9 | 6/17 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1616 | 2 | 148 | 127/400 (31.8%) | 95 | 2 | 18 | 12 | 12 | 0 | 0 | 9 | 0 |
| before | 1593 | 2 | 127 | 114/400 (28.5%) | 79 | 1 | 13 | 15 | 14 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 49.3% | 23.253 | 4.527 | 0.417 | 0.117 | 0.708 | 0.370 | 0.550 | 0.807 | 0.150 | 0.385 | 0.500 | 0.682 | 0.430 | 0.828 | 0.897 | 0.440 | 56.9% | 23.0% | 20.0% |
| After | 400 | 49.3% | 23.253 | 4.527 | 0.417 | 0.117 | 0.708 | 0.370 | 0.550 | 0.807 | 0.150 | 0.385 | 0.500 | 0.682 | 0.430 | 0.828 | 0.897 | 0.440 | 56.9% | 23.0% | 20.0% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 47.8% | 23.965 | 4.635 | 0.390 | 0.135 | 0.830 | 0.318 | 0.537 | 0.705 | 0.188 | 0.335 | 0.455 | 0.770 | 0.403 | 0.767 | 0.810 | 0.463 | 56.1% | 22.5% | 21.4% |
| After | 400 | 47.8% | 23.965 | 4.635 | 0.390 | 0.135 | 0.830 | 0.318 | 0.537 | 0.705 | 0.188 | 0.335 | 0.455 | 0.770 | 0.403 | 0.767 | 0.810 | 0.463 | 56.1% | 22.5% | 21.4% |

**Changed since the previous run:** nothing beyond noise.

## Balanced, direct plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.1 ↓ | 8.3 ↓ | 2.1 | 15.9 | 0.1 | 2.8 ↓ | 4.0 ↓ | 5.0 ↓ | 4.7 ✓ | 0.2 | 24.5 | 6.3 | 0.6 | 0.7 | 47.0 | 4.0 | 1.7 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.3 | 0.2 | 0.6 | 52.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.4 | 1.0 | 0.4 | 0.1 | 76.3 ✓ | 1.245 | 0.295 ✓ | 0.052 ✓ | 0.278 ↑ | 0.620 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 0.7 | 0.4 | 0.7 | 0.4 | 0.9 | 0.4 | 0.5 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.3 | 49.9 | 418.6 | 1.4 | 0.5 | 0.2 | 0.1 | 52% (4% drawn) | 51.0% (4.4% drawn) | 0.67 | 97%/97% |
| before | 43.5 ↓ (-0.6*) | 8.2 ↓ (-0.0) | 2.1 (-0.0) | 15.3 (-0.6) | 0.1 (-0.0) | 2.6 ↓ (-0.2) | 4.0 ↓ (+0.0) | 4.7 ↓ (-0.3*) | 5.0 ✓ (+0.2) | 0.3 (+0.0) | 25.7 (+1.3) | 6.0 (-0.3) | 0.6 (+0.0) | 0.8 (+0.1) | 50.5 (+3.5) | 4.2 (+0.2) | 1.9 (+0.2) | 0.5 (-0.0) | 0.2 (+0.1) | 0.0 (+0.0) | 0.1 (+0.0) | 2.7 (+0.2) | 0.1 (-0.0) | 0.3 (-0.0) | 0.2 (-0.0) | 0.5 (-0.0) | 51.3 (-1.2) | 0.9 (+0.0) | 0.0 (+0.0) | 0.5 (+0.1) | 0.0 (+0.0) | 0.3 (+0.0) | 0.8 (+0.0) | 0.4 (-0.0) | 1.0 (+0.0) | 0.4 (-0.0) | 0.1 (-0.0) | 75.9 ✓ (-0.4) | 1.150 (-0.1) | 0.260 ✓ (-0.0) | 0.043 ↓ (-0.0) | 0.302 ↑ (+0.0) | 0.545 (-0.1) | 0.3 (+0.0) | 0.2 (+0.0) | 0.7 (+0.0) | 0.1 (-0.0) | 0.0 (-0.0) | 1.4 (-0.1) | 0.2 (-0.0) | 0.8 (-0.0) | 0.7 (+0.0) | 0.4 (-0.0) | 0.7 (-0.1) | 0.4 (-0.0) | 0.8 (-0.1*) | 0.4 (+0.0) | 0.4 (-0.1) | 2.7 (-0.0) | 1.4 (-0.0) | 0.2 (-0.0) | 0.4 (+0.0) | 0.2 (+0.0) | 2.7 (+0.1) | 0.2 (-0.0) | 2.5 (+0.0) | 0.3 (+0.0) | 50.1 (+0.3) | 422.0 (+3.4) | 1.4 (+0.0) | 0.4 (-0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 50% (5% drawn) | 49.0% (5.1% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 45 | 14 | 2.1 | 7.9 | 7.9 | — | 4.29 | 3.98 | 16 | 8 | 5 | 17 | 11 | 44 | 55 | 24 | 21 | 29 | 5.3 | 0.76 | 32.8 | 7.4 | 2.5 |
| before | 0.56 (-0.0) | 48 (+2.8) | 15 (+0.3) | 2.0 (-0.1) | 7.7 (-0.2) | 7.7 (-0.2) | — | 4.29 (-0.0) | 3.94 (-0.0) | 13 (-2.7*) | 8 (+0.1) | 4 (-0.7) | 15 (-1.9) | 15 (+4.6*) | 44 (+0.5) | 54 (-0.8) | 25 (+0.7) | 21 (+0.1) | 30 (+1.1*) | 5.2 (-0.1) | 0.76 (+0.0) | 32.5 (-0.2) | 11.1 (+3.7) | 3.7 (+1.2) |

_Tries 4.7 and last tackles 5.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/117 | 6.0% | 14.5 (7) | 9.5 (110) | 1/7 | 40/110 |
| baseline | 20m | 10/27 | 37.0% | 13.1 (10) | 11.7 (17) | 1/10 | 6/17 |
| before | penalty | 8/130 | 6.2% | 12.6 (8) | 9.1 (122) | 0/8 | 40/122 |
| before | 20m | 9/27 | 33.3% | 11.1 (9) | 12.2 (18) | 0/9 | 9/18 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1553 | 2 | 131 | 115/400 (28.7%) | 79 | 2 | 15 | 9 | 17 | 0 | 2 | 7 | 0 |
| before | 1581 | 2 | 131 | 115/400 (28.7%) | 91 | 4 | 13 | 6 | 11 | 0 | 2 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 44.5% | 23.140 | 4.480 | 0.365 | 0.105 | 0.698 | 0.355 | 0.573 | 0.745 | 0.210 | 0.398 | 0.422 | 0.718 | 0.432 | 0.690 | 0.830 | 0.455 | 54.9% | 24.2% | 20.9% |
| After | 400 | 51.5% | 24.453 | 4.735 | 0.417 | 0.135 | 0.662 | 0.328 | 0.475 | 0.770 | 0.200 | 0.385 | 0.480 | 0.660 | 0.430 | 0.743 | 0.895 | 0.427 | 55.0% | 24.4% | 20.6% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 41.3% | 23.652 | 4.590 | 0.448 | 0.135 | 0.782 | 0.280 | 0.470 | 0.777 | 0.190 | 0.380 | 0.430 | 0.688 | 0.415 | 0.713 | 0.797 | 0.385 | 53.8% | 24.9% | 21.3% |
| After | 400 | 50.2% | 25.747 | 4.965 | 0.432 | 0.158 | 0.790 | 0.328 | 0.460 | 0.772 | 0.198 | 0.385 | 0.427 | 0.672 | 0.425 | 0.670 | 0.767 | 0.398 | 54.2% | 25.1% | 20.7% |

**Changed since the previous run:** baseline: completion 74.8 → 76.3 (+1.5*); baseline: coverMisses 0.2 → 0.2 (-0.1*); before: tries 4.6 → 5.0 (+0.4*); before: points 23.7 → 25.7 (+2.1*); before: goals 2.4 → 2.7 (+0.3*); before: penaltiesWaived 0.0 → 0.0 (+0.0*); before: binSwing 1.7 → 1.0 (-0.8*); before: completion 74.3 → 75.9 (+1.6*); before: possession 49.1 → 50.1 (+1.0*); before: elapsedSeconds 417.5 → 422.0 (+4.4*)

## Tight, direct plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 7.3 ↓ | 1.7 | 16.2 | 0.1 | 2.3 ↓ | 3.7 ↓ | 5.0 ↓ | 4.3 ✓ | 0.3 | 22.4 | 6.9 | 0.5 | 0.6 | 43.5 | 4.9 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.3 | 0.7 | 63.7 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 77.7 ✓ | 1.452 | 0.307 ↑ | 0.048 ↓ | 0.410 ↑ | 0.688 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.4 | 0.6 | 0.4 | 1.2 | 0.4 | 0.4 | 2.9 | 1.5 | 0.2 | 0.3 | 0.1 | 2.4 | 0.1 | 2.3 | 0.3 | 50.2 | 410.8 | 1.2 | 0.2 | 0.1 | 0.1 | 49% (6% drawn) | 48.1% (4.8% drawn) | 0.67 | 96%/96% |
| before | 48.5 ↓ (-0.6*) | 7.3 ↓ (-0.0) | 1.7 (+0.0) | 15.7 (-0.4) | 0.1 (-0.0) | 2.3 ↓ (-0.1) | 3.7 ↓ (-0.0) | 5.1 ↓ (+0.1) | 4.6 ✓ (+0.3*) | 0.3 (+0.0) | 23.8 (+1.3*) | 6.7 (-0.2) | 0.6 (+0.0) | 0.7 (+0.1) | 46.5 (+3.0) | 4.9 (+0.1) | 2.3 (+0.1) | 0.5 (-0.0) | 0.2 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.5 (+0.1) | 0.1 (-0.0) | 0.4 (+0.0) | 0.3 (+0.0) | 0.7 (-0.1) | 64.4 (+0.6) | 0.9 (-0.0) | 0.0 (+0.0) | 0.6 (-0.0) | 0.0 (-0.0) | 0.3 (-0.0) | 0.8 (-0.1) | 0.6 (+0.0) | 1.5 (-0.2) | 0.3 (-0.1) | 0.1 (-0.0) | 78.5 ✓ (+0.8) | 1.405 (-0.0) | 0.310 ↑ (+0.0) | 0.045 ↓ (-0.0) | 0.372 ↑ (-0.0) | 0.677 (-0.0) | 0.3 (-0.0) | 0.1 (-0.0) | 0.6 (+0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 1.5 (+0.0) | 0.2 (-0.0) | 0.9 (+0.0) | 1.1 (+0.0) | 0.5 (+0.1) | 0.6 (+0.0) | 0.3 (-0.0) | 1.2 (-0.0) | 0.4 (+0.1) | 0.3 (-0.0) | 2.9 (+0.0) | 1.6 (+0.1) | 0.2 (+0.0) | 0.4 (+0.0) | 0.2 (+0.0) | 2.5 (+0.0) | 0.1 (-0.0) | 2.3 (-0.0) | 0.3 (+0.0) | 50.8 (+0.6) | 415.7 (+4.9*) | 1.2 (-0.0) | 0.3 (+0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 53% (4% drawn) | 50.0% (4.4% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 50 | 19 | 1.8 | 7.8 | 7.8 | — | 3.67 | 3.64 | 13 | 7 | 4 | 17 | 14 | 44 | 54 | 30 | 17 | 29 | 5.2 | 0.52 | 34.0 | 6.8 | 1.8 |
| before | 0.61 (+0.1) | 52 (+2.3) | 16 (-3.0) | 2.2 (+0.4) | 7.8 (-0.0) | 7.8 (-0.0) | — | 3.63 (-0.0) | 3.68 (+0.0) | 13 (-0.3) | 8 (+0.7) | 3 (-1.0) | 17 (-0.7) | 19 (+5.2*) | 40 (-3.8*) | 54 (+0.3) | 30 (+0.2) | 16 (-0.5) | 29 (+0.5) | 5.2 (+0.0) | 0.52 (+0.0) | 33.9 (-0.1) | 6.2 (-0.7) | 1.0 (-0.8) |

_Tries 4.3 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/129 | 8.5% | 11.1 (11) | 8.7 (118) | 0/11 | 29/118 |
| baseline | 20m | 16/40 | 40.0% | 10.4 (16) | 11.7 (24) | 0/16 | 11/24 |
| before | penalty | 5/114 | 4.4% | 14.0 (5) | 8.3 (109) | 1/5 | 28/109 |
| before | 20m | 13/41 | 31.7% | 10.8 (13) | 12.9 (28) | 0/13 | 11/28 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1560 | 2 | 129 | 109/400 (27.3%) | 84 | 3 | 6 | 7 | 22 | 0 | 1 | 6 | 0 |
| before | 1569 | 2 | 118 | 102/400 (25.5%) | 75 | 2 | 12 | 14 | 4 | 0 | 2 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 49.8% | 22.025 | 4.220 | 0.350 | 0.120 | 0.605 | 0.323 | 0.578 | 0.833 | 0.280 | 0.455 | 0.320 | 1.157 | 0.500 | 0.565 | 1.245 | 0.372 | 54.7% | 28.7% | 16.6% |
| After | 400 | 48.8% | 22.435 | 4.303 | 0.325 | 0.107 | 0.580 | 0.323 | 0.605 | 0.840 | 0.250 | 0.375 | 0.355 | 1.065 | 0.432 | 0.557 | 1.222 | 0.380 | 53.6% | 29.6% | 16.9% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 43.8% | 23.495 | 4.530 | 0.360 | 0.107 | 0.708 | 0.282 | 0.540 | 0.792 | 0.285 | 0.477 | 0.310 | 1.153 | 0.527 | 0.535 | 1.137 | 0.395 | 54.4% | 28.1% | 17.5% |
| After | 400 | 52.5% | 23.780 | 4.588 | 0.365 | 0.085 | 0.662 | 0.295 | 0.535 | 0.782 | 0.275 | 0.435 | 0.350 | 1.077 | 0.492 | 0.585 | 1.195 | 0.330 | 53.8% | 29.8% | 16.3% |

**Changed since the previous run:** baseline: bothSidesShared 0.3 → 0.2 (-0.1*)

## Expansive, width plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.2 ↓ | 7.4 ↓ | 2.2 | 15.5 | 0.1 | 3.2 ↓ | 4.0 ↓ | 4.1 ↓ | 4.3 ✓ | 0.3 | 22.1 | 6.5 | 0.6 | 0.7 | 55.3 | 4.6 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.2 | 0.1 | 0.2 | 0.1 | 0.5 | 48.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.8 | 0.6 | 1.5 | 0.5 | 0.1 | 74.4 ✓ | 0.910 | 0.198 ↓ | 0.028 ↓ | 0.228 ↑ | 0.458 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.2 | 0.7 | 0.6 | 0.3 | 0.8 | 0.4 | 0.7 | 0.3 | 0.5 | 2.6 | 1.2 | 0.1 | 0.4 | 0.2 | 2.6 | 0.1 | 2.4 | 0.4 | 50.1 | 411.4 | 1.3 | 0.4 | 0.1 | 0.1 | 50% (7% drawn) | 48.9% (6.8% drawn) | 0.67 | 96%/96% |
| before | 45.5 ↓ (-0.8*) | 7.5 ↓ (+0.1) | 2.2 (-0.0) | 15.5 (-0.1) | 0.1 (+0.0) | 3.1 ↓ (-0.1) | 3.9 ↓ (-0.1) | 4.1 ↓ (-0.0) | 4.7 ✓ (+0.4*) | 0.3 (+0.0) | 24.3 (+2.2*) | 6.6 (+0.1) | 0.6 (+0.0) | 0.8 (+0.1) | 55.5 (+0.3) | 4.6 (+0.0) | 2.0 (+0.0) | 0.5 (-0.0) | 0.2 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.5 (+0.2*) | 0.1 (-0.0) | 0.2 (-0.0) | 0.1 (-0.0) | 0.4 (-0.1*) | 46.4 (-1.8) | 0.9 (+0.1) | 0.0 (-0.0) | 0.6 (+0.0) | 0.0 (+0.0) | 0.3 (+0.1) | 0.8 (+0.1) | 0.6 (-0.1) | 1.6 (+0.1) | 0.4 (-0.0) | 0.1 (-0.0) | 75.3 ✓ (+0.9) | 0.775 (-0.1*) | 0.150 ↓ (-0.0) | 0.035 ↓ (+0.0) | 0.203 ↑ (-0.0) | 0.388 (-0.1) | 0.3 (-0.0) | 0.1 (+0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 1.1 (-0.0) | 0.1 (-0.0) | 0.7 (-0.1) | 0.6 (-0.0) | 0.3 (+0.0) | 0.9 (+0.0) | 0.4 (+0.0) | 0.6 (-0.1) | 0.3 (+0.0) | 0.5 (+0.0) | 2.5 (-0.1) | 1.2 (-0.0) | 0.1 (-0.0) | 0.4 (+0.0) | 0.2 (-0.0) | 2.6 (-0.1) | 0.1 (-0.0) | 2.4 (+0.0) | 0.3 (-0.1) | 50.3 (+0.2) | 417.3 (+5.9*) | 1.3 (+0.0) | 0.3 (-0.0) | 0.1 (+0.0) | 0.1 (+0.0) | 51% (5% drawn) | 50.2% (4.8% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 46 | 14 | 1.9 | 7.8 | 7.8 | — | 3.90 | 3.50 | 13 | 5 | 7 | 15 | 11 | 49 | 45 | 28 | 27 | 30 | 5.6 | 0.42 | 33.7 | 7.7 | 4.2 |
| before | 0.55 (+0.0) | 45 (-1.0) | 14 (+0.7) | 1.9 (+0.1) | 7.8 (+0.0) | 7.8 (+0.0) | — | 3.86 (-0.0) | 3.68 (+0.2) | 10 (-2.4*) | 7 (+1.6*) | 5 (-1.2) | 15 (-0.4) | 18 (+6.6*) | 45 (-4.2*) | 45 (-0.1) | 28 (-0.7) | 28 (+0.8) | 30 (+0.3) | 5.7 (+0.0) | 0.42 (+0.0) | 33.5 (-0.2) | 5.4 (-2.3) | 2.7 (-1.5) |

_Tries 4.3 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/118 | 8.5% | 11.8 (10) | 8.2 (108) | 0/10 | 28/108 |
| baseline | 20m | 15/44 | 34.1% | 13.6 (15) | 19.3 (29) | 1/15 | 11/29 |
| before | penalty | 9/123 | 7.3% | 11.5 (9) | 9.1 (114) | 0/9 | 39/114 |
| before | 20m | 5/29 | 17.2% | 10.5 (5) | 18.0 (24) | 0/5 | 9/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1514 | 2 | 117 | 100/400 (25.0%) | 71 | 4 | 11 | 13 | 13 | 0 | 1 | 4 | 0 |
| before | 1537 | 2 | 113 | 100/400 (25.0%) | 74 | 3 | 10 | 9 | 7 | 0 | 1 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 49.5% | 22.448 | 4.355 | 0.420 | 0.098 | 0.700 | 0.305 | 0.410 | 0.728 | 0.158 | 0.265 | 0.480 | 0.662 | 0.297 | 0.782 | 0.725 | 0.383 | 45.1% | 28.3% | 26.6% |
| After | 400 | 50.2% | 22.117 | 4.298 | 0.375 | 0.105 | 0.735 | 0.292 | 0.395 | 0.762 | 0.145 | 0.260 | 0.485 | 0.603 | 0.292 | 0.823 | 0.718 | 0.357 | 44.7% | 28.4% | 26.8% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 51.0% | 23.988 | 4.678 | 0.367 | 0.113 | 0.733 | 0.278 | 0.360 | 0.750 | 0.158 | 0.250 | 0.535 | 0.605 | 0.297 | 0.830 | 0.662 | 0.400 | 45.3% | 28.1% | 26.6% |
| After | 400 | 50.7% | 24.282 | 4.723 | 0.383 | 0.122 | 0.790 | 0.282 | 0.347 | 0.823 | 0.125 | 0.275 | 0.527 | 0.557 | 0.325 | 0.855 | 0.613 | 0.372 | 44.7% | 27.7% | 27.7% |

**Changed since the previous run:** nothing beyond noise.

## Kick-chase, kicking plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.4 ↓ | 7.0 ↓ | 2.2 | 14.0 | 0.1 | 1.6 ↓ | 4.3 ↓ | 6.7 ↓ | 4.4 ✓ | 0.2 | 22.7 | 5.7 | 0.5 | 0.8 | 54.5 | 4.5 | 2.0 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.1 | 0.0 | 0.7 | 65.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.4 | 0.1 | 77.3 ✓ | 1.140 | 0.117 ↓ | 0.028 ↓ | 0.420 ↑ | 0.575 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 1.1 | 0.4 | 0.6 | 0.4 | 1.0 | 2.8 | 1.8 | 0.2 | 0.3 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.3 | 414.2 | 1.5 | 0.5 | 0.2 | 0.1 | 50% (6% drawn) | 48.8% (7.0% drawn) | 0.67 | 97%/97% |
| before | 42.7 ↓ (-0.7*) | 7.1 ↓ (+0.1) | 2.0 (-0.1) | 14.0 (+0.0) | 0.1 (-0.0) | 1.6 ↓ (-0.1) | 4.3 ↓ (+0.1) | 6.5 ↓ (-0.2) | 4.7 ✓ (+0.3*) | 0.3 (+0.1) | 24.4 (+1.7*) | 5.5 (-0.2) | 0.5 (+0.0) | 0.8 (+0.0) | 57.3 (+2.8) | 4.7 (+0.2) | 2.1 (+0.1) | 0.6 (+0.0) | 0.3 (+0.1) | 0.0 (+0.0) | 0.1 (-0.0) | 2.5 (+0.1) | 0.1 (+0.0) | 0.1 (-0.0) | 0.0 (+0.0) | 0.6 (-0.1) | 63.5 (-1.5) | 0.9 (+0.1) | 0.0 (-0.0) | 0.5 (-0.0) | 0.0 (+0.0) | 0.2 (+0.0) | 0.7 (+0.0) | 0.6 (+0.0) | 1.5 (+0.0) | 0.4 (-0.0) | 0.1 (-0.0) | 77.0 ✓ (-0.3) | 0.998 (-0.1*) | 0.090 ↓ (-0.0) | 0.035 ↓ (+0.0) | 0.362 ↑ (-0.1) | 0.510 (-0.1) | 0.4 (-0.0) | 0.1 (+0.0) | 0.7 (+0.0) | 0.1 (-0.0) | 0.0 (-0.0) | 1.3 (+0.0) | 0.1 (-0.0) | 0.8 (-0.1) | 0.6 (+0.0) | 0.4 (-0.0) | 1.0 (-0.1) | 0.4 (+0.0) | 0.5 (-0.1) | 0.3 (-0.1) | 0.9 (-0.1) | 2.8 (-0.0) | 1.7 (-0.0) | 0.1 (-0.0) | 0.4 (+0.0) | 0.2 (-0.0) | 2.7 (+0.0) | 0.2 (-0.0) | 2.5 (-0.0) | 0.4 (+0.0) | 50.5 (+0.1) | 419.3 (+5.1*) | 1.6 (+0.0) | 0.5 (+0.0) | 0.1 (-0.0) | 0.1 (+0.0) | 51% (6% drawn) | 51.1% (6.6% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 50 | 15 | 1.9 | 8.0 | 8.0 | — | 3.69 | 3.30 | 15 | 0 | 4 | 16 | 14 | 51 | 68 | 20 | 12 | 23 | 5.5 | 2.40 | 31.1 | 8.7 | 2.7 |
| before | 0.55 (+0.0) | 45 (-4.5) | 14 (-0.8) | 1.9 (+0.0) | 7.9 (-0.1) | 7.9 (-0.1) | — | 3.69 (+0.0) | 3.37 (+0.1) | 12 (-3.2*) | 0 (+0.0) | 3 (-0.5) | 15 (-1.0) | 20 (+6.2*) | 50 (-1.6) | 68 (+0.0) | 21 (+1.1) | 11 (-1.2) | 23 (+0.1) | 5.5 (-0.0) | 2.31 (-0.1) | 30.9 (-0.2) | 8.8 (+0.2) | 4.3 (+1.6) |

_Tries 4.4 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/112 | 6.3% | 13.9 (7) | 8.4 (105) | 1/7 | 30/105 |
| baseline | 20m | 8/25 | 32.0% | 15.5 (8) | 15.9 (17) | 1/8 | 12/17 |
| before | penalty | 12/128 | 9.4% | 9.7 (12) | 8.5 (116) | 1/12 | 35/116 |
| before | 20m | 8/16 | 50.0% | 9.2 (8) | 14.8 (8) | 0/8 | 6/8 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1733 | 2 | 179 | 152/400 (38.0%) | 98 | 6 | 16 | 20 | 30 | 0 | 0 | 9 | 0 |
| before | 1754 | 2 | 159 | 130/400 (32.5%) | 101 | 2 | 17 | 19 | 11 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 51.7% | 22.538 | 4.393 | 0.350 | 0.092 | 0.800 | 0.497 | 0.603 | 0.720 | 0.037 | 0.360 | 0.930 | 0.583 | 0.415 | 1.048 | 0.603 | 0.355 | 65.3% | 22.8% | 11.9% |
| After | 400 | 49.8% | 22.700 | 4.415 | 0.347 | 0.092 | 0.807 | 0.448 | 0.613 | 0.705 | 0.048 | 0.388 | 0.968 | 0.580 | 0.445 | 1.077 | 0.588 | 0.398 | 68.4% | 19.7% | 11.9% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 49.8% | 23.962 | 4.662 | 0.340 | 0.077 | 0.795 | 0.385 | 0.505 | 0.698 | 0.043 | 0.365 | 0.787 | 0.627 | 0.440 | 0.897 | 0.502 | 0.420 | 65.3% | 22.9% | 11.8% |
| After | 400 | 50.5% | 24.365 | 4.740 | 0.375 | 0.095 | 0.825 | 0.398 | 0.540 | 0.730 | 0.048 | 0.320 | 0.853 | 0.603 | 0.395 | 0.968 | 0.505 | 0.443 | 68.4% | 20.9% | 10.8% |

**Changed since the previous run:** nothing beyond noise.

## All-out, razzle plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 8.0 ↓ | 2.2 | 17.3 | 0.1 | 4.0 ↓ | 4.2 ↓ | 3.7 ↓ | 4.8 ✓ | 0.2 | 24.8 | 6.3 | 0.5 | 0.8 | 53.0 | 4.2 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.1 | 0.4 | 37.3 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.7 | 0.5 | 1.4 | 0.3 | 0.1 | 72.5 ✓ | 0.748 | 0.180 ↓ | 0.030 ↓ | 0.155 ↑ | 0.383 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.7 | 0.4 | 0.6 | 0.2 | 0.4 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.8 | 0.2 | 2.6 | 0.4 | 50.1 | 421.3 | 1.4 | 0.5 | 0.2 | 0.1 | 46% (5% drawn) | 47.8% (6.0% drawn) | 0.67 | 97%/97% |
| before | 42.4 ↓ (-0.4) | 8.1 ↓ (+0.0) | 2.3 (+0.0) | 16.8 (-0.5) | 0.0 (-0.1*) | 4.0 ↓ (-0.0) | 4.2 ↓ (-0.0) | 3.8 ↓ (+0.1) | 5.0 ✓ (+0.2) | 0.3 (+0.0) | 25.6 (+0.9) | 6.1 (-0.2) | 0.5 (-0.0) | 0.8 (+0.0) | 55.0 (+2.0) | 4.3 (+0.0) | 1.8 (-0.1) | 0.6 (-0.0) | 0.2 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.6 (+0.1) | 0.1 (-0.0) | 0.1 (-0.0) | 0.1 (-0.0) | 0.4 (-0.0) | 39.5 (+2.1) | 0.9 (+0.0) | 0.0 (+0.0) | 0.5 (+0.0) | 0.1 (+0.0) | 0.2 (-0.0) | 0.7 (-0.0) | 0.4 (-0.0) | 1.4 (+0.0) | 0.4 (+0.1) | 0.1 (-0.0) | 72.9 ✓ (+0.4) | 0.720 (-0.0) | 0.122 ↓ (-0.1*) | 0.022 ↓ (-0.0) | 0.145 ✓ (-0.0) | 0.430 (+0.0) | 0.3 (-0.1) | 0.1 (+0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 0.0 (-0.0) | 1.1 (+0.0) | 0.1 (+0.0) | 0.6 (+0.0) | 0.4 (+0.0) | 0.3 (+0.0) | 0.6 (-0.1*) | 0.4 (+0.0) | 0.6 (-0.0) | 0.2 (+0.0) | 0.3 (-0.1) | 2.4 (+0.1) | 1.2 (+0.0) | 0.1 (-0.0) | 0.5 (+0.0) | 0.2 (-0.0) | 2.8 (-0.1) | 0.2 (+0.0) | 2.6 (-0.0) | 0.4 (-0.0) | 50.6 (+0.5) | 423.5 (+2.2) | 1.5 (+0.0) | 0.5 (-0.0) | 0.2 (+0.0) | 0.1 (+0.0) | 51% (5% drawn) | 49.5% (4.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 49 | 14 | 2.2 | 8.1 | 8.1 | — | 4.13 | 3.89 | 11 | 5 | 15 | 14 | 11 | 44 | 42 | 26 | 32 | 23 | 5.6 | 0.40 | 32.5 | 11.3 | 8.7 |
| before | 0.59 (-0.0) | 46 (-2.8) | 14 (+0.5) | 2.2 (+0.0) | 7.9 (-0.1) | 7.9 (-0.1) | — | 4.13 (+0.0) | 3.92 (+0.0) | 10 (-1.0) | 5 (+0.6) | 14 (-1.7) | 13 (-0.9) | 16 (+5.7*) | 41 (-2.7) | 43 (+0.2) | 26 (-0.0) | 32 (-0.2) | 24 (+0.2) | 5.6 (+0.0) | 0.38 (-0.0) | 32.8 (+0.3) | 13.8 (+2.5) | 5.6 (-3.0) |

_Tries 4.8 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/132 | 0.8% | 9.3 (1) | 8.9 (131) | 0/1 | 39/131 |
| baseline | 20m | 11/31 | 35.5% | 14.4 (11) | 14.2 (20) | 1/11 | 10/20 |
| before | penalty | 1/116 | 0.9% | 9.3 (1) | 10.0 (115) | 0/1 | 34/115 |
| before | 20m | 7/30 | 23.3% | 12.9 (7) | 13.5 (23) | 1/7 | 5/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1505 | 2 | 125 | 111/400 (27.8%) | 78 | 2 | 7 | 16 | 17 | 0 | 0 | 5 | 0 |
| before | 1479 | 2 | 101 | 88/400 (22.0%) | 60 | 3 | 8 | 7 | 18 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 47.3% | 25.087 | 4.853 | 0.480 | 0.130 | 0.775 | 0.265 | 0.315 | 0.698 | 0.115 | 0.200 | 0.345 | 0.453 | 0.250 | 0.595 | 0.660 | 0.417 | 42.6% | 25.5% | 31.8% |
| After | 400 | 45.5% | 24.782 | 4.830 | 0.472 | 0.095 | 0.805 | 0.313 | 0.318 | 0.728 | 0.110 | 0.230 | 0.393 | 0.385 | 0.287 | 0.688 | 0.578 | 0.400 | 42.4% | 25.8% | 31.8% |

**before per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 400 | 48.8% | 26.035 | 5.020 | 0.510 | 0.142 | 0.820 | 0.225 | 0.360 | 0.718 | 0.130 | 0.215 | 0.330 | 0.495 | 0.268 | 0.608 | 0.595 | 0.430 | 44.1% | 24.7% | 31.2% |
| After | 400 | 51.0% | 25.650 | 4.982 | 0.475 | 0.133 | 0.833 | 0.253 | 0.280 | 0.682 | 0.100 | 0.245 | 0.328 | 0.410 | 0.295 | 0.578 | 0.575 | 0.443 | 42.6% | 25.8% | 31.7% |

**Changed since the previous run:** baseline: dummyPasses 4.7 → 4.2 (-0.4*); baseline: penaltiesWaived 0.0 → 0.0 (-0.0*); before: dummyPasses 4.7 → 4.3 (-0.4*); before: dummyBites 2.1 → 1.8 (-0.3*); before: deadBalls 0.5 → 0.4 (-0.1*); before: grubberDropouts 0.2 → 0.1 (-0.1*)

_28 cells in 8254 s._
