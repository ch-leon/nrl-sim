# Balance: standard

The always-on suite: run on every change to the match code. Even sides, a stamina gap, the defence presets, attacking styles, a 20-point rating gap, fast low-stamina fliers against slower stayers (sprint and gas), and late-game legs, all at the current knobs. The six preset rows (100 seeds, both ways) are the 45–55% check against Balanced or Slide.

**commit** 3587963 · **branch** main · **started** 2026-12-19T05:39:15.408Z

20 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.4 ↓ | 2.5 | 12.6 | 0.0 | 2.4 ↓ | 4.7 ↓ | 5.4 ↓ | 4.3 ✓ | 0.3 | 22.1 | 6.0 | 0.6 | 0.3 | 25.0 | 4.3 | 1.6 | 0.5 | 0.1 | 0.0 | 0.1 | 2.4 | 0.0 | 0.3 | 0.2 | 0.7 | 67.7 | 0.8 | 0.1 | 0.5 | 0.0 | 0.0 | 0.3 | 0.7 | 2.6 | 0.3 | 0.1 | 72.6 ✓ | 1.000 | 0.150 ↓ | 0.100 ✓ | 0.500 ↑ | 0.250 | 0.5 | 0.1 | 0.5 | 0.1 | 0.1 | 1.6 | 0.1 | 0.9 | 1.1 | 0.5 | 0.7 | 0.5 | 0.8 | 0.4 | 0.4 | 2.9 | 1.4 | 0.3 | 0.3 | 0.2 | 2.8 | 0.6 | 3.0 | 0.3 | 47.7 | 411.4 | 1.8 | 0.6 | 0.1 | 0.1 | 40% (5% drawn) | 0.66 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.45 | 50 | 20 | 2.4 | 8.9 | 8.7 | — | 3.75 | 3.65 | 9 | 0 | 4 | 13 | 20 | 54 | 59 | 27 | 14 | 25 | 5.3 | 0.40 | 31.5 | 7.5 | 1.4 |

_Tries 4.3 and last tackles 6.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/5 | 0.0% | — | 6.8 (5) | — | 0/5 |
| baseline | 20m | 2/3 | 66.7% | 17.9 (2) | 14.1 (1) | 0/2 | 0/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 84 | 2 | 9 | 7/20 (35.0%) | 5 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 30.0% | 27.550 | 5.400 | 0.400 | 0.100 | 0.700 | 0.450 | 0.750 | 0.350 | 0.150 | 0.400 | 0.350 | 0.950 | 0.400 | 0.600 | 1.000 | 0.400 | 62.6% | 20.6% | 16.8% |
| After | 20 | 40.0% | 22.050 | 4.250 | 0.350 | 0.100 | 0.350 | 0.450 | 0.550 | 0.350 | 0.200 | 0.400 | 0.400 | 1.100 | 0.500 | 0.650 | 0.850 | 0.500 | 59.3% | 26.8% | 13.8% |

**Changed since the previous run:** nothing beyond noise.

## stamina 30 v 80

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.6 ↓ | 7.6 ↓ | 2.3 | 13.6 | 0.1 | 2.6 ↓ | 4.7 ↓ | 4.0 ↓ | 4.7 ✓ | 0.3 | 25.1 | 6.0 | 0.3 | 1.0 | 65.0 | 5.2 | 2.0 | 0.7 | 0.3 | 0.0 | 0.0 | 2.9 | 0.1 | 0.3 | 0.2 | 0.5 | 47.7 | 1.3 | 0.1 | 0.3 | 0.1 | 0.0 | 0.5 | 1.0 | 1.6 | 0.4 | 0.0 | 71.4 ✓ | 1.000 | 0.250 ✓ | 0.100 ✓ | 0.250 ↑ | 0.400 | 0.3 | 0.1 | 0.8 | 0.1 | 0.1 | 0.8 | 0.1 | 0.6 | 0.6 | 0.6 | 0.6 | 0.1 | 0.8 | 0.5 | 0.3 | 2.5 | 1.3 | 0.1 | 0.5 | 0.3 | 2.8 | 0.5 | 2.7 | 0.6 | 48.7 | 422.5 | 1.8 | 0.5 | 0.1 | 0.1 | 50% | 0.65 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.90 | 40 | 25 | 1.2 | 8.1 | 8.1 | — | 4.15 | 3.45 | 15 | 0 | 3 | 9 | 19 | 54 | 50 | 26 | 23 | 26 | 5.2 | 0.35 | 32.8 | 5.5 | 5.7 |

