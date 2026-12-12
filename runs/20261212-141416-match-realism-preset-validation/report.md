# Balance: match realism preset validation

Do the six styles, especially Kick-chase, and the 20-rating advantage hold up on fresh seeds? Default 60 m matches. Swap each tracked matchup and retain a neutral 60 v 60 control. Compare revisions 33 and 34 without overrides.

**commit** 1d38cad8 · **branch** match-realism · **started** 2026-12-12T14:14:16.416Z

400 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## even 60 v 60

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.0 ↓ | 6.1 ↓ | 14.5 | 0.1 | 2.8 ↓ | 4.3 ↓ | 5.3 ↓ | 3.2 ↓ | 0.2 | 16.7 | 6.8 | 0.5 | 0.4 | 34.3 | 4.6 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.5 | 0.3 | 0.8 | 71.0 | 0.7 | 0.0 | 0.6 | 0.0 | 0.3 | 0.7 | 1.1 | 0.4 | 0.1 | 74.6 ✓ | 0.968 | 0.185 ↓ | 0.035 ↓ | 0.352 ↑ | 0.395 | 0.4 | 0.1 | 0.5 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 1.3 | 0.5 | 0.8 | 0.4 | 0.7 | 0.3 | 0.2 | 2.8 | 0.4 | 2.7 | 0.4 | 49.9 | 394.7 | 1.8 | 0.5 | 0.2 | 0.0 | 46% (5% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.41 | 58 | 14 | 1.3 | 7.8 | 7.8 | — | 3.45 | 2.69 | 16 | 0 | 4 | 9 | 31 | 40 | 55 | 23 | 22 | 24 | 5.4 | 0.61 | 32.7 | 4.0 | 1.8 |

_Tries 3.2 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/80 | 6.3% | 10.5 (5) | 6.8 (75) | 0/5 | 13/75 |
| baseline | 20m | 33/87 | 37.9% | 10.3 (33) | 11.7 (54) | 0/33 | 18/54 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1653 | 150 | 128/400 (32.0%) | 92 | 3 | 9 | 20 | 18 | 2 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 48.5 → 48.0 (-0.5*); baseline: touchFinds 0.2 → 0.5 (+0.3*); baseline: fortyTwenties 0.1 → 0.3 (+0.2*); baseline: penalties 0.5 → 0.7 (+0.2*); baseline: sinBins 0.1 → 0.3 (+0.2*); baseline: shortMin 0.2 → 0.7 (+0.5*); baseline: binSwing 0.2 → 1.1 (+0.9*); baseline: completion 73.0 → 74.6 (+1.6*); baseline: grubberDropouts 0.0 → 0.4 (+0.4*); baseline: grubberTurnovers 0.9 → 0.4 (-0.5*); baseline: trySavers 0.2 → 0.3 (+0.1*); baseline: coverMisses 0.3 → 0.2 (-0.1*); baseline: elapsedSeconds 389.1 → 394.7 (+5.6*)

## grind v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 50.2 ↓ | 5.9 ↓ | 15.0 | 0.1 | 2.9 ↓ | 4.0 ↓ | 5.6 ↓ | 3.3 ↓ | 0.2 | 17.4 | 7.1 | 0.5 | 0.6 | 44.8 | 5.2 | 2.4 | 0.4 | 0.2 | 0.0 | 0.1 | 1.9 | 0.1 | 0.7 | 0.4 | 0.9 | 75.4 | 0.7 | 0.0 | 0.6 | 0.1 | 0.3 | 0.7 | 1.4 | 0.4 | 0.1 | 76.7 ✓ | 1.245 | 0.292 ✓ | 0.058 ✓ | 0.422 ↑ | 0.472 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.6 | 0.5 | 0.6 | 0.4 | 1.0 | 0.3 | 0.2 | 2.6 | 0.3 | 2.5 | 0.4 | 49.9 | 396.5 | 1.6 | 0.5 | 0.2 | 0.1 | 44% (9% drawn) | 45.6% (7.8% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.42 | 60 | 14 | 1.4 | 8.1 | 8.1 | — | 3.25 | 2.69 | 17 | 0 | 4 | 6 | 33 | 40 | 56 | 25 | 19 | 25 | 5.3 | 0.52 | 32.3 | 4.8 | 2.1 |

_Tries 3.3 and last tackles 7.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/63 | 3.2% | 9.4 (2) | 7.1 (61) | 0/2 | 13/61 |
| baseline | 20m | 32/92 | 34.8% | 10.3 (32) | 10.0 (60) | 1/32 | 15/60 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1718 | 117 | 107/400 (26.8%) | 75 | 2 | 9 | 15 | 6 | 2 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 51.1 → 50.2 (-1.0*); baseline: lineBreaks 5.4 → 5.9 (+0.6*); baseline: breaks 14.2 → 15.0 (+0.8*); baseline: kicks 6.0 → 5.6 (-0.4*); baseline: tries 2.9 → 3.3 (+0.4*); baseline: points 15.4 → 17.4 (+2.0*); baseline: dummyTries 0.1 → 0.2 (+0.1*); baseline: touchFinds 0.2 → 0.7 (+0.5*); baseline: fortyTwenties 0.1 → 0.4 (+0.3*); baseline: kickMetres 86.1 → 75.4 (-10.7*); baseline: penalties 0.4 → 0.7 (+0.3*); baseline: penaltyGoals 0.0 → 0.1 (+0.1*); baseline: sinBins 0.1 → 0.3 (+0.3*); baseline: shortMin 0.1 → 0.7 (+0.6*); baseline: binSwing 0.3 → 1.4 (+1.1*); baseline: completion 75.2 → 76.7 (+1.4*); baseline: grubberDropouts 0.0 → 0.4 (+0.4*); baseline: grubberTurnovers 1.1 → 0.5 (-0.6*); baseline: trySavers 0.1 → 0.3 (+0.2*); baseline: elapsedSeconds 384.8 → 396.5 (+11.7*)

## expansive v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 5.9 ↓ | 15.0 | 0.1 | 3.4 ↓ | 4.2 ↓ | 5.2 ↓ | 3.3 ↓ | 0.2 | 17.3 | 6.7 | 0.5 | 0.6 | 43.5 | 4.8 | 2.1 | 0.4 | 0.2 | 0.0 | 0.1 | 1.8 | 0.1 | 0.5 | 0.4 | 0.7 | 64.3 | 0.8 | 0.0 | 0.6 | 0.0 | 0.4 | 0.9 | 1.7 | 0.4 | 0.1 | 74.5 ✓ | 0.950 | 0.180 ↓ | 0.045 ↓ | 0.330 ↑ | 0.395 | 0.4 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.2 | 0.5 | 0.8 | 0.4 | 0.7 | 0.3 | 0.1 | 2.7 | 0.4 | 2.7 | 0.4 | 49.7 | 398.1 | 1.7 | 0.4 | 0.2 | 0.0 | 43% (7% drawn) | 42.6% (6.4% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.33 | 59 | 14 | 1.1 | 7.9 | 7.9 | — | 3.21 | 2.68 | 14 | 0 | 5 | 7 | 34 | 40 | 52 | 25 | 23 | 24 | 5.5 | 0.56 | 32.1 | 4.1 | 1.5 |

_Tries 3.3 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/81 | 7.4% | 8.8 (6) | 7.3 (75) | 0/6 | 12/75 |
| baseline | 20m | 30/90 | 33.3% | 13.1 (30) | 11.3 (60) | 1/30 | 22/60 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1759 | 141 | 123/400 (30.8%) | 79 | 2 | 18 | 20 | 10 | 4 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 49.8 → 49.0 (-0.8*); baseline: lineBreaks 5.5 → 5.9 (+0.3*); baseline: breaks 13.9 → 15.0 (+1.1*); baseline: lateBusts 0.2 → 0.1 (-0.1*); baseline: tries 2.9 → 3.3 (+0.4*); baseline: points 15.3 → 17.3 (+2.0*); baseline: runDowns 0.4 → 0.5 (+0.1*); baseline: goals 1.6 → 1.8 (+0.2*); baseline: touchFinds 0.2 → 0.5 (+0.3*); baseline: fortyTwenties 0.1 → 0.4 (+0.3*); baseline: kickMetres 71.6 → 64.3 (-7.3*); baseline: penalties 0.4 → 0.8 (+0.4*); baseline: sinBins 0.1 → 0.4 (+0.3*); baseline: shortMin 0.2 → 0.9 (+0.7*); baseline: binSwing 0.3 → 1.7 (+1.3*); baseline: grubberDropouts 0.0 → 0.3 (+0.3*); baseline: grubberTurnovers 0.7 → 0.4 (-0.3*); baseline: trySavers 0.2 → 0.3 (+0.1*); baseline: coverMisses 0.2 → 0.1 (-0.1*); baseline: scrumSteals 0.5 → 0.4 (-0.1*); baseline: elapsedSeconds 386.8 → 398.1 (+11.3*)

## kick-chase v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.7 ↓ | 5.8 ↓ | 14.6 | 0.1 | 2.3 ↓ | 4.4 ↓ | 5.7 ↓ | 3.0 ↓ | 0.2 | 15.8 | 6.4 | 0.5 | 0.5 | 36.0 | 4.6 | 2.0 | 0.3 | 0.1 | 0.0 | 0.1 | 1.7 | 0.1 | 0.4 | 0.2 | 1.0 | 79.7 | 0.7 | 0.0 | 0.5 | 0.0 | 0.3 | 0.6 | 1.2 | 0.4 | 0.1 | 74.8 ✓ | 1.280 | 0.158 ↓ | 0.045 ↓ | 0.557 ↑ | 0.520 | 0.3 | 0.1 | 0.5 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.3 | 0.7 | 0.6 | 0.3 | 0.9 | 0.3 | 0.1 | 2.8 | 0.5 | 2.9 | 0.4 | 49.6 | 391.9 | 1.7 | 0.5 | 0.2 | 0.0 | 46% (9% drawn) | 44.4% (8.8% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.37 | 65 | 14 | 1.3 | 8.0 | 8.0 | — | 3.25 | 2.55 | 13 | 0 | 3 | 8 | 35 | 40 | 59 | 24 | 17 | 24 | 5.3 | 0.80 | 32.5 | 5.3 | 2.2 |

_Tries 3.0 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/74 | 8.1% | 10.7 (6) | 7.9 (68) | 0/6 | 16/68 |
| baseline | 20m | 31/78 | 39.7% | 12.1 (31) | 12.9 (47) | 1/31 | 18/47 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1636 | 127 | 116/400 (29.0%) | 75 | 2 | 19 | 12 | 7 | 3 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 48.5 → 47.7 (-0.8*); baseline: breaks 14.0 → 14.6 (+0.6*); baseline: touchFinds 0.1 → 0.4 (+0.3*); baseline: fortyTwenties 0.1 → 0.2 (+0.2*); baseline: penalties 0.4 → 0.7 (+0.3*); baseline: sinBins 0.1 → 0.3 (+0.2*); baseline: shortMin 0.2 → 0.6 (+0.5*); baseline: binSwing 0.4 → 1.2 (+0.8*); baseline: completion 73.1 → 74.8 (+1.7*); baseline: grubberDropouts 0.0 → 0.6 (+0.6*); baseline: grubberTurnovers 1.1 → 0.5 (-0.6*); baseline: trySavers 0.1 → 0.3 (+0.1*); baseline: coverMisses 0.2 → 0.1 (-0.1*); baseline: elapsedSeconds 384.4 → 391.9 (+7.4*)

## all-out v balanced

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.2 ↓ | 6.6 ↓ | 15.8 | 0.1 | 3.8 ↓ | 4.4 ↓ | 4.7 ↓ | 3.4 ↓ | 0.3 | 17.7 | 6.7 | 0.5 | 0.6 | 47.8 | 4.7 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 1.9 | 0.1 | 0.5 | 0.3 | 0.7 | 58.4 | 0.7 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 1.0 | 0.4 | 0.1 | 73.1 ✓ | 0.850 | 0.150 ↓ | 0.033 ↓ | 0.325 ↑ | 0.343 | 0.4 | 0.1 | 0.6 | 0.1 | 0.1 | 1.4 | 0.1 | 0.8 | 1.1 | 0.4 | 0.7 | 0.4 | 0.6 | 0.4 | 0.2 | 2.9 | 0.4 | 2.9 | 0.4 | 49.9 | 397.9 | 1.7 | 0.5 | 0.2 | 0.1 | 46% (7% drawn) | 46.9% (7.1% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.49 | 63 | 18 | 1.6 | 7.9 | 7.9 | — | 3.61 | 3.02 | 13 | 0 | 11 | 8 | 32 | 35 | 49 | 25 | 27 | 24 | 5.4 | 0.47 | 32.4 | 4.1 | 3.4 |

_Tries 3.4 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/89 | 9.0% | 13.8 (8) | 7.5 (81) | 1/8 | 20/81 |
| baseline | 20m | 32/68 | 47.1% | 11.4 (32) | 10.5 (36) | 2/32 | 12/36 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1690 | 143 | 117/400 (29.3%) | 91 | 3 | 20 | 16 | 3 | 2 | 2 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 47.7 → 47.2 (-0.5*); baseline: lineBreaks 6.2 → 6.6 (+0.4*); baseline: kicks 5.0 → 4.7 (-0.3*); baseline: tries 3.0 → 3.4 (+0.3*); baseline: points 16.0 → 17.7 (+1.7*); baseline: goals 1.7 → 1.9 (+0.2*); baseline: fieldGoals 0.1 → 0.1 (-0.1*); baseline: touchFinds 0.1 → 0.5 (+0.3*); baseline: fortyTwenties 0.1 → 0.3 (+0.3*); baseline: kickMetres 65.3 → 58.4 (-6.9*); baseline: penalties 0.5 → 0.7 (+0.3*); baseline: sinBins 0.1 → 0.3 (+0.2*); baseline: shortMin 0.2 → 0.7 (+0.5*); baseline: binSwing 0.3 → 1.0 (+0.8*); baseline: grubberDropouts 0.0 → 0.3 (+0.3*); baseline: grubberTurnovers 0.7 → 0.3 (-0.4*); baseline: trySavers 0.2 → 0.4 (+0.2*); baseline: coverMisses 0.3 → 0.2 (-0.1*); baseline: elapsedSeconds 389.9 → 397.9 (+8.1*)

## rush v slide

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.2 ↓ | 5.6 ↓ | 20.2 | 0.1 | 3.0 ↓ | 4.4 ↓ | 5.3 ↓ | 3.3 ↓ | 0.3 | 17.5 | 8.6 | 0.6 | 0.6 | 45.3 | 4.7 | 2.1 | 0.3 | 0.2 | 0.0 | 0.1 | 2.0 | 0.1 | 0.6 | 0.4 | 0.9 | 66.7 | 1.0 | 0.0 | 0.5 | 0.0 | 0.4 | 0.8 | 1.6 | 0.4 | 0.1 | 74.4 ✓ | 0.958 | 0.177 ↓ | 0.022 ↓ | 0.383 ↑ | 0.375 | 0.4 | 0.1 | 0.6 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 1.3 | 0.5 | 0.7 | 0.4 | 0.7 | 0.3 | 0.1 | 2.9 | 0.3 | 2.8 | 0.4 | 49.9 | 400.5 | 1.7 | 0.4 | 0.1 | 0.0 | 47% (8% drawn) | 49.6% (7.9% drawn) | 0.68 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.37 | 62 | 16 | 1.4 | 7.8 | 7.8 | — | 3.11 | 2.46 | 16 | 0 | 4 | 10 | 30 | 39 | 56 | 25 | 19 | 24 | 5.3 | 0.61 | 32.4 | 5.2 | 1.5 |

_Tries 3.3 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/130 | 7.7% | 10.3 (10) | 6.7 (120) | 0/10 | 22/120 |
| baseline | 20m | 44/116 | 37.9% | 12.4 (44) | 8.9 (72) | 2/44 | 14/72 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1830 | 161 | 136/400 (34.0%) | 96 | 3 | 16 | 20 | 12 | 3 | 1 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 48.8 → 48.2 (-0.6*); baseline: lineBreaks 5.2 → 5.6 (+0.4*); baseline: tries 3.0 → 3.3 (+0.2*); baseline: points 16.2 → 17.5 (+1.4*); baseline: goals 1.8 → 2.0 (+0.2*); baseline: touchFinds 0.2 → 0.6 (+0.4*); baseline: fortyTwenties 0.1 → 0.4 (+0.3*); baseline: kickMetres 77.4 → 66.7 (-10.6*); baseline: penalties 0.7 → 1.0 (+0.3*); baseline: sinBins 0.1 → 0.4 (+0.3*); baseline: shortMin 0.2 → 0.8 (+0.6*); baseline: binSwing 0.4 → 1.6 (+1.2*); baseline: grubberDropouts 0.0 → 0.4 (+0.4*); baseline: grubberTurnovers 0.8 → 0.4 (-0.5*); baseline: trySavers 0.1 → 0.3 (+0.2*); baseline: coverMisses 0.2 → 0.1 (-0.1*); baseline: elapsedSeconds 391.1 → 400.5 (+9.4*)

## compressed v slide

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.7 ↓ | 6.0 ↓ | 15.1 | 0.1 | 2.9 ↓ | 4.5 ↓ | 5.6 ↓ | 3.2 ↓ | 0.2 | 16.7 | 6.7 | 0.6 | 0.5 | 42.0 | 4.9 | 2.3 | 0.4 | 0.1 | 0.0 | 0.1 | 1.8 | 0.1 | 0.5 | 0.3 | 0.8 | 70.6 | 0.7 | 0.0 | 0.6 | 0.0 | 0.3 | 0.7 | 1.2 | 0.4 | 0.1 | 74.5 ✓ | 1.123 | 0.198 ↓ | 0.055 ✓ | 0.393 ↑ | 0.477 | 0.4 | 0.1 | 0.6 | 0.1 | 0.1 | 1.7 | 0.2 | 1.0 | 1.2 | 0.5 | 0.8 | 0.5 | 0.8 | 0.3 | 0.1 | 2.9 | 0.4 | 2.9 | 0.5 | 49.9 | 395.4 | 1.7 | 0.4 | 0.1 | 0.0 | 46% (8% drawn) | 45.9% (7.4% drawn) | 0.69 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.37 | 58 | 13 | 1.3 | 8.0 | 8.0 | — | 3.23 | 2.79 | 16 | 0 | 4 | 8 | 32 | 41 | 57 | 24 | 20 | 24 | 5.3 | 0.66 | 32.2 | 5.6 | 2.1 |

_Tries 3.2 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/99 | 6.1% | 10.9 (6) | 7.0 (93) | 0/6 | 19/93 |
| baseline | 20m | 37/96 | 38.5% | 11.0 (37) | 10.8 (59) | 1/37 | 18/59 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1713 | 146 | 124/400 (31.0%) | 79 | 3 | 25 | 18 | 9 | 1 | 0 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 48.5 → 47.7 (-0.8*); baseline: breaks 14.4 → 15.1 (+0.7*); baseline: runDowns 0.5 → 0.6 (+0.1*); baseline: dummyPasses 4.6 → 4.9 (+0.3*); baseline: dummyBites 2.1 → 2.3 (+0.2*); baseline: touchFinds 0.2 → 0.5 (+0.4*); baseline: fortyTwenties 0.1 → 0.3 (+0.2*); baseline: kickMetres 76.7 → 70.6 (-6.1*); baseline: penalties 0.4 → 0.7 (+0.3*); baseline: sinBins 0.1 → 0.3 (+0.2*); baseline: shortMin 0.2 → 0.7 (+0.6*); baseline: binSwing 0.4 → 1.2 (+0.8*); baseline: grubberDropouts 0.0 → 0.4 (+0.4*); baseline: grubberTurnovers 0.8 → 0.5 (-0.3*); baseline: trySavers 0.1 → 0.3 (+0.2*); baseline: coverMisses 0.2 → 0.1 (-0.1*); baseline: scrumsForwardPass 0.3 → 0.4 (+0.1*); baseline: elapsedSeconds 387.7 → 395.4 (+7.7*)

## 70 v 50

_Side win is the tracked side over 800 matches, both ways round. The other columns are the matchup as written (400)._

| Variant | tackles | lineBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.2 ↓ | 6.5 ↓ | 15.4 | 0.4 | 3.0 ↓ | 4.2 ↓ | 5.6 ↓ | 3.6 ↓ | 0.3 | 18.9 | 6.6 | 0.4 | 0.5 | 38.3 | 4.5 | 2.1 | 0.4 | 0.1 | 0.0 | 0.1 | 2.1 | 0.1 | 0.6 | 0.4 | 0.8 | 71.0 | 0.7 | 0.0 | 0.6 | 0.0 | 0.3 | 0.7 | 1.6 | 0.4 | 0.1 | 75.4 ✓ | 1.100 | 0.203 ✓ | 0.035 ↓ | 0.420 ↑ | 0.443 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.4 | 0.5 | 0.8 | 0.4 | 0.8 | 0.3 | 0.1 | 2.7 | 0.3 | 2.6 | 0.4 | 51.5 | 399.8 | 1.8 | 0.5 | 0.2 | 0.0 | 63% (6% drawn) | 63.5% (5.4% drawn) | 0.70 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.33 | 50 | 9 | 1.2 | 8.0 | 8.0 | — | 3.59 | 2.92 | 15 | 0 | 4 | 11 | 30 | 40 | 58 | 22 | 20 | 24 | 5.3 | 0.61 | 32.3 | 5.0 | 1.4 |

_Tries 3.6 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/84 | 8.3% | 9.0 (7) | 7.6 (77) | 0/7 | 24/77 |
| baseline | 20m | 31/78 | 39.7% | 11.1 (31) | 10.7 (47) | 2/31 | 13/47 |

| Variant | Starts inside 20 | Stands of 2+ | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1718 | 132 | 113/400 (28.2%) | 85 | 2 | 17 | 13 | 3 | 4 | 1 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. A stand is counted once, from the second straight start inside the opposition 20 to its first ending._

**Changed since the previous run:** baseline: tackles 47.8 → 47.2 (-0.6*); baseline: lineBreaks 6.0 → 6.5 (+0.5*); baseline: breaks 14.6 → 15.4 (+0.8*); baseline: tries 3.2 → 3.6 (+0.3*); baseline: points 17.1 → 18.9 (+1.7*); baseline: goals 1.9 → 2.1 (+0.2*); baseline: fieldGoals 0.1 → 0.1 (-0.1*); baseline: touchFinds 0.2 → 0.6 (+0.4*); baseline: fortyTwenties 0.1 → 0.4 (+0.3*); baseline: kickMetres 80.1 → 71.0 (-9.1*); baseline: penalties 0.4 → 0.7 (+0.3*); baseline: sinBins 0.1 → 0.3 (+0.3*); baseline: shortMin 0.1 → 0.7 (+0.6*); baseline: binSwing 0.2 → 1.6 (+1.4*); baseline: completion 73.6 → 75.4 (+1.8*); baseline: grubberDropouts 0.0 → 0.4 (+0.4*); baseline: grubberTurnovers 0.9 → 0.4 (-0.5*); baseline: trySavers 0.2 → 0.3 (+0.2*); baseline: coverMisses 0.2 → 0.1 (-0.1*); baseline: possession 52.7 → 51.5 (-1.2*); baseline: elapsedSeconds 390.9 → 399.8 (+8.8*)

_8 cells in 9185 s._
