# Balance: standard

The always-on suite: run on every change to the match code. Even sides, a stamina gap, the defence presets, attacking styles, a 20-point rating gap, fast low-stamina fliers against slower stayers (sprint and gas), and late-game legs, all at the current knobs. The six preset rows (100 seeds, both ways) are the 45–55% check against Balanced or Slide.

**commit** 459cac54 (uncommitted changes) · **branch** match-realism · **started** 2026-12-12T10:58:53.975Z

20 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.4 ↓ | 5.5 ↓ | 15.1 | 0.1 | 3.9 ↓ | 4.6 ↓ | 5.5 ↓ | 3.3 ↓ | 0.3 | 17.4 | 7.3 | 0.6 | 0.5 | 40.0 | 5.0 | 2.0 | 0.4 | 0.1 | 0.0 | 0.0 | 1.9 | 0.0 | 0.3 | 0.1 | 0.8 | 62.9 | 1.0 | 0.0 | 0.7 | 0.1 | 0.3 | 0.5 | 1.1 | 0.6 | 0.0 | 74.1 ✓ | 0.850 | 0.100 ↓ | 0.000 ↓ | 0.500 ↑ | 0.250 | 0.5 | 0.0 | 0.6 | 0.1 | 0.1 | 1.7 | 0.2 | 1.1 | 0.9 | 0.7 | 0.8 | 0.4 | 0.7 | 0.3 | 0.1 | 3.0 | 0.3 | 2.5 | 0.8 | 51.3 | 398.9 | 1.8 | 0.3 | 0.1 | 0.1 | 30% (10% drawn) | 0.69 | 96%/95% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 60 | 20 | 1.6 | 9.2 | 9.2 | — | 3.00 | 2.50 | 17 | 0 | 3 | 9 | 33 | 38 | 51 | 31 | 19 | 25 | 5.4 | 0.45 | 32.3 | 0.6 | 4.3 |

_Tries 3.3 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/4 | 25.0% | 6.7 (1) | 8.1 (3) | 0/1 | 0/3 |
| baseline | 20m | 1/6 | 16.7% | 8.3 (1) | 10.0 (5) | 0/1 | 3/5 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 91 | 9 | 8/20 (40.0%) | 6 | 0 | 2 | 0 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## stamina 30 v 80

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.9 ↓ | 6.3 ↓ | 15.4 | 0.1 | 2.9 ↓ | 4.5 ↓ | 5.2 ↓ | 3.5 ↓ | 0.3 | 18.6 | 6.7 | 0.4 | 0.7 | 55.0 | 4.6 | 1.8 | 0.2 | 0.1 | 0.0 | 0.2 | 2.0 | 0.1 | 0.5 | 0.3 | 0.3 | 66.3 | 0.9 | 0.1 | 0.7 | 0.1 | 0.4 | 0.9 | 4.3 | 0.3 | 0.2 | 73.6 ✓ | 1.100 | 0.300 ✓ | 0.000 ↓ | 0.250 ↑ | 0.550 | 0.4 | 0.0 | 0.6 | 0.1 | 0.1 | 1.5 | 0.1 | 0.9 | 1.1 | 0.3 | 0.8 | 0.6 | 0.8 | 0.1 | 0.3 | 3.4 | 0.5 | 3.3 | 0.6 | 50.2 | 405.7 | 1.8 | 0.5 | 0.2 | 0.1 | 55% | 0.68 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 50 | 15 | 1.6 | 7.9 | 7.9 | — | 3.45 | 2.85 | 18 | 0 | 4 | 10 | 23 | 45 | 54 | 21 | 25 | 24 | 5.5 | 0.70 | 31.2 | 4.2 | 6.1 |