_Tries 4.7 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/10 | 0.0% | — | 7.8 (10) | — | 2/10 |
| baseline | 20m | 2/3 | 66.7% | 9.9 (2) | 14.9 (1) | 0/2 | 0/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 76 | 2 | 5 | 5/20 (25.0%) | 3 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 25.0% | 26.700 | 5.150 | 0.350 | 0.100 | 1.000 | 0.450 | 0.450 | 0.450 | 0.200 | 0.600 | 0.300 | 0.700 | 0.700 | 0.600 | 0.750 | 0.550 | 59.8% | 21.4% | 18.8% |
| After | 20 | 50.0% | 25.100 | 4.700 | 0.450 | 0.150 | 1.000 | 0.250 | 0.350 | 0.500 | 0.200 | 0.500 | 0.300 | 0.600 | 0.550 | 0.550 | 0.800 | 0.150 | 50.5% | 26.1% | 23.4% |

**Changed since the previous run:** baseline: kicks 5.5 → 4.0 (-1.5*); baseline: fiveEighthKicks 1.8 → 0.8 (-0.9*)

## slide v rush

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.6 ↓ | 6.8 ↓ | 1.8 | 17.0 | 0.1 | 2.2 ↓ | 4.5 ↓ | 5.5 ↓ | 4.0 ✓ | 0.1 | 20.3 | 6.1 | 0.6 | 0.8 | 55.0 | 4.1 | 1.6 | 0.3 | 0.1 | 0.0 | 0.0 | 2.0 | 0.1 | 0.3 | 0.3 | 1.1 | 60.7 | 0.8 | 0.0 | 0.5 | 0.1 | 0.0 | 0.2 | 0.3 | -0.1 | 0.3 | 0.0 | 73.8 ✓ | 1.250 | 0.050 ↓ | 0.050 ✓ | 0.750 ↑ | 0.400 | 0.4 | 0.1 | 0.8 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.8 | 0.5 | 0.8 | 0.6 | 1.0 | 0.5 | 0.5 | 2.9 | 1.6 | 0.1 | 0.4 | 0.1 | 2.8 | 0.3 | 2.8 | 0.3 | 46.1 | 413.1 | 1.8 | 0.5 | 0.3 | 0.1 | 30% | 0.64 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 45 | 25 | 2.8 | 8.4 | 8.4 | — | 3.45 | 3.35 | 19 | 0 | 6 | 8 | 18 | 50 | 60 | 19 | 21 | 25 | 5.3 | 0.80 | 33.3 | 0.6 | 1.2 |

_Tries 4.0 and last tackles 6.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/3 | 33.3% | 8.7 (1) | 12.0 (2) | 0/1 | 1/2 |
| baseline | 20m | 4/6 | 66.7% | 15.5 (4) | 16.7 (2) | 1/4 | 0/2 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 81 | 2 | 8 | 6/20 (30.0%) | 6 | 0 | 1 | 0 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 40.0% | 29.100 | 5.700 | 0.250 | 0.050 | 0.650 | 0.250 | 0.250 | 0.250 | 0.100 | 0.400 | 0.300 | 0.550 | 0.450 | 0.600 | 0.550 | 0.700 | 54.8% | 20.2% | 25.0% |
| After | 20 | 30.0% | 20.300 | 4.000 | 0.400 | 0.100 | 0.800 | 0.400 | 0.800 | 0.200 | 0.250 | 0.450 | 0.500 | 0.800 | 0.500 | 0.800 | 1.000 | 0.550 | 60.2% | 18.7% | 21.1% |

**Changed since the previous run:** baseline: tackles 41.7 → 44.6 (+2.9*); baseline: kicks 4.3 → 5.5 (+1.3*); baseline: tries 5.7 → 4.0 (-1.7*); baseline: bonusTries 0.5 → 0.1 (-0.3*); baseline: points 29.1 → 20.3 (-8.8*); baseline: goals 2.9 → 2.0 (-0.9*); baseline: deadBalls 0.6 → 1.1 (+0.6*); baseline: kickMetres 40.1 → 60.7 (+20.6*); baseline: grubberDropouts 0.3 → 0.8 (+0.5*)

