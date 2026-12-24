# Balance: meet-the-pass

Near the try line the nearest defender goes to meet the receiver while a pass is in the air (#1629). The baseline is the game as it plays; 'before' turns it off. Does it move the attack and defence styles, sides with set plays, or a better side against a weaker one?

**commit** a6873af · **branch** claude/project-thread-s3iy0h · **started** 2026-12-24T22:26:17.167Z

400 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## Set plays

Points share is the tracked side's wins plus half its draws. The endings are shares of the launches. Metres run to the end of the play and set each launch beside ordinary plays off the same restart, tackle and 10 m of field, by the side itself and by the other side; ± is one standard error. Kick plays have no metres. The rules are in balance/README.md.

| Scenario | Variant | Side | Play | Points share | Launches a match | Came off | Broke down | Intercepted | Tackled first | Fell apart | Metres | Ordinary, same side | Ordinary, other side | Try | Ordinary try, same side | Ordinary try, other side |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Balanced, direct plays, IQ 60 | baseline | home | Block play | 46.8% ± 1.7% | 2.96 | 75.5% | 8.7% | 0.0% | 8.6% | 7.3% | 7.7 ± 0.2 | 9.0 ± 0.2 | 8.9 ± 0.1 | 3.0% | 1.8% | 3.0% |
| Balanced, direct plays, IQ 60 | baseline | home | Inside ball | 46.8% ± 1.7% | 2.12 | 72.6% | 8.2% | 0.0% | 10.1% | 9.1% | 6.2 ± 0.2 | 7.0 ± 0.2 | 7.3 ± 0.1 | 8.6% | 10.9% | 10.6% |
| Balanced, direct plays, IQ 60 | baseline | home | Short-side raid | 46.8% ± 1.7% | 0.83 | 66.6% | 6.6% | 0.0% | 12.3% | 14.5% | 8.1 ± 0.4 | 7.6 ± 0.2 | 7.6 ± 0.1 | 10.6% | 8.9% | 8.7% |
| Tight, direct plays, IQ 60 | baseline | home | Block play | 50.2% ± 1.7% | 3.19 | 80.7% | 3.4% | 0.0% | 9.1% | 6.8% | 7.6 ± 0.2 | 8.4 ± 0.2 | 8.2 ± 0.1 | 3.0% | 2.2% | 2.4% |
| Tight, direct plays, IQ 60 | baseline | home | Inside ball | 50.2% ± 1.7% | 2.12 | 76.7% | 4.0% | 0.0% | 10.0% | 9.4% | 6.3 ± 0.2 | 7.3 ± 0.2 | 6.8 ± 0.1 | 9.9% | 9.5% | 10.0% |
| Tight, direct plays, IQ 60 | baseline | home | Short-side raid | 50.2% ± 1.7% | 0.88 | 70.3% | 8.7% | 0.0% | 12.1% | 8.8% | 7.6 ± 0.3 | 7.4 ± 0.1 | 7.2 ± 0.1 | 10.0% | 7.6% | 7.9% |
| Expansive, width plays, IQ 60 | baseline | home | Second-man play | 52.1% ± 1.7% | 2.80 | 46.4% | 10.8% | 0.1% | 23.2% | 19.5% | 7.9 ± 0.2 | 7.8 ± 0.2 | 7.9 ± 0.1 | 4.9% | 4.9% | 4.9% |
| Expansive, width plays, IQ 60 | baseline | home | Cut-out to the winger | 52.1% ± 1.7% | 2.19 | 56.5% | 13.6% | 0.6% | 8.4% | 20.9% | 11.9 ± 0.2 | 7.8 ± 0.2 | 7.8 ± 0.1 | 8.9% | 6.5% | 6.3% |
| Expansive, width plays, IQ 60 | baseline | home | Block shift | 52.1% ± 1.7% | 0.59 | 41.7% | 16.3% | 0.0% | 20.6% | 21.4% | 6.4 ± 0.4 | 6.8 ± 0.1 | 6.8 ± 0.1 | 11.4% | 12.1% | 11.6% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Kick-pass to the corner | 51.3% ± 1.7% | 0.84 | 82.4% | 12.6% | 0.0% | 0.0% | 5.0% | — | — | — | 20.1% | 13.4% | 17.3% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Chip and chase | 51.3% ± 1.7% | 1.74 | 79.8% | 14.8% | 0.0% | 0.0% | 5.4% | — | — | — | 1.4% | 0.9% | 2.3% |
| All-out, razzle plays, IQ 60 | baseline | home | The long ball | 49.1% ± 1.7% | 1.68 | 60.4% | 19.4% | 0.7% | 2.0% | 17.5% | 7.9 ± 0.2 | 6.2 ± 0.4 | 7.2 ± 0.2 | 5.0% | 4.6% | 5.6% |
| All-out, razzle plays, IQ 60 | baseline | home | The Rambo | 49.1% ± 1.7% | 0.51 | 78.6% | 12.4% | 0.0% | 0.0% | 9.0% | 6.9 ± 0.3 | 8.2 ± 0.7 | 8.0 ± 0.2 | 20.4% | 26.0% | 25.5% |
| Balanced, direct plays, IQ 60 | before | home | Block play | 44.7% ± 1.7% | 2.92 | 75.5% | 8.2% | 0.0% | 8.2% | 8.0% | 7.3 ± 0.2 | 9.0 ± 0.2 | 8.8 ± 0.1 | 3.0% | 2.2% | 2.7% |
| Balanced, direct plays, IQ 60 | before | home | Inside ball | 44.7% ± 1.7% | 2.12 | 74.6% | 7.0% | 0.0% | 7.6% | 10.7% | 6.1 ± 0.2 | 7.4 ± 0.2 | 7.4 ± 0.1 | 9.5% | 11.9% | 13.4% |
| Balanced, direct plays, IQ 60 | before | home | Short-side raid | 44.7% ± 1.7% | 0.88 | 68.9% | 7.1% | 0.1% | 10.3% | 13.5% | 8.4 ± 0.4 | 8.0 ± 0.2 | 7.8 ± 0.1 | 13.4% | 10.0% | 10.5% |
| Tight, direct plays, IQ 60 | before | home | Block play | 47.3% ± 1.7% | 3.21 | 79.7% | 3.7% | 0.0% | 9.4% | 7.2% | 7.4 ± 0.2 | 8.3 ± 0.2 | 8.0 ± 0.1 | 2.8% | 2.4% | 2.4% |
| Tight, direct plays, IQ 60 | before | home | Inside ball | 47.3% ± 1.7% | 2.14 | 78.8% | 3.5% | 0.0% | 8.9% | 8.8% | 6.5 ± 0.2 | 7.2 ± 0.2 | 7.0 ± 0.1 | 10.0% | 11.7% | 11.5% |
| Tight, direct plays, IQ 60 | before | home | Short-side raid | 47.3% ± 1.7% | 0.85 | 70.6% | 9.5% | 0.0% | 9.8% | 10.0% | 7.6 ± 0.3 | 7.4 ± 0.1 | 7.1 ± 0.1 | 13.8% | 10.4% | 9.4% |
| Expansive, width plays, IQ 60 | before | home | Cut-out to the winger | 54.1% ± 1.7% | 2.21 | 58.5% | 12.1% | 0.8% | 6.5% | 22.0% | 12.0 ± 0.2 | 8.0 ± 0.2 | 7.8 ± 0.1 | 9.7% | 7.1% | 6.7% |
| Expansive, width plays, IQ 60 | before | home | Second-man play | 54.1% ± 1.7% | 2.82 | 46.4% | 12.1% | 0.1% | 22.4% | 19.0% | 8.1 ± 0.2 | 7.9 ± 0.2 | 7.8 ± 0.1 | 5.4% | 5.5% | 4.9% |
| Expansive, width plays, IQ 60 | before | home | Block shift | 54.1% ± 1.7% | 0.54 | 48.8% | 15.9% | 0.0% | 19.2% | 16.1% | 7.6 ± 0.4 | 7.2 ± 0.1 | 7.1 ± 0.1 | 12.9% | 13.4% | 12.7% |
| Kick-chase, kicking plays, IQ 60 | before | home | Chip and chase | 51.7% ± 1.7% | 1.84 | 79.9% | 14.3% | 0.0% | 0.0% | 5.8% | — | — | — | 1.4% | 2.3% | 2.3% |
| Kick-chase, kicking plays, IQ 60 | before | home | Kick-pass to the corner | 51.7% ± 1.7% | 0.74 | 83.5% | 11.8% | 0.0% | 0.0% | 4.7% | — | — | — | 22.2% | 18.4% | 16.8% |
| All-out, razzle plays, IQ 60 | before | home | The long ball | 49.5% ± 1.7% | 1.64 | 60.7% | 19.5% | 0.6% | 1.8% | 17.4% | 7.8 ± 0.2 | 5.7 ± 0.4 | 7.2 ± 0.2 | 5.9% | 4.5% | 5.9% |
| All-out, razzle plays, IQ 60 | before | home | The Rambo | 49.5% ± 1.7% | 0.53 | 81.0% | 10.0% | 0.0% | 0.0% | 9.0% | 7.1 ± 0.3 | 8.6 ± 0.6 | 7.5 ± 0.2 | 22.1% | 25.8% | 19.7% |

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

## Balanced, direct plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.2 ↓ | 8.0 ↓ | 2.1 | 15.6 | 0.1 | 2.9 ↓ | 4.1 ↓ | 5.0 ↓ | 4.5 ✓ | 0.2 | 23.1 | 6.1 | 0.6 | 0.7 | 48.3 | 4.2 | 1.8 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.2 | 0.7 | 54.3 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.5 | 0.4 | 0.1 | 74.8 ✓ | 1.205 | 0.282 ✓ | 0.033 ↓ | 0.323 ↑ | 0.568 | 0.4 | 0.1 | 0.6 | 0.1 | 0.0 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.5 | 0.8 | 0.4 | 0.4 | 2.7 | 1.5 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 49.1 | 415.6 | 1.4 | 0.4 | 0.2 | 0.1 | 45% (4% drawn) | 44.8% (4.0% drawn) | 0.67 | 97%/97% |
| before | 43.9 ↓ (-0.3) | 8.0 ↓ (-0.0) | 2.1 (-0.0) | 15.1 (-0.6) | 0.1 (-0.0) | 2.8 ↓ (-0.1) | 4.2 ↓ (+0.1) | 4.7 ↓ (-0.2) | 4.6 ✓ (+0.1) | 0.3 (+0.1) | 23.7 (+0.5) | 6.0 (-0.0) | 0.5 (-0.0) | 0.8 (+0.1) | 52.0 (+3.8) | 4.3 (+0.1) | 1.9 (+0.1) | 0.5 (+0.0) | 0.2 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.4 (+0.0) | 0.1 (+0.0) | 0.3 (+0.0) | 0.2 (-0.0) | 0.6 (-0.1) | 53.0 (-1.3) | 0.9 (-0.0) | 0.0 (+0.0) | 0.6 (+0.0) | 0.0 (-0.0) | 0.3 (+0.0) | 0.8 (+0.0) | 0.6 (+0.0) | 1.7 (+0.3) | 0.4 (-0.0) | 0.1 (-0.0) | 74.3 ✓ (-0.5) | 1.155 (-0.1) | 0.292 ✓ (+0.0) | 0.043 ↓ (+0.0) | 0.268 ↑ (-0.1) | 0.552 (-0.0) | 0.3 (-0.1*) | 0.1 (+0.0) | 0.7 (+0.1) | 0.1 (+0.0) | 0.0 (-0.0) | 1.4 (+0.0) | 0.2 (+0.0) | 0.8 (+0.0) | 0.7 (-0.0) | 0.4 (-0.0) | 0.7 (+0.0) | 0.4 (-0.1) | 0.8 (-0.0) | 0.4 (-0.0) | 0.4 (+0.0) | 2.7 (+0.0) | 1.4 (-0.1*) | 0.1 (-0.0) | 0.4 (+0.1) | 0.2 (-0.0) | 2.7 (+0.0) | 0.2 (+0.0) | 2.6 (+0.1) | 0.3 (-0.1) | 49.1 (+0.0) | 417.5 (+2.0) | 1.4 (+0.0) | 0.5 (+0.0) | 0.2 (-0.0) | 0.1 (+0.0) | 41% (5% drawn) | 41.6% (6.1% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 47 | 14 | 2.0 | 7.7 | 7.7 | — | 4.13 | 3.89 | 16 | 5 | 5 | 18 | 9 | 48 | 55 | 24 | 21 | 30 | 5.2 | 0.82 | 32.8 | 15.1 | 3.6 |
| before | 0.52 (-0.0) | 45 (-2.0) | 13 (-1.7) | 1.9 (-0.0) | 7.9 (+0.1) | 7.9 (+0.1) | — | 4.13 (-0.0) | 3.90 (+0.0) | 13 (-2.9*) | 5 (+0.3) | 5 (+0.8) | 16 (-1.9) | 15 (+5.5*) | 46 (-1.7) | 54 (-1.2) | 25 (+0.8) | 21 (+0.4) | 29 (-0.9) | 5.3 (+0.1) | 0.73 (-0.1) | 32.6 (-0.2) | 9.2 (-5.9) | 2.5 (-1.1) |

_Tries 4.5 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/132 | 8.3% | 10.7 (11) | 8.4 (121) | 0/11 | 42/121 |
| baseline | 20m | 4/25 | 16.0% | 16.1 (4) | 10.2 (21) | 0/4 | 7/21 |
| before | penalty | 5/112 | 4.5% | 12.0 (5) | 9.2 (107) | 0/5 | 36/107 |
| before | 20m | 8/27 | 29.6% | 14.9 (8) | 16.9 (19) | 1/8 | 9/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1604 | 2 | 142 | 126/400 (31.5%) | 89 | 2 | 16 | 13 | 13 | 0 | 0 | 9 | 0 |
| before | 1589 | 2 | 112 | 103/400 (25.8%) | 71 | 1 | 10 | 11 | 10 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Tight, direct plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.1 ↓ | 7.0 ↓ | 1.7 | 15.9 | 0.1 | 2.3 ↓ | 3.7 ↓ | 5.3 ↓ | 4.2 ✓ | 0.3 | 22.0 | 6.7 | 0.5 | 0.6 | 45.0 | 5.1 | 2.3 | 0.5 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.4 | 0.3 | 0.7 | 67.8 | 1.0 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 77.7 ✓ | 1.462 | 0.325 ↑ | 0.040 ↓ | 0.378 ↑ | 0.720 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.2 | 0.5 | 0.6 | 0.4 | 1.2 | 0.5 | 0.3 | 2.9 | 1.6 | 0.3 | 0.3 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 50.1 | 410.1 | 1.2 | 0.3 | 0.1 | 0.1 | 50% (5% drawn) | 47.5% (5.4% drawn) | 0.66 | 96%/96% |
| before | 48.6 ↓ (-0.5) | 7.0 ↓ (-0.1) | 1.8 (+0.0) | 15.8 (-0.1) | 0.1 (-0.0) | 2.3 ↓ (+0.0) | 3.6 ↓ (-0.1) | 5.1 ↓ (-0.2) | 4.5 ✓ (+0.3*) | 0.3 (+0.0) | 23.5 (+1.5*) | 6.8 (+0.1) | 0.5 (+0.1) | 0.7 (+0.1) | 47.8 (+2.8) | 4.9 (-0.2) | 2.2 (-0.1) | 0.5 (-0.1) | 0.2 (+0.0) | 0.0 (+0.0) | 0.1 (+0.0) | 2.5 (+0.1) | 0.1 (-0.0) | 0.4 (+0.0) | 0.3 (+0.0) | 0.6 (-0.0) | 65.7 (-2.1) | 1.0 (+0.0) | 0.1 (+0.0) | 0.5 (-0.0) | 0.0 (-0.0) | 0.3 (-0.0) | 0.8 (-0.0) | 0.6 (+0.0) | 1.5 (-0.1) | 0.4 (+0.0) | 0.1 (-0.0) | 77.9 ✓ (+0.3) | 1.350 (-0.1) | 0.300 ✓ (-0.0) | 0.035 ↓ (-0.0) | 0.367 ↑ (-0.0) | 0.647 (-0.1) | 0.3 (-0.0) | 0.1 (-0.0) | 0.6 (+0.0) | 0.1 (-0.0) | 0.1 (+0.0) | 1.5 (-0.1) | 0.2 (-0.0) | 0.9 (-0.1) | 1.2 (-0.0) | 0.5 (+0.0) | 0.5 (-0.0) | 0.4 (+0.0) | 1.1 (-0.1) | 0.5 (+0.0) | 0.3 (-0.0) | 2.8 (-0.1) | 1.5 (-0.1) | 0.2 (-0.0) | 0.4 (+0.0) | 0.2 (-0.0) | 2.4 (-0.0) | 0.1 (+0.0) | 2.2 (-0.0) | 0.3 (-0.0) | 49.9 (-0.2) | 415.3 (+5.2*) | 1.2 (+0.0) | 0.3 (-0.0) | 0.1 (+0.0) | 0.1 (-0.0) | 44% (6% drawn) | 44.4% (5.8% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 51 | 17 | 1.8 | 8.0 | 8.0 | — | 3.52 | 3.50 | 15 | 6 | 5 | 17 | 11 | 47 | 55 | 29 | 17 | 30 | 5.3 | 0.49 | 33.9 | 6.7 | 2.7 |
| before | 0.61 (+0.1) | 49 (-2.5) | 14 (-3.5) | 2.0 (+0.2) | 8.3 (+0.3) | 8.3 (+0.3) | — | 3.50 (-0.0) | 3.47 (-0.0) | 13 (-1.4) | 6 (+0.2) | 4 (-1.0) | 16 (-1.1) | 17 (+5.2*) | 45 (-1.7) | 54 (-0.3) | 28 (-0.6) | 17 (+0.9) | 30 (-0.7) | 5.3 (-0.0) | 0.53 (+0.0) | 33.8 (-0.1) | 7.0 (+0.2) | 2.4 (-0.3) |

_Tries 4.2 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/133 | 3.8% | 15.4 (5) | 8.8 (128) | 0/5 | 35/128 |
| baseline | 20m | 11/31 | 35.5% | 13.7 (11) | 15.6 (20) | 1/11 | 8/20 |
| before | penalty | 5/132 | 3.8% | 9.7 (5) | 7.9 (127) | 0/5 | 27/127 |
| before | 20m | 12/30 | 40.0% | 12.7 (12) | 13.8 (18) | 0/12 | 10/18 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1530 | 2 | 129 | 109/400 (27.3%) | 71 | 3 | 11 | 12 | 24 | 0 | 2 | 6 | 0 |
| before | 1577 | 2 | 113 | 98/400 (24.5%) | 71 | 5 | 9 | 12 | 10 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Expansive, width plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.1 ↓ | 7.4 ↓ | 2.2 | 15.3 | 0.1 | 3.2 ↓ | 3.9 ↓ | 4.2 ↓ | 4.4 ✓ | 0.3 | 22.4 | 6.5 | 0.6 | 0.7 | 51.0 | 4.5 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.2 | 0.2 | 0.5 | 47.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.4 | 0.4 | 0.1 | 74.3 ✓ | 0.935 | 0.195 ↓ | 0.033 ↓ | 0.220 ↑ | 0.487 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.8 | 0.7 | 0.3 | 0.8 | 0.4 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.1 | 2.4 | 0.4 | 50.1 | 412.5 | 1.3 | 0.4 | 0.1 | 0.1 | 50% (7% drawn) | 48.6% (7.0% drawn) | 0.67 | 96%/96% |
| before | 45.8 ↓ (-0.4) | 7.5 ↓ (+0.1) | 2.1 (-0.1) | 15.0 (-0.3) | 0.1 (-0.0) | 3.0 ↓ (-0.2) | 3.8 ↓ (-0.1) | 4.1 ↓ (-0.2) | 4.7 ✓ (+0.3*) | 0.3 (-0.0) | 24.0 (+1.5*) | 6.6 (+0.1) | 0.7 (+0.0) | 0.7 (+0.0) | 52.8 (+1.8) | 4.6 (+0.1) | 2.1 (+0.0) | 0.5 (+0.0) | 0.2 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.4 (+0.1) | 0.1 (-0.0) | 0.2 (+0.0) | 0.2 (+0.0) | 0.5 (-0.1) | 45.2 (-2.6) | 0.9 (-0.1) | 0.0 (-0.0) | 0.6 (+0.0) | 0.0 (+0.0) | 0.3 (+0.0) | 0.8 (+0.0) | 0.6 (-0.0) | 1.6 (+0.2) | 0.4 (+0.0) | 0.1 (-0.0) | 74.7 ✓ (+0.4) | 0.828 (-0.1) | 0.155 ↓ (-0.0) | 0.040 ↓ (+0.0) | 0.217 ↑ (-0.0) | 0.415 (-0.1) | 0.3 (-0.0) | 0.1 (+0.0) | 0.7 (-0.0) | 0.1 (+0.0) | 0.0 (-0.0) | 1.1 (-0.1) | 0.2 (-0.0) | 0.7 (-0.1) | 0.6 (-0.1) | 0.3 (+0.0) | 0.8 (+0.0) | 0.4 (+0.0) | 0.7 (-0.1) | 0.3 (-0.0) | 0.5 (+0.1) | 2.5 (-0.1) | 1.2 (-0.0) | 0.1 (-0.0) | 0.4 (-0.1) | 0.2 (+0.0) | 2.5 (-0.2) | 0.2 (+0.0) | 2.3 (-0.1) | 0.3 (-0.1) | 50.8 (+0.7) | 416.0 (+3.5) | 1.3 (+0.0) | 0.4 (+0.0) | 0.1 (-0.0) | 0.1 (+0.0) | 51% (5% drawn) | 51.7% (4.8% drawn) | 0.66 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.48 | 48 | 15 | 1.8 | 8.0 | 8.0 | — | 3.88 | 3.48 | 13 | 5 | 7 | 16 | 11 | 48 | 45 | 28 | 27 | 29 | 5.6 | 0.46 | 33.5 | 9.4 | 3.1 |
| before | 0.58 (+0.1) | 47 (-1.3) | 16 (+0.5) | 2.0 (+0.2) | 7.8 (-0.2) | 7.8 (-0.2) | — | 3.92 (+0.0) | 3.56 (+0.1) | 11 (-2.6*) | 6 (+1.2) | 5 (-1.3) | 15 (-1.2) | 19 (+7.4*) | 45 (-3.4*) | 45 (+0.3) | 28 (-0.3) | 27 (+0.0) | 30 (+0.4) | 5.6 (+0.0) | 0.45 (-0.0) | 33.3 (-0.1) | 6.1 (-3.2) | 1.2 (-1.9*) |

_Tries 4.4 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/133 | 6.8% | 9.8 (9) | 9.1 (124) | 0/9 | 36/124 |
| baseline | 20m | 15/34 | 44.1% | 13.3 (15) | 21.5 (19) | 2/15 | 11/19 |
| before | penalty | 9/117 | 7.7% | 10.2 (9) | 8.2 (108) | 0/9 | 31/108 |
| before | 20m | 7/26 | 26.9% | 15.9 (7) | 16.7 (19) | 2/7 | 8/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1544 | 2 | 122 | 100/400 (25.0%) | 81 | 3 | 5 | 13 | 9 | 0 | 1 | 10 | 0 |
| before | 1560 | 2 | 111 | 99/400 (24.8%) | 73 | 1 | 5 | 17 | 8 | 0 | 1 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-chase, kicking plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.6 ↓ | 6.9 ↓ | 2.2 | 14.3 | 0.1 | 1.6 ↓ | 4.4 ↓ | 6.4 ↓ | 4.4 ✓ | 0.2 | 22.5 | 5.7 | 0.5 | 0.8 | 53.8 | 4.7 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.3 | 0.1 | 0.0 | 0.0 | 0.7 | 62.5 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.5 | 0.4 | 0.1 | 76.5 ✓ | 1.125 | 0.125 ↓ | 0.033 ↓ | 0.427 ↑ | 0.540 | 0.5 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 1.0 | 0.4 | 0.6 | 0.4 | 0.9 | 2.8 | 1.7 | 0.1 | 0.3 | 0.2 | 2.7 | 0.2 | 2.6 | 0.4 | 50.6 | 414.0 | 1.6 | 0.5 | 0.2 | 0.1 | 52% (6% drawn) | 47.9% (6.9% drawn) | 0.67 | 97%/97% |
| before | 43.0 ↓ (-0.6*) | 7.1 ↓ (+0.2) | 2.0 (-0.2) | 14.0 (-0.3) | 0.1 (-0.0) | 1.5 ↓ (-0.1) | 4.3 ↓ (-0.0) | 6.3 ↓ (-0.1) | 4.7 ✓ (+0.3*) | 0.3 (+0.0) | 24.0 (+1.4*) | 5.5 (-0.2) | 0.5 (-0.0) | 0.8 (-0.0) | 57.0 (+3.3) | 4.8 (+0.2) | 2.1 (+0.0) | 0.7 (+0.0) | 0.3 (+0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.5 (+0.2) | 0.1 (-0.0) | 0.0 (+0.0) | 0.0 (+0.0) | 0.6 (-0.1) | 63.4 (+0.9) | 0.9 (+0.0) | 0.0 (-0.0) | 0.5 (-0.0) | 0.0 (+0.0) | 0.2 (-0.0) | 0.7 (-0.0) | 0.6 (+0.1) | 1.6 (+0.1) | 0.4 (-0.0) | 0.1 (-0.0) | 76.5 ✓ (+0.1) | 0.983 (-0.1*) | 0.083 ↓ (-0.0) | 0.028 ↓ (-0.0) | 0.357 ↑ (-0.1) | 0.515 (-0.0) | 0.4 (-0.1*) | 0.1 (-0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 0.0 (+0.0) | 1.2 (-0.0) | 0.1 (+0.0) | 0.8 (-0.0) | 0.6 (+0.0) | 0.4 (+0.0) | 0.9 (-0.2*) | 0.4 (+0.1) | 0.5 (-0.1) | 0.4 (+0.0) | 0.8 (-0.1*) | 2.8 (-0.0) | 1.7 (-0.0) | 0.2 (+0.0) | 0.3 (-0.0) | 0.2 (-0.0) | 2.7 (-0.0) | 0.2 (-0.0) | 2.5 (-0.0) | 0.4 (+0.0) | 50.0 (-0.7) | 417.4 (+3.3) | 1.6 (+0.0) | 0.5 (-0.0) | 0.2 (-0.0) | 0.1 (+0.0) | 50% (6% drawn) | 48.9% (5.6% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 49 | 15 | 1.8 | 8.2 | 8.2 | — | 3.65 | 3.25 | 15 | 0 | 4 | 15 | 14 | 51 | 65 | 23 | 12 | 23 | 5.5 | 2.24 | 31.1 | 12.5 | 3.3 |
| before | 0.56 (+0.0) | 47 (-2.3) | 16 (+1.3) | 1.9 (+0.1) | 8.1 (-0.2) | 8.1 (-0.2) | — | 3.66 (+0.0) | 3.42 (+0.2) | 13 (-2.5*) | 0 (+0.2) | 3 (-0.8) | 15 (-0.8) | 20 (+6.0*) | 49 (-2.0) | 65 (+0.0) | 23 (+0.1) | 12 (-0.1) | 23 (+0.3) | 5.5 (-0.1) | 2.28 (+0.0) | 31.2 (+0.1) | 7.0 (-5.5) | 4.7 (+1.5) |

_Tries 4.4 and last tackles 4.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/116 | 3.4% | 8.6 (4) | 8.3 (112) | 0/4 | 33/112 |
| baseline | 20m | 5/19 | 26.3% | 11.7 (5) | 15.1 (14) | 0/5 | 10/14 |
| before | penalty | 11/129 | 8.5% | 9.2 (11) | 8.7 (118) | 0/11 | 32/118 |
| before | 20m | 9/18 | 50.0% | 9.9 (9) | 15.8 (9) | 0/9 | 7/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1778 | 2 | 199 | 166/400 (41.5%) | 103 | 5 | 20 | 26 | 29 | 0 | 2 | 14 | 0 |
| before | 1732 | 2 | 154 | 126/400 (31.5%) | 97 | 1 | 15 | 19 | 9 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## All-out, razzle plays, IQ 60

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 8.4 ↓ | 2.3 | 16.8 | 0.1 | 4.0 ↓ | 4.2 ↓ | 3.9 ↓ | 4.9 ✓ | 0.3 | 25.1 | 6.2 | 0.5 | 0.8 | 50.8 | 4.7 | 2.1 | 0.7 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 39.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.4 | 0.1 | 72.2 ✓ | 0.780 | 0.190 ↓ | 0.020 ↓ | 0.188 ↑ | 0.383 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.7 | 0.2 | 0.3 | 2.4 | 1.2 | 0.1 | 0.5 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 49.6 | 421.8 | 1.5 | 0.5 | 0.2 | 0.1 | 47% (5% drawn) | 46.6% (4.9% drawn) | 0.66 | 97%/97% |
| before | 42.5 ↓ (-0.3) | 8.4 ↓ (-0.0) | 2.3 (+0.0) | 16.4 (-0.4) | 0.1 (+0.0) | 3.8 ↓ (-0.2) | 4.0 ↓ (-0.1) | 3.8 ↓ (-0.1) | 5.0 ✓ (+0.2) | 0.3 (+0.0) | 26.0 (+0.9) | 6.1 (-0.1) | 0.5 (-0.0) | 0.8 (+0.0) | 53.8 (+3.0) | 4.7 (+0.1) | 2.1 (-0.0) | 0.6 (-0.1) | 0.2 (-0.0) | 0.0 (+0.0) | 0.1 (-0.0) | 2.7 (+0.1) | 0.1 (+0.0) | 0.2 (+0.0) | 0.1 (+0.0) | 0.5 (+0.1*) | 40.9 (+1.8) | 0.9 (+0.1) | 0.0 (-0.0) | 0.5 (-0.0) | 0.0 (-0.0) | 0.3 (+0.0) | 0.7 (+0.0) | 0.5 (-0.1) | 1.4 (-0.1) | 0.4 (+0.0) | 0.1 (-0.0) | 72.5 ✓ (+0.3) | 0.752 (-0.0) | 0.145 ↓ (-0.0) | 0.025 ↓ (+0.0) | 0.223 ↑ (+0.0) | 0.360 (-0.0) | 0.2 (-0.0) | 0.1 (+0.0) | 0.7 (+0.0) | 0.1 (+0.0) | 0.0 (-0.0) | 1.2 (-0.1) | 0.1 (-0.0) | 0.6 (-0.0) | 0.5 (+0.0) | 0.3 (+0.0) | 0.6 (+0.0) | 0.4 (+0.0) | 0.6 (-0.1) | 0.2 (+0.0) | 0.3 (-0.0) | 2.3 (-0.0) | 1.2 (-0.0) | 0.1 (-0.0) | 0.5 (+0.0) | 0.2 (-0.0) | 2.7 (-0.1) | 0.2 (+0.0) | 2.5 (-0.1) | 0.4 (+0.0) | 49.8 (+0.2) | 424.7 (+2.9) | 1.5 (+0.0) | 0.5 (-0.0) | 0.2 (+0.0) | 0.1 (-0.0) | 49% (5% drawn) | 47.0% (5.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 48 | 16 | 2.3 | 7.8 | 7.8 | — | 4.40 | 3.97 | 13 | 3 | 16 | 15 | 11 | 43 | 43 | 26 | 32 | 22 | 5.7 | 0.36 | 33.0 | 5.9 | 5.3 |
| before | 0.61 (-0.0) | 48 (+0.0) | 13 (-3.0) | 2.3 (-0.0) | 7.8 (+0.1) | 7.8 (+0.1) | — | 4.36 (-0.0) | 4.00 (+0.0) | 10 (-3.0*) | 3 (+0.1) | 13 (-2.6*) | 14 (-1.4) | 17 (+6.4*) | 43 (+0.5) | 44 (+1.5) | 25 (-0.9) | 31 (-0.6) | 22 (-0.1) | 5.7 (-0.0) | 0.38 (+0.0) | 32.7 (-0.3) | 6.3 (+0.4) | 5.0 (-0.3) |

_Tries 4.9 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/123 | 3.3% | 8.6 (4) | 8.5 (119) | 1/4 | 37/119 |
| baseline | 20m | 5/21 | 23.8% | 11.5 (5) | 15.1 (16) | 1/5 | 8/16 |
| before | penalty | 4/119 | 3.4% | 9.8 (4) | 8.3 (115) | 0/4 | 40/115 |
| before | 20m | 9/37 | 24.3% | 10.9 (9) | 15.2 (28) | 0/9 | 10/28 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1520 | 2 | 106 | 93/400 (23.3%) | 58 | 1 | 15 | 10 | 12 | 0 | 0 | 10 | 0 |
| before | 1466 | 2 | 90 | 83/400 (20.8%) | 49 | 1 | 9 | 14 | 9 | 0 | 1 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

_28 cells in 8308 s._
