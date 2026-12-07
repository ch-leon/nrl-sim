# Opening player stock v1

The opening catalogue for [#1149](https://github.com/ch-leon/nrl-sim/issues/1149)
holds 792 fixed profiles. Every row stores its identity, entry age, position, six
attributes, ceilings, injury risk and traits. The file is written once by
`scripts/build-opening-player-stock.ts`. Do not regenerate released rows. New
stock gets a new revision or an unused cohort and index. Names, stats and
potential travel with the same profile into each career.

| Cohort | Profiles |
| --- | ---: |
| Local | 215 |
| Championship | 184 |
| Premier | 181 |
| Local captain | 1 |
| Rotating standouts | 21 |
| Opening market | 108 |
| Academy opening | 78 |
| Silver City | 3 |
| Later free agent | 1 |

The proposed 540 was an opening estimate. The extra profiles give legal
alternatives around scarce positions and rating bands. The market has stock
across all nine positions from cheap depth through its usual upper tail. The
1,008 trial deals covered both Local and Academy in all three difficulties
with seeds 1–168 for each setting. All met squad size, coverage, salary-cap and
unique-ownership checks. Every one of the 431 flexible rival places had at
least two viable assignments in complete deals. The most frequently assigned
player at each place averaged 22.2% of deals. Three places exceeded 75%, with a
maximum of 84.8%.

| Opening group | First-grade strength range | Mean |
| --- | ---: | ---: |
| Local rivals | 36–50 | 43.37 |
| Championship rivals | 45–61 | 53.34 |
| Premier ordinary rivals | 55–66 | 60.42 |
| Premier Big Three | 72–77 | 74.86 |
| User's Local club, Easy / Normal / Hard | 48–50 / 45–46 / 41–44 | 48.64 / 45.44 / 42.47 |
| User's Academy club, Easy / Normal / Hard | 45–47 / 42–44 / 38–41 | 46.32 / 42.88 / 39.17 |

Merv Clatterbuck, Darryl Halfstep and Kel Paddock all sit at 61 overall.
The match mechanics comparisons use a balanced 61 in the same role. Merv
runs out of gas in more repeated sprints. Darryl spills more contested bombs.
Kel's higher Kicking improves his chance at goal while his Footy IQ and
Handling stay independent. Their low ceilings hold the trade-offs in place.
John Sampson sits in later stock at 84 overall and can't enter an opening draw.

When #1150 activates the draws, compare the same opening seeds as the [AU
baseline](2026-12-au-league-baseline.md), then follow the reference seed with
the production League Career harness. The opening tolerances are mean overall
within one point of the baseline for each difficulty, at least 75% of recruits
between 2½ and 3½ stars, zero five-stars, a low option below 40 and an upper
option above 66 across each set, and at least 95% individually affordable.
Report position coverage and the frequency of the most common best recruit.
Compare ordinary unsigned counts and overall range at subsequent entries.