## expansive v grind

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.1 ↓ | 7.1 ↓ | 2.0 | 12.3 | 0.0 | 2.1 ↓ | 4.1 ↓ | 5.2 ↓ | 4.2 ✓ | 0.2 | 21.0 | 7.3 | 0.7 | 0.8 | 65.0 | 6.2 | 2.5 | 0.9 | 0.1 | 0.0 | 0.1 | 2.0 | 0.0 | 0.5 | 0.3 | 0.8 | 61.4 | 0.7 | 0.0 | 0.5 | 0.1 | 0.0 | 0.1 | 0.3 | 0.5 | 0.6 | 0.1 | 76.9 ✓ | 1.000 | 0.250 ✓ | 0.050 ✓ | 0.300 ↑ | 0.400 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.8 | 0.2 | 1.1 | 1.1 | 0.6 | 0.9 | 0.7 | 0.8 | 0.6 | 0.6 | 3.0 | 1.6 | 0.3 | 0.5 | 0.3 | 2.4 | 0.4 | 2.5 | 0.3 | 48.6 | 408.7 | 1.5 | 0.6 | 0.2 | 0.1 | 40% (10% drawn) | 0.65 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.45 | 35 | 10 | 1.6 | 7.6 | 7.6 | — | 3.85 | 3.25 | 12 | 0 | 5 | 16 | 22 | 46 | 58 | 25 | 17 | 24 | 5.6 | 0.45 | 32.5 | 13.0 | 2.1 |

_Tries 4.2 and last tackles 7.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/7 | 14.3% | 9.5 (1) | 10.4 (6) | 0/1 | 2/6 |
| baseline | 20m | 1/5 | 20.0% | 26.5 (1) | 17.1 (4) | 0/1 | 1/4 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 76 | 2 | 6 | 6/20 (30.0%) | 2 | 0 | 2 | 2 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 25.0% | 21.850 | 4.300 | 0.300 | 0.050 | 0.900 | 0.200 | 0.400 | 0.350 | 0.200 | 0.350 | 0.500 | 0.900 | 0.450 | 0.900 | 0.600 | 0.400 | 50.8% | 27.7% | 21.5% |
| After | 20 | 40.0% | 21.000 | 4.150 | 0.450 | 0.100 | 0.800 | 0.300 | 0.450 | 0.100 | 0.300 | 0.550 | 0.550 | 1.050 | 0.600 | 0.900 | 0.850 | 0.700 | 58.0% | 25.2% | 16.8% |

**Changed since the previous run:** baseline: lineBreaks 5.7 → 7.1 (+1.4*); baseline: fiveEighthKicks 1.1 → 1.8 (+0.8*); baseline: scrumsKnockOn 3.3 → 2.4 (-0.9*); baseline: scrumRetains 3.7 → 2.5 (-1.2*); baseline: lapsesCaught 0.1 → 0.6 (+0.4*)

## grind v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.1 ↓ | 7.0 ↓ | 2.4 | 13.1 | 0.1 | 2.2 ↓ | 3.9 ↓ | 5.6 ↓ | 4.0 ✓ | 0.2 | 20.7 | 6.4 | 0.5 | 0.7 | 47.0 | 5.3 | 2.5 | 0.5 | 0.2 | 0.0 | 0.1 | 2.1 | 0.1 | 0.3 | 0.3 | 0.9 | 67.9 | 0.7 | 0.0 | 0.6 | 0.0 | 0.0 | 0.3 | 0.6 | 1.8 | 0.4 | 0.1 | 77.6 ✓ | 1.600 | 0.380 ↑ | 0.040 ↓ | 0.500 ↑ | 0.680 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 1.1 | 1.0 | 0.5 | 0.6 | 0.6 | 1.4 | 0.4 | 0.3 | 3.1 | 1.7 | 0.3 | 0.5 | 0.2 | 2.2 | 0.4 | 2.3 | 0.3 | 50.7 | 406.7 | 1.5 | 0.3 | 0.1 | 0.0 | 51% (6% drawn) | 50.0% (4.5% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.43 | 54 | 11 | 1.6 | 8.2 | 8.2 | — | 3.56 | 3.48 | 18 | 0 | 5 | 11 | 18 | 48 | 58 | 23 | 19 | 24 | 5.2 | 0.50 | 33.1 | 6.0 | 0.4 |

_Tries 4.0 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/24 | 8.3% | 8.7 (2) | 8.5 (22) | 0/2 | 6/22 |
| baseline | 20m | 7/19 | 36.8% | 16.2 (7) | 9.7 (12) | 0/7 | 3/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 361 | 2 | 24 | 18/100 (18.0%) | 10 | 0 | 4 | 5 | 1 | 1 | 0 | 3 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 45.0% | 24.480 | 4.740 | 0.320 | 0.100 | 0.680 | 0.270 | 0.490 | 0.360 | 0.270 | 0.370 | 0.380 | 1.010 | 0.400 | 0.640 | 0.950 | 0.460 | 54.8% | 25.1% | 20.1% |
| After | 100 | 51.0% | 20.700 | 4.050 | 0.520 | 0.140 | 0.710 | 0.240 | 0.620 | 0.290 | 0.260 | 0.390 | 0.330 | 1.020 | 0.450 | 0.600 | 1.350 | 0.560 | 58.0% | 22.6% | 19.4% |