_Tries 3.5 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/5 | 0.0% | — | 7.9 (5) | — | 1/5 |
| baseline | 20m | 1/2 | 50.0% | 9.0 (1) | 14.9 (1) | 0/1 | 1/1 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 89 | 8 | 6/20 (30.0%) | 7 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## slide v rush

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.4 ↓ | 5.4 ↓ | 20.4 | 0.1 | 3.5 ↓ | 4.5 ↓ | 5.5 ↓ | 3.3 ↓ | 0.3 | 17.6 | 8.3 | 0.7 | 0.5 | 25.0 | 4.6 | 1.6 | 0.5 | 0.1 | 0.0 | 0.1 | 2.0 | 0.1 | 0.7 | 0.3 | 0.8 | 76.8 | 0.8 | 0.1 | 0.5 | 0.1 | 0.1 | 0.4 | 1.2 | 0.5 | 0.1 | 70.6 ✓ | 1.050 | 0.350 ↑ | 0.000 ↓ | 0.400 ↑ | 0.300 | 0.3 | 0.1 | 0.4 | 0.1 | 0.1 | 1.5 | 0.1 | 1.0 | 1.6 | 0.5 | 0.7 | 0.6 | 0.9 | 0.2 | 0.1 | 2.9 | 0.5 | 2.8 | 0.6 | 50.9 | 398.6 | 1.8 | 0.4 | 0.1 | 0.0 | 45% (5% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.10 | 35 | 10 | 0.1 | 7.1 | 7.1 | — | 2.65 | 2.75 | 14 | 0 | 3 | 5 | 35 | 44 | 57 | 26 | 17 | 23 | 5.7 | 0.35 | 32.4 | 7.5 | 3.3 |

_Tries 3.3 and last tackles 7.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/4 | 25.0% | 9.3 (1) | 5.6 (3) | 0/1 | 1/3 |
| baseline | 20m | 2/3 | 66.7% | 18.2 (2) | -0.6 (1) | 0/2 | 0/1 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 88 | 6 | 5/20 (25.0%) | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## expansive v grind

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 52.1 ↓ | 5.5 ↓ | 15.3 | 0.1 | 3.0 ↓ | 4.5 ↓ | 5.2 ↓ | 2.5 ↓ | 0.2 | 13.3 | 7.3 | 0.5 | 0.8 | 50.0 | 5.3 | 2.5 | 0.4 | 0.1 | 0.0 | 0.1 | 1.4 | 0.1 | 0.7 | 0.3 | 1.1 | 75.3 | 0.8 | 0.0 | 0.3 | 0.1 | 0.3 | 0.7 | 2.5 | 0.5 | 0.1 | 74.7 ✓ | 1.350 | 0.100 ↓ | 0.000 ↓ | 0.850 ↑ | 0.400 | 0.3 | 0.1 | 0.5 | 0.1 | 0.0 | 1.6 | 0.1 | 0.9 | 1.4 | 0.3 | 0.6 | 0.3 | 1.2 | 0.2 | 0.3 | 3.1 | 0.3 | 2.9 | 0.6 | 48.3 | 391.3 | 1.6 | 0.2 | 0.1 | 0.0 | 30% (5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.30 | 65 | 10 | 1.1 | 9.9 | 9.9 | — | 3.05 | 2.50 | 8 | 0 | 4 | 12 | 36 | 40 | 47 | 32 | 21 | 26 | 5.4 | 0.35 | 32.8 | -0.8 | 0.4 |

_Tries 2.5 and last tackles 8.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/4 | 0.0% | — | 9.6 (4) | — | 2/4 |
| baseline | 20m | 0/1 | 0.0% | — | 21.3 (1) | — | 1/1 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 88 | 7 | 7/20 (35.0%) | 5 | 0 | 1 | 1 | 0 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## grind v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.1 ↓ | 5.6 ↓ | 15.0 | 0.1 | 2.8 ↓ | 4.4 ↓ | 5.3 ↓ | 3.2 ↓ | 0.3 | 17.3 | 7.4 | 0.5 | 0.7 | 49.0 | 5.0 | 2.2 | 0.3 | 0.1 | 0.0 | 0.1 | 2.0 | 0.1 | 0.5 | 0.4 | 0.9 | 66.4 | 0.8 | 0.1 | 0.6 | 0.1 | 0.3 | 0.7 | 0.7 | 0.4 | 0.1 | 74.4 ✓ | 1.150 | 0.180 ↓ | 0.030 ↓ | 0.480 ↑ | 0.460 | 0.4 | 0.1 | 0.6 | 0.2 | 0.0 | 1.6 | 0.2 | 1.0 | 1.3 | 0.5 | 0.7 | 0.4 | 0.9 | 0.3 | 0.2 | 2.8 | 0.3 | 2.9 | 0.3 | 50.2 | 397.4 | 1.6 | 0.4 | 0.1 | 0.0 | 42% (13% drawn) | 43.0% (10.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.40 | 57 | 14 | 1.6 | 7.4 | 7.4 | — | 3.04 | 2.55 | 17 | 0 | 3 | 9 | 37 | 35 | 54 | 27 | 19 | 25 | 5.3 | 0.51 | 32.0 | 5.5 | 1.2 |

_Tries 3.2 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/20 | 5.0% | 10.4 (1) | 8.2 (19) | 0/1 | 8/19 |
| baseline | 20m | 10/28 | 35.7% | 16.3 (10) | 18.0 (18) | 1/10 | 8/18 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 436 | 37 | 32/100 (32.0%) | 22 | 0 | 3 | 4 | 4 | 0 | 1 | 3 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## expansive v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.7 ↓ | 6.2 ↓ | 15.3 | 0.1 | 3.3 ↓ | 4.4 ↓ | 5.0 ↓ | 3.2 ↓ | 0.2 | 17.0 | 6.9 | 0.5 | 0.5 | 41.0 | 5.0 | 2.2 | 0.3 | 0.2 | 0.0 | 0.1 | 1.8 | 0.1 | 0.5 | 0.3 | 0.7 | 63.9 | 0.7 | 0.0 | 0.6 | 0.1 | 0.3 | 0.7 | 0.3 | 0.5 | 0.1 | 74.1 ✓ | 0.750 | 0.130 ↓ | 0.040 ↓ | 0.290 ↑ | 0.290 | 0.4 | 0.1 | 0.5 | 0.1 | 0.1 | 1.4 | 0.1 | 0.9 | 1.3 | 0.4 | 0.9 | 0.4 | 0.6 | 0.3 | 0.1 | 2.7 | 0.4 | 2.6 | 0.5 | 50.5 | 395.0 | 1.6 | 0.3 | 0.1 | 0.0 | 54% (5% drawn) | 51.5% (5.5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.41 | 62 | 12 | 1.4 | 7.7 | 7.7 | — | 3.39 | 2.76 | 15 | 0 | 3 | 8 | 29 | 45 | 51 | 24 | 25 | 23 | 5.5 | 0.54 | 32.8 | 4.3 | 1.4 |

_Tries 3.2 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/22 | 9.1% | 16.7 (2) | 6.2 (20) | 1/2 | 2/20 |
| baseline | 20m | 9/25 | 36.0% | 10.3 (9) | 11.1 (16) | 0/9 | 5/16 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 421 | 41 | 34/100 (34.0%) | 25 | 0 | 4 | 3 | 3 | 2 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## kick-chase v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.5 ↓ | 5.9 ↓ | 14.2 | 0.1 | 2.3 ↓ | 4.3 ↓ | 5.7 ↓ | 3.0 ↓ | 0.2 | 16.1 | 6.6 | 0.4 | 0.5 | 36.0 | 4.5 | 1.9 | 0.5 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.3 | 0.3 | 1.0 | 78.2 | 0.8 | 0.0 | 0.6 | 0.0 | 0.4 | 0.8 | 2.1 | 0.4 | 0.1 | 74.7 ✓ | 1.320 | 0.160 ↓ | 0.050 ✓ | 0.670 ↑ | 0.440 | 0.2 | 0.1 | 0.5 | 0.2 | 0.0 | 1.5 | 0.3 | 1.1 | 1.2 | 0.8 | 0.6 | 0.4 | 1.0 | 0.2 | 0.2 | 2.7 | 0.4 | 2.7 | 0.4 | 49.9 | 393.0 | 1.7 | 0.4 | 0.1 | 0.1 | 38% (5% drawn) | 40.0% (7.5% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.33 | 56 | 17 | 1.2 | 8.0 | 8.0 | — | 3.42 | 2.50 | 16 | 0 | 4 | 9 | 33 | 38 | 61 | 22 | 16 | 24 | 5.3 | 0.69 | 32.5 | 3.2 | 3.0 |

_Tries 3.0 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/23 | 0.0% | — | 8.7 (23) | — | 5/23 |
| baseline | 20m | 4/14 | 28.6% | 10.4 (4) | 12.5 (10) | 0/4 | 4/10 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 390 | 24 | 22/100 (22.0%) | 16 | 2 | 1 | 2 | 2 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## all-out v balanced

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.0 ↓ | 6.4 ↓ | 16.5 | 0.1 | 4.2 ↓ | 4.5 ↓ | 4.9 ↓ | 3.1 ↓ | 0.3 | 16.4 | 6.1 | 0.4 | 0.6 | 45.0 | 4.4 | 2.1 | 0.4 | 0.2 | 0.0 | 0.1 | 1.8 | 0.1 | 0.4 | 0.3 | 0.8 | 56.9 | 0.7 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 0.4 | 0.1 | 72.4 ✓ | 0.960 | 0.180 ↓ | 0.050 ✓ | 0.310 ↑ | 0.420 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.2 | 0.1 | 0.8 | 0.9 | 0.5 | 0.6 | 0.3 | 0.7 | 0.4 | 0.2 | 2.7 | 0.5 | 2.8 | 0.4 | 50.5 | 391.8 | 1.7 | 0.5 | 0.2 | 0.0 | 48% (6% drawn) | 51.0% (8.0% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.37 | 56 | 14 | 1.2 | 7.9 | 7.9 | — | 3.64 | 2.80 | 15 | 0 | 12 | 7 | 31 | 35 | 48 | 26 | 26 | 23 | 5.3 | 0.62 | 32.6 | 6.2 | 3.5 |

_Tries 3.1 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/23 | 4.3% | 9.7 (1) | 5.9 (22) | 0/1 | 1/22 |
| baseline | 20m | 9/27 | 33.3% | 9.8 (9) | 12.9 (18) | 0/9 | 6/18 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 392 | 33 | 29/100 (29.0%) | 17 | 1 | 3 | 4 | 5 | 1 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## rush v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.8 ↓ | 5.4 ↓ | 19.9 | 0.1 | 3.0 ↓ | 4.6 ↓ | 5.5 ↓ | 3.2 ↓ | 0.3 | 17.2 | 8.3 | 0.7 | 0.5 | 40.0 | 4.7 | 2.0 | 0.4 | 0.2 | 0.0 | 0.1 | 1.9 | 0.1 | 0.7 | 0.5 | 0.9 | 69.3 | 1.0 | 0.0 | 0.7 | 0.1 | 0.4 | 0.9 | 1.0 | 0.4 | 0.1 | 74.3 ✓ | 1.150 | 0.180 ↓ | 0.040 ↓ | 0.450 ↑ | 0.480 | 0.5 | 0.0 | 0.5 | 0.1 | 0.0 | 1.4 | 0.3 | 0.9 | 1.4 | 0.3 | 0.7 | 0.3 | 0.8 | 0.3 | 0.2 | 3.0 | 0.4 | 2.9 | 0.5 | 50.4 | 400.0 | 1.7 | 0.4 | 0.1 | 0.0 | 49% (9% drawn) | 47.5% (6.5% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.44 | 68 | 16 | 1.5 | 7.3 | 7.3 | — | 2.84 | 2.58 | 13 | 0 | 4 | 10 | 32 | 40 | 54 | 21 | 24 | 24 | 5.4 | 0.65 | 32.4 | 4.0 | 0.7 |

_Tries 3.2 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/27 | 3.7% | 8.7 (1) | 5.3 (26) | 0/1 | 3/26 |
| baseline | 20m | 5/23 | 21.7% | 13.3 (5) | 8.7 (18) | 0/5 | 4/18 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 469 | 48 | 39/100 (39.0%) | 26 | 1 | 3 | 3 | 7 | 2 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## compressed v slide

_100 matches in this row (the plan's other rows use 20)._

_Side win is the tracked side over 200 matches, both ways round. The other columns are the matchup as written (100)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.0 ↓ | 5.8 ↓ | 15.2 | 0.2 | 2.9 ↓ | 4.2 ↓ | 5.2 ↓ | 3.1 ↓ | 0.2 | 16.7 | 6.5 | 0.4 | 0.6 | 42.0 | 4.9 | 2.1 | 0.3 | 0.1 | 0.0 | 0.1 | 1.9 | 0.1 | 0.5 | 0.3 | 0.8 | 67.4 | 0.7 | 0.0 | 0.6 | 0.0 | 0.2 | 0.5 | 1.0 | 0.3 | 0.1 | 74.8 ✓ | 0.970 | 0.170 ↓ | 0.080 ✓ | 0.340 ↑ | 0.380 | 0.4 | 0.1 | 0.6 | 0.1 | 0.0 | 1.4 | 0.1 | 0.9 | 1.3 | 0.6 | 0.6 | 0.5 | 0.7 | 0.4 | 0.1 | 2.7 | 0.4 | 2.6 | 0.4 | 50.0 | 394.0 | 1.7 | 0.3 | 0.1 | 0.0 | 43% (11% drawn) | 44.5% (9.5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 65 | 13 | 1.4 | 8.0 | 8.0 | — | 3.08 | 2.75 | 16 | 0 | 4 | 7 | 37 | 35 | 53 | 27 | 20 | 24 | 5.3 | 0.68 | 32.5 | 3.9 | 1.2 |

_Tries 3.2 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/25 | 4.0% | 9.0 (1) | 8.0 (24) | 0/1 | 5/24 |
| baseline | 20m | 18/27 | 66.7% | 12.0 (18) | 7.0 (9) | 2/18 | 3/9 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 420 | 42 | 36/100 (36.0%) | 26 | 1 | 5 | 7 | 3 | 0 | 0 | 0 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## 70 v 50

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.8 ↓ | 6.0 ↓ | 15.6 | 0.5 | 3.5 ↓ | 4.7 ↓ | 5.7 ↓ | 3.5 ↓ | 0.2 | 18.6 | 5.8 | 0.4 | 0.7 | 55.0 | 5.5 | 2.4 | 0.6 | 0.1 | 0.0 | 0.1 | 2.0 | 0.1 | 0.8 | 0.6 | 1.0 | 69.5 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.9 | -0.4 | 0.5 | 0.1 | 74.3 ✓ | 1.200 | 0.250 ✓ | 0.000 ↓ | 0.200 ↑ | 0.750 | 0.3 | 0.0 | 0.6 | 0.1 | 0.1 | 1.9 | 0.3 | 1.3 | 1.4 | 0.7 | 0.5 | 0.5 | 0.9 | 0.1 | 0.2 | 3.1 | 0.3 | 3.0 | 0.3 | 52.9 | 405.3 | 1.9 | 0.6 | 0.3 | 0.1 | 55% (20% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.20 | 50 | 10 | 0.5 | 8.1 | 8.1 | — | 3.30 | 2.70 | 18 | 0 | 4 | 10 | 25 | 42 | 64 | 20 | 16 | 24 | 5.5 | 0.60 | 32.5 | 13.7 | 2.8 |

_Tries 3.5 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/3 | 0.0% | — | 9.7 (3) | — | 1/3 |
| baseline | 20m | 5/11 | 45.5% | 7.3 (5) | 11.0 (6) | 0/5 | 2/6 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 91 | 6 | 5/20 (25.0%) | 4 | 0 | 1 | 0 | 0 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## fliers v stayers

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.9 ↓ | 10.0 ✓ | 17.4 | 0.1 | 2.3 ↓ | 4.5 ↓ | 5.3 ↓ | 5.5 ✓ | 0.6 | 30.1 | 6.2 | 0.8 | 0.6 | 50.0 | 4.9 | 2.0 | 0.6 | 0.3 | 0.0 | 0.1 | 3.6 | 0.1 | 0.6 | 0.5 | 0.6 | 50.6 | 1.3 | 0.0 | 0.6 | 0.1 | 0.6 | 1.1 | 2.5 | 0.3 | 0.1 | 75.4 ✓ | 1.000 | 0.400 ↑ | 0.000 ↓ | 0.250 ↑ | 0.350 | 0.5 | 0.1 | 0.7 | 0.1 | 0.0 | 1.6 | 0.1 | 1.0 | 0.9 | 0.6 | 0.7 | 0.3 | 0.7 | 0.6 | 0.3 | 3.1 | 0.1 | 2.7 | 0.6 | 54.3 | 428.6 | 1.8 | 0.8 | 0.4 | 0.1 | 60% | 0.68 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 30 | 10 | 2.6 | 7.9 | 7.9 | — | 5.45 | 4.55 | 14 | 0 | 4 | 20 | 32 | 30 | 62 | 21 | 17 | 23 | 5.3 | 0.80 | 32.0 | 3.7 | 9.3 |

_Tries 5.4 and last tackles 5.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/9 | 22.2% | 9.4 (2) | 6.9 (7) | 0/2 | 1/7 |
| baseline | 20m | 3/5 | 60.0% | 21.8 (3) | 31.5 (2) | 1/3 | 2/2 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 93 | 10 | 8/20 (40.0%) | 4 | 0 | 2 | 1 | 2 | 0 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

## last 6 min on late legs

_6-minute stretch, counts scaled to 5._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.7 ↓ | 5.6 ↓ | 16.0 | 1.7 | 2.3 ↓ | 4.0 ↓ | 5.4 ↓ | 3.5 ↓ | 0.5 | 18.5 | 6.5 | 0.4 | 0.7 | 60.0 | 4.4 | 2.1 | 0.3 | 0.1 | 0.0 | 14.6 | 2.0 | 0.1 | 0.6 | 0.5 | 1.0 | 69.3 | 0.8 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | -0.2 | 0.4 | 0.1 | 74.0 ✓ | 1.208 | 0.250 ✓ | 0.042 ↓ | 0.417 ↑ | 0.500 | 0.5 | 0.1 | 0.6 | 0.0 | 0.0 | 1.2 | 0.3 | 0.9 | 1.1 | 0.5 | 0.9 | 0.5 | 0.9 | 0.4 | 0.1 | 2.6 | 0.5 | 2.7 | 0.3 | 48.1 | 419.5 | 1.8 | 0.3 | 0.0 | 0.0 | 20% (15% drawn) | 0.68 | 72%/72% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.21 | 55 | 0 | 0.6 | 10.0 | 8.5 | 20.3 | 3.25 | 3.50 | 17 | 0 | 10 | 11 | 29 | 35 | 54 | 30 | 16 | 25 | 5.7 | 0.63 | 31.7 | 3.3 | 0.3 |

_Tries 3.5 and last tackles 7.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/5 | 20.0% | 4.5 (1) | 3.5 (4) | 0/1 | 0/4 |
| baseline | 20m | 1/10 | 10.0% | 11.7 (1) | 7.9 (9) | 0/1 | 1/9 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 111 | 11 | 8/20 (40.0%) | 7 | 0 | 1 | 1 | 0 | 1 | 0 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

_13 cells in 1646 s._
