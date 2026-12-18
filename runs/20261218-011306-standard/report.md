# Balance: standard

The always-on suite: run on every change to the match code. Even sides, a stamina gap, the defence presets, attacking styles, a 20-point rating gap, fast low-stamina fliers against slower stayers (sprint and gas), and late-game legs, all at the current knobs. The six preset rows (100 seeds, both ways) are the 45–55% check against Balanced or Slide.

**commit** 59fb9a5 · **branch** main · **started** 2026-12-18T01:13:07.145Z

20 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.1 ↓ | 7.0 ↓ | 2.4 | 13.2 | 0.0 | 2.4 ↓ | 4.2 ↓ | 5.0 ↓ | 5.4 ✓ | 0.3 | 27.6 | 5.5 | 0.6 | 0.7 | 35.0 | 4.6 | 1.4 | 0.3 | 0.2 | 0.0 | 0.0 | 2.8 | 0.0 | 0.2 | 0.1 | 0.8 | 61.8 | 1.0 | 0.0 | 0.5 | 0.1 | 0.0 | 0.3 | 0.8 | 4.4 | 0.3 | 0.0 | 76.1 ✓ | 1.250 | 0.300 ✓ | 0.050 ✓ | 0.600 ↑ | 0.300 | 0.5 | 0.1 | 0.6 | 0.1 | 0.2 | 1.2 | 0.0 | 0.7 | 0.9 | 0.4 | 0.6 | 0.4 | 1.0 | 0.4 | 0.3 | 2.6 | 1.5 | 0.1 | 0.4 | 0.4 | 2.7 | 0.5 | 2.6 | 0.6 | 46.4 | 432.8 | 1.8 | 0.3 | 0.1 | 0.1 | 30% | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.45 | 45 | 15 | 2.2 | 8.0 | 7.9 | — | 3.40 | 3.55 | 15 | 0 | 3 | 10 | 22 | 50 | 63 | 21 | 17 | 22 | 5.1 | 0.50 | 31.1 | 16.2 | 0.3 |

_Tries 5.4 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/10 | 0.0% | — | 6.8 (10) | — | 2/10 |
| baseline | 20m | 1/2 | 50.0% | 11.3 (1) | 14.2 (1) | 0/1 | 1/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 84 | 2 | 9 | 8/20 (40.0%) | 5 | 0 | 1 | 2 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 25.0% | 29.350 | 5.600 | 0.700 | 0.100 | 0.750 | 0.400 | 0.600 | 0.500 | 0.150 | 0.250 | 0.550 | 0.600 | 0.300 | 0.700 | 0.700 | 0.800 | 56.4% | 24.5% | 19.1% |
| After | 20 | 30.0% | 27.550 | 5.400 | 0.400 | 0.100 | 0.700 | 0.450 | 0.750 | 0.350 | 0.150 | 0.400 | 0.350 | 0.950 | 0.400 | 0.600 | 1.000 | 0.400 | 62.6% | 20.6% | 16.8% |

**Changed since the previous run:** baseline: breaks 15.8 → 13.2 (-2.7*); baseline: dummyBreaks 1.1 → 0.3 (-0.7*); baseline: fullbackKicks 0.3 → 0.0 (-0.3*)

## stamina 30 v 80

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.3 ↓ | 7.9 ↓ | 2.4 | 13.3 | 0.1 | 1.9 ↓ | 4.5 ↓ | 5.5 ↓ | 5.2 ✓ | 0.3 | 26.7 | 5.8 | 0.4 | 1.0 | 75.0 | 5.0 | 2.3 | 0.8 | 0.1 | 0.0 | 0.0 | 2.9 | 0.1 | 0.3 | 0.2 | 0.6 | 56.0 | 0.9 | 0.1 | 0.4 | 0.0 | 0.0 | 0.5 | 1.0 | 2.8 | 0.6 | 0.0 | 75.9 ✓ | 0.950 | 0.150 ↓ | 0.100 ✓ | 0.400 ↑ | 0.300 | 0.5 | 0.1 | 0.8 | 0.1 | 0.1 | 1.8 | 0.1 | 0.8 | 0.7 | 0.7 | 0.6 | 0.6 | 0.8 | 0.6 | 0.3 | 2.7 | 1.5 | 0.2 | 0.3 | 0.3 | 2.9 | 0.5 | 3.0 | 0.3 | 47.6 | 428.4 | 1.7 | 0.5 | 0.3 | 0.0 | 25% (10% drawn) | 0.64 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.90 | 50 | 15 | 1.8 | 9.6 | 9.6 | — | 3.75 | 4.15 | 15 | 0 | 4 | 7 | 28 | 47 | 60 | 21 | 19 | 24 | 5.1 | 0.60 | 31.1 | 7.2 | 4.4 |