**Changed since the previous run:** baseline: tries 4.7 → 4.0 (-0.7*); baseline: bonusTries 0.4 → 0.2 (-0.2*); baseline: points 24.5 → 20.7 (-3.8*); baseline: dummyTries 0.3 → 0.2 (-0.2*); baseline: goals 2.5 → 2.1 (-0.4*); baseline: kickMetres 58.1 → 67.9 (+9.9*); baseline: grubbers 1.1 → 1.6 (+0.5*); baseline: grubberTries 0.2 → 0.4 (+0.1*); baseline: multiKickerSides 0.9 → 1.1 (+0.2*); baseline: lastGrubber 0.9 → 1.4 (+0.4*); baseline: kickingPlayers 2.8 → 3.1 (+0.3*); baseline: sidesWithTwoKicks 1.5 → 1.7 (+0.2*); baseline: trySavers 0.3 → 0.5 (+0.2*); baseline: scrumsForwardPass 0.2 → 0.4 (+0.2*); baseline: elapsedSeconds 417.2 → 406.7 (-10.5*)

## expansive v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.0 ↓ | 2.2 | 13.1 | 0.1 | 2.6 ↓ | 4.5 ↓ | 4.5 ↓ | 4.0 ↓ | 0.2 | 20.5 | 6.1 | 0.6 | 0.7 | 46.0 | 5.1 | 2.3 | 0.5 | 0.2 | 0.0 | 0.1 | 2.1 | 0.1 | 0.3 | 0.1 | 0.6 | 56.3 | 0.5 | 0.0 | 0.6 | 0.0 | 0.0 | 0.2 | 0.4 | 1.4 | 0.4 | 0.1 | 73.7 ✓ | 1.050 | 0.220 ✓ | 0.040 ↓ | 0.390 ↑ | 0.400 | 0.3 | 0.1 | 0.6 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.3 | 0.4 | 2.6 | 1.4 | 0.1 | 0.4 | 0.2 | 2.8 | 0.4 | 2.8 | 0.4 | 49.6 | 404.8 | 1.6 | 0.5 | 0.3 | 0.1 | 46% (3% drawn) | 47.5% (5.0% drawn) | 0.65 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.31 | 50 | 5 | 1.1 | 7.4 | 7.4 | — | 3.79 | 3.24 | 14 | 0 | 5 | 14 | 22 | 46 | 47 | 29 | 24 | 23 | 5.5 | 0.49 | 32.7 | 13.7 | 3.0 |

_Tries 4.0 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/27 | 3.7% | 9.8 (1) | 9.1 (26) | 0/1 | 7/26 |
| baseline | 20m | 8/15 | 53.3% | 14.7 (8) | 8.3 (7) | 0/8 | 0/7 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 355 | 2 | 25 | 22/100 (22.0%) | 16 | 0 | 5 | 2 | 0 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 34.0% | 23.140 | 4.480 | 0.430 | 0.180 | 0.540 | 0.310 | 0.490 | 0.220 | 0.110 | 0.460 | 0.440 | 0.720 | 0.520 | 0.790 | 0.680 | 0.500 | 53.3% | 22.3% | 24.4% |
| After | 100 | 46.0% | 20.460 | 3.980 | 0.430 | 0.100 | 0.670 | 0.250 | 0.420 | 0.220 | 0.150 | 0.350 | 0.360 | 0.690 | 0.390 | 0.730 | 0.780 | 0.380 | 47.4% | 28.7% | 23.9% |

**Changed since the previous run:** baseline: errors 3.9 → 4.5 (+0.6*); baseline: points 23.1 → 20.5 (-2.7*); baseline: completion 77.0 → 73.7 (-3.3*); baseline: bombLeft 0.2 → 0.1 (-0.1*); baseline: bombRight 0.1 → 0.0 (-0.1*); baseline: scrumsForwardPass 0.3 → 0.4 (+0.2*)

