# Balance: standard

The always-on suite: run on every change to the match code. Even sides, a stamina gap, the defence presets, attacking styles, a 20-point rating gap, fast low-stamina fliers against slower stayers (sprint and gas), and late-game legs, all at the current knobs. The six preset rows (100 seeds, both ways) are the 45–55% check against Balanced or Slide.

**commit** df5c907 · **branch** main · **started** 2026-12-13T20:34:08.091Z

20 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.4 ↓ | 5.5 ↓ | 15.3 | 0.1 | 4.0 ↓ | 4.7 ↓ | 5.3 ↓ | 3.4 ↓ | 0.3 | 17.7 | 7.3 | 0.6 | 0.4 | 40.0 | 5.0 | 2.0 | 0.3 | 0.1 | 0.0 | 0.0 | 1.9 | 0.0 | 0.3 | 0.1 | 0.8 | 62.4 | 1.0 | 0.0 | 0.7 | 0.1 | 0.3 | 0.5 | 0.8 | 0.6 | 0.0 | 73.3 ✓ | 0.850 | 0.100 ↓ | 0.000 ↓ | 0.550 ↑ | 0.200 | 0.5 | 0.0 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 0.9 | 0.7 | 0.8 | 0.4 | 0.7 | 0.5 | 0.4 | 3.0 | 1.6 | 0.3 | 0.3 | 0.1 | 3.0 | 0.3 | 2.6 | 0.7 | 51.6 | 400.1 | 1.8 | 0.3 | 0.1 | 0.1 | 30% (10% drawn) | 0.69 | 96%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 60 | 20 | 1.6 | 9.2 | 9.2 | — | 3.00 | 2.50 | 16 | 0 | 3 | 9 | 34 | 37 | 50 | 30 | 20 | 25 | 5.3 | 0.50 | 32.1 | 0.6 | 4.3 |

_Tries 3.3 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/4 | 25.0% | 6.7 (1) | 8.1 (3) | 0/1 | 0/3 |
| baseline | 20m | 1/6 | 16.7% | 8.3 (1) | 10.0 (5) | 0/1 | 3/5 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 92 | 2 | 9 | 8/20 (40.0%) | 6 | 0 | 2 | 0 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 30.0% | 17.700 | 3.350 | 0.250 | 0.000 | 0.400 | 0.450 | 0.550 | 0.350 | 0.100 | 0.450 | 0.400 | 0.900 | 0.650 | 0.750 | 0.650 | 0.400 | 50.4% | 30.1% | 19.5% |
| After | 20 | 30.0% | 17.700 | 3.350 | 0.250 | 0.000 | 0.400 | 0.450 | 0.550 | 0.350 | 0.100 | 0.450 | 0.400 | 0.900 | 0.650 | 0.750 | 0.650 | 0.400 | 50.4% | 30.1% | 19.5% |

**Changed since the previous run:** nothing beyond noise.

## stamina 30 v 80

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.9 ↓ | 6.3 ↓ | 15.5 | 0.1 | 2.7 ↓ | 4.5 ↓ | 5.1 ↓ | 3.6 ↓ | 0.4 | 19.1 | 6.8 | 0.4 | 0.7 | 55.0 | 4.5 | 1.9 | 0.2 | 0.1 | 0.0 | 0.2 | 2.1 | 0.1 | 0.5 | 0.3 | 0.3 | 67.2 | 0.9 | 0.1 | 0.7 | 0.1 | 0.4 | 0.9 | 4.8 | 0.3 | 0.2 | 73.7 ✓ | 1.100 | 0.300 ✓ | 0.000 ↓ | 0.250 ↑ | 0.550 | 0.4 | 0.0 | 0.6 | 0.1 | 0.1 | 1.5 | 0.1 | 0.9 | 1.1 | 0.3 | 0.8 | 0.6 | 0.8 | 0.2 | 0.4 | 2.9 | 1.4 | 0.2 | 0.1 | 0.3 | 3.4 | 0.5 | 3.3 | 0.5 | 50.3 | 406.1 | 1.8 | 0.5 | 0.1 | 0.1 | 55% | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 50 | 15 | 1.6 | 7.9 | 7.9 | — | 3.45 | 2.80 | 18 | 0 | 4 | 11 | 24 | 43 | 53 | 20 | 26 | 24 | 5.4 | 0.70 | 31.4 | 3.3 | 6.1 |