_Tries 5.2 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/9 | 0.0% | — | 6.8 (9) | — | 3/9 |
| baseline | 20m | 3/3 | 100.0% | 10.4 (3) | — | 0/3 | — |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 88 | 2 | 9 | 9/20 (45.0%) | 5 | 0 | 1 | 0 | 2 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 40.0% | 23.900 | 4.500 | 0.150 | 0.100 | 0.700 | 0.400 | 0.550 | 0.200 | 0.150 | 0.400 | 0.350 | 0.600 | 0.600 | 0.500 | 0.750 | 0.350 | 53.6% | 20.0% | 26.4% |
| After | 20 | 25.0% | 26.700 | 5.150 | 0.350 | 0.100 | 1.000 | 0.450 | 0.450 | 0.450 | 0.200 | 0.600 | 0.300 | 0.700 | 0.700 | 0.600 | 0.750 | 0.550 | 59.8% | 21.4% | 18.8% |

**Changed since the previous run:** baseline: runDowns 0.9 → 0.4 (-0.5*); baseline: dummyTries 0.6 → 0.1 (-0.5*); baseline: penalties 0.4 → 0.9 (+0.5*)

## slide v rush

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 41.7 ↓ | 7.2 ↓ | 1.9 | 19.1 | 0.1 | 2.5 ↓ | 4.1 ↓ | 4.3 ↓ | 5.7 ✓ | 0.5 | 29.1 | 6.7 | 0.7 | 0.7 | 45.0 | 4.5 | 1.6 | 0.6 | 0.1 | 0.0 | 0.1 | 2.9 | 0.1 | 0.1 | 0.1 | 0.6 | 40.1 | 0.8 | 0.0 | 0.5 | 0.0 | 0.0 | 0.3 | 0.6 | 1.2 | 0.6 | 0.1 | 73.6 ✓ | 0.700 | 0.200 ✓ | 0.050 ✓ | 0.250 ↑ | 0.200 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.1 | 0.0 | 0.7 | 0.6 | 0.5 | 0.6 | 0.7 | 0.6 | 0.4 | 0.3 | 2.5 | 1.2 | 0.0 | 0.3 | 0.2 | 2.5 | 0.3 | 2.5 | 0.3 | 49.7 | 431.4 | 1.8 | 0.6 | 0.3 | 0.2 | 40% (5% drawn) | 0.65 | 98%/98% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 40 | 15 | 1.8 | 6.6 | 6.6 | — | 3.60 | 3.60 | 18 | 0 | 4 | 13 | 19 | 46 | 55 | 20 | 25 | 24 | 5.0 | 0.60 | 31.8 | 6.7 | 1.6 |

_Tries 5.7 and last tackles 5.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/4 | 25.0% | 8.7 (1) | 15.4 (3) | 0/1 | 2/3 |
| baseline | 20m | 4/6 | 66.7% | 12.4 (4) | 23.5 (2) | 0/4 | 0/2 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 72 | 2 | 5 | 5/20 (25.0%) | 4 | 0 | 0 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 35.0% | 21.300 | 4.050 | 0.450 | 0.200 | 0.650 | 0.250 | 0.350 | 0.300 | 0.350 | 0.450 | 0.450 | 0.950 | 0.450 | 0.900 | 0.550 | 0.650 | 57.7% | 23.6% | 18.7% |
| After | 20 | 40.0% | 29.100 | 5.700 | 0.250 | 0.050 | 0.650 | 0.250 | 0.250 | 0.250 | 0.100 | 0.400 | 0.300 | 0.550 | 0.450 | 0.600 | 0.550 | 0.700 | 54.8% | 20.2% | 25.0% |

**Changed since the previous run:** baseline: tackles 46.3 → 41.7 (-4.5*); baseline: tries 4.0 → 5.7 (+1.7*); baseline: points 21.3 → 29.1 (+7.8*); baseline: bigHits 8.5 → 6.7 (-1.8*); baseline: touchFinds 0.7 → 0.1 (-0.5*); baseline: kickMetres 65.3 → 40.1 (-25.2*); baseline: sidesWithTwoKicks 1.6 → 1.2 (-0.4*); baseline: elapsedSeconds 412.2 → 431.4 (+19.2*); baseline: lapseTries 0.0 → 0.2 (+0.2*)