## kick-chase v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.6 ↓ | 6.8 ↓ | 2.1 | 12.1 | 0.1 | 1.8 ↓ | 4.2 ↓ | 5.5 ↓ | 3.6 ↓ | 0.2 | 18.9 | 6.0 | 0.4 | 0.7 | 48.0 | 4.7 | 1.9 | 0.4 | 0.2 | 0.0 | 0.1 | 2.0 | 0.1 | 0.2 | 0.1 | 0.9 | 70.7 | 0.7 | 0.0 | 0.5 | 0.0 | 0.0 | 0.2 | 0.6 | 1.4 | 0.4 | 0.1 | 75.4 ✓ | 1.360 | 0.230 ✓ | 0.040 ↓ | 0.580 ↑ | 0.510 | 0.3 | 0.1 | 0.6 | 0.2 | 0.1 | 1.4 | 0.1 | 1.0 | 0.9 | 0.6 | 0.7 | 0.3 | 0.9 | 0.6 | 0.4 | 2.9 | 1.6 | 0.2 | 0.3 | 0.1 | 2.8 | 0.3 | 2.7 | 0.4 | 49.6 | 402.8 | 1.7 | 0.6 | 0.2 | 0.1 | 47% (8% drawn) | 46.0% (7.0% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.37 | 58 | 13 | 1.4 | 7.3 | 7.3 | — | 3.57 | 3.27 | 15 | 0 | 5 | 13 | 23 | 44 | 60 | 21 | 19 | 23 | 5.3 | 0.93 | 33.1 | 7.6 | 2.5 |

_Tries 3.6 and last tackles 6.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/24 | 8.3% | 12.1 (2) | 9.2 (22) | 0/2 | 6/22 |
| baseline | 20m | 15/26 | 57.7% | 17.0 (15) | 12.9 (11) | 1/15 | 4/11 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 346 | 2 | 30 | 25/100 (25.0%) | 16 | 0 | 5 | 1 | 5 | 2 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 41.0% | 24.610 | 4.670 | 0.450 | 0.130 | 0.810 | 0.250 | 0.570 | 0.350 | 0.080 | 0.420 | 0.360 | 0.770 | 0.470 | 0.620 | 0.810 | 0.410 | 57.4% | 25.4% | 17.2% |
| After | 100 | 47.0% | 18.880 | 3.630 | 0.320 | 0.090 | 0.650 | 0.300 | 0.670 | 0.220 | 0.140 | 0.560 | 0.380 | 0.940 | 0.630 | 0.660 | 0.900 | 0.350 | 59.7% | 21.4% | 18.9% |

**Changed since the previous run:** baseline: tackles 43.4 → 44.6 (+1.3*); baseline: tries 4.7 → 3.6 (-1.0*); baseline: bonusTries 0.4 → 0.2 (-0.2*); baseline: points 24.6 → 18.9 (-5.7*); baseline: goals 2.7 → 2.0 (-0.7*); baseline: elapsedSeconds 418.7 → 402.8 (-16.0*)

## all-out v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.1 ↓ | 7.6 ↓ | 2.6 | 14.5 | 0.1 | 2.9 ↓ | 4.1 ↓ | 4.8 ↓ | 4.3 ✓ | 0.3 | 22.3 | 5.7 | 0.6 | 0.7 | 48.0 | 4.8 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.8 | 53.3 | 0.7 | 0.0 | 0.5 | 0.0 | 0.0 | 0.2 | 0.5 | 1.0 | 0.3 | 0.1 | 74.9 ✓ | 1.120 | 0.250 ✓ | 0.040 ↓ | 0.410 ↑ | 0.420 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.3 | 0.2 | 0.8 | 0.6 | 0.5 | 0.7 | 0.4 | 0.9 | 0.4 | 0.3 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.5 | 0.4 | 2.5 | 0.4 | 49.5 | 411.4 | 1.6 | 0.5 | 0.2 | 0.1 | 49% (5% drawn) | 49.0% (6.0% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 50 | 15 | 1.8 | 7.8 | 7.8 | — | 3.89 | 3.67 | 15 | 0 | 9 | 13 | 20 | 43 | 52 | 26 | 22 | 22 | 5.4 | 0.63 | 32.4 | 4.4 | 5.2 |

_Tries 4.3 and last tackles 6.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/23 | 0.0% | — | 7.0 (23) | — | 6/23 |
| baseline | 20m | 10/22 | 45.5% | 17.2 (10) | 15.2 (12) | 1/10 | 3/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 386 | 2 | 33 | 28/100 (28.0%) | 19 | 4 | 1 | 3 | 4 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 38.0% | 24.150 | 4.670 | 0.460 | 0.110 | 0.800 | 0.250 | 0.440 | 0.280 | 0.160 | 0.410 | 0.310 | 0.570 | 0.460 | 0.560 | 0.770 | 0.440 | 48.3% | 25.9% | 25.8% |
| After | 100 | 49.0% | 22.270 | 4.290 | 0.380 | 0.120 | 0.680 | 0.330 | 0.470 | 0.230 | 0.140 | 0.420 | 0.350 | 0.570 | 0.470 | 0.730 | 0.910 | 0.400 | 52.1% | 26.3% | 21.6% |

