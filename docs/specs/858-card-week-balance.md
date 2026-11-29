# Card week: Slice 1a balance run

**D15 verdict: Card week makes the free-card AU Local League career easier overall, with less job security.** Clubs won 1.26 more League matches per season and took 46.7% of premierships, up from 35.0%. Mean board patience fell from 3.92 to 3.05, and 13 of 240 Card-week managers were sacked at season close (5.4%), compared with 0 of 240 controls.

## Run

Run on 29 November 2026 (AEST) at `40fe0f9fc63dc5270ac67b435317060f4d2184a9` with Node 24.19.0. That `origin/main` commit includes recovery cards (#856, PR #896), staff supply (#862, PR #897) and League personas (#857, PR #898). Its save format is v43.

The matrix pairs 20 seeds for each of min-maxer, casual-weekly, newcomer and careless on Easy, Normal and Hard in AU Local League. That's 240 careers per arm, 480 total. Seed index `i = 1…20` gives `i × 7919` (7,919 to 158,380) in both arms. All 480 careers played 14 regular rounds and ran all 25 calendar intervals through finals and season close. Both commands exited 0 with zero persona problems.

```bash
npm run soak -- --personas all --career-mode league --pack au --difficulties easy,normal,hard --seasons 1 --seeds 20 --jobs 4 --json work/858-league-off.json --report work/858-league-off.md
npm run soak -- --personas all --card-week --pack au --difficulties easy,normal,hard --seasons 1 --seeds 20 --jobs 4 --json work/858-league-on.json --report work/858-league-on.md
```

Both arms can attend Skills Camp. The personas skip Open Cup and the individual challenges, so this run covers a calendar with those optional events off. Player cards are free in this Slice 1a baseline for #870. The two raw JSON files total 4.96 MB of fixture-level data. The recorded SHA and commands reproduce them. [#857 League baseline](ai-persona-playtesters.md#normal-league-and-card-week-857)

## Results

Values are career means ± sample standard deviation unless shown as a count or rate. League wins are from the 14 regular rounds. Final ladder place is the regular-season ladder (1 is best). Premierships come from the finals. Patience and cash use the season-close snapshot, including the 13 sacked endpoints. Injuries count club-player match injuries, including trials. Hurt player-weeks count injured squad members after weekly treatment. The tired-starter denominator is every observed League starter at actual kick-off after passive recovery, including finals and excluding trials and forfeits. Level III counts distinct card IDs per career, including cards in hand. Round 7 is halfway through the regular season, so the early count uses raw transitions with `regularRoundsPlayed ≤ 7`. Cash is in thousands of dollars.

Intervals are descriptive 95% paired t intervals for on minus off. Each of the 20 seed observations averages its paired differences across the cells in the row, accounting for reuse of the same seed across personas and difficulties. Cell intervals use one pair per seed.

| Measure | Card week off | Card week on | On − off (95% CI) |
| --- | --- | --- | --- |
| League wins | 6.59 ± 2.81 | 7.85 ± 2.72 | +1.26 [+0.87, +1.64] |
| Final ladder place | 3.48 ± 2.66 | 2.45 ± 2.08 | -1.02 [-1.43, -0.61] |
| Premierships | 84/240 (35.0%) | 112/240 (46.7%) | +11.67 [+4.14, +19.20] pp |
| Strikes | 0.00 ± 0.00 | 0.25 ± 0.50 | +0.25 [+0.14, +0.36] |
| Board patience | 3.92 ± 0.66 | 3.05 ± 1.31 | -0.88 [-1.09, -0.66] |
| Injuries | 1.06 ± 1.05 | 1.20 ± 1.17 | +0.14 [-0.05, +0.33] |
| Hurt player-weeks | 1.05 ± 1.43 | 0.96 ± 1.31 | -0.09 [-0.28, +0.10] |
| Tired starters / all League starters | 0/32,688 (0.0%) | 0/33,327 (0.0%) | 0.00 [0.00, 0.00] pp |
| Recovery cards played | 0.00 ± 0.00 | 1.23 ± 1.13 | +1.23 [+1.07, +1.39] |
| Cards reaching level III | 0.00 ± 0.00 | 6.63 ± 1.77 | +6.63 [+6.37, +6.88] |
| Level III by round 7 | 0.00 ± 0.00 | 1.51 ± 1.15 | +1.51 [+1.30, +1.73] |
| Season-end cash ($k) | 128.13 ± 82.72 | 174.13 ± 98.25 | +46.00 [+39.65, +52.36] |
| Post-round 7 cash ($k) | 88.93 ± 52.22 | 104.54 ± 55.81 | +15.61 [+9.47, +21.76] |

## Slice 1a risks

- **Fatigue tax.** Card-week clubs averaged 0.25 strikes against 0 with Card week off. There were 54 clubs with at least one strike, and 12 of the 13 sacked managers had a strike. The Card-week arm bundles the strike rule with fatigue and cards, and ended with more wins on average. Mean injury and hurt-player-week differences were small, with paired intervals spanning zero. Season-close outcomes were 227 complete and 13 sacked with cards, and 240 complete without cards. Finals were played by 197 on and 159 off careers.
- **Recovery and fatigue.** Bots played 296 recovery cards (1.23 per season) and 0 of 33,327 Card-week League starters kicked off above 60. The highest observed kick-off fatigue was 50, including for careless, which recorded zero voluntary fatigue rests. The comparison combines recovery cards, passive recovery, the schedule and lineup behaviour, so it cannot isolate which kept fatigue below the threshold.
- **Power creep shows up in early upgrades.** Card-week clubs won 112 of 240 premierships (46.7%). The highest cell was min-maxer on Normal at 15 of 20 (75%). By round 7, 188 of 240 careers (78.3%) had at least one level III card. That was 363 of 1,591 level III transitions, including six in calendar week 1 before round 1 and 86 in week 15 just after round 7. Card-week careers averaged 6.63 distinct level III cards by season close. [Spec risks and D15](card-week-specs-draft.md#risks-and-open-questions)

## Tuning proposal

| Name | Now | Suggested | Why |
| --- | --- | --- | --- |
| `CARD_WEEK.PICKS.match.keep` | 2 | Test 1 with five cards shown | Fewer keeps reduce opportunities for duplicates. Re-run the matched matrix to see whether level III arrives later and quantify the effect on wins, recovery use and board outcomes. |

[Follow-up #902](https://github.com/ch-leon/nrl-sim/issues/902)

## By persona and difficulty

Each cell contains 20 pairs. Values run from off to on. The tired-starter share was 0% in every cell, with zero spread.

| Persona / difficulty | League wins | Final ladder place | Strikes | Board patience | Premierships | Wins Δ (95% CI) |
| --- | --- | --- | --- | --- | --- | --- |
| min-maxer / easy | 8.05 ± 2.54 → 9.35 ± 2.48 | 2.10 ± 2.13 → 1.70 ± 1.45 | 0.00 ± 0.00 → 0.15 ± 0.37 | 4.85 ± 0.37 → 4.40 ± 0.99 | 7/20 (35.0%) → 12/20 (60.0%) | +1.30 [-0.35, +2.95] |
| min-maxer / normal | 6.90 ± 2.75 → 8.55 ± 2.24 | 3.10 ± 2.57 → 1.75 ± 1.45 | 0.00 ± 0.00 → 0.10 ± 0.31 | 4.75 ± 0.44 → 3.80 ± 1.15 | 10/20 (50.0%) → 15/20 (75.0%) | +1.65 [+0.22, +3.08] |
| min-maxer / hard | 5.10 ± 2.53 → 7.55 ± 2.24 | 4.40 ± 2.74 → 2.20 ± 1.91 | 0.00 ± 0.00 → 0.25 ± 0.55 | 4.50 ± 0.51 → 3.45 ± 1.28 | 6/20 (30.0%) → 8/20 (40.0%) | +2.45 [+1.07, +3.83] |
| casual-weekly / easy | 7.00 ± 2.58 → 8.55 ± 2.11 | 3.10 ± 2.05 → 2.05 ± 1.61 | 0.00 ± 0.00 → 0.20 ± 0.41 | 3.85 ± 0.37 → 3.20 ± 0.95 | 9/20 (45.0%) → 12/20 (60.0%) | +1.55 [+0.26, +2.84] |
| casual-weekly / normal | 5.80 ± 2.26 → 6.85 ± 2.70 | 4.60 ± 2.44 → 3.15 ± 2.46 | 0.00 ± 0.00 → 0.40 ± 0.68 | 3.60 ± 0.50 → 2.65 ± 1.27 | 5/20 (25.0%) → 10/20 (50.0%) | +1.05 [-0.40, +2.50] |
| casual-weekly / hard | 5.40 ± 3.03 → 6.55 ± 2.42 | 4.65 ± 2.89 → 3.35 ± 2.60 | 0.00 ± 0.00 → 0.50 ± 0.69 | 3.50 ± 0.51 → 2.15 ± 1.09 | 5/20 (25.0%) → 7/20 (35.0%) | +1.15 [+0.00, +2.30] |
| newcomer / easy | 7.40 ± 2.06 → 8.65 ± 2.58 | 2.20 ± 1.74 → 1.75 ± 1.29 | 0.00 ± 0.00 → 0.25 ± 0.44 | 3.90 ± 0.31 → 3.50 ± 0.69 | 8/20 (40.0%) → 12/20 (60.0%) | +1.25 [-0.02, +2.52] |
| newcomer / normal | 6.05 ± 2.67 → 7.85 ± 2.74 | 4.05 ± 3.02 → 2.45 ± 2.01 | 0.00 ± 0.00 → 0.10 ± 0.31 | 3.55 ± 0.51 → 3.15 ± 1.09 | 8/20 (40.0%) → 7/20 (35.0%) | +1.80 [+0.45, +3.15] |
| newcomer / hard | 5.25 ± 3.24 → 5.65 ± 2.23 | 4.75 ± 2.84 → 3.70 ± 2.47 | 0.00 ± 0.00 → 0.40 ± 0.60 | 3.50 ± 0.51 → 2.70 ± 1.30 | 4/20 (20.0%) → 3/20 (15.0%) | +0.40 [-0.79, +1.59] |
| careless / easy | 8.30 ± 2.77 → 10.05 ± 1.96 | 2.50 ± 2.33 → 1.20 ± 0.41 | 0.00 ± 0.00 → 0.15 ± 0.37 | 3.80 ± 0.52 → 2.65 ± 1.27 | 12/20 (60.0%) → 11/20 (55.0%) | +1.75 [+0.60, +2.90] |
| careless / normal | 7.75 ± 2.99 → 7.40 ± 2.93 | 2.75 ± 2.59 → 2.85 ± 2.43 | 0.00 ± 0.00 → 0.20 ± 0.41 | 3.70 ± 0.47 → 2.55 ± 1.36 | 6/20 (30.0%) → 7/20 (35.0%) | -0.35 [-1.95, +1.25] |
| careless / hard | 6.10 ± 2.15 → 7.20 ± 3.17 | 3.50 ± 2.84 → 3.30 ± 2.43 | 0.00 ± 0.00 → 0.35 ± 0.59 | 3.60 ± 0.50 → 2.40 ± 1.47 | 4/20 (20.0%) → 8/20 (40.0%) | +1.10 [-0.27, +2.47] |

| Persona / difficulty | Injuries | Hurt player-weeks | Recovery cards played | Cards reaching level III | Level III by round 7 | Tired / all starters |
| --- | --- | --- | --- | --- | --- | --- |
| min-maxer / easy | 0.85 ± 1.18 → 1.30 ± 1.08 | 0.70 ± 1.34 → 1.00 ± 1.17 | 0.00 ± 0.00 → 0.30 ± 0.57 | 0.00 ± 0.00 → 8.45 ± 0.89 | 0.00 ± 0.00 → 2.70 ± 0.73 | 0/2,763 (0.0%) → 0/2,808 (0.0%) |
| min-maxer / normal | 1.40 ± 1.14 → 0.85 ± 1.35 | 1.75 ± 1.97 → 0.35 ± 0.75 | 0.00 ± 0.00 → 0.25 ± 0.44 | 0.00 ± 0.00 → 8.70 ± 0.80 | 0.00 ± 0.00 → 2.85 ± 0.75 | 0/2,745 (0.0%) → 0/2,817 (0.0%) |
| min-maxer / hard | 1.45 ± 1.15 → 1.85 ± 1.46 | 1.50 ± 1.88 → 1.50 ± 1.61 | 0.00 ± 0.00 → 0.40 ± 0.68 | 0.00 ± 0.00 → 8.65 ± 1.09 | 0.00 ± 0.00 → 2.90 ± 0.79 | 0/2,682 (0.0%) → 0/2,781 (0.0%) |
| casual-weekly / easy | 0.65 ± 0.99 → 1.55 ± 1.54 | 0.60 ± 1.05 → 1.55 ± 1.73 | 0.00 ± 0.00 → 1.70 ± 1.13 | 0.00 ± 0.00 → 6.30 ± 1.30 | 0.00 ± 0.00 → 0.80 ± 0.70 | 0/2,754 (0.0%) → 0/2,808 (0.0%) |
| casual-weekly / normal | 1.30 ± 1.03 → 1.00 ± 1.03 | 1.25 ± 1.52 → 0.45 ± 0.89 | 0.00 ± 0.00 → 1.70 ± 1.26 | 0.00 ± 0.00 → 5.65 ± 1.35 | 0.00 ± 0.00 → 0.90 ± 0.85 | 0/2,664 (0.0%) → 0/2,763 (0.0%) |
| casual-weekly / hard | 1.20 ± 0.89 → 1.45 ± 0.94 | 1.40 ± 1.27 → 1.60 ± 1.85 | 0.00 ± 0.00 → 1.20 ± 0.89 | 0.00 ± 0.00 → 5.45 ± 1.54 | 0.00 ± 0.00 → 1.10 ± 0.97 | 0/2,673 (0.0%) → 0/2,727 (0.0%) |
| newcomer / easy | 1.35 ± 1.23 → 0.85 ± 0.99 | 1.30 ± 1.38 → 0.60 ± 0.82 | 0.00 ± 0.00 → 1.75 ± 0.97 | 0.00 ± 0.00 → 5.90 ± 1.29 | 0.00 ± 0.00 → 1.10 ± 1.07 | 0/2,799 (0.0%) → 0/2,835 (0.0%) |
| newcomer / normal | 0.90 ± 0.85 → 0.70 ± 0.92 | 0.85 ± 1.23 → 0.80 ± 1.20 | 0.00 ± 0.00 → 1.60 ± 1.19 | 0.00 ± 0.00 → 5.20 ± 1.58 | 0.00 ± 0.00 → 0.90 ± 0.79 | 0/2,700 (0.0%) → 0/2,763 (0.0%) |
| newcomer / hard | 0.95 ± 1.00 → 1.20 ± 1.15 | 0.90 ± 1.02 → 1.05 ± 1.00 | 0.00 ± 0.00 → 1.25 ± 1.12 | 0.00 ± 0.00 → 5.10 ± 1.12 | 0.00 ± 0.00 → 0.95 ± 0.94 | 0/2,664 (0.0%) → 0/2,691 (0.0%) |
| careless / easy | 0.75 ± 0.85 → 1.10 ± 1.02 | 0.35 ± 0.75 → 1.00 ± 1.52 | 0.00 ± 0.00 → 1.90 ± 1.17 | 0.00 ± 0.00 → 7.30 ± 1.26 | 0.00 ± 0.00 → 1.40 ± 1.05 | 0/2,799 (0.0%) → 0/2,835 (0.0%) |
| careless / normal | 0.60 ± 0.75 → 1.15 ± 1.04 | 0.50 ± 0.76 → 0.60 ± 0.94 | 0.00 ± 0.00 → 1.55 ± 1.10 | 0.00 ± 0.00 → 6.50 ± 0.95 | 0.00 ± 0.00 → 1.35 ± 1.09 | 0/2,736 (0.0%) → 0/2,763 (0.0%) |
| careless / hard | 1.30 ± 1.22 → 1.40 ± 1.10 | 1.50 ± 1.88 → 1.00 ± 1.21 | 0.00 ± 0.00 → 1.20 ± 1.01 | 0.00 ± 0.00 → 6.35 ± 1.50 | 0.00 ± 0.00 → 1.20 ± 0.62 | 0/2,709 (0.0%) → 0/2,736 (0.0%) |

| Persona / difficulty | Season-end cash ($k) | Post-round 7 cash ($k) |
| --- | --- | --- |
| min-maxer / easy | 60.14 ± 8.55 → 59.36 ± 10.17 | 59.26 ± 5.03 → 61.00 ± 7.17 |
| min-maxer / normal | 58.63 ± 7.07 → 59.78 ± 8.99 | 58.34 ± 7.01 → 59.28 ± 4.99 |
| min-maxer / hard | 56.90 ± 7.43 → 61.56 ± 9.47 | 57.74 ± 7.20 → 60.09 ± 7.60 |
| casual-weekly / easy | 224.72 ± 16.37 → 293.83 ± 26.33 | 158.24 ± 12.46 → 178.14 ± 23.95 |
| casual-weekly / normal | 186.30 ± 19.51 → 254.77 ± 26.10 | 127.06 ± 13.28 → 144.16 ± 18.67 |
| casual-weekly / hard | 171.16 ± 22.33 → 226.50 ± 32.67 | 111.90 ± 12.93 → 122.35 ± 22.41 |
| newcomer / easy | 251.42 ± 17.35 → 302.95 ± 31.14 | 166.17 ± 13.59 → 186.03 ± 25.01 |
| newcomer / normal | 208.51 ± 24.63 → 267.57 ± 26.03 | 133.52 ± 18.64 → 152.88 ± 18.09 |
| newcomer / hard | 189.78 ± 24.00 → 237.38 ± 31.62 | 118.36 ± 18.72 → 138.23 ± 26.58 |
| careless / easy | 63.95 ± 37.32 → 121.21 ± 45.87 | 33.33 ± 19.75 → 59.88 ± 32.47 |
| careless / normal | 35.11 ± 22.79 → 109.65 ± 45.16 | 19.19 ± 8.50 → 49.81 ± 20.77 |
| careless / hard | 30.91 ± 22.91 → 95.03 ± 36.77 | 24.02 ± 12.70 → 42.61 ± 25.02 |

## Match fingerprint check

Card-week-off SHA-256 fingerprints of match sheets, options and results agreed between the measured main commit and the report branch. Seed 577 also matched the repository's pinned fingerprint. Seed 911 used the same test with the alternate seed.

| Seed | SHA-256 |
| --- | --- |
| 577 | `bc92f66b85783f532e15779d3678a762d416afb72e38879f4c2098ddb3114ea8` |
| 911 | `58f76cb2bd5040efffd523612bec4f845bec560bb353740a88d0999a5f717d62` |
