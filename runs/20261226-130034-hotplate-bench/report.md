# Balance: Hotplate bench

How often does a team with a short bench win against an equally rated full side? Neutral 60 against 60 and both fixture orientations, using the unchanged match engine.

**commit** f9f6a798 · **branch** codex/rep-footy-absences · **started** 2026-12-26T13:00:34.759Z

240 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.7 ↓ | 2.2 | 15.1 | 0.1 | 2.5 ↓ | 4.3 ↓ | 4.9 ↓ | 4.5 ✓ | 0.2 | 23.4 | 5.9 | 0.5 | 0.8 | 51.3 | 4.9 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 53.4 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 74.6 ✓ | 1.137 | 0.279 ✓ | 0.033 ↓ | 0.313 ↑ | 0.512 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.7 | 0.5 | 0.7 | 0.4 | 0.8 | 0.4 | 0.5 | 2.9 | 1.5 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.5 | 0.4 | 50.5 | 416.8 | 1.6 | 0.5 | 0.2 | 0.1 | 52% (4% drawn) | 52.1% (4.2% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 50 | 15 | 2.1 | 8.0 | 8.0 | — | 3.97 | 3.70 | 16 | 0 | 6 | 16 | 11 | 52 | 55 | 26 | 19 | 22 | 5.6 | 0.76 | 32.8 | 5.6 | 2.9 |

_Tries 4.5 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/82 | 4.9% | 14.1 (4) | 7.6 (78) | 0/4 | 21/78 |
| baseline | 20m | 12/28 | 42.9% | 10.7 (12) | 13.7 (16) | 0/12 | 7/16 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 979 | 2 | 83 | 74/240 (30.8%) | 55 | 0 | 5 | 11 | 8 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## 3 reserves v 4

_Side win is the tracked side over 480 matches, both ways round. The other columns are the matchup as written (240)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.7 ↓ | 2.2 | 15.1 | 0.1 | 2.5 ↓ | 4.3 ↓ | 4.9 ↓ | 4.5 ✓ | 0.2 | 23.4 | 5.9 | 0.5 | 0.8 | 51.3 | 4.9 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 53.4 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 74.6 ✓ | 1.137 | 0.279 ✓ | 0.033 ↓ | 0.313 ↑ | 0.512 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.7 | 0.5 | 0.7 | 0.4 | 0.8 | 0.4 | 0.5 | 2.9 | 1.5 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.5 | 0.4 | 50.5 | 416.8 | 1.6 | 0.5 | 0.2 | 0.1 | 52% (4% drawn) | 47.9% (4.2% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 50 | 15 | 2.1 | 8.0 | 8.0 | — | 3.97 | 3.70 | 16 | 0 | 6 | 16 | 11 | 52 | 55 | 26 | 19 | 22 | 5.6 | 0.76 | 32.8 | 5.6 | 2.9 |

_Tries 4.5 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/82 | 4.9% | 14.1 (4) | 7.6 (78) | 0/4 | 21/78 |
| baseline | 20m | 12/28 | 42.9% | 10.7 (12) | 13.7 (16) | 0/12 | 7/16 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 979 | 2 | 83 | 74/240 (30.8%) | 55 | 0 | 5 | 11 | 8 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## 2 reserves v 4

_Side win is the tracked side over 480 matches, both ways round. The other columns are the matchup as written (240)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.7 ↓ | 2.2 | 15.1 | 0.1 | 2.5 ↓ | 4.3 ↓ | 4.9 ↓ | 4.5 ✓ | 0.2 | 23.4 | 5.9 | 0.5 | 0.8 | 51.3 | 4.9 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 53.4 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 74.6 ✓ | 1.137 | 0.279 ✓ | 0.033 ↓ | 0.313 ↑ | 0.512 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.7 | 0.5 | 0.7 | 0.4 | 0.8 | 0.4 | 0.5 | 2.9 | 1.5 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.5 | 0.4 | 50.5 | 416.8 | 1.6 | 0.5 | 0.2 | 0.1 | 52% (4% drawn) | 47.9% (4.2% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 50 | 15 | 2.1 | 8.0 | 8.0 | — | 3.97 | 3.70 | 16 | 0 | 6 | 16 | 11 | 52 | 55 | 26 | 19 | 22 | 5.6 | 0.76 | 32.8 | 5.6 | 2.9 |

_Tries 4.5 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/82 | 4.9% | 14.1 (4) | 7.6 (78) | 0/4 | 21/78 |
| baseline | 20m | 12/28 | 42.9% | 10.7 (12) | 13.7 (16) | 0/12 | 7/16 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 979 | 2 | 83 | 74/240 (30.8%) | 55 | 0 | 5 | 11 | 8 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## 0 reserves v 4

_Side win is the tracked side over 480 matches, both ways round. The other columns are the matchup as written (240)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.1 ↓ | 7.7 ↓ | 2.2 | 15.1 | 0.1 | 2.4 ↓ | 4.3 ↓ | 4.9 ↓ | 4.5 ✓ | 0.2 | 23.2 | 5.9 | 0.5 | 0.8 | 51.7 | 4.8 | 2.2 | 0.5 | 0.2 | 0.0 | 0.0 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 53.6 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 74.6 ✓ | 1.142 | 0.279 ✓ | 0.033 ↓ | 0.313 ↑ | 0.517 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.7 | 0.5 | 0.7 | 0.4 | 0.8 | 0.4 | 0.5 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.5 | 0.4 | 50.5 | 416.5 | 1.6 | 0.6 | 0.2 | 0.1 | 51% (5% drawn) | 47.9% (4.4% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 50 | 15 | 2.1 | 8.0 | 8.0 | — | 3.99 | 3.68 | 16 | 0 | 5 | 16 | 11 | 52 | 55 | 26 | 19 | 22 | 5.6 | 0.78 | 32.9 | 5.6 | 2.3 |

_Tries 4.5 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/82 | 4.9% | 14.1 (4) | 7.6 (78) | 0/4 | 21/78 |
| baseline | 20m | 13/30 | 43.3% | 10.6 (13) | 13.6 (17) | 0/13 | 7/17 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 979 | 2 | 84 | 75/240 (31.3%) | 55 | 0 | 6 | 11 | 8 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

_4 cells in 280 s._