**Changed since the previous run:** nothing beyond noise.

## rush v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.0 ↓ | 6.7 ↓ | 2.0 | 18.2 | 0.1 | 2.3 ↓ | 4.4 ↓ | 5.0 ↓ | 4.1 ✓ | 0.2 | 21.2 | 7.7 | 0.5 | 0.7 | 49.0 | 4.8 | 2.0 | 0.6 | 0.1 | 0.0 | 0.0 | 2.3 | 0.1 | 0.4 | 0.2 | 0.8 | 59.3 | 1.0 | 0.1 | 0.6 | 0.0 | 0.0 | 0.3 | 0.9 | 1.6 | 0.4 | 0.0 | 74.4 ✓ | 1.110 | 0.170 ↓ | 0.050 ✓ | 0.450 ↑ | 0.440 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.1 | 0.2 | 0.8 | 0.9 | 0.4 | 0.6 | 0.5 | 0.8 | 0.4 | 0.3 | 2.8 | 1.5 | 0.2 | 0.4 | 0.3 | 2.9 | 0.3 | 2.8 | 0.3 | 50.0 | 411.8 | 1.6 | 0.6 | 0.2 | 0.1 | 58% (4% drawn) | 59.0% (2.5% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.46 | 56 | 13 | 1.4 | 7.5 | 7.5 | — | 3.51 | 3.15 | 13 | 0 | 6 | 18 | 17 | 45 | 53 | 25 | 21 | 24 | 5.3 | 0.75 | 33.1 | 5.4 | 2.1 |

_Tries 4.1 and last tackles 6.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/33 | 3.0% | 9.1 (1) | 8.7 (32) | 0/1 | 6/32 |
| baseline | 20m | 13/22 | 59.1% | 10.5 (13) | 7.4 (9) | 0/13 | 1/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 384 | 2 | 31 | 27/100 (27.0%) | 19 | 0 | 4 | 4 | 0 | 1 | 0 | 3 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 56.0% | 24.440 | 4.670 | 0.340 | 0.120 | 0.660 | 0.380 | 0.620 | 0.340 | 0.170 | 0.300 | 0.400 | 0.830 | 0.330 | 0.660 | 0.780 | 0.400 | 52.9% | 25.6% | 21.5% |
| After | 100 | 58.0% | 21.230 | 4.100 | 0.410 | 0.130 | 0.670 | 0.310 | 0.570 | 0.350 | 0.230 | 0.370 | 0.340 | 0.870 | 0.420 | 0.600 | 0.790 | 0.470 | 53.4% | 25.3% | 21.3% |

**Changed since the previous run:** baseline: tries 4.7 → 4.1 (-0.6*); baseline: points 24.4 → 21.2 (-3.2*); baseline: dummyTries 0.3 → 0.1 (-0.1*); baseline: touchFinds 0.2 → 0.4 (+0.2*); baseline: lapsesCaught 0.4 → 0.6 (+0.2*)

## compressed v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.3 ↓ | 7.6 ↓ | 2.4 | 14.3 | 0.1 | 2.1 ↓ | 4.4 ↓ | 4.7 ↓ | 4.2 ✓ | 0.2 | 21.8 | 5.8 | 0.5 | 0.7 | 54.0 | 5.0 | 2.2 | 0.7 | 0.3 | 0.0 | 0.0 | 2.3 | 0.1 | 0.3 | 0.2 | 0.7 | 51.4 | 0.6 | 0.0 | 0.6 | 0.0 | 0.0 | 0.3 | 0.8 | 1.9 | 0.4 | 0.0 | 74.2 ✓ | 1.110 | 0.200 ✓ | 0.070 ✓ | 0.410 ↑ | 0.430 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 0.6 | 0.3 | 0.7 | 0.5 | 0.8 | 0.3 | 0.4 | 2.7 | 1.5 | 0.1 | 0.5 | 0.3 | 2.8 | 0.3 | 2.7 | 0.4 | 49.1 | 409.9 | 1.6 | 0.6 | 0.2 | 0.1 | 39% (6% drawn) | 48.5% (3.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.42 | 49 | 13 | 1.4 | 7.4 | 7.4 | — | 3.96 | 3.65 | 13 | 0 | 4 | 13 | 20 | 50 | 52 | 25 | 23 | 23 | 5.3 | 0.60 | 32.7 | 9.4 | 3.9 |

