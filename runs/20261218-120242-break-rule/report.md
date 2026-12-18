# Balance: break rule

N13.5: the default break rule on one side, even 60 v 60, and each preset against Balanced or Slide with the rule on the other side (the rival). Side win is the tracked side. 45–55% is the preset band. The rule on one side should stay within two standard errors of even.

**commit** 7f874bd1 (uncommitted changes) · **branch** fix/breaks-late-lead-match-length · **started** 2026-12-18T12:02:42.238Z

200 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## rule on one side

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.1 ↓ | 2.2 | 14.7 | 0.0 | 2.3 ↓ | 4.2 ↓ | 4.8 ↓ | 4.6 ✓ | 0.3 | 23.7 | 6.3 | 0.5 | 0.7 | 46.5 | 4.7 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.8 | 56.9 | 0.7 | 0.1 | 0.6 | 0.0 | 0.0 | 0.3 | 0.6 | 1.5 | 0.4 | 0.1 | 74.7 ✓ | 1.035 | 0.180 ↓ | 0.025 ↓ | 0.355 ↑ | 0.475 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.3 | 0.4 | 2.7 | 1.5 | 0.1 | 0.4 | 0.2 | 2.7 | 0.4 | 2.7 | 0.4 | 49.9 | 417.0 | 1.7 | 0.4 | 0.1 | 0.1 | 47% (6% drawn) | 47.0% (6.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 47 | 10 | 1.8 | 7.4 | 7.4 | — | 3.84 | 3.26 | 10 | 0 | 5 | 12 | 27 | 46 | 55 | 22 | 23 | 23 | 5.2 | 0.66 | 32.2 | 6.4 | 4.4 |

_Tries 4.6 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/51 | 5.9% | 12.4 (3) | 9.6 (48) | 0/3 | 13/48 |
| baseline | 20m | 23/47 | 48.9% | 12.9 (23) | 11.5 (24) | 2/23 | 7/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 766 | 2 | 53 | 44/200 (22.0%) | 31 | 2 | 8 | 5 | 3 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## grind v balanced

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.4 ↓ | 6.5 ↓ | 1.9 | 14.9 | 0.1 | 2.1 ↓ | 4.0 ↓ | 5.1 ↓ | 4.7 ✓ | 0.4 | 24.6 | 6.9 | 0.4 | 0.8 | 56.5 | 5.4 | 2.5 | 0.6 | 0.3 | 0.0 | 0.0 | 2.7 | 0.1 | 0.4 | 0.3 | 0.7 | 59.6 | 0.8 | 0.0 | 0.5 | 0.0 | 0.0 | 0.3 | 0.8 | 1.5 | 0.5 | 0.0 | 77.0 ✓ | 1.085 | 0.240 ✓ | 0.045 ↓ | 0.365 ↑ | 0.435 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 1.1 | 0.6 | 0.6 | 0.4 | 0.9 | 0.5 | 0.3 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.5 | 0.3 | 2.5 | 0.3 | 48.9 | 418.1 | 1.6 | 0.4 | 0.1 | 0.1 | 45% (5% drawn) | 43.3% (6.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.49 | 49 | 17 | 1.6 | 8.2 | 8.2 | — | 3.38 | 3.13 | 12 | 0 | 4 | 13 | 29 | 43 | 55 | 26 | 20 | 25 | 5.3 | 0.47 | 32.4 | 5.8 | 2.1 |

_Tries 4.7 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/48 | 4.2% | 14.6 (2) | 7.5 (46) | 0/2 | 11/46 |
| baseline | 20m | 24/45 | 53.3% | 8.6 (24) | 13.6 (21) | 0/24 | 4/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 803 | 2 | 59 | 55/200 (27.5%) | 34 | 1 | 6 | 11 | 5 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## expansive v balanced

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.6 ↓ | 6.7 ↓ | 2.1 | 14.6 | 0.0 | 2.7 ↓ | 3.9 ↓ | 4.6 ↓ | 4.5 ✓ | 0.3 | 23.2 | 6.7 | 0.5 | 0.8 | 53.5 | 5.1 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.1 | 0.7 | 55.4 | 0.8 | 0.0 | 0.5 | 0.0 | 0.0 | 0.3 | 0.6 | 1.4 | 0.3 | 0.1 | 76.2 ✓ | 1.010 | 0.235 ✓ | 0.025 ↓ | 0.390 ↑ | 0.360 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.8 | 0.7 | 0.5 | 0.8 | 0.4 | 0.7 | 0.4 | 0.4 | 2.7 | 1.4 | 0.1 | 0.5 | 0.2 | 2.5 | 0.3 | 2.4 | 0.4 | 48.5 | 414.8 | 1.6 | 0.4 | 0.2 | 0.1 | 39% (5% drawn) | 41.3% (5.0% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 45 | 14 | 1.6 | 7.9 | 7.9 | — | 3.57 | 3.16 | 13 | 0 | 5 | 14 | 28 | 42 | 51 | 23 | 26 | 23 | 5.5 | 0.57 | 32.9 | 7.4 | 3.6 |

_Tries 4.5 and last tackles 6.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/55 | 7.3% | 10.5 (4) | 8.0 (51) | 0/4 | 11/51 |
| baseline | 20m | 17/42 | 40.5% | 12.0 (17) | 13.3 (25) | 0/17 | 6/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 750 | 2 | 54 | 49/200 (24.5%) | 42 | 1 | 2 | 7 | 2 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## kick-chase v balanced

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.8 ↓ | 6.8 ↓ | 2.1 | 14.1 | 0.1 | 1.9 ↓ | 4.2 ↓ | 5.2 ↓ | 4.7 ✓ | 0.4 | 24.6 | 6.4 | 0.4 | 0.8 | 54.5 | 4.8 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.8 | 61.1 | 0.8 | 0.0 | 0.6 | 0.0 | 0.0 | 0.3 | 0.8 | 3.1 | 0.4 | 0.1 | 76.3 ✓ | 1.215 | 0.255 ✓ | 0.020 ↓ | 0.460 ↑ | 0.480 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.1 | 0.8 | 0.9 | 0.5 | 0.7 | 0.4 | 0.9 | 0.4 | 0.4 | 2.7 | 1.5 | 0.1 | 0.4 | 0.2 | 2.7 | 0.3 | 2.6 | 0.4 | 48.8 | 420.0 | 1.7 | 0.4 | 0.2 | 0.1 | 45% (3% drawn) | 49.0% (3.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.49 | 51 | 15 | 2.0 | 8.4 | 8.4 | — | 3.59 | 3.17 | 14 | 0 | 4 | 13 | 26 | 43 | 59 | 25 | 16 | 24 | 5.2 | 0.80 | 31.8 | 6.5 | 1.9 |

_Tries 4.7 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/51 | 9.8% | 11.8 (5) | 7.9 (46) | 1/5 | 10/46 |
| baseline | 20m | 20/35 | 57.1% | 15.0 (20) | 18.0 (15) | 2/20 | 5/15 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 826 | 2 | 67 | 55/200 (27.5%) | 49 | 0 | 3 | 6 | 3 | 1 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## all-out v balanced

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.8 ↓ | 6.8 ↓ | 2.1 | 15.6 | 0.0 | 2.9 ↓ | 4.2 ↓ | 4.3 ↓ | 4.8 ✓ | 0.3 | 25.1 | 6.6 | 0.5 | 0.8 | 55.0 | 5.0 | 2.3 | 0.7 | 0.2 | 0.0 | 0.1 | 2.7 | 0.0 | 0.3 | 0.2 | 0.7 | 48.3 | 0.8 | 0.0 | 0.5 | 0.0 | 0.0 | 0.3 | 0.7 | 1.5 | 0.3 | 0.1 | 75.0 ✓ | 0.860 | 0.175 ↓ | 0.025 ↓ | 0.315 ↑ | 0.345 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.7 | 0.3 | 0.6 | 0.4 | 0.7 | 0.3 | 0.4 | 2.5 | 1.3 | 0.1 | 0.5 | 0.2 | 2.6 | 0.3 | 2.6 | 0.4 | 49.3 | 421.4 | 1.7 | 0.4 | 0.1 | 0.1 | 46% (7% drawn) | 44.5% (6.5% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 43 | 14 | 2.3 | 7.9 | 7.9 | — | 3.65 | 3.15 | 10 | 0 | 7 | 13 | 26 | 43 | 47 | 26 | 27 | 24 | 5.4 | 0.41 | 32.3 | 7.0 | 5.7 |

_Tries 4.8 and last tackles 5.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/56 | 1.8% | 4.8 (1) | 8.5 (55) | 0/1 | 15/55 |
| baseline | 20m | 22/46 | 47.8% | 11.8 (22) | 13.2 (24) | 1/22 | 6/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 760 | 2 | 52 | 43/200 (21.5%) | 40 | 1 | 1 | 7 | 2 | 0 | 1 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## rush v slide

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.7 ↓ | 6.2 ↓ | 1.7 | 20.1 | 0.0 | 2.3 ↓ | 4.5 ↓ | 5.0 ↓ | 4.8 ✓ | 0.3 | 24.9 | 8.6 | 0.7 | 0.8 | 55.0 | 4.8 | 2.3 | 0.6 | 0.2 | 0.0 | 0.0 | 2.7 | 0.0 | 0.3 | 0.2 | 0.7 | 58.5 | 1.0 | 0.1 | 0.5 | 0.0 | 0.0 | 0.3 | 0.9 | 2.3 | 0.4 | 0.1 | 74.9 ✓ | 0.925 | 0.170 ↓ | 0.020 ↓ | 0.365 ↑ | 0.370 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 0.9 | 0.4 | 0.8 | 0.4 | 0.7 | 0.4 | 0.5 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.8 | 0.4 | 2.8 | 0.4 | 50.0 | 422.2 | 1.6 | 0.5 | 0.2 | 0.1 | 51% (6% drawn) | 52.0% (5.5% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.68 | 48 | 15 | 2.1 | 7.7 | 7.7 | — | 3.42 | 2.77 | 12 | 0 | 4 | 14 | 25 | 46 | 54 | 25 | 20 | 23 | 5.3 | 0.61 | 31.5 | 6.7 | 3.8 |

_Tries 4.8 and last tackles 5.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/66 | 10.6% | 10.0 (7) | 8.7 (59) | 0/7 | 10/59 |
| baseline | 20m | 19/40 | 47.5% | 12.8 (19) | 11.7 (21) | 1/19 | 5/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 878 | 2 | 66 | 58/200 (29.0%) | 42 | 1 | 7 | 8 | 3 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## compressed v slide

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.2 ↓ | 6.7 ↓ | 2.1 | 14.7 | 0.1 | 2.3 ↓ | 4.3 ↓ | 4.6 ↓ | 4.3 ✓ | 0.2 | 22.4 | 6.3 | 0.5 | 0.7 | 49.5 | 4.7 | 2.1 | 0.6 | 0.2 | 0.0 | 0.0 | 2.4 | 0.1 | 0.2 | 0.1 | 0.8 | 55.1 | 0.7 | 0.0 | 0.6 | 0.0 | 0.0 | 0.2 | 0.6 | 1.3 | 0.4 | 0.1 | 74.1 ✓ | 1.095 | 0.170 ↓ | 0.030 ↓ | 0.445 ↑ | 0.450 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.1 | 0.1 | 0.8 | 0.7 | 0.4 | 0.8 | 0.3 | 0.7 | 0.3 | 0.4 | 2.6 | 1.4 | 0.1 | 0.4 | 0.3 | 2.7 | 0.4 | 2.8 | 0.4 | 50.0 | 412.7 | 1.7 | 0.5 | 0.1 | 0.1 | 46% (7% drawn) | 46.8% (5.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 51 | 16 | 1.8 | 7.6 | 7.6 | — | 3.67 | 3.04 | 10 | 0 | 4 | 15 | 28 | 43 | 52 | 25 | 23 | 23 | 5.3 | 0.64 | 32.5 | 7.9 | 3.5 |

_Tries 4.3 and last tackles 5.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/50 | 6.0% | 10.0 (3) | 8.9 (47) | 0/3 | 12/47 |
| baseline | 20m | 16/42 | 38.1% | 13.6 (16) | 14.2 (26) | 2/16 | 9/26 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 727 | 2 | 56 | 51/200 (25.5%) | 37 | 1 | 6 | 9 | 2 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

_7 cells in 1549 s._