## expansive v grind

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.1 ↓ | 5.7 ↓ | 2.0 | 13.5 | 0.0 | 3.0 ↓ | 4.8 ↓ | 4.8 ↓ | 4.3 ✓ | 0.3 | 21.9 | 7.3 | 0.5 | 0.9 | 60.0 | 6.5 | 2.8 | 1.0 | 0.4 | 0.0 | 0.1 | 2.1 | 0.1 | 0.3 | 0.2 | 0.6 | 57.9 | 0.7 | 0.0 | 0.8 | 0.0 | 0.0 | 0.3 | 0.6 | 1.9 | 0.5 | 0.1 | 74.0 ✓ | 0.850 | 0.200 ✓ | 0.050 ✓ | 0.250 ↑ | 0.350 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.1 | 0.3 | 0.9 | 0.9 | 0.5 | 0.9 | 0.4 | 0.6 | 0.3 | 0.5 | 2.9 | 1.6 | 0.1 | 0.3 | 0.3 | 3.3 | 0.7 | 3.7 | 0.3 | 49.1 | 417.9 | 1.5 | 0.1 | 0.1 | 0.0 | 25% (5% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.80 | 60 | 15 | 2.0 | 8.4 | 8.4 | — | 3.20 | 2.50 | 12 | 0 | 7 | 8 | 33 | 41 | 51 | 28 | 22 | 23 | 5.3 | 0.70 | 32.7 | 5.9 | 6.2 |

_Tries 4.3 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/5 | 20.0% | 14.2 (1) | 11.8 (4) | 0/1 | 1/4 |
| baseline | 20m | 2/4 | 50.0% | 7.8 (2) | 30.5 (2) | 0/2 | 1/2 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 85 | 2 | 4 | 4/20 (20.0%) | 3 | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 35.0% | 22.600 | 4.200 | 0.150 | 0.000 | 0.700 | 0.400 | 0.500 | 0.500 | 0.100 | 0.650 | 0.500 | 0.900 | 0.650 | 0.750 | 0.950 | 0.400 | 54.8% | 23.0% | 22.2% |
| After | 20 | 25.0% | 21.850 | 4.300 | 0.300 | 0.050 | 0.900 | 0.200 | 0.400 | 0.350 | 0.200 | 0.350 | 0.500 | 0.900 | 0.450 | 0.900 | 0.600 | 0.400 | 50.8% | 27.7% | 21.5% |

**Changed since the previous run:** baseline: runDowns 1.1 → 0.5 (-0.6*); baseline: scrumsKnockOn 2.3 → 3.3 (+1.0*); baseline: scrumRetains 2.4 → 3.7 (+1.3*); baseline: lapseTries 0.2 → 0.0 (-0.2*)

## grind v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.2 ↓ | 6.8 ↓ | 2.0 | 13.2 | 0.1 | 1.9 ↓ | 3.9 ↓ | 5.1 ↓ | 4.7 ✓ | 0.4 | 24.5 | 6.4 | 0.4 | 0.7 | 51.0 | 5.6 | 2.6 | 0.7 | 0.3 | 0.0 | 0.0 | 2.5 | 0.0 | 0.4 | 0.3 | 0.7 | 58.1 | 0.8 | 0.0 | 0.6 | 0.0 | 0.0 | 0.4 | 0.8 | 2.3 | 0.5 | 0.1 | 77.8 ✓ | 1.140 | 0.230 ✓ | 0.030 ↓ | 0.390 ↑ | 0.490 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.3 | 0.2 | 0.9 | 1.0 | 0.4 | 0.6 | 0.5 | 0.9 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 48.9 | 417.2 | 1.5 | 0.4 | 0.1 | 0.1 | 45% (6% drawn) | 42.5% (7.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 53 | 20 | 1.9 | 8.1 | 8.1 | — | 3.54 | 3.23 | 14 | 0 | 3 | 12 | 26 | 45 | 55 | 25 | 20 | 25 | 5.3 | 0.45 | 32.3 | 3.4 | 1.5 |

_Tries 4.7 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/28 | 3.6% | 18.8 (1) | 8.2 (27) | 0/1 | 5/27 |
| baseline | 20m | 9/18 | 50.0% | 8.3 (9) | 12.6 (9) | 0/9 | 1/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 391 | 2 | 27 | 24/100 (24.0%) | 16 | 0 | 3 | 6 | 1 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 48.0% | 22.420 | 4.310 | 0.370 | 0.110 | 0.900 | 0.270 | 0.590 | 0.310 | 0.190 | 0.410 | 0.420 | 1.140 | 0.480 | 0.670 | 1.080 | 0.330 | 57.2% | 25.2% | 17.7% |
| After | 100 | 45.0% | 24.480 | 4.740 | 0.320 | 0.100 | 0.680 | 0.270 | 0.490 | 0.360 | 0.270 | 0.370 | 0.380 | 1.010 | 0.400 | 0.640 | 0.950 | 0.460 | 54.8% | 25.1% | 20.1% |

**Changed since the previous run:** baseline: kickMetres 69.2 → 58.1 (-11.2*); baseline: sidesWithTwoKicks 1.7 → 1.5 (-0.2*)

## expansive v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.7 ↓ | 6.7 ↓ | 2.1 | 13.3 | 0.1 | 2.5 ↓ | 3.9 ↓ | 4.8 ↓ | 4.5 ✓ | 0.3 | 23.1 | 6.3 | 0.4 | 0.5 | 45.0 | 4.9 | 2.1 | 0.6 | 0.2 | 0.0 | 0.0 | 2.4 | 0.1 | 0.2 | 0.1 | 0.7 | 56.6 | 0.6 | 0.0 | 0.7 | 0.1 | 0.0 | 0.2 | 0.5 | 1.3 | 0.3 | 0.1 | 77.0 ✓ | 0.930 | 0.210 ✓ | 0.010 ↓ | 0.380 ↑ | 0.330 | 0.3 | 0.2 | 0.6 | 0.2 | 0.1 | 1.3 | 0.1 | 0.8 | 0.7 | 0.5 | 0.8 | 0.5 | 0.7 | 0.5 | 0.4 | 2.7 | 1.5 | 0.2 | 0.4 | 0.3 | 2.6 | 0.3 | 2.4 | 0.4 | 48.4 | 412.3 | 1.6 | 0.4 | 0.2 | 0.1 | 34% (3% drawn) | 41.0% (3.0% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.47 | 42 | 16 | 1.7 | 7.7 | 7.7 | — | 3.50 | 3.18 | 15 | 0 | 3 | 11 | 26 | 44 | 53 | 22 | 24 | 23 | 5.5 | 0.52 | 33.3 | 7.2 | 2.6 |

_Tries 4.5 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/28 | 10.7% | 10.9 (3) | 8.5 (25) | 0/3 | 6/25 |
| baseline | 20m | 8/22 | 36.4% | 10.4 (8) | 18.0 (14) | 0/8 | 6/14 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 348 | 2 | 31 | 26/100 (26.0%) | 22 | 0 | 1 | 3 | 0 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 37.0% | 22.300 | 4.320 | 0.410 | 0.110 | 0.670 | 0.200 | 0.520 | 0.240 | 0.170 | 0.460 | 0.490 | 0.730 | 0.510 | 0.890 | 0.790 | 0.380 | 52.5% | 24.9% | 22.6% |
| After | 100 | 34.0% | 23.140 | 4.480 | 0.430 | 0.180 | 0.540 | 0.310 | 0.490 | 0.220 | 0.110 | 0.460 | 0.440 | 0.720 | 0.520 | 0.790 | 0.680 | 0.500 | 53.3% | 22.3% | 24.4% |

**Changed since the previous run:** nothing beyond noise.

## kick-chase v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.4 ↓ | 7.0 ↓ | 2.3 | 13.0 | 0.1 | 2.0 ↓ | 4.3 ↓ | 5.0 ↓ | 4.7 ✓ | 0.4 | 24.6 | 6.0 | 0.4 | 0.8 | 51.0 | 4.7 | 1.9 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.7 | 61.1 | 0.7 | 0.0 | 0.6 | 0.0 | 0.0 | 0.3 | 0.7 | 3.1 | 0.4 | 0.1 | 74.9 ✓ | 1.160 | 0.140 ↓ | 0.030 ↓ | 0.460 ↑ | 0.530 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.1 | 0.9 | 0.8 | 0.5 | 0.6 | 0.4 | 0.8 | 0.4 | 0.4 | 2.8 | 1.5 | 0.1 | 0.5 | 0.2 | 2.7 | 0.3 | 2.7 | 0.3 | 47.9 | 418.7 | 1.6 | 0.4 | 0.2 | 0.1 | 41% (1% drawn) | 45.0% (1.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 52 | 17 | 2.4 | 8.3 | 8.3 | — | 3.68 | 3.27 | 12 | 0 | 3 | 11 | 28 | 46 | 57 | 25 | 17 | 24 | 5.2 | 0.85 | 32.2 | 5.9 | 2.5 |

_Tries 4.7 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/24 | 8.3% | 15.2 (2) | 9.5 (22) | 1/2 | 6/22 |
| baseline | 20m | 8/11 | 72.7% | 22.9 (8) | 21.6 (3) | 2/8 | 1/3 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 395 | 2 | 25 | 23/100 (23.0%) | 16 | 0 | 3 | 5 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 41.0% | 21.730 | 4.140 | 0.410 | 0.130 | 0.680 | 0.320 | 0.660 | 0.330 | 0.070 | 0.380 | 0.440 | 0.830 | 0.460 | 0.710 | 1.040 | 0.440 | 61.8% | 21.5% | 16.6% |
| After | 100 | 41.0% | 24.610 | 4.670 | 0.450 | 0.130 | 0.810 | 0.250 | 0.570 | 0.350 | 0.080 | 0.420 | 0.360 | 0.770 | 0.470 | 0.620 | 0.810 | 0.410 | 57.4% | 25.4% | 17.2% |

**Changed since the previous run:** baseline: tries 4.1 → 4.7 (+0.5*); baseline: points 21.7 → 24.6 (+2.9*); baseline: grubbers 1.5 → 1.2 (-0.4*)

## all-out v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.6 ↓ | 7.2 ↓ | 2.3 | 13.7 | 0.1 | 2.8 ↓ | 4.2 ↓ | 4.4 ↓ | 4.7 ✓ | 0.3 | 24.1 | 5.9 | 0.4 | 0.8 | 51.0 | 5.0 | 2.2 | 0.7 | 0.3 | 0.0 | 0.1 | 2.6 | 0.0 | 0.3 | 0.2 | 0.6 | 46.0 | 0.7 | 0.0 | 0.5 | 0.0 | 0.0 | 0.3 | 0.7 | 1.7 | 0.3 | 0.1 | 74.3 ✓ | 1.000 | 0.200 ✓ | 0.050 ✓ | 0.380 ↑ | 0.370 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.7 | 0.6 | 0.5 | 0.6 | 0.4 | 0.8 | 0.4 | 0.3 | 2.5 | 1.3 | 0.1 | 0.5 | 0.2 | 2.7 | 0.3 | 2.7 | 0.3 | 48.9 | 417.8 | 1.6 | 0.4 | 0.1 | 0.1 | 38% (10% drawn) | 43.0% (7.5% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.46 | 40 | 9 | 1.5 | 7.3 | 7.3 | — | 3.86 | 3.29 | 11 | 0 | 7 | 13 | 27 | 42 | 48 | 26 | 26 | 23 | 5.4 | 0.51 | 31.9 | 5.2 | 5.2 |

_Tries 4.7 and last tackles 5.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/18 | 0.0% | — | 7.4 (18) | — | 4/18 |
| baseline | 20m | 8/13 | 61.5% | 12.8 (8) | 4.4 (5) | 0/8 | 0/5 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 380 | 2 | 25 | 22/100 (22.0%) | 18 | 2 | 1 | 3 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 58.0% | 24.420 | 4.700 | 0.430 | 0.160 | 0.740 | 0.140 | 0.480 | 0.240 | 0.190 | 0.260 | 0.290 | 0.650 | 0.300 | 0.630 | 0.760 | 0.330 | 50.0% | 24.4% | 25.6% |
| After | 100 | 38.0% | 24.150 | 4.670 | 0.460 | 0.110 | 0.800 | 0.250 | 0.440 | 0.280 | 0.160 | 0.410 | 0.310 | 0.570 | 0.460 | 0.560 | 0.770 | 0.440 | 48.3% | 25.9% | 25.8% |

**Changed since the previous run:** baseline: runDowns 0.7 → 0.4 (-0.3*); baseline: bombRight 0.0 → 0.1 (+0.1*)

## rush v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.5 ↓ | 6.3 ↓ | 1.9 | 18.0 | 0.0 | 2.3 ↓ | 4.6 ↓ | 5.0 ↓ | 4.7 ✓ | 0.3 | 24.4 | 7.8 | 0.6 | 0.7 | 43.0 | 4.9 | 2.3 | 0.7 | 0.3 | 0.0 | 0.0 | 2.7 | 0.0 | 0.2 | 0.2 | 0.9 | 60.3 | 0.9 | 0.1 | 0.5 | 0.1 | 0.0 | 0.3 | 0.7 | 1.4 | 0.4 | 0.1 | 74.1 ✓ | 1.010 | 0.100 ↓ | 0.010 ↓ | 0.440 ↑ | 0.460 | 0.4 | 0.1 | 0.6 | 0.1 | 0.1 | 1.4 | 0.1 | 0.8 | 0.8 | 0.3 | 0.7 | 0.4 | 0.8 | 0.3 | 0.4 | 2.7 | 1.4 | 0.1 | 0.3 | 0.2 | 2.9 | 0.4 | 2.9 | 0.4 | 50.8 | 420.6 | 1.6 | 0.4 | 0.2 | 0.1 | 56% (3% drawn) | 55.0% (3.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 50 | 13 | 2.2 | 8.5 | 8.5 | — | 3.36 | 2.96 | 11 | 0 | 5 | 16 | 23 | 45 | 53 | 26 | 21 | 24 | 5.2 | 0.60 | 31.7 | 6.3 | 2.4 |

_Tries 4.7 and last tackles 5.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/31 | 9.7% | 10.6 (3) | 8.1 (28) | 0/3 | 3/28 |
| baseline | 20m | 14/24 | 58.3% | 11.9 (14) | 8.2 (10) | 1/14 | 2/10 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 425 | 2 | 38 | 31/100 (31.0%) | 25 | 0 | 3 | 5 | 3 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 48.0% | 22.500 | 4.350 | 0.390 | 0.100 | 0.660 | 0.270 | 0.570 | 0.330 | 0.090 | 0.270 | 0.520 | 0.740 | 0.330 | 0.830 | 0.950 | 0.350 | 57.8% | 22.6% | 19.6% |
| After | 100 | 56.0% | 24.440 | 4.670 | 0.340 | 0.120 | 0.660 | 0.380 | 0.620 | 0.340 | 0.170 | 0.300 | 0.400 | 0.830 | 0.330 | 0.660 | 0.780 | 0.400 | 52.9% | 25.6% | 21.5% |

**Changed since the previous run:** baseline: dummyBreaks 0.5 → 0.7 (+0.3*); baseline: grubberTries 0.2 → 0.1 (-0.1*); baseline: lapseBreaks 0.1 → 0.2 (+0.1*)

## compressed v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.9 ↓ | 7.1 ↓ | 2.1 | 13.9 | 0.1 | 2.2 ↓ | 4.6 ↓ | 4.8 ↓ | 4.5 ✓ | 0.2 | 23.1 | 5.8 | 0.5 | 0.6 | 44.0 | 4.8 | 2.0 | 0.6 | 0.2 | 0.0 | 0.0 | 2.4 | 0.1 | 0.3 | 0.2 | 0.6 | 54.4 | 0.6 | 0.0 | 0.7 | 0.0 | 0.0 | 0.2 | 0.6 | 1.3 | 0.4 | 0.0 | 74.2 ✓ | 1.010 | 0.170 ↓ | 0.010 ↓ | 0.300 ↑ | 0.530 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 0.7 | 0.4 | 0.7 | 0.4 | 0.7 | 0.3 | 0.5 | 2.8 | 1.4 | 0.2 | 0.3 | 0.2 | 2.8 | 0.4 | 2.8 | 0.5 | 48.7 | 414.2 | 1.6 | 0.3 | 0.1 | 0.0 | 44% (4% drawn) | 47.5% (3.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.40 | 46 | 15 | 1.8 | 7.4 | 7.4 | — | 3.72 | 3.42 | 11 | 0 | 4 | 12 | 25 | 47 | 54 | 24 | 23 | 24 | 5.2 | 0.59 | 32.4 | 9.7 | 4.0 |

_Tries 4.5 and last tackles 5.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/20 | 10.0% | 9.5 (2) | 10.0 (18) | 0/2 | 6/18 |
| baseline | 20m | 9/15 | 60.0% | 11.8 (9) | 16.4 (6) | 2/9 | 2/6 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 396 | 2 | 29 | 26/100 (26.0%) | 19 | 0 | 1 | 5 | 1 | 0 | 0 | 3 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 100 | 51.0% | 23.080 | 4.430 | 0.400 | 0.100 | 0.690 | 0.210 | 0.630 | 0.290 | 0.130 | 0.480 | 0.400 | 0.660 | 0.560 | 0.720 | 0.850 | 0.460 | 55.9% | 23.1% | 21.0% |
| After | 100 | 44.0% | 23.130 | 4.490 | 0.290 | 0.080 | 0.610 | 0.290 | 0.380 | 0.220 | 0.190 | 0.340 | 0.510 | 0.730 | 0.430 | 0.740 | 0.720 | 0.360 | 53.6% | 23.9% | 22.5% |

**Changed since the previous run:** baseline: deadBalls 0.8 → 0.6 (-0.3*); baseline: sixAgains 0.5 → 0.7 (+0.2*); baseline: grubberTurnovers 0.3 → 0.5 (+0.2*)

## 70 v 50

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 7.5 ↓ | 2.4 | 13.0 | 0.3 | 2.1 ↓ | 5.1 ↓ | 4.7 ↓ | 4.5 ✓ | 0.3 | 22.6 | 5.3 | 0.4 | 0.9 | 55.0 | 4.4 | 1.4 | 0.4 | 0.3 | 0.0 | 0.1 | 2.1 | 0.1 | 0.1 | 0.1 | 0.9 | 49.1 | 0.9 | 0.1 | 0.8 | 0.0 | 0.0 | 0.3 | 0.6 | -0.8 | 0.5 | 0.1 | 72.9 ✓ | 1.600 | 0.300 ✓ | 0.050 ✓ | 0.500 ↑ | 0.750 | 0.4 | 0.1 | 0.8 | 0.1 | 0.1 | 1.4 | 0.1 | 0.9 | 0.5 | 0.3 | 0.7 | 0.1 | 0.8 | 0.3 | 0.6 | 2.7 | 1.4 | 0.1 | 0.4 | 0.1 | 3.4 | 0.3 | 3.1 | 0.6 | 51.0 | 423.1 | 2.1 | 0.7 | 0.2 | 0.2 | 70% | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.45 | 70 | 0 | 2.3 | 6.5 | 6.5 | — | 3.85 | 3.60 | 14 | 0 | 3 | 11 | 14 | 57 | 46 | 27 | 26 | 25 | 5.2 | 1.15 | 31.7 | 0.4 | 2.7 |

_Tries 4.5 and last tackles 5.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/9 | 22.2% | 10.1 (2) | 7.1 (7) | 0/2 | 1/7 |
| baseline | 20m | 1/1 | 100.0% | 10.0 (1) | — | 0/1 | — |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 89 | 2 | 8 | 7/20 (35.0%) | 5 | 1 | 0 | 1 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 65.0% | 26.350 | 5.050 | 0.300 | 0.150 | 0.450 | 0.100 | 0.650 | 0.300 | 0.150 | 0.250 | 0.300 | 0.750 | 0.350 | 0.600 | 0.850 | 0.400 | 54.1% | 23.9% | 22.0% |
| After | 20 | 70.0% | 22.550 | 4.500 | 0.400 | 0.100 | 0.900 | 0.400 | 0.700 | 0.300 | 0.050 | 0.350 | 0.550 | 0.450 | 0.350 | 0.650 | 0.800 | 0.150 | 46.2% | 27.4% | 26.4% |

**Changed since the previous run:** baseline: dummyBites 2.6 → 1.4 (-1.2*)

## fliers v stayers

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 39.0 ↓ | 12.8 ✓ | 4.3 | 15.6 | 0.1 | 1.8 ↓ | 4.3 ↓ | 4.3 ↓ | 7.6 ↑ | 0.6 | 39.6 | 4.6 | 0.4 | 0.9 | 70.0 | 5.5 | 2.5 | 0.8 | 0.3 | 0.0 | 0.1 | 4.3 | 0.1 | 0.1 | 0.1 | 0.5 | 47.1 | 0.9 | 0.0 | 0.2 | 0.1 | 0.0 | 0.6 | 1.0 | 3.5 | 0.5 | 0.1 | 75.4 ✓ | 0.900 | 0.300 ✓ | 0.000 ↓ | 0.250 ↑ | 0.350 | 0.3 | 0.0 | 0.8 | 0.2 | 0.1 | 1.6 | 0.0 | 0.7 | 0.4 | 0.6 | 0.7 | 0.1 | 0.6 | 0.5 | 0.3 | 2.5 | 1.3 | 0.0 | 0.4 | 0.3 | 2.6 | 0.3 | 2.4 | 0.6 | 49.4 | 456.8 | 1.6 | 0.8 | 0.6 | 0.1 | 55% | 0.65 | 98%/98% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1.00 | 35 | 0 | 3.1 | 6.8 | 6.8 | — | 7.30 | 5.55 | 8 | 0 | 1 | 23 | 12 | 56 | 54 | 24 | 22 | 21 | 5.3 | 0.65 | 32.2 | 4.0 | 10.4 |

_Tries 7.6 and last tackles 4.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/10 | 0.0% | — | 10.8 (10) | — | 6/10 |
| baseline | 20m | 3/4 | 75.0% | 11.2 (3) | 48.4 (1) | 0/3 | 1/1 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 76 | 2 | 6 | 6/20 (30.0%) | 4 | 0 | 0 | 0 | 1 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 55.0% | 38.950 | 7.350 | 0.550 | 0.050 | 1.100 | 0.300 | 0.300 | 0.300 | 0.050 | 0.400 | 0.500 | 0.650 | 0.400 | 0.650 | 0.900 | 0.350 | 65.6% | 14.4% | 20.0% |
| After | 20 | 55.0% | 39.650 | 7.600 | 0.400 | 0.000 | 0.900 | 0.300 | 0.300 | 0.550 | 0.050 | 0.500 | 0.300 | 0.400 | 0.600 | 0.650 | 0.550 | 0.100 | 54.0% | 24.1% | 21.8% |

**Changed since the previous run:** baseline: offloads 2.9 → 1.8 (-1.1*); baseline: lostInContact 0.1 → 0.5 (+0.3*); baseline: bothSidesShared 0.3 → 0.0 (-0.3*)

## last 6 min on late legs

_6-minute stretch, counts scaled to 5._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.4 ↓ | 6.0 ↓ | 1.5 | 15.1 | 1.2 | 2.0 ↓ | 3.8 ↓ | 4.5 ↓ | 4.9 ✓ | 0.6 | 25.8 | 5.1 | 0.6 | 0.8 | 50.0 | 5.0 | 2.4 | 0.5 | 0.2 | 0.0 | 13.6 | 2.8 | 0.1 | 0.3 | 0.2 | 0.8 | 58.9 | 0.7 | 0.0 | 0.3 | 0.0 | 0.0 | 0.4 | 0.8 | 1.1 | 0.3 | 0.1 | 73.4 ✓ | 1.083 | 0.167 ↓ | 0.000 ↓ | 0.458 ↑ | 0.458 | 0.1 | 0.2 | 0.8 | 0.1 | 0.0 | 1.1 | 0.0 | 1.1 | 0.7 | 0.6 | 0.5 | 0.6 | 0.8 | 0.4 | 0.3 | 2.9 | 1.3 | 0.3 | 0.6 | 0.1 | 2.6 | 0.3 | 2.5 | 0.4 | 51.3 | 438.8 | 1.9 | 0.5 | 0.2 | 0.3 | 65% | 0.65 | 75%/74% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.67 | 45 | 20 | 3.9 | 9.8 | 7.0 | 18.8 | 3.40 | 3.80 | 9 | 0 | 3 | 11 | 26 | 52 | 51 | 29 | 20 | 24 | 5.6 | 0.33 | 34.5 | 4.3 | 2.2 |

_Tries 4.9 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/7 | 0.0% | — | 8.3 (7) | — | 1/7 |
| baseline | 20m | 1/3 | 33.3% | 15.8 (1) | 8.4 (2) | 0/1 | 0/2 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 82 | 2 | 2 | 2/20 (10.0%) | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 20 | 45.0% | 23.083 | 4.458 | 0.417 | 0.167 | 0.667 | 0.333 | 0.625 | 0.208 | 0.042 | 0.292 | 0.500 | 0.708 | 0.333 | 0.667 | 1.000 | 0.667 | 58.2% | 22.7% | 19.1% |
| After | 20 | 65.0% | 25.750 | 4.875 | 0.583 | 0.167 | 0.792 | 0.083 | 0.667 | 0.375 | 0.167 | 0.375 | 0.292 | 0.708 | 0.583 | 0.542 | 0.833 | 0.583 | 51.3% | 28.6% | 20.1% |

**Changed since the previous run:** baseline: sixAgains 0.5 → 0.3 (-0.3*); baseline: stands 0.3 → 0.1 (-0.2*)

_13 cells in 788 s._