_Tries 4.2 and last tackles 5.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/25 | 16.0% | 10.2 (4) | 8.6 (21) | 0/4 | 6/21 |
| baseline | 20m | 9/18 | 50.0% | 15.8 (9) | 15.7 (9) | 1/9 | 4/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 362 | 2 | 27 | 26/100 (26.0%) | 18 | 1 | 1 | 3 | 2 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 44.0% | 23.130 | 4.490 | 0.290 | 0.080 | 0.610 | 0.290 | 0.380 | 0.220 | 0.190 | 0.340 | 0.510 | 0.730 | 0.430 | 0.740 | 0.720 | 0.360 | 53.6% | 23.9% | 22.5% |
| After | 100 | 39.0% | 21.760 | 4.200 | 0.500 | 0.090 | 0.730 | 0.270 | 0.520 | 0.310 | 0.190 | 0.290 | 0.430 | 0.630 | 0.350 | 0.700 | 0.840 | 0.450 | 52.2% | 25.3% | 22.5% |

**Changed since the previous run:** baseline: grubberRepeats 0.0 → 0.1 (+0.1*); baseline: trySavers 0.3 → 0.5 (+0.2*); baseline: lapsesCaught 0.3 → 0.6 (+0.2*); baseline: lapseTries 0.0 → 0.1 (+0.1*)

