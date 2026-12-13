# Balance: standard

The always-on suite: run on every change to the match code. Even sides, a stamina gap, the defence presets, attacking styles, a 20-point rating gap, fast low-stamina fliers against slower stayers (sprint and gas), and late-game legs, all at the current knobs. The six preset rows (100 seeds, both ways) are the 45–55% check against Balanced or Slide.

**commit** 6385e20 · **branch** main · **started** 2026-12-13T23:24:16.620Z

20 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 7.3 ↓ | 2.0 | 15.8 | 0.1 | 2.6 ↓ | 3.4 ↓ | 5.0 ↓ | 5.6 ✓ | 0.4 | 29.4 | 6.2 | 0.6 | 0.8 | 55.0 | 5.2 | 1.9 | 1.1 | 0.5 | 0.0 | 0.1 | 3.3 | 0.1 | 0.3 | 0.1 | 0.7 | 47.3 | 0.8 | 0.1 | 0.7 | 0.0 | 0.5 | 1.0 | 3.0 | 0.3 | 0.1 | 77.7 ✓ | 0.850 | 0.050 ↓ | 0.000 ↓ | 0.450 ↑ | 0.350 | 0.4 | 0.1 | 0.8 | 0.1 | 0.1 | 1.6 | 0.3 | 0.8 | 0.6 | 0.3 | 0.7 | 0.8 | 0.7 | 0.3 | 0.6 | 2.9 | 1.3 | 0.1 | 0.7 | 0.1 | 1.8 | 0.6 | 2.0 | 0.3 | 46.0 | 430.2 | 1.7 | 0.3 | 0.3 | 0.1 | 25% (5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 40 | 5 | 2.4 | 7.9 | 7.9 | — | 3.60 | 3.65 | 15 | 0 | 4 | 4 | 29 | 47 | 56 | 25 | 19 | 22 | 5.3 | 0.60 | 31.2 | 5.2 | 10.7 |

_Tries 5.6 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/5 | 0.0% | — | 9.5 (5) | — | 0/5 |
| baseline | 20m | 0/1 | 0.0% | — | 14.8 (1) | — | 0/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 77 | 2 | 8 | 8/20 (40.0%) | 7 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 30.0% | 17.700 | 3.350 | 0.250 | 0.000 | 0.400 | 0.450 | 0.550 | 0.350 | 0.100 | 0.450 | 0.400 | 0.900 | 0.650 | 0.750 | 0.650 | 0.400 | 50.4% | 30.1% | 19.5% |
| After | 20 | 25.0% | 29.350 | 5.600 | 0.700 | 0.100 | 0.750 | 0.400 | 0.600 | 0.500 | 0.150 | 0.250 | 0.550 | 0.600 | 0.300 | 0.700 | 0.700 | 0.800 | 56.4% | 24.5% | 19.1% |

**Changed since the previous run:** baseline: tackles 47.4 → 43.0 (-4.4*); baseline: lineBreaks 5.5 → 7.3 (+1.8*); baseline: offloads 4.0 → 2.6 (-1.4*); baseline: errors 4.7 → 3.4 (-1.3*); baseline: tries 3.4 → 5.6 (+2.2*); baseline: points 17.7 → 29.4 (+11.7*); baseline: dummyBreaks 0.3 → 1.1 (+0.7*); baseline: goals 1.9 → 3.3 (+1.4*); baseline: trySavers 0.3 → 0.7 (+0.4*); baseline: scrumsKnockOn 3.0 → 1.8 (-1.2*); baseline: possession 51.6 → 46.0 (-5.6*); baseline: elapsedSeconds 400.1 → 430.2 (+30.2*)

## stamina 30 v 80

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.7 ↓ | 2.1 | 14.1 | 0.1 | 2.7 ↓ | 4.5 ↓ | 4.7 ↓ | 4.5 ✓ | 0.3 | 23.9 | 5.4 | 0.9 | 0.7 | 50.0 | 4.8 | 2.3 | 0.7 | 0.6 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.8 | 54.4 | 0.4 | 0.0 | 0.4 | 0.0 | 0.2 | 0.5 | 2.3 | 0.3 | 0.1 | 72.7 ✓ | 0.950 | 0.050 ↓ | 0.050 ✓ | 0.400 ↑ | 0.450 | 0.4 | 0.1 | 0.6 | 0.1 | 0.2 | 1.4 | 0.1 | 0.8 | 0.6 | 0.6 | 0.5 | 0.3 | 0.8 | 0.4 | 0.3 | 2.6 | 1.4 | 0.1 | 0.1 | 0.1 | 2.9 | 0.4 | 2.9 | 0.5 | 48.9 | 414.2 | 1.6 | 0.3 | 0.1 | 0.0 | 40% | 0.65 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 65 | 15 | 2.0 | 7.3 | 7.3 | — | 3.65 | 4.00 | 7 | 0 | 3 | 10 | 29 | 51 | 54 | 20 | 26 | 25 | 5.1 | 0.80 | 32.4 | 4.3 | 1.3 |

_Tries 4.5 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/4 | 0.0% | — | 4.6 (4) | — | 1/4 |
| baseline | 20m | 3/5 | 60.0% | 13.6 (3) | 5.1 (2) | 0/3 | 0/2 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 74 | 2 | 8 | 7/20 (35.0%) | 4 | 0 | 0 | 1 | 1 | 1 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 55.0% | 19.150 | 3.600 | 0.050 | 0.000 | 0.650 | 0.400 | 0.250 | 0.400 | 0.300 | 0.200 | 0.400 | 1.150 | 0.250 | 0.800 | 0.800 | 0.600 | 53.3% | 20.4% | 26.3% |
| After | 20 | 40.0% | 23.900 | 4.500 | 0.150 | 0.100 | 0.700 | 0.400 | 0.550 | 0.200 | 0.150 | 0.400 | 0.350 | 0.600 | 0.600 | 0.500 | 0.750 | 0.350 | 53.6% | 20.0% | 26.4% |

**Changed since the previous run:** baseline: tackles 47.9 → 44.0 (-3.9*); baseline: bigHits 6.8 → 5.4 (-1.3*); baseline: runDowns 0.4 → 0.9 (+0.5*); baseline: dummyBreaks 0.2 → 0.7 (+0.5*); baseline: dummyTries 0.1 → 0.6 (+0.5*); baseline: deadBalls 0.3 → 0.8 (+0.6*); baseline: penalties 0.9 → 0.4 (-0.5*); baseline: grubberTries 0.3 → 0.1 (-0.3*)

## slide v rush

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.3 ↓ | 6.8 ↓ | 2.3 | 17.6 | 0.1 | 2.6 ↓ | 4.0 ↓ | 5.1 ↓ | 4.0 ✓ | 0.3 | 21.3 | 8.5 | 0.8 | 0.7 | 45.0 | 4.2 | 1.6 | 0.5 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.7 | 0.3 | 0.6 | 65.3 | 0.9 | 0.0 | 0.3 | 0.1 | 0.3 | 0.7 | 2.3 | 0.3 | 0.2 | 75.4 ✓ | 0.850 | 0.050 ↓ | 0.100 ✓ | 0.250 ↑ | 0.450 | 0.3 | 0.2 | 0.7 | 0.0 | 0.1 | 1.1 | 0.1 | 0.7 | 0.9 | 0.5 | 0.9 | 0.7 | 0.6 | 0.5 | 0.5 | 2.5 | 1.6 | 0.1 | 0.5 | 0.2 | 2.8 | 0.3 | 2.5 | 0.6 | 49.4 | 412.2 | 1.6 | 0.5 | 0.1 | 0.0 | 35% (5% drawn) | 0.65 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.45 | 55 | 5 | 1.9 | 8.3 | 8.3 | — | 3.20 | 3.65 | 9 | 0 | 4 | 6 | 32 | 49 | 58 | 24 | 19 | 22 | 5.3 | 0.65 | 32.9 | 2.9 | 3.1 |

_Tries 4.0 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/2 | 0.0% | — | 9.0 (2) | — | 1/2 |
| baseline | 20m | 1/6 | 16.7% | 9.2 (1) | 9.3 (5) | 0/1 | 2/5 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 85 | 2 | 5 | 4/20 (20.0%) | 4 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 45.0% | 17.600 | 3.300 | 0.200 | 0.100 | 0.450 | 0.300 | 0.600 | 0.150 | 0.350 | 0.350 | 0.400 | 1.600 | 0.450 | 0.650 | 0.950 | 0.550 | 57.0% | 26.2% | 16.8% |
| After | 20 | 35.0% | 21.300 | 4.050 | 0.450 | 0.200 | 0.650 | 0.250 | 0.350 | 0.300 | 0.350 | 0.450 | 0.450 | 0.950 | 0.450 | 0.900 | 0.550 | 0.650 | 57.7% | 23.6% | 18.7% |

**Changed since the previous run:** baseline: tackles 48.4 → 46.3 (-2.1*); baseline: lineBreaks 5.4 → 6.8 (+1.4*); baseline: grubberTries 0.3 → 0.1 (-0.3*)

## expansive v grind

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 6.1 ↓ | 2.1 | 13.8 | 0.1 | 2.0 ↓ | 4.1 ↓ | 5.3 ↓ | 4.2 ✓ | 0.3 | 22.6 | 6.7 | 1.1 | 0.7 | 55.0 | 6.0 | 2.8 | 0.7 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.1 | 0.1 | 0.7 | 73.7 | 1.0 | 0.1 | 0.6 | 0.1 | 0.5 | 1.2 | 2.5 | 0.5 | 0.1 | 76.2 ✓ | 1.300 | 0.100 ↓ | 0.050 ✓ | 0.350 ↑ | 0.800 | 0.4 | 0.0 | 0.6 | 0.1 | 0.1 | 1.4 | 0.1 | 0.9 | 0.9 | 0.7 | 0.8 | 0.4 | 0.9 | 0.7 | 0.5 | 3.0 | 1.8 | 0.3 | 0.1 | 0.1 | 2.3 | 0.3 | 2.4 | 0.2 | 46.0 | 410.0 | 1.6 | 0.5 | 0.3 | 0.2 | 35% (5% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 50 | 5 | 1.4 | 7.9 | 7.9 | — | 3.60 | 2.50 | 11 | 0 | 6 | 5 | 36 | 43 | 55 | 23 | 22 | 26 | 5.1 | 0.90 | 34.0 | 3.2 | 1.5 |

_Tries 4.2 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/4 | 0.0% | — | 8.7 (4) | — | 2/4 |
| baseline | 20m | 1/4 | 25.0% | 7.2 (1) | 6.1 (3) | 0/1 | 0/3 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 91 | 2 | 8 | 7/20 (35.0%) | 5 | 0 | 0 | 2 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 25.0% | 13.150 | 2.450 | 0.200 | 0.100 | 0.800 | 0.300 | 1.000 | 0.350 | 0.350 | 0.400 | 0.350 | 1.450 | 0.400 | 0.550 | 1.200 | 0.200 | 47.0% | 31.9% | 21.1% |
| After | 20 | 35.0% | 22.600 | 4.200 | 0.150 | 0.000 | 0.700 | 0.400 | 0.500 | 0.500 | 0.100 | 0.650 | 0.500 | 0.900 | 0.650 | 0.750 | 0.950 | 0.400 | 54.8% | 23.0% | 22.2% |

**Changed since the previous run:** baseline: tackles 52.2 → 48.6 (-3.6*); baseline: offloads 3.1 → 2.0 (-1.1*); baseline: tries 2.5 → 4.2 (+1.8*); baseline: points 13.2 → 22.6 (+9.5*); baseline: runDowns 0.5 → 1.1 (+0.6*); baseline: goals 1.4 → 2.7 (+1.3*); baseline: touchFinds 0.6 → 0.1 (-0.4*); baseline: elapsedSeconds 389.1 → 410.0 (+20.9*); baseline: lapseTries 0.0 → 0.2 (+0.2*)

## grind v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.4 ↓ | 7.1 ↓ | 2.0 | 13.2 | 0.1 | 2.0 ↓ | 4.0 ↓ | 5.5 ↓ | 4.3 ✓ | 0.3 | 22.4 | 6.7 | 0.5 | 0.9 | 56.0 | 5.1 | 2.4 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.4 | 0.2 | 0.8 | 69.2 | 0.7 | 0.0 | 0.7 | 0.1 | 0.3 | 0.7 | 1.4 | 0.5 | 0.1 | 77.3 ✓ | 1.320 | 0.220 ✓ | 0.080 ✓ | 0.460 ↑ | 0.560 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.1 | 1.0 | 1.1 | 0.5 | 0.7 | 0.3 | 1.1 | 0.4 | 0.4 | 3.0 | 1.7 | 0.3 | 0.4 | 0.1 | 2.4 | 0.3 | 2.4 | 0.3 | 50.5 | 412.0 | 1.5 | 0.3 | 0.2 | 0.0 | 48% (4% drawn) | 48.0% (4.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.38 | 44 | 10 | 1.7 | 8.6 | 8.6 | — | 4.02 | 3.07 | 12 | 0 | 4 | 7 | 32 | 45 | 57 | 25 | 18 | 26 | 5.1 | 0.60 | 33.2 | 5.4 | 3.7 |

_Tries 4.3 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/26 | 0.0% | — | 5.9 (26) | — | 4/26 |
| baseline | 20m | 10/22 | 45.5% | 12.3 (10) | 8.1 (12) | 0/10 | 1/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 391 | 2 | 27 | 24/100 (24.0%) | 18 | 0 | 1 | 5 | 2 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 43.0% | 16.800 | 3.100 | 0.240 | 0.050 | 0.660 | 0.380 | 0.620 | 0.330 | 0.380 | 0.440 | 0.370 | 1.300 | 0.540 | 0.650 | 0.890 | 0.410 | 53.6% | 27.5% | 18.9% |
| After | 100 | 48.0% | 22.420 | 4.310 | 0.370 | 0.110 | 0.900 | 0.270 | 0.590 | 0.310 | 0.190 | 0.410 | 0.420 | 1.140 | 0.480 | 0.670 | 1.080 | 0.330 | 57.2% | 25.2% | 17.7% |

**Changed since the previous run:** baseline: tackles 50.2 → 46.4 (-3.8*); baseline: lineBreaks 5.5 → 7.1 (+1.6*); baseline: breaks 14.7 → 13.2 (-1.5*); baseline: lateBusts 0.1 → 0.1 (-0.1*); baseline: offloads 2.9 → 2.0 (-0.9*); baseline: tries 3.1 → 4.3 (+1.2*); baseline: points 16.8 → 22.4 (+5.6*); baseline: bigHits 7.4 → 6.7 (-0.7*); baseline: dummyBreaks 0.3 → 0.6 (+0.3*); baseline: dummyTries 0.1 → 0.3 (+0.2*); baseline: goals 1.9 → 2.4 (+0.4*); baseline: fortyTwenties 0.4 → 0.2 (-0.2*); baseline: completion 74.6 → 77.3 (+2.7*); baseline: elapsedSeconds 395.6 → 412.0 (+16.4*)

## expansive v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.8 ↓ | 6.8 ↓ | 2.1 | 13.0 | 0.1 | 2.4 ↓ | 4.0 ↓ | 4.9 ↓ | 4.3 ✓ | 0.3 | 22.3 | 6.6 | 0.5 | 0.7 | 50.0 | 5.1 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.3 | 0.0 | 0.3 | 0.2 | 0.7 | 59.2 | 0.6 | 0.0 | 0.6 | 0.1 | 0.2 | 0.5 | 0.5 | 0.3 | 0.1 | 76.7 ✓ | 1.040 | 0.230 ✓ | 0.020 ↓ | 0.410 ↑ | 0.380 | 0.2 | 0.1 | 0.6 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.7 | 0.5 | 0.9 | 0.4 | 0.8 | 0.5 | 0.5 | 2.7 | 1.5 | 0.1 | 0.4 | 0.2 | 2.7 | 0.3 | 2.6 | 0.4 | 48.4 | 411.0 | 1.6 | 0.4 | 0.1 | 0.1 | 37% (5% drawn) | 42.0% (4.0% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 56 | 15 | 1.9 | 9.1 | 9.1 | — | 3.66 | 3.18 | 15 | 0 | 5 | 5 | 29 | 46 | 53 | 25 | 23 | 25 | 5.2 | 0.55 | 33.3 | 4.8 | 2.4 |

_Tries 4.3 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/22 | 13.6% | 10.8 (3) | 9.8 (19) | 0/3 | 6/19 |
| baseline | 20m | 7/16 | 43.8% | 14.8 (7) | 13.9 (9) | 0/7 | 4/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 350 | 2 | 20 | 17/100 (17.0%) | 14 | 0 | 1 | 1 | 2 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 54.0% | 16.880 | 3.190 | 0.350 | 0.090 | 0.470 | 0.410 | 0.400 | 0.330 | 0.280 | 0.330 | 0.460 | 1.170 | 0.380 | 0.920 | 0.570 | 0.390 | 50.4% | 24.9% | 24.7% |
| After | 100 | 37.0% | 22.300 | 4.320 | 0.410 | 0.110 | 0.670 | 0.200 | 0.520 | 0.240 | 0.170 | 0.460 | 0.490 | 0.730 | 0.510 | 0.890 | 0.790 | 0.380 | 52.5% | 24.9% | 22.6% |

**Changed since the previous run:** baseline: tackles 48.7 → 45.8 (-2.9*); baseline: lineBreaks 6.2 → 6.8 (+0.7*); baseline: breaks 15.3 → 13.0 (-2.3*); baseline: offloads 3.4 → 2.4 (-0.9*); baseline: tries 3.2 → 4.3 (+1.1*); baseline: points 16.9 → 22.3 (+5.4*); baseline: dummyBreaks 0.3 → 0.5 (+0.2*); baseline: goals 1.8 → 2.3 (+0.5*); baseline: fieldGoals 0.1 → 0.0 (-0.1*); baseline: touchFinds 0.5 → 0.3 (-0.2*); baseline: lostInContact 0.5 → 0.3 (-0.3*); baseline: completion 73.5 → 76.7 (+3.2*); baseline: grubbers 0.7 → 1.0 (+0.3*); baseline: stands 0.4 → 0.2 (-0.2*); baseline: lastLong 1.2 → 0.7 (-0.4*); baseline: possession 50.4 → 48.4 (-2.0*); baseline: elapsedSeconds 394.7 → 411.0 (+16.3*); baseline: lapseTries 0.0 → 0.1 (+0.1*)

## kick-chase v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.4 ↓ | 6.9 ↓ | 2.2 | 12.9 | 0.0 | 1.7 ↓ | 4.3 ↓ | 5.4 ↓ | 4.1 ✓ | 0.3 | 21.7 | 5.8 | 0.5 | 0.7 | 46.0 | 4.6 | 1.9 | 0.5 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.2 | 0.1 | 0.8 | 67.5 | 0.7 | 0.0 | 0.5 | 0.1 | 0.3 | 0.7 | 1.4 | 0.3 | 0.1 | 75.5 ✓ | 1.520 | 0.140 ↓ | 0.070 ✓ | 0.620 ↑ | 0.690 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.4 | 0.1 | 0.8 | 0.8 | 0.5 | 0.7 | 0.4 | 1.0 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.4 | 0.1 | 2.7 | 0.4 | 2.7 | 0.5 | 49.2 | 411.2 | 1.6 | 0.3 | 0.2 | 0.1 | 41% (4% drawn) | 44.0% (4.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 47 | 14 | 1.9 | 7.9 | 7.9 | — | 3.61 | 3.28 | 13 | 0 | 2 | 8 | 29 | 48 | 62 | 22 | 17 | 24 | 5.2 | 0.84 | 32.4 | 6.5 | 2.6 |

_Tries 4.1 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/21 | 0.0% | — | 5.0 (21) | — | 2/21 |
| baseline | 20m | 3/11 | 27.3% | 10.7 (3) | 10.7 (8) | 0/3 | 1/8 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 359 | 2 | 32 | 27/100 (27.0%) | 15 | 1 | 3 | 8 | 1 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 43.0% | 16.770 | 3.140 | 0.250 | 0.080 | 0.410 | 0.240 | 0.790 | 0.370 | 0.270 | 0.670 | 0.320 | 1.150 | 0.810 | 0.650 | 0.960 | 0.390 | 60.4% | 23.1% | 16.5% |
| After | 100 | 41.0% | 21.730 | 4.140 | 0.410 | 0.130 | 0.680 | 0.320 | 0.660 | 0.330 | 0.070 | 0.380 | 0.440 | 0.830 | 0.460 | 0.710 | 1.040 | 0.440 | 61.8% | 21.5% | 16.6% |

**Changed since the previous run:** baseline: tackles 47.6 → 43.4 (-4.2*); baseline: lineBreaks 6.0 → 6.9 (+0.9*); baseline: breaks 14.3 → 12.9 (-1.3*); baseline: offloads 2.2 → 1.7 (-0.5*); baseline: tries 3.1 → 4.1 (+1.0*); baseline: points 16.8 → 21.7 (+5.0*); baseline: bigHits 6.6 → 5.8 (-0.8*); baseline: heldUp 0.4 → 0.7 (+0.3*); baseline: goals 1.9 → 2.3 (+0.4*); baseline: touchFinds 0.4 → 0.2 (-0.2*); baseline: fortyTwenties 0.3 → 0.1 (-0.2*); baseline: grubberTurnovers 0.4 → 0.7 (+0.3*); baseline: savesOrHolds 0.5 → 0.6 (+0.2*); baseline: bombLeft 0.2 → 0.1 (-0.2*); baseline: lastLong 1.1 → 0.8 (-0.3*); baseline: lastBomb 0.8 → 0.5 (-0.4*); baseline: bombDuels 0.7 → 0.4 (-0.3*); baseline: kickingPlayers 3.1 → 2.8 (-0.3*); baseline: bothSidesShared 0.3 → 0.2 (-0.1*); baseline: trySavers 0.3 → 0.4 (+0.2*); baseline: elapsedSeconds 394.4 → 411.2 (+16.8*)

## all-out v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.9 ↓ | 7.8 ↓ | 2.5 | 14.2 | 0.0 | 2.8 ↓ | 4.3 ↓ | 4.4 ↓ | 4.7 ✓ | 0.3 | 24.4 | 6.0 | 0.7 | 0.7 | 51.0 | 5.2 | 2.4 | 0.7 | 0.3 | 0.0 | 0.1 | 2.6 | 0.1 | 0.3 | 0.2 | 0.7 | 51.0 | 0.7 | 0.0 | 0.5 | 0.0 | 0.2 | 0.5 | 1.1 | 0.4 | 0.1 | 73.6 ✓ | 0.970 | 0.230 ✓ | 0.010 ↓ | 0.340 ↑ | 0.390 | 0.1 | 0.2 | 0.7 | 0.1 | 0.0 | 1.5 | 0.1 | 0.8 | 0.7 | 0.3 | 0.6 | 0.3 | 0.8 | 0.3 | 0.3 | 2.7 | 1.3 | 0.2 | 0.4 | 0.2 | 2.9 | 0.3 | 2.8 | 0.4 | 50.5 | 419.8 | 1.6 | 0.5 | 0.2 | 0.1 | 58% (6% drawn) | 52.5% (4.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.48 | 41 | 12 | 1.9 | 7.7 | 7.7 | — | 4.07 | 3.68 | 11 | 0 | 7 | 9 | 29 | 44 | 50 | 24 | 26 | 23 | 5.2 | 0.52 | 32.5 | 7.9 | 3.3 |

_Tries 4.7 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/25 | 8.0% | 10.8 (2) | 9.7 (23) | 0/2 | 9/23 |
| baseline | 20m | 9/17 | 52.9% | 12.4 (9) | 14.8 (8) | 0/9 | 3/8 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 332 | 2 | 14 | 13/100 (13.0%) | 12 | 0 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 53.0% | 16.440 | 3.130 | 0.380 | 0.090 | 0.580 | 0.340 | 0.540 | 0.320 | 0.260 | 0.470 | 0.310 | 0.930 | 0.540 | 0.620 | 0.760 | 0.350 | 49.0% | 24.6% | 26.5% |
| After | 100 | 58.0% | 24.420 | 4.700 | 0.430 | 0.160 | 0.740 | 0.140 | 0.480 | 0.240 | 0.190 | 0.260 | 0.290 | 0.650 | 0.300 | 0.630 | 0.760 | 0.330 | 50.0% | 24.4% | 25.6% |

**Changed since the previous run:** baseline: tackles 46.9 → 42.9 (-4.0*); baseline: lineBreaks 6.5 → 7.8 (+1.3*); baseline: breaks 16.4 → 14.2 (-2.2*); baseline: lateBusts 0.1 → 0.0 (-0.1*); baseline: offloads 4.2 → 2.8 (-1.4*); baseline: kicks 4.9 → 4.4 (-0.6*); baseline: tries 3.1 → 4.7 (+1.6*); baseline: points 16.4 → 24.4 (+8.0*); baseline: runDowns 0.4 → 0.7 (+0.3*); baseline: dummyPasses 4.5 → 5.2 (+0.7*); baseline: dummyBreaks 0.4 → 0.7 (+0.3*); baseline: goals 1.8 → 2.6 (+0.8*); baseline: stands 0.3 → 0.1 (-0.2*); baseline: bombRight 0.1 → 0.0 (-0.1*); baseline: lastLong 0.9 → 0.7 (-0.3*); baseline: lastBomb 0.5 → 0.3 (-0.2*); baseline: bombDuels 0.5 → 0.3 (-0.2*); baseline: elapsedSeconds 393.2 → 419.8 (+26.6*)

## rush v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.9 ↓ | 6.2 ↓ | 2.0 | 18.6 | 0.1 | 2.4 ↓ | 4.4 ↓ | 4.8 ↓ | 4.3 ✓ | 0.3 | 22.5 | 7.5 | 0.8 | 0.7 | 46.0 | 4.8 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.8 | 60.1 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 1.2 | 0.5 | 0.1 | 74.3 ✓ | 1.220 | 0.210 ✓ | 0.030 ↓ | 0.450 ↑ | 0.530 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.7 | 0.3 | 0.8 | 0.3 | 0.9 | 0.3 | 0.5 | 2.7 | 1.5 | 0.1 | 0.4 | 0.2 | 2.6 | 0.4 | 2.7 | 0.3 | 50.2 | 414.0 | 1.6 | 0.4 | 0.1 | 0.1 | 48% (7% drawn) | 51.5% (6.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.74 | 59 | 16 | 2.3 | 7.9 | 7.9 | — | 3.38 | 2.85 | 13 | 0 | 3 | 8 | 27 | 49 | 58 | 23 | 20 | 24 | 5.3 | 0.67 | 32.4 | 6.3 | 2.9 |

_Tries 4.3 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/26 | 3.8% | 9.2 (1) | 9.8 (25) | 0/1 | 8/25 |
| baseline | 20m | 8/17 | 47.1% | 10.2 (8) | 7.9 (9) | 0/8 | 1/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 382 | 2 | 27 | 24/100 (24.0%) | 15 | 2 | 2 | 4 | 1 | 1 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 49.0% | 17.270 | 3.230 | 0.290 | 0.040 | 0.540 | 0.470 | 0.600 | 0.400 | 0.440 | 0.270 | 0.310 | 1.420 | 0.360 | 0.660 | 0.790 | 0.340 | 54.4% | 21.7% | 23.9% |
| After | 100 | 48.0% | 22.500 | 4.350 | 0.390 | 0.100 | 0.660 | 0.270 | 0.570 | 0.330 | 0.090 | 0.270 | 0.520 | 0.740 | 0.330 | 0.830 | 0.950 | 0.350 | 57.8% | 22.6% | 19.6% |

**Changed since the previous run:** baseline: tackles 47.9 → 44.9 (-3.0*); baseline: lineBreaks 5.4 → 6.2 (+0.8*); baseline: offloads 3.0 → 2.4 (-0.6*); baseline: tries 3.2 → 4.3 (+1.1*); baseline: points 17.3 → 22.5 (+5.2*); baseline: bigHits 8.4 → 7.5 (-0.8*); baseline: goals 1.9 → 2.4 (+0.4*); baseline: touchFinds 0.7 → 0.2 (-0.4*); baseline: fortyTwenties 0.4 → 0.1 (-0.3*); baseline: stands 0.5 → 0.3 (-0.2*); baseline: savesOrHolds 0.5 → 0.7 (+0.2*); baseline: fullbackKicks 0.3 → 0.1 (-0.2*); baseline: lastLong 1.4 → 0.7 (-0.7*); baseline: crossFieldDuels 0.3 → 0.5 (+0.2*); baseline: scrumSteals 0.5 → 0.3 (-0.2*); baseline: elapsedSeconds 400.0 → 414.0 (+14.0*)

## compressed v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.1 ↓ | 2.0 | 13.6 | 0.1 | 2.3 ↓ | 4.2 ↓ | 4.6 ↓ | 4.4 ✓ | 0.3 | 23.1 | 6.0 | 0.5 | 0.7 | 51.0 | 4.9 | 2.4 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.1 | 0.8 | 56.2 | 0.7 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 1.0 | 0.3 | 0.1 | 74.8 ✓ | 1.090 | 0.230 ✓ | 0.040 ↓ | 0.470 ↑ | 0.350 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.7 | 0.6 | 0.7 | 0.5 | 0.8 | 0.5 | 0.4 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.7 | 0.3 | 2.6 | 0.4 | 50.1 | 413.0 | 1.6 | 0.4 | 0.2 | 0.1 | 51% (5% drawn) | 49.0% (4.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 53 | 17 | 2.4 | 8.0 | 8.0 | — | 3.61 | 3.48 | 11 | 0 | 4 | 9 | 30 | 45 | 56 | 23 | 21 | 23 | 5.3 | 0.50 | 32.2 | 5.3 | 2.8 |

_Tries 4.4 and last tackles 5.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/26 | 3.8% | 6.6 (1) | 8.1 (25) | 0/1 | 5/25 |
| baseline | 20m | 6/14 | 42.9% | 15.6 (6) | 13.6 (8) | 0/6 | 3/8 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 364 | 2 | 21 | 17/100 (17.0%) | 14 | 0 | 1 | 3 | 1 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 44.0% | 16.560 | 3.120 | 0.360 | 0.100 | 0.570 | 0.410 | 0.490 | 0.240 | 0.340 | 0.410 | 0.290 | 1.290 | 0.510 | 0.590 | 0.700 | 0.540 | 52.9% | 26.6% | 20.5% |
| After | 100 | 51.0% | 23.080 | 4.430 | 0.400 | 0.100 | 0.690 | 0.210 | 0.630 | 0.290 | 0.130 | 0.480 | 0.400 | 0.660 | 0.560 | 0.720 | 0.850 | 0.460 | 55.9% | 23.1% | 21.0% |

**Changed since the previous run:** baseline: tackles 48.1 → 44.0 (-4.1*); baseline: lineBreaks 5.8 → 7.1 (+1.3*); baseline: breaks 15.0 → 13.6 (-1.4*); baseline: lateBusts 0.2 → 0.1 (-0.1*); baseline: offloads 2.9 → 2.3 (-0.6*); baseline: kicks 5.2 → 4.6 (-0.6*); baseline: tries 3.1 → 4.4 (+1.3*); baseline: points 16.6 → 23.1 (+6.5*); baseline: goals 1.8 → 2.5 (+0.6*); baseline: touchFinds 0.5 → 0.2 (-0.3*); baseline: fortyTwenties 0.3 → 0.1 (-0.2*); baseline: kickMetres 67.5 → 56.2 (-11.3*); baseline: stands 0.4 → 0.2 (-0.2*); baseline: lastLong 1.3 → 0.7 (-0.6*); baseline: sidesWithTwoKicks 1.6 → 1.4 (-0.2*); baseline: elapsedSeconds 393.7 → 413.0 (+19.2*)

## 70 v 50

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.3 ↓ | 7.6 ↓ | 2.1 | 13.5 | 0.3 | 2.4 ↓ | 4.7 ↓ | 4.3 ↓ | 5.0 ✓ | 0.6 | 26.4 | 5.4 | 0.7 | 0.5 | 35.0 | 5.5 | 2.6 | 0.7 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.3 | 0.1 | 0.8 | 51.6 | 0.7 | 0.1 | 0.7 | 0.1 | 0.3 | 0.9 | 0.5 | 0.5 | 0.1 | 72.8 ✓ | 1.050 | 0.250 ✓ | 0.000 ↓ | 0.450 ↑ | 0.350 | 0.1 | 0.1 | 0.5 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.8 | 0.3 | 0.6 | 0.4 | 0.8 | 0.3 | 0.3 | 2.6 | 1.6 | 0.1 | 0.3 | 0.1 | 2.6 | 0.5 | 2.5 | 0.5 | 51.2 | 424.5 | 1.7 | 0.3 | 0.1 | 0.1 | 65% (5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 50 | 10 | 2.6 | 7.9 | 7.9 | — | 3.95 | 3.65 | 12 | 0 | 3 | 12 | 27 | 47 | 54 | 24 | 22 | 25 | 5.2 | 0.55 | 30.9 | 5.6 | 2.4 |

_Tries 5.1 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/4 | 0.0% | — | 14.5 (4) | — | 2/4 |
| baseline | 20m | 0/1 | 0.0% | — | 5.2 (1) | — | 0/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 73 | 2 | 2 | 2/20 (10.0%) | 0 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 55.0% | 19.100 | 3.650 | 0.200 | 0.000 | 0.650 | 0.300 | 0.350 | 0.300 | 0.550 | 0.600 | 0.200 | 1.300 | 0.650 | 0.450 | 0.850 | 0.450 | 62.6% | 22.0% | 15.4% |
| After | 20 | 65.0% | 26.350 | 5.050 | 0.300 | 0.150 | 0.450 | 0.100 | 0.650 | 0.300 | 0.150 | 0.250 | 0.300 | 0.750 | 0.350 | 0.600 | 0.850 | 0.400 | 54.1% | 23.9% | 22.0% |

**Changed since the previous run:** baseline: tackles 46.3 → 43.3 (-3.0*); baseline: offloads 3.6 → 2.4 (-1.3*); baseline: kicks 5.6 → 4.3 (-1.3*); baseline: tries 3.6 → 5.0 (+1.4*); baseline: points 19.1 → 26.4 (+7.3*); baseline: touchFinds 0.8 → 0.3 (-0.5*); baseline: multiKickerSides 1.3 → 0.8 (-0.4*); baseline: elapsedSeconds 405.6 → 424.5 (+18.9*)

## fliers v stayers

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 40.1 ↓ | 12.6 ✓ | 3.5 | 13.9 | 0.1 | 2.9 ↓ | 4.5 ↓ | 5.2 ↓ | 7.3 ↑ | 0.5 | 39.0 | 5.5 | 0.6 | 1.1 | 65.0 | 4.9 | 1.7 | 1.1 | 0.5 | 0.0 | 0.1 | 4.5 | 0.0 | 0.1 | 0.1 | 0.6 | 44.8 | 0.7 | 0.1 | 0.4 | 0.1 | 0.3 | 0.9 | 1.8 | 0.1 | 0.1 | 77.3 ✓ | 1.100 | 0.450 ↑ | 0.100 ✓ | 0.200 ↑ | 0.350 | 0.3 | 0.1 | 0.8 | 0.1 | 0.0 | 1.6 | 0.1 | 1.0 | 0.7 | 0.4 | 0.7 | 0.3 | 0.9 | 0.4 | 0.5 | 2.9 | 1.5 | 0.3 | 0.6 | 0.6 | 2.8 | 0.3 | 2.7 | 0.4 | 49.0 | 457.5 | 1.5 | 0.6 | 0.3 | 0.1 | 55% (10% drawn) | 0.64 | 97%/98% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.70 | 50 | 10 | 2.6 | 8.5 | 8.5 | — | 6.75 | 5.80 | 14 | 0 | 2 | 14 | 15 | 55 | 66 | 14 | 20 | 26 | 5.2 | 0.55 | 30.5 | 1.0 | 5.6 |

_Tries 7.3 and last tackles 4.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/6 | 0.0% | — | 10.2 (6) | — | 5/6 |
| baseline | 20m | 2/4 | 50.0% | 10.4 (2) | 24.5 (2) | 0/2 | 2/2 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 92 | 2 | 6 | 5/20 (25.0%) | 5 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 60.0% | 30.700 | 5.550 | 0.600 | 0.150 | 0.550 | 0.550 | 0.400 | 0.600 | 0.450 | 0.550 | 0.450 | 1.000 | 0.550 | 0.750 | 0.650 | 0.300 | 62.0% | 21.3% | 16.7% |
| After | 20 | 55.0% | 38.950 | 7.350 | 0.550 | 0.050 | 1.100 | 0.300 | 0.300 | 0.300 | 0.050 | 0.400 | 0.500 | 0.650 | 0.400 | 0.650 | 0.900 | 0.350 | 65.6% | 14.4% | 20.0% |

**Changed since the previous run:** baseline: tackles 44.0 → 40.1 (-3.8*); baseline: lineBreaks 9.8 → 12.6 (+2.7*); baseline: breaks 17.6 → 13.9 (-3.7*); baseline: tries 5.5 → 7.3 (+1.8*); baseline: points 30.7 → 39.0 (+8.3*); baseline: fortyTwenties 0.5 → 0.1 (-0.4*); baseline: possession 54.7 → 49.0 (-5.7*); baseline: elapsedSeconds 429.5 → 457.5 (+28.0*)

## last 6 min on late legs

_6-minute stretch, counts scaled to 5._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.1 ↓ | 6.3 ↓ | 1.8 | 14.3 | 1.0 | 1.8 ↓ | 4.0 ↓ | 4.8 ↓ | 4.5 ✓ | 0.5 | 23.1 | 5.0 | 0.4 | 0.7 | 65.0 | 4.9 | 2.2 | 0.5 | 0.1 | 0.0 | 14.2 | 2.3 | 0.0 | 0.2 | 0.0 | 0.8 | 61.4 | 0.6 | 0.0 | 0.5 | 0.1 | 0.2 | 0.6 | -0.6 | 0.3 | 0.0 | 71.8 ✓ | 1.250 | 0.083 ↓ | 0.000 ↓ | 0.583 ↑ | 0.583 | 0.3 | 0.2 | 0.8 | 0.1 | 0.0 | 1.4 | 0.1 | 1.4 | 0.7 | 0.3 | 0.7 | 0.7 | 1.0 | 0.3 | 0.5 | 3.0 | 1.3 | 0.3 | 0.4 | 0.2 | 3.0 | 0.2 | 2.8 | 0.4 | 49.2 | 432.8 | 2.0 | 0.5 | 0.2 | 0.0 | 45% (5% drawn) | 0.65 | 75%/75% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 45 | 5 | 1.6 | 8.8 | 7.5 | 14.2 | 3.60 | 3.90 | 10 | 0 | 1 | 5 | 36 | 48 | 58 | 23 | 19 | 24 | 5.6 | 0.67 | 31.4 | 5.6 | 0.8 |

_Tries 4.5 and last tackles 5.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/5 | 0.0% | — | 4.4 (5) | — | 0/5 |
| baseline | 20m | 2/4 | 50.0% | 8.6 (2) | 12.4 (2) | 0/2 | 0/2 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 99 | 2 | 8 | 8/20 (40.0%) | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 20.0% | 17.792 | 3.375 | 0.417 | 0.125 | 0.583 | 0.417 | 0.583 | 0.292 | 0.458 | 0.417 | 0.417 | 1.208 | 0.542 | 0.833 | 0.958 | 0.458 | 53.9% | 29.4% | 16.7% |
| After | 20 | 45.0% | 23.083 | 4.458 | 0.417 | 0.167 | 0.667 | 0.333 | 0.625 | 0.208 | 0.042 | 0.292 | 0.500 | 0.708 | 0.333 | 0.667 | 1.000 | 0.667 | 58.2% | 22.7% | 19.1% |

**Changed since the previous run:** baseline: tackles 48.0 → 44.1 (-3.8*); baseline: lateBusts 1.8 → 1.0 (-0.7*); baseline: tries 3.4 → 4.5 (+1.1*); baseline: points 17.8 → 23.1 (+5.3*); baseline: touchFinds 0.6 → 0.2 (-0.5*); baseline: fortyTwenties 0.5 → 0.0 (-0.4*); baseline: lastLong 1.2 → 0.7 (-0.5*)

_13 cells in 419 s._
