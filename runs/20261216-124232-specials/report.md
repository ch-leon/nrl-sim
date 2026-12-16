# Balance: specials

Specials slice 1 (#1580): what does it do to a side when its coach calls Posts charge at the first legal tick, against the same men timing it by rule? Even sides with Wrecking Ball II on every prop (starters and bench). Rule-timed: both sides launch it whenever the rule finds it on (today's Posts charge). Coach-called: the home side holds its specials and calls Posts charge the first tick it is legal, and the rule runs it late in a half if he never does. 200 seeds both ways, so a home row is the side's own win rate.

**commit** eeae1819 · **branch** claude/1580-specials-posts-charge-389f1d · **started** 2026-12-16T12:42:32.982Z

200 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## WB props, rule-timed

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 7.8 ↓ | 2.2 | 16.4 | 0.3 | 2.1 ↓ | 4.2 ↓ | 4.7 ↓ | 4.9 ✓ | 0.6 | 25.7 | 6.2 | 0.8 | 0.8 | 55.0 | 4.8 | 2.2 | 0.7 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.7 | 50.9 | 0.7 | 0.0 | 0.6 | 0.0 | 0.0 | 0.3 | 0.8 | 1.8 | 0.3 | 0.1 | 75.9 ✓ | 1.185 | 0.260 ✓ | 0.050 ✓ | 0.470 ↑ | 0.405 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.1 | 0.8 | 0.6 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.8 | 0.4 | 2.7 | 0.4 | 50.0 | 422.3 | 1.6 | 0.4 | 0.1 | 0.1 | 44% (4% drawn) | 48.0% (4.0% drawn) | 0.68 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.69 | 51 | 16 | 2.6 | 7.5 | 7.5 | — | 4.13 | 3.67 | 13 | 0 | 4 | 9 | 27 | 48 | 55 | 24 | 21 | 24 | 5.2 | 0.69 | 32.3 | 6.8 | 3.6 |

_Tries 4.9 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/51 | 7.8% | 12.6 (4) | 9.4 (47) | 0/4 | 14/47 |
| baseline | 20m | 15/31 | 48.4% | 10.3 (15) | 10.3 (16) | 0/15 | 3/16 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 758 | 2 | 56 | 51/200 (25.5%) | 32 | 0 | 5 | 6 | 2 | 0 | 0 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## WB props, home calls it

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 7.8 ↓ | 2.2 | 16.3 | 0.3 | 2.1 ↓ | 4.2 ↓ | 4.8 ↓ | 4.9 ✓ | 0.6 | 26.1 | 6.1 | 0.8 | 0.8 | 55.5 | 4.9 | 2.2 | 0.7 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.7 | 51.0 | 0.7 | 0.0 | 0.6 | 0.0 | 0.0 | 0.3 | 0.8 | 1.9 | 0.3 | 0.1 | 75.9 ✓ | 1.160 | 0.260 ✓ | 0.055 ✓ | 0.445 ↑ | 0.400 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.1 | 0.8 | 0.6 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.8 | 0.4 | 2.7 | 0.4 | 50.3 | 422.7 | 1.6 | 0.4 | 0.1 | 0.1 | 47% (3% drawn) | 49.3% (3.5% drawn) | 0.68 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.69 | 49 | 16 | 2.8 | 7.4 | 7.4 | — | 4.11 | 3.71 | 13 | 0 | 4 | 9 | 26 | 48 | 56 | 23 | 21 | 24 | 5.2 | 0.67 | 32.3 | 6.6 | 3.9 |

_Tries 4.9 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/51 | 7.8% | 12.6 (4) | 9.3 (47) | 0/4 | 14/47 |
| baseline | 20m | 17/33 | 51.5% | 10.5 (17) | 8.4 (16) | 0/17 | 2/16 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 762 | 2 | 56 | 50/200 (25.0%) | 37 | 0 | 5 | 5 | 2 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## even 60 v 60, no specials

_Side win is the tracked side over 400 matches, both ways round. The other columns are the matchup as written (200)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.2 ↓ | 7.1 ↓ | 2.1 | 13.4 | 0.1 | 2.4 ↓ | 4.2 ↓ | 4.9 ↓ | 4.6 ✓ | 0.3 | 23.7 | 5.9 | 0.5 | 0.6 | 48.5 | 4.8 | 2.0 | 0.6 | 0.2 | 0.0 | 0.0 | 2.6 | 0.0 | 0.2 | 0.2 | 0.7 | 54.8 | 0.7 | 0.1 | 0.5 | 0.0 | 0.0 | 0.3 | 0.7 | 1.6 | 0.4 | 0.0 | 75.0 ✓ | 1.060 | 0.195 ↓ | 0.035 ↓ | 0.385 ↑ | 0.445 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.1 | 0.9 | 0.7 | 0.4 | 0.8 | 0.5 | 0.8 | 0.3 | 0.5 | 2.8 | 1.5 | 0.1 | 0.4 | 0.2 | 2.7 | 0.3 | 2.7 | 0.3 | 49.9 | 415.5 | 1.7 | 0.4 | 0.2 | 0.1 | 45% (7% drawn) | 46.8% (6.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.47 | 53 | 14 | 1.9 | 7.7 | 7.7 | — | 3.77 | 3.30 | 13 | 0 | 3 | 6 | 29 | 48 | 55 | 24 | 21 | 23 | 5.3 | 0.66 | 32.2 | 5.7 | 3.5 |

_Tries 4.6 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/56 | 14.3% | 10.4 (8) | 7.1 (48) | 0/8 | 9/48 |
| baseline | 20m | 12/26 | 46.2% | 14.3 (12) | 7.7 (14) | 1/12 | 0/14 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 758 | 2 | 57 | 55/200 (27.5%) | 43 | 1 | 5 | 3 | 2 | 0 | 1 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

_3 cells in 842 s._