## 70 v 50

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.0 ↓ | 2.6 | 13.8 | 0.1 | 2.2 ↓ | 3.5 ↓ | 4.8 ↓ | 4.2 ✓ | 0.1 | 20.8 | 6.2 | 0.4 | 0.5 | 30.0 | 5.3 | 2.2 | 0.5 | 0.1 | 0.0 | 0.1 | 1.9 | 0.1 | 0.3 | 0.2 | 0.5 | 57.4 | 0.9 | 0.1 | 0.5 | 0.0 | 0.0 | 0.3 | 0.7 | -0.8 | 0.3 | 0.1 | 78.7 ✓ | 1.400 | 0.250 ✓ | 0.000 ↓ | 0.350 ↑ | 0.800 | 0.5 | 0.1 | 0.3 | 0.1 | 0.1 | 1.6 | 0.1 | 0.8 | 0.7 | 0.6 | 0.7 | 0.1 | 1.0 | 0.5 | 0.4 | 2.9 | 1.4 | 0.2 | 0.2 | 0.3 | 2.0 | 0.4 | 2.0 | 0.5 | 50.3 | 408.6 | 2.0 | 0.5 | 0.3 | 0.2 | 60% (5% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.35 | 70 | 20 | 1.8 | 9.0 | 9.0 | — | 3.75 | 3.30 | 16 | 0 | 11 | 8 | 13 | 52 | 47 | 25 | 28 | 22 | 5.4 | 1.00 | 34.1 | 4.7 | 1.2 |

_Tries 4.2 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/8 | 0.0% | — | 8.1 (8) | — | 2/8 |
| baseline | 20m | 0/1 | 0.0% | — | 11.0 (1) | — | 1/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 80 | 2 | 10 | 9/20 (45.0%) | 6 | 0 | 1 | 1 | 1 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 70.0% | 22.550 | 4.500 | 0.400 | 0.100 | 0.900 | 0.400 | 0.700 | 0.300 | 0.050 | 0.350 | 0.550 | 0.450 | 0.350 | 0.650 | 0.800 | 0.150 | 46.2% | 27.4% | 26.4% |
| After | 20 | 60.0% | 20.750 | 4.150 | 0.200 | 0.050 | 0.450 | 0.500 | 0.450 | 0.350 | 0.200 | 0.450 | 0.400 | 0.650 | 0.550 | 0.650 | 1.000 | 0.150 | 47.0% | 25.0% | 28.0% |

**Changed since the previous run:** baseline: tackles 42.8 → 46.0 (+3.3*); baseline: errors 5.1 → 3.5 (-1.6*); baseline: savesOrHolds 0.8 → 0.3 (-0.4*); baseline: scrumsKnockOn 3.4 → 2.0 (-1.4*); baseline: scrumRetains 3.1 → 2.0 (-1.1*)

## fliers v stayers

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 40.0 ↓ | 13.3 ✓ | 3.7 | 16.7 | 0.1 | 2.0 ↓ | 3.9 ↓ | 4.1 ↓ | 6.8 ✓ | 0.5 | 35.9 | 4.8 | 0.3 | 0.8 | 50.0 | 4.6 | 2.1 | 0.8 | 0.3 | 0.0 | 0.0 | 3.9 | 0.1 | 0.1 | 0.1 | 0.8 | 43.6 | 1.1 | 0.0 | 0.5 | 0.1 | 0.0 | 0.6 | 1.0 | 3.9 | 0.3 | 0.1 | 76.8 ✓ | 1.000 | 0.100 ↓ | 0.000 ↓ | 0.700 ↑ | 0.200 | 0.4 | 0.1 | 0.8 | 0.1 | 0.0 | 1.6 | 0.1 | 0.8 | 0.3 | 0.2 | 0.8 | 0.2 | 0.8 | 0.1 | 0.4 | 2.6 | 1.2 | 0.2 | 0.5 | 0.3 | 1.9 | 0.5 | 1.8 | 0.6 | 50.7 | 445.7 | 1.6 | 0.8 | 0.3 | 0.1 | 60% (5% drawn) | 0.67 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.80 | 45 | 25 | 3.7 | 7.9 | 7.9 | — | 7.00 | 6.35 | 9 | 0 | 5 | 24 | 12 | 50 | 52 | 29 | 20 | 25 | 5.0 | 0.45 | 32.5 | -0.5 | 1.1 |

_Tries 6.8 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/13 | 0.0% | — | 11.1 (13) | — | 8/13 |
| baseline | 20m | 2/2 | 100.0% | 11.0 (2) | — | 0/2 | — |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 74 | 2 | 8 | 6/20 (30.0%) | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 55.0% | 39.650 | 7.600 | 0.400 | 0.000 | 0.900 | 0.300 | 0.300 | 0.550 | 0.050 | 0.500 | 0.300 | 0.400 | 0.600 | 0.650 | 0.550 | 0.100 | 54.0% | 24.1% | 21.8% |
| After | 20 | 60.0% | 35.900 | 6.850 | 0.500 | 0.100 | 0.800 | 0.400 | 0.750 | 0.600 | 0.050 | 0.150 | 0.400 | 0.350 | 0.200 | 0.800 | 0.750 | 0.200 | 51.6% | 28.6% | 19.8% |

**Changed since the previous run:** baseline: grubberDropouts 0.3 → 0.7 (+0.4*); baseline: lastBomb 0.6 → 0.2 (-0.4*); baseline: bombDuels 0.5 → 0.1 (-0.3*); baseline: bothSidesShared 0.0 → 0.2 (+0.2*)

## last 6 min on late legs

_6-minute stretch, counts scaled to 5._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 6.7 ↓ | 2.0 | 13.9 | 1.0 | 2.0 ↓ | 4.0 ↓ | 5.0 ↓ | 4.5 ✓ | 0.3 | 23.2 | 4.7 | 0.5 | 0.8 | 55.0 | 5.3 | 2.5 | 0.5 | 0.3 | 0.0 | 14.2 | 2.3 | 0.1 | 0.3 | 0.1 | 1.2 | 66.7 | 1.0 | 0.1 | 0.3 | 0.1 | 0.0 | 0.3 | 0.9 | 2.1 | 0.4 | 0.1 | 73.5 ✓ | 1.375 | 0.292 ✓ | 0.042 ↓ | 0.708 ↑ | 0.333 | 0.2 | 0.3 | 0.8 | 0.1 | 0.0 | 1.2 | 0.1 | 1.2 | 0.6 | 0.5 | 1.0 | 0.7 | 1.0 | 0.4 | 0.5 | 3.0 | 1.4 | 0.3 | 0.6 | 0.3 | 2.7 | 0.1 | 2.2 | 0.6 | 47.9 | 439.2 | 1.8 | 0.5 | 0.3 | 0.2 | 40% (5% drawn) | 0.64 | 75%/75% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 40 | 10 | 3.3 | 10.2 | 8.4 | 18.5 | 3.60 | 4.40 | 15 | 0 | 3 | 13 | 28 | 42 | 62 | 24 | 14 | 23 | 5.7 | 0.67 | 32.7 | 6.3 | 1.3 |

_Tries 4.5 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/5 | 0.0% | — | 8.8 (5) | — | 2/5 |
| baseline | 20m | 4/10 | 40.0% | 10.6 (4) | 11.8 (6) | 0/4 | 1/6 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 91 | 2 | 5 | 5/20 (25.0%) | 3 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 65.0% | 25.750 | 4.875 | 0.583 | 0.167 | 0.792 | 0.083 | 0.667 | 0.375 | 0.167 | 0.375 | 0.292 | 0.708 | 0.583 | 0.542 | 0.833 | 0.583 | 51.3% | 28.6% | 20.1% |
| After | 20 | 40.0% | 23.208 | 4.542 | 0.625 | 0.250 | 0.750 | 0.208 | 0.833 | 0.333 | 0.125 | 0.375 | 0.458 | 0.583 | 0.500 | 1.042 | 0.958 | 0.750 | 62.1% | 23.5% | 14.4% |

**Changed since the previous run:** baseline: lastCross 0.5 → 1.0 (+0.5*)

_13 cells in 415 s._