_Tries 3.6 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/5 | 0.0% | — | 7.9 (5) | — | 1/5 |
| baseline | 20m | 1/2 | 50.0% | 9.0 (1) | 14.9 (1) | 0/1 | 1/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 89 | 2 | 8 | 6/20 (30.0%) | 7 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 55.0% | 19.150 | 3.600 | 0.050 | 0.000 | 0.650 | 0.400 | 0.250 | 0.400 | 0.300 | 0.200 | 0.400 | 1.150 | 0.250 | 0.800 | 0.800 | 0.600 | 53.3% | 20.4% | 26.3% |
| After | 20 | 55.0% | 19.150 | 3.600 | 0.050 | 0.000 | 0.650 | 0.400 | 0.250 | 0.400 | 0.300 | 0.200 | 0.400 | 1.150 | 0.250 | 0.800 | 0.800 | 0.600 | 53.3% | 20.4% | 26.3% |

**Changed since the previous run:** nothing beyond noise.

## slide v rush

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.4 ↓ | 5.4 ↓ | 20.4 | 0.1 | 3.5 ↓ | 4.5 ↓ | 5.5 ↓ | 3.3 ↓ | 0.3 | 17.6 | 8.3 | 0.7 | 0.5 | 25.0 | 4.6 | 1.6 | 0.5 | 0.1 | 0.0 | 0.1 | 2.0 | 0.1 | 0.7 | 0.3 | 0.8 | 76.8 | 0.8 | 0.1 | 0.5 | 0.1 | 0.1 | 0.4 | 1.2 | 0.5 | 0.1 | 70.6 ✓ | 1.050 | 0.350 ↑ | 0.000 ↓ | 0.400 ↑ | 0.300 | 0.3 | 0.1 | 0.4 | 0.1 | 0.1 | 1.5 | 0.1 | 1.0 | 1.6 | 0.5 | 0.7 | 0.6 | 0.9 | 0.3 | 0.4 | 3.0 | 1.6 | 0.1 | 0.2 | 0.1 | 2.9 | 0.5 | 2.8 | 0.6 | 50.9 | 398.6 | 1.8 | 0.4 | 0.1 | 0.0 | 45% (5% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.10 | 35 | 10 | 0.1 | 7.1 | 7.1 | — | 2.65 | 2.75 | 14 | 0 | 3 | 5 | 35 | 44 | 57 | 26 | 17 | 23 | 5.7 | 0.35 | 32.4 | 7.5 | 3.3 |

_Tries 3.3 and last tackles 7.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/4 | 25.0% | 9.3 (1) | 5.6 (3) | 0/1 | 1/3 |
| baseline | 20m | 2/3 | 66.7% | 18.2 (2) | -0.6 (1) | 0/2 | 0/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 88 | 2 | 6 | 5/20 (25.0%) | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 45.0% | 17.600 | 3.300 | 0.200 | 0.100 | 0.450 | 0.300 | 0.600 | 0.150 | 0.350 | 0.350 | 0.400 | 1.600 | 0.450 | 0.650 | 0.950 | 0.550 | 57.0% | 26.2% | 16.8% |
| After | 20 | 45.0% | 17.600 | 3.300 | 0.200 | 0.100 | 0.450 | 0.300 | 0.600 | 0.150 | 0.350 | 0.350 | 0.400 | 1.600 | 0.450 | 0.650 | 0.950 | 0.550 | 57.0% | 26.2% | 16.8% |

**Changed since the previous run:** nothing beyond noise.

## expansive v grind

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 52.2 ↓ | 5.5 ↓ | 15.3 | 0.1 | 3.1 ↓ | 4.2 ↓ | 5.0 ↓ | 2.5 ↓ | 0.2 | 13.2 | 7.5 | 0.5 | 0.8 | 50.0 | 5.5 | 2.5 | 0.5 | 0.1 | 0.0 | 0.1 | 1.4 | 0.1 | 0.6 | 0.3 | 1.1 | 75.9 | 0.8 | 0.0 | 0.4 | 0.1 | 0.3 | 0.7 | 1.5 | 0.5 | 0.1 | 75.5 ✓ | 1.350 | 0.100 ↓ | 0.000 ↓ | 0.850 ↑ | 0.400 | 0.3 | 0.1 | 0.5 | 0.1 | 0.0 | 1.5 | 0.1 | 0.9 | 1.4 | 0.4 | 0.6 | 0.2 | 1.2 | 0.4 | 0.3 | 2.9 | 1.6 | 0.3 | 0.2 | 0.3 | 3.0 | 0.3 | 2.8 | 0.6 | 48.3 | 389.1 | 1.6 | 0.2 | 0.1 | 0.0 | 25% (10% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 65 | 10 | 1.1 | 9.8 | 9.8 | — | 3.00 | 2.55 | 6 | 0 | 4 | 14 | 37 | 39 | 47 | 32 | 21 | 26 | 5.4 | 0.35 | 33.1 | -0.8 | 4.2 |

_Tries 2.5 and last tackles 8.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/4 | 0.0% | — | 9.7 (4) | — | 2/4 |
| baseline | 20m | 0/1 | 0.0% | — | 21.3 (1) | — | 1/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 82 | 2 | 6 | 6/20 (30.0%) | 5 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 25.0% | 13.150 | 2.450 | 0.200 | 0.100 | 0.800 | 0.300 | 1.000 | 0.350 | 0.350 | 0.400 | 0.350 | 1.450 | 0.400 | 0.550 | 1.200 | 0.200 | 47.0% | 31.9% | 21.1% |
| After | 20 | 25.0% | 13.150 | 2.450 | 0.200 | 0.100 | 0.800 | 0.300 | 1.000 | 0.350 | 0.350 | 0.400 | 0.350 | 1.450 | 0.400 | 0.550 | 1.200 | 0.200 | 47.0% | 31.9% | 21.1% |

**Changed since the previous run:** nothing beyond noise.

## grind v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.2 ↓ | 5.5 ↓ | 14.7 | 0.1 | 2.9 ↓ | 4.4 ↓ | 5.3 ↓ | 3.1 ↓ | 0.3 | 16.8 | 7.4 | 0.4 | 0.7 | 48.0 | 4.9 | 2.2 | 0.3 | 0.1 | 0.0 | 0.1 | 1.9 | 0.1 | 0.5 | 0.4 | 0.9 | 67.2 | 0.8 | 0.1 | 0.7 | 0.1 | 0.3 | 0.7 | 0.7 | 0.4 | 0.1 | 74.6 ✓ | 1.150 | 0.190 ↓ | 0.030 ↓ | 0.460 ↑ | 0.470 | 0.4 | 0.1 | 0.6 | 0.2 | 0.1 | 1.7 | 0.2 | 1.0 | 1.3 | 0.5 | 0.7 | 0.4 | 0.9 | 0.4 | 0.4 | 3.1 | 1.6 | 0.3 | 0.2 | 0.1 | 2.8 | 0.3 | 2.9 | 0.3 | 50.3 | 395.6 | 1.6 | 0.4 | 0.1 | 0.0 | 43% (12% drawn) | 43.0% (9.5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.43 | 57 | 15 | 1.6 | 7.5 | 7.5 | — | 3.06 | 2.47 | 16 | 0 | 3 | 8 | 37 | 35 | 54 | 28 | 19 | 24 | 5.3 | 0.54 | 32.0 | 5.1 | 1.6 |

_Tries 3.1 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/19 | 5.3% | 10.4 (1) | 8.3 (18) | 0/1 | 8/18 |
| baseline | 20m | 9/27 | 33.3% | 14.2 (9) | 17.4 (18) | 0/9 | 8/18 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 437 | 2 | 38 | 33/100 (33.0%) | 21 | 0 | 3 | 5 | 3 | 0 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 43.0% | 16.800 | 3.100 | 0.240 | 0.050 | 0.660 | 0.380 | 0.620 | 0.330 | 0.380 | 0.440 | 0.370 | 1.300 | 0.540 | 0.650 | 0.890 | 0.410 | 53.6% | 27.5% | 18.9% |
| After | 100 | 43.0% | 16.800 | 3.100 | 0.240 | 0.050 | 0.660 | 0.380 | 0.620 | 0.330 | 0.380 | 0.440 | 0.370 | 1.300 | 0.540 | 0.650 | 0.890 | 0.410 | 53.6% | 27.5% | 18.9% |

**Changed since the previous run:** nothing beyond noise.

## expansive v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.7 ↓ | 6.2 ↓ | 15.3 | 0.1 | 3.4 ↓ | 4.4 ↓ | 4.9 ↓ | 3.2 ↓ | 0.2 | 16.9 | 6.8 | 0.5 | 0.5 | 40.0 | 5.1 | 2.1 | 0.3 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.5 | 0.3 | 0.7 | 62.2 | 0.8 | 0.0 | 0.6 | 0.1 | 0.3 | 0.7 | 0.5 | 0.5 | 0.1 | 73.5 ✓ | 0.730 | 0.130 ↓ | 0.040 ↓ | 0.280 ↑ | 0.280 | 0.4 | 0.1 | 0.5 | 0.1 | 0.1 | 1.4 | 0.1 | 0.9 | 1.2 | 0.4 | 0.9 | 0.4 | 0.6 | 0.3 | 0.5 | 2.8 | 1.5 | 0.2 | 0.3 | 0.1 | 2.7 | 0.4 | 2.7 | 0.4 | 50.4 | 394.7 | 1.6 | 0.3 | 0.1 | 0.0 | 54% (7% drawn) | 51.5% (6.5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.40 | 61 | 11 | 1.4 | 7.6 | 7.6 | — | 3.40 | 2.75 | 15 | 0 | 4 | 7 | 29 | 45 | 50 | 25 | 25 | 23 | 5.5 | 0.53 | 32.8 | 6.1 | 1.4 |

_Tries 3.2 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/22 | 9.1% | 16.7 (2) | 5.4 (20) | 1/2 | 1/20 |
| baseline | 20m | 9/25 | 36.0% | 10.4 (9) | 11.1 (16) | 0/9 | 5/16 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 417 | 2 | 41 | 33/100 (33.0%) | 24 | 0 | 4 | 3 | 4 | 2 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 54.0% | 16.880 | 3.190 | 0.350 | 0.090 | 0.470 | 0.410 | 0.400 | 0.330 | 0.280 | 0.330 | 0.460 | 1.170 | 0.380 | 0.920 | 0.570 | 0.390 | 50.4% | 24.9% | 24.7% |
| After | 100 | 54.0% | 16.880 | 3.190 | 0.350 | 0.090 | 0.470 | 0.410 | 0.400 | 0.330 | 0.280 | 0.330 | 0.460 | 1.170 | 0.380 | 0.920 | 0.570 | 0.390 | 50.4% | 24.9% | 24.7% |

**Changed since the previous run:** nothing beyond noise.

## kick-chase v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.6 ↓ | 6.0 ↓ | 14.3 | 0.1 | 2.2 ↓ | 4.3 ↓ | 5.6 ↓ | 3.1 ↓ | 0.3 | 16.8 | 6.6 | 0.4 | 0.4 | 34.0 | 4.5 | 1.9 | 0.5 | 0.2 | 0.0 | 0.1 | 1.9 | 0.1 | 0.4 | 0.3 | 0.9 | 75.8 | 0.8 | 0.0 | 0.6 | 0.0 | 0.4 | 0.9 | 1.7 | 0.4 | 0.1 | 75.0 ✓ | 1.260 | 0.150 ↓ | 0.050 ✓ | 0.650 ↑ | 0.410 | 0.2 | 0.1 | 0.5 | 0.2 | 0.0 | 1.5 | 0.2 | 1.0 | 1.1 | 0.8 | 0.7 | 0.4 | 1.0 | 0.7 | 0.3 | 3.1 | 1.6 | 0.3 | 0.3 | 0.2 | 2.7 | 0.4 | 2.7 | 0.4 | 50.0 | 394.4 | 1.7 | 0.4 | 0.1 | 0.1 | 43% (3% drawn) | 42.5% (7.0% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.39 | 55 | 19 | 1.4 | 8.1 | 8.1 | — | 3.46 | 2.49 | 14 | 0 | 4 | 10 | 33 | 39 | 60 | 23 | 17 | 24 | 5.3 | 0.67 | 32.1 | 3.0 | 2.0 |

_Tries 3.1 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/23 | 0.0% | — | 8.7 (23) | — | 5/23 |
| baseline | 20m | 4/15 | 26.7% | 10.4 (4) | 12.0 (11) | 0/4 | 4/11 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 398 | 2 | 24 | 22/100 (22.0%) | 16 | 2 | 1 | 2 | 2 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 43.0% | 16.770 | 3.140 | 0.250 | 0.080 | 0.410 | 0.240 | 0.790 | 0.370 | 0.270 | 0.670 | 0.320 | 1.150 | 0.810 | 0.650 | 0.960 | 0.390 | 60.4% | 23.1% | 16.5% |
| After | 100 | 43.0% | 16.770 | 3.140 | 0.250 | 0.080 | 0.410 | 0.240 | 0.790 | 0.370 | 0.270 | 0.670 | 0.320 | 1.150 | 0.810 | 0.650 | 0.960 | 0.390 | 60.4% | 23.1% | 16.5% |

**Changed since the previous run:** nothing beyond noise.

## all-out v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.9 ↓ | 6.5 ↓ | 16.4 | 0.1 | 4.2 ↓ | 4.6 ↓ | 4.9 ↓ | 3.1 ↓ | 0.3 | 16.4 | 6.1 | 0.4 | 0.6 | 47.0 | 4.5 | 2.1 | 0.4 | 0.2 | 0.0 | 0.1 | 1.8 | 0.1 | 0.4 | 0.3 | 0.8 | 57.1 | 0.7 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.9 | 0.4 | 0.1 | 72.4 ✓ | 1.000 | 0.180 ↓ | 0.050 ✓ | 0.360 ↑ | 0.410 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.9 | 0.5 | 0.6 | 0.3 | 0.8 | 0.5 | 0.3 | 2.7 | 1.4 | 0.1 | 0.4 | 0.2 | 2.8 | 0.5 | 2.9 | 0.4 | 50.8 | 393.2 | 1.7 | 0.5 | 0.2 | 0.1 | 53% (6% drawn) | 53.5% (8.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.36 | 56 | 14 | 1.2 | 8.0 | 8.0 | — | 3.70 | 2.80 | 14 | 0 | 12 | 8 | 32 | 34 | 49 | 25 | 26 | 23 | 5.3 | 0.65 | 32.4 | 6.8 | 3.2 |

_Tries 3.1 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/23 | 4.3% | 9.7 (1) | 5.4 (22) | 0/1 | 1/22 |
| baseline | 20m | 9/27 | 33.3% | 9.8 (9) | 12.9 (18) | 0/9 | 6/18 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 395 | 2 | 34 | 30/100 (30.0%) | 17 | 1 | 3 | 5 | 5 | 1 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 53.0% | 16.440 | 3.130 | 0.380 | 0.090 | 0.580 | 0.340 | 0.540 | 0.320 | 0.260 | 0.470 | 0.310 | 0.930 | 0.540 | 0.620 | 0.760 | 0.350 | 49.0% | 24.6% | 26.5% |
| After | 100 | 53.0% | 16.440 | 3.130 | 0.380 | 0.090 | 0.580 | 0.340 | 0.540 | 0.320 | 0.260 | 0.470 | 0.310 | 0.930 | 0.540 | 0.620 | 0.760 | 0.350 | 49.0% | 24.6% | 26.5% |

**Changed since the previous run:** nothing beyond noise.

## rush v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.9 ↓ | 5.4 ↓ | 20.1 | 0.1 | 3.0 ↓ | 4.7 ↓ | 5.4 ↓ | 3.2 ↓ | 0.3 | 17.3 | 8.4 | 0.7 | 0.5 | 40.0 | 4.7 | 2.0 | 0.4 | 0.1 | 0.0 | 0.1 | 1.9 | 0.1 | 0.7 | 0.4 | 0.9 | 69.0 | 1.0 | 0.0 | 0.7 | 0.1 | 0.4 | 0.9 | 1.0 | 0.4 | 0.1 | 74.2 ✓ | 1.120 | 0.170 ↓ | 0.050 ✓ | 0.440 ↑ | 0.460 | 0.5 | 0.0 | 0.5 | 0.1 | 0.0 | 1.4 | 0.3 | 0.9 | 1.4 | 0.4 | 0.7 | 0.3 | 0.8 | 0.3 | 0.3 | 2.9 | 1.5 | 0.2 | 0.3 | 0.2 | 3.0 | 0.4 | 2.9 | 0.5 | 50.5 | 400.0 | 1.7 | 0.4 | 0.1 | 0.0 | 49% (11% drawn) | 47.5% (7.5% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.44 | 68 | 15 | 1.5 | 7.3 | 7.3 | — | 2.82 | 2.62 | 13 | 0 | 4 | 10 | 33 | 40 | 54 | 22 | 24 | 24 | 5.4 | 0.66 | 32.2 | 4.1 | 0.2 |

_Tries 3.2 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/28 | 3.6% | 8.7 (1) | 5.2 (27) | 0/1 | 2/27 |
| baseline | 20m | 6/25 | 24.0% | 13.9 (6) | 8.3 (19) | 1/6 | 4/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 472 | 2 | 47 | 38/100 (38.0%) | 27 | 0 | 3 | 4 | 6 | 2 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 49.0% | 17.270 | 3.230 | 0.290 | 0.040 | 0.540 | 0.470 | 0.600 | 0.400 | 0.440 | 0.270 | 0.310 | 1.420 | 0.360 | 0.660 | 0.790 | 0.340 | 54.4% | 21.7% | 23.9% |
| After | 100 | 49.0% | 17.270 | 3.230 | 0.290 | 0.040 | 0.540 | 0.470 | 0.600 | 0.400 | 0.440 | 0.270 | 0.310 | 1.420 | 0.360 | 0.660 | 0.790 | 0.340 | 54.4% | 21.7% | 23.9% |

**Changed since the previous run:** nothing beyond noise.

## compressed v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.1 ↓ | 5.8 ↓ | 15.0 | 0.2 | 2.9 ↓ | 4.3 ↓ | 5.2 ↓ | 3.1 ↓ | 0.2 | 16.6 | 6.5 | 0.4 | 0.6 | 42.0 | 4.8 | 2.0 | 0.3 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.5 | 0.3 | 0.8 | 67.5 | 0.7 | 0.0 | 0.6 | 0.0 | 0.2 | 0.5 | 1.1 | 0.3 | 0.1 | 74.6 ✓ | 0.980 | 0.170 ↓ | 0.080 ✓ | 0.340 ↑ | 0.390 | 0.4 | 0.1 | 0.6 | 0.1 | 0.0 | 1.4 | 0.1 | 1.0 | 1.3 | 0.5 | 0.6 | 0.5 | 0.7 | 0.4 | 0.3 | 2.9 | 1.6 | 0.3 | 0.4 | 0.1 | 2.7 | 0.4 | 2.7 | 0.4 | 50.1 | 393.7 | 1.7 | 0.3 | 0.1 | 0.0 | 44% (11% drawn) | 46.0% (9.5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 64 | 12 | 1.4 | 8.0 | 8.0 | — | 3.06 | 2.75 | 17 | 0 | 4 | 7 | 37 | 35 | 53 | 27 | 20 | 24 | 5.3 | 0.71 | 32.6 | 3.9 | 1.1 |

_Tries 3.1 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/24 | 0.0% | — | 8.0 (24) | — | 5/24 |
| baseline | 20m | 18/27 | 66.7% | 12.0 (18) | 7.0 (9) | 2/18 | 3/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 417 | 2 | 41 | 36/100 (36.0%) | 27 | 1 | 4 | 6 | 3 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 44.0% | 16.560 | 3.120 | 0.360 | 0.100 | 0.570 | 0.410 | 0.490 | 0.240 | 0.340 | 0.410 | 0.290 | 1.290 | 0.510 | 0.590 | 0.700 | 0.540 | 52.9% | 26.6% | 20.5% |
| After | 100 | 44.0% | 16.560 | 3.120 | 0.360 | 0.100 | 0.570 | 0.410 | 0.490 | 0.240 | 0.340 | 0.410 | 0.290 | 1.290 | 0.510 | 0.590 | 0.700 | 0.540 | 52.9% | 26.6% | 20.5% |

**Changed since the previous run:** nothing beyond noise.

## 70 v 50

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.3 ↓ | 6.0 ↓ | 15.5 | 0.5 | 3.6 ↓ | 4.7 ↓ | 5.6 ↓ | 3.6 ↓ | 0.3 | 19.1 | 5.4 | 0.4 | 0.7 | 55.0 | 5.5 | 2.3 | 0.6 | 0.1 | 0.0 | 0.1 | 2.0 | 0.1 | 0.8 | 0.6 | 1.0 | 67.4 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.9 | -0.3 | 0.5 | 0.1 | 74.0 ✓ | 1.150 | 0.200 ✓ | 0.000 ↓ | 0.200 ↑ | 0.750 | 0.3 | 0.0 | 0.7 | 0.1 | 0.1 | 1.8 | 0.3 | 1.3 | 1.3 | 0.7 | 0.5 | 0.5 | 0.8 | 0.6 | 0.2 | 3.1 | 1.6 | 0.3 | 0.2 | 0.2 | 3.2 | 0.3 | 3.1 | 0.3 | 53.2 | 405.6 | 1.9 | 0.5 | 0.3 | 0.1 | 55% (15% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.20 | 50 | 10 | 0.5 | 8.1 | 8.1 | — | 3.30 | 2.65 | 16 | 0 | 4 | 11 | 26 | 42 | 63 | 22 | 15 | 24 | 5.4 | 0.60 | 32.3 | 13.7 | 2.7 |

_Tries 3.6 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/3 | 0.0% | — | 9.7 (3) | — | 1/3 |
| baseline | 20m | 5/11 | 45.5% | 7.3 (5) | 11.0 (6) | 0/5 | 2/6 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 96 | 2 | 6 | 5/20 (25.0%) | 4 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 55.0% | 19.100 | 3.650 | 0.200 | 0.000 | 0.650 | 0.300 | 0.350 | 0.300 | 0.550 | 0.600 | 0.200 | 1.300 | 0.650 | 0.450 | 0.850 | 0.450 | 62.6% | 22.0% | 15.4% |
| After | 20 | 55.0% | 19.100 | 3.650 | 0.200 | 0.000 | 0.650 | 0.300 | 0.350 | 0.300 | 0.550 | 0.600 | 0.200 | 1.300 | 0.650 | 0.450 | 0.850 | 0.450 | 62.6% | 22.0% | 15.4% |

**Changed since the previous run:** nothing beyond noise.

## fliers v stayers

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 9.8 ↓ | 17.6 | 0.2 | 2.1 ↓ | 4.5 ↓ | 5.3 ↓ | 5.5 ✓ | 0.6 | 30.7 | 6.2 | 0.8 | 0.6 | 50.0 | 5.0 | 2.1 | 0.7 | 0.3 | 0.0 | 0.1 | 3.8 | 0.1 | 0.6 | 0.5 | 0.5 | 49.6 | 1.3 | 0.0 | 0.6 | 0.1 | 0.6 | 1.1 | 2.8 | 0.3 | 0.1 | 76.1 ✓ | 1.000 | 0.400 ↑ | 0.000 ↓ | 0.250 ↑ | 0.350 | 0.6 | 0.1 | 0.7 | 0.1 | 0.0 | 1.5 | 0.1 | 1.0 | 1.0 | 0.6 | 0.8 | 0.3 | 0.7 | 0.6 | 0.5 | 3.0 | 1.6 | 0.3 | 0.6 | 0.3 | 3.1 | 0.1 | 2.6 | 0.6 | 54.7 | 429.5 | 1.8 | 0.8 | 0.4 | 0.1 | 60% (5% drawn) | 0.68 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 30 | 10 | 2.6 | 8.0 | 8.0 | — | 5.40 | 4.45 | 14 | 0 | 3 | 20 | 32 | 32 | 62 | 21 | 17 | 23 | 5.3 | 0.80 | 31.7 | 3.7 | 9.3 |

_Tries 5.6 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/9 | 22.2% | 9.4 (2) | 6.8 (7) | 0/2 | 1/7 |
| baseline | 20m | 2/4 | 50.0% | 28.1 (2) | 31.5 (2) | 1/2 | 2/2 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 93 | 2 | 11 | 9/20 (45.0%) | 5 | 0 | 2 | 1 | 2 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 60.0% | 30.700 | 5.550 | 0.600 | 0.150 | 0.550 | 0.550 | 0.400 | 0.600 | 0.450 | 0.550 | 0.450 | 1.000 | 0.550 | 0.750 | 0.650 | 0.300 | 62.0% | 21.3% | 16.7% |
| After | 20 | 60.0% | 30.700 | 5.550 | 0.600 | 0.150 | 0.550 | 0.550 | 0.400 | 0.600 | 0.450 | 0.550 | 0.450 | 1.000 | 0.550 | 0.750 | 0.650 | 0.300 | 62.0% | 21.3% | 16.7% |

**Changed since the previous run:** nothing beyond noise.

## last 6 min on late legs

_6-minute stretch, counts scaled to 5._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.0 ↓ | 5.6 ↓ | 15.0 | 1.8 | 2.4 ↓ | 4.2 ↓ | 5.5 ↓ | 3.4 ↓ | 0.5 | 17.8 | 6.5 | 0.4 | 0.6 | 60.0 | 4.5 | 2.1 | 0.3 | 0.1 | 0.0 | 14.7 | 1.8 | 0.2 | 0.6 | 0.5 | 1.0 | 70.3 | 0.7 | 0.0 | 0.4 | 0.0 | 0.3 | 0.8 | 0.1 | 0.4 | 0.1 | 73.0 ✓ | 1.292 | 0.292 ✓ | 0.042 ↓ | 0.417 ↑ | 0.542 | 0.4 | 0.1 | 0.8 | 0.0 | 0.0 | 1.2 | 0.3 | 1.4 | 1.2 | 0.5 | 0.8 | 0.5 | 1.0 | 0.4 | 0.4 | 3.3 | 1.5 | 0.4 | 0.4 | 0.1 | 2.7 | 0.5 | 2.8 | 0.4 | 47.9 | 418.6 | 1.8 | 0.3 | 0.0 | 0.0 | 20% (10% drawn) | 0.68 | 72%/72% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.29 | 55 | 5 | 0.7 | 10.2 | 8.8 | 20.3 | 3.30 | 3.40 | 17 | 0 | 10 | 10 | 28 | 35 | 54 | 29 | 17 | 24 | 5.7 | 0.63 | 32.1 | 3.3 | 0.2 |

_Tries 3.4 and last tackles 7.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/4 | 25.0% | 4.5 (1) | 2.0 (3) | 0/1 | 0/3 |
| baseline | 20m | 1/8 | 12.5% | 11.7 (1) | 7.1 (7) | 0/1 | 0/7 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 112 | 2 | 10 | 8/20 (40.0%) | 6 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 20.0% | 17.792 | 3.375 | 0.417 | 0.125 | 0.583 | 0.417 | 0.583 | 0.292 | 0.458 | 0.417 | 0.417 | 1.208 | 0.542 | 0.833 | 0.958 | 0.458 | 53.9% | 29.4% | 16.7% |
| After | 20 | 20.0% | 17.792 | 3.375 | 0.417 | 0.125 | 0.583 | 0.417 | 0.583 | 0.292 | 0.458 | 0.417 | 0.417 | 1.208 | 0.542 | 0.833 | 0.958 | 0.458 | 53.9% | 29.4% | 16.7% |

**Changed since the previous run:** nothing beyond noise.

_13 cells in 508 s._
