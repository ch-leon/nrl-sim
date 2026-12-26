# Bush v Beach across three League seasons

26 December 2026 · Private AU trial · [Comparison #1935](https://github.com/ch-leon/nrl-sim/issues/1935) · [Tuning #1943](https://github.com/ch-leon/nrl-sim/issues/1943)

## What to change

- **Let a club send five if it can leave 13 fit.** Among the strongest two
  clubs with enough cover, every one of the 365 club selections used the
  fifth place. Short benches fell from 27.8% of matches to 17.2%. A sixth
  place would put two full sides within reach on just six more dates
  on the original rosters.
- **Charge 10, 15 then 20 morale for keeping the same player.** A third
  refusal left 83 of 99 players at 10 morale or less on the original terms.
  With the smaller penalties that happened on none of 98 third refusals.
  Median morale still fell from 37 to 20 across that week.
- **Try one eighth of the division's match base at every club.** Halving
  the rate reduced the managed club's average annual payment from $22,378
  to $11,000. The [follow-up](https://github.com/ch-leon/nrl-sim/issues/1943)
  checks the effect of also paying the seven rivals.
- **Keep the engine and allegiance rule.** The largest share of wins by
  one side under any of the five rule and policy combinations below was
  52.9%. The trigger for a new allegiance draw is above 60%.

A club with a strong starting nine and little cover could still send nobody.
Check that advantage in older leagues and during ordinary careers before
widening the trial. The differences in titles here are too uncertain to
make keeping one player or releasing everyone the obvious answer.

## What we compared

These are the original private rules from [the phone build](https://github.com/ch-leon/nrl-sim/pull/1936).
Four can go from one club across both teams. At least 13 must remain fit.
Keeping the same player at home costs 10, 20 and 30 morale. The managed club receives
a quarter of its division's match base per traveller. The other clubs get no fee in
this original build. We tested each change separately below. The [new terms](https://github.com/ch-leon/nrl-sim/issues/1943)
apply the travel fee to rival wallets as well.

We replayed **48 established careers** under three policies. For each seed, the same manager
played the same division with the series off, released everyone or kept the highest-rated
club player named each time. A different player could be top next week. Only refusing
the same man again in the same series increased his cost. The three seasons together
are one observation for paired comparisons.

These are 432 measured club seasons, 144 per policy. Each policy covered 432 ordinary
League games in Weeks 9, 12 and 15 and 1,584 in the other eleven rounds. We counted
wins out of all games, including draws. Titles are grand final wins. First place is a
separate ladder result. A sacking after the third season still counts. No seed or week
was discarded in the original comparison. Each policy completed 464 save round trips including setup.

We used the League QA coaches on normal difficulty. The weekly coach recruits for cover
and saves a cash reserve. The min-maxer recruits to improve, invests in facilities
and tailors tactics. To reach the three divisions with equal numbers of careers,
we used one controlled year before Local and Championship and two before Premier.
During setup the coach won each match 24–0, with no match injuries. The normal
calendar, roster management, contracts and season close still ran. All arms had
to agree on the closed career fingerprint before annual entry. Setup used quick
rival scores. We set the chosen rival option at the close before the first
measured season.

The measured seasons used the real weekly advance, club and rep games, recruiting
and end-of-year decisions. Each lasted 25 slots, with 14 regular League rounds.
We kept the same division throughout. The coaches let the selectors pick both
sides and let Play Week run the Hotplate. This tests the cost of supplying players.
Manual selection and live calls by the rep coach can change the outcome.

Each standard error below comes from the variation between paired career changes
divided by the square root of the number of complete pairs. The eight clubs and
nine rep dates on one seed are related. We treated them as part of that one career.

### What changed for the club

| Policy | Wins on rep dates | Other League wins | First | Titles | Sacked |
| --- | ---: | ---: | ---: | ---: | ---: |
| Off | 242/432 (56.0%) | 907/1584 (57.3%) | 43 | 38/144 (26.4%) | 6 |
| Release | 252/432 (58.3%) | 914/1584 (57.7%) | 46 | 40/144 (27.8%) | 4 |
| Keep | 260/432 (60.2%) | 908/1584 (57.3%) | 47 | 34/144 (23.6%) | 5 |

Release versus off changed the rep-date win rate by **+2.3 percentage points** and the
other-round rate by **+0.4**. The difference between those changes was +1.9 points
with a standard error of 4.3. The title rate moved +1.4 points with a standard error of
4.0. Twenty season results changed from no title to a title and 18 went the other way.
Keeping a star versus releasing everyone moved rep-date wins +1.9 points and titles
−4.2 points, with standard errors of 3.3 and 4.4 points. There is plenty of variation
between careers. We cannot conclude that either answer reliably wins titles.

Here are the counts by setting. Each cell gives rep-date wins / other wins / titles.
Each division had 144 / 528 / 48 chances per policy. Each rival setting and each manager
had 216 / 792 / 72. The same careers appear in each breakdown.

| Group | Off | Release | Keep |
| --- | ---: | ---: | ---: |
| Local | 83 / 333 / 18 | 95 / 320 / 15 | 100 / 322 / 13 |
| Championship | 83 / 305 / 12 | 83 / 321 / 16 | 90 / 323 / 17 |
| Premier | 76 / 269 / 8 | 74 / 273 / 9 | 70 / 263 / 4 |
| Quick rivals | 133 / 459 / 26 | 124 / 477 / 25 | 131 / 464 / 21 |
| Played-out rivals | 109 / 448 / 12 | 128 / 437 / 15 | 129 / 444 / 13 |
| Weekly manager | 108 / 408 / 11 | 117 / 407 / 14 | 134 / 407 / 14 |
| Min-maxer | 134 / 499 / 27 | 135 / 507 / 26 | 126 / 501 / 20 |

Both rival settings were represented equally. With release, quick-rival careers won
nine fewer games on rep dates than their controls. Played-out careers won 19 more.
These two groups used different seeds. We repeated the played-out group with
quick rivals to check that split on the same clubs.

### Who lost players

In the release runs, clubs sent **3.16** players on average across 3,456 club-weeks.
The managed club sent 2.19, against 3.31 from its Saturday opponent. With a star kept,
those averages were 1.41 and 3.37. Only 345 of 432 dates actually charged a refusal.

We ranked the eight clubs on each date by squad strength, the rounded best-nine
rating bounded between 30 and 90. Demand is a separate positional selection at the call without either club
limit. We counted a constraint when demand exceeded the smaller allowance. The cap
was tighter above 17 fit, the 13-fit floor was tighter below 17, and both tied at 17.
A club can hit four exactly without exceeding that allowance. These are initial
constraints, before replacement picks ripple through the other clubs. Away counts
are actual travellers. The fitness rows use projected kick-off availability at the call.

| Release group | Club-weeks | Mean demand | Mean away | Sent four | Cap tighter | Both | Floor tighter |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Ranks 1–2 | 864 | 7.88 | 3.13 | 525 | 362 | 128 | 330 |
| Ranks 3–6 | 1728 | 2.44 | 3.43 | 1037 | 207 | 50 | 185 |
| Ranks 7–8 | 864 | 0.25 | 2.65 | 228 | 0 | 0 | 0 |
| ≤13 fit | 91 | 9.80 | 0.00 | 0 | 0 | 0 | 91 |
| 14–16 fit | 1177 | 2.84 | 2.46 | 0 | 0 | 0 | 424 |
| ≥17 fit | 2188 | 3.20 | 3.66 | 1790 | 569 | 178 | 0 |

The strongest clubs attracted the most interest but the middle four supplied more
players. With at least 18 fit, the strongest two sent all four on **377 of 377**
club-weeks. The middle four sent 3.88 on average across 675 such weeks, and the
bottom two 2.81 across 285. Whether the club had cover mattered as much as its
best nine. The strongest two won 61.1% of club games on rep dates, compared with
58.4% in the off runs. Rankings can change after a policy changes the season.

To compare like dates, we also grouped the **managed** club by the squad it had in
the off run, then looked up the same seed, season and date in the release run.
Those later squads can differ. A release team with 13 fit still sent nobody.

| Off-run squad | Dates | Off wins | Release wins | Away on release | Opponent away |
| --- | ---: | ---: | ---: | ---: | ---: |
| ≤13 fit | 93 | 66 | 62 | 20 | 322 |
| 14–16 fit | 249 | 125 | 143 | 587 | 829 |
| ≥17 fit | 90 | 51 | 47 | 339 | 278 |

The deeper clubs faced the clearer squeeze. They sent more players than their opponents
and won four fewer games in 90. The middle group benefited most. No policy caused a
League walkover in any round, across 24,192 fixtures including rival games.

The managed club sent zero / one / two / three / four players on
91 / 59 / 47 / 147 / 88 release dates. All 91 zeroes had 13 fit or fewer. The other
seven clubs still supplied a match. Grouping the managed club by strength in
the off run, the top two won 186 of 323 on those dates with the series off and
194 after release. Release took 633 players from those clubs and 1,071 from their
opponents. A high rating on a thin roster can protect the coach's stars.

The keep policy had 140 / 56 / 156 / 80 / 0 dates with zero through four away.
On the 88 dates with at least 17 fit in the **release** run, keeping a player
reduced trips from 352 to 236 but wins went from 48 to 42. Those are small
subgroups. One extra starter alone cannot predict Saturday's result.

### The Hotplate

| Policy | Bush | Beach | Draws | Called off | Mean margin | Games short | Bush short | Beach short |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Release | 219 | 213 | 0 | 0 | 10.4 | 120/432 (27.8%) | 69 | 78 |
| Keep | 203 | 228 | 0 | 1 | 9.8 | 159/431 (36.9%) | 137 | 82 |

A short side had nine starters and fewer than four reserves. If both sides were short
we counted one game and two sides. Release produced 22 / 28 / 47 / 50 / 717 sides
with zero through four reserves respectively. Keep produced 24 / 41 / 43 / 111 / 643.
In the release runs Bush players averaged 62.1 and Beach 60.1 rating, averaging each
side's mean across games. The observed wins were 50.7% Bush on release and 52.9%
Beach on keep. Neither reached the 60% trigger for changing permanent allegiance.

A separate [unchanged-engine bench experiment](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261226-130034-hotplate-bench/report.md)
at `f9f6a798` used 240 seeds per fixture orientation, 1,680 matches in total. Even
60-rated sides with full benches produced 52.1% home wins and 4.2% draws. With
three, two or zero reserves versus four, the short side won 47.9% in each comparison,
pooling both orientations. Draws were 4.2%, 4.2% and 4.4%. The control allows draws.
The career matches use golden point. There is no case here for changing match physics.

### Injuries, development and cash

| Policy | Club injuries | Weeks lost | Rep injuries | Rep weeks | Own rep injuries | Own travellers | Unused | Own XP |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Off | 146 | 154 | 0 | 0 | 0 | 0 | 0 | 0 |
| Release | 146 | 143 | 45 | 84 | 4 | 946 | 46 | 52,034 |
| Keep | 145 | 145 | 39 | 74 | 1 | 608 | 30 | 35,473.5 |

Club injuries are match incidents for the managed club. Weeks lost count injured
squad members at the weekly injury check. Rep injuries count all travellers hurt,
and rep weeks sum the durations awarded on those sheets. These measures overlap,
so do not add them together. Unused reserves earned the assignment XP but no cap.
On release, 946 travellers averaged 55.0 XP after personal modifiers. A starter normally
gets 10 from training plus 40 for playing. The best-nine difference after the third measured season
was +0.35 rating points versus off, standard error 0.20. This comparison includes
cash and recruitment as well as XP and morale. It cannot isolate a training effect.

| Policy | Payment / season | Mean season cash | Final cash | Payroll | Best nine |
| --- | ---: | ---: | ---: | ---: | ---: |
| Off | $0 | $218,272 | $275,499 | $420,110 | 70.58 |
| Release | $22,378 | $243,942 | $309,987 | $423,494 | 70.87 |
| Keep | $14,365 | $233,218 | $291,515 | $422,199 | 70.87 |

Payroll and best nine are means at the 144 season endpoints. Final cash is the
mean across the 48 last endpoints. Release raised final cash by $34,488 versus off
with a standard error of $11,540. Weekly managers ended with $73,343 more on average.
Min-maxers ended with $4,368 less. The standard errors were $18,555 and $8,291 respectively.
The totals include all later changes to results and spending.

### How much cover is possible

For each original release date, add up what the eight clubs could send under
each limit. Each club's allowance is the smaller of the limit and the number
of fit players above 13. Measure the gap to 26. Even if positions, allegiance
and refusals never get in the way, that many places must go empty.

| Limit across both sides | Dates below 26 / 432 | Places impossible to fill |
| --- | ---: | ---: |
| Four | 119 | 315 |
| Five | 64 | 155 |
| Six | 58 | 135 |

The selectors filled every available place on all 432 release dates. At
kick-off 120 games ran short and 316 places were empty. The one extra gap
opened after the call on seed 43123 in Season 5, Week 9. The selectors
named 26. Two of the three players from the managed club travelled, leaving
25 in total. A fifth place per deep club recovers most of the potential
improvement in capacity.
The six-player row is a capacity calculation. We did not simulate a six-player
rule or relax the 13-fit protection.

## Changing one rule at a time

We replayed the same 48 starting careers. The club limit and payment trials
used release. The refusal trial used keep. A dismissal ended one career
early, reducing the number of scheduled dates.

| Rule | Seasons | Games short | Cancelled | Away per club | Own away | Bush / Beach | Rep injuries | Fee per season |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Four · release | 144 | 120/432 (27.8%) | 0 | 3.16 | 2.19 | 219 / 213 | 45 | $22,378 |
| Five · release | 143 | 74/429 (17.2%) | 0 | 3.20 | 2.18 | 219 / 210 | 37 | $21,913 |
| Half fee · release | 144 | 134/432 (31.0%) | 0 | 3.16 | 2.17 | 224 / 208 | 37 | $11,000 |
| Old costs · keep | 144 | 159/431 (36.9%) | 1 | 3.12 | 1.41 | 203 / 228 | 39 | $14,365 |
| New costs · keep | 144 | 159/430 (37.0%) | 2 | 3.12 | 1.39 | 204 / 226 | 35 | $14,177 |

Each change below compares complete three-year pairs. Parentheses give one
standard error. The rates are in percentage points. Short games here use
all scheduled dates as the denominator. Final cash is the balance at the
third season close.

| Change | Pairs | Wins on rep dates | Other wins | Titles | Short games | Final cash |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Five vs four | 47 | +0.2 (2.7) | −0.3 (1.7) | +1.4 (4.6) | −10.9 (2.8) | −$3,424 ($7,934) |
| Half vs full fee | 48 | −0.2 (1.8) | −1.2 (1.2) | −3.5 (4.0) | +3.2 (1.9) | −$23,196 ($5,154) |
| New vs old costs | 48 | +1.2 (1.7) | +0.5 (0.9) | +1.4 (2.8) | 0.0 (1.0) | −$3,783 ($5,545) |

The counts include every season played. A dismissal before year three
only affects comparisons involving that seed and policy. Here is what happened
over the years in common. Read each pair as original / changed rule.

| Change | Seed | Years before / after | Shared years | Saturday wins | Other wins | Titles | Short |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Five vs four | 43134 | 3 / 2 | 2 | 4 / 1 | 13 / 14 | 1 / 0 | 0 / 0 |

### Keeping a player

| Keep | Cost | Refusals | Before | After | At 10 or less | At 1 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Original | 10 | 127 | 52 | 42 | 0 | 0 |
| Original | 20 | 119 | 45 | 26 | 0 | 0 |
| Original | 30 | 99 | 34 | 7 | 83 | 10 |
| Revised | 10 | 126 | 52 | 42 | 0 | 0 |
| Revised | 15 | 117 | 45 | 31 | 0 | 0 |
| Revised | 20 | 98 | 37 | 20 | 0 | 0 |

Before and after are median morale either side of the week. The change also
includes the club game, pay and ordinary morale drift. The threshold of 10
is a diagnostic for very low morale. The game uses a continuous modifier.
At the third refusal, 83/99 (83.8%) ended at 10 or below on the original
terms. With a cost of 20 it was 0/98 (0.0%). The choice of whom to keep can
change along with the squad.

### What a fifth place buys

At four, 120/432 (27.8%) games were short. At five,
74/429 (17.2%) were short. The mean change across complete pairs
was −10.9 (2.8) percentage points. On dates when the top two
clubs had at least 18 fit, they sent five on 365 of
365 occasions. With the same depth the middle four averaged
4.46 and the bottom two 2.37.
Keeping the 13-fit minimum still protected small squads.

### What the fee buys

A quarter of match base paid $22,378 per season
on average to the managed club on release. One eighth paid
$11,000. Compared with off, the smaller rate
changed the coach's final cash by +$11,291 ($10,847).
For the weekly manager the change was +$35,873 ($18,671),
and for the min-maxer −$13,290 ($8,927).
Recruitment and club results can change after a payment. The trial measures
the consequences over the career.

## Repeating the same starts with quick rival results

We replayed the 24 played-out starts with quick scores. We checked that the
closed careers matched after changing just that setting. Each effect compares
with the off run from the same setting, then subtracts the quick effect from the
played-out effect. This repeats the original rules.

| Policy | Saturday wins played out | Saturday wins quick | Other wins played out | Other wins quick | Titles played out / quick |
| --- | ---: | ---: | ---: | ---: | ---: |
| Off | 109/216 (50.5%) | 126/216 (58.3%) | 448/792 (56.6%) | 424/792 (53.5%) | 12 / 21 |
| Release | 128/216 (59.3%) | 128/216 (59.3%) | 437/792 (55.2%) | 438/792 (55.3%) | 15 / 16 |
| Keep | 129/216 (59.7%) | 126/216 (58.3%) | 444/792 (56.1%) | 426/792 (53.8%) | 13 / 19 |

| Policy vs off | Complete pairs | Rep-date difference | Other difference | Title difference |
| --- | ---: | ---: | ---: | ---: |
| Release | 24 | +7.9 (5.6) | −3.2 (3.2) | +11.1 (6.6) |
| Keep | 24 | +9.3 (7.6) | −0.8 (3.4) | +4.2 (7.3) |

Release produced 128 Saturday wins in each setting. With the series off
the same clubs won 109 with played-out rivals and 126 with quick rivals.
That 17-win difference accounts for the whole gap in the release effect.
The two settings play different rival games even with the series off. A career can
face different opponents in finals and make different recruitment choices.
This comparison cannot identify one match or rating as the source of a difference.
Both settings completed every measured season.

## Reproduce the comparison

Use the [phone build](https://github.com/ch-leon/nrl-sim/pull/1936) with the [career
runner at `b95f5a10`](https://github.com/ch-leon/nrl-sim/tree/b95f5a100534a1627b32608b3139e2f35288ba55). The trial settings override the QA process alone. Each directory
is separate. A stopped run can resume in its directory at the same revision.

```sh
npm ci
npx vitest run tests/qa/repFooty.test.ts
trial() { npx vite-node scripts/qa-rep-footy.ts -- --count 48 "$@"; }
trial --out e2e-output/original
trial --refusals 10,15,20 --out e2e-output/cost
trial --cap 5 --out e2e-output/five
trial --half-payment --out e2e-output/fee
trial --first 1 --step 2 --quick-rivals --out e2e-output/quick
trial --report --out e2e-output/original \
  --compare e2e-output/cost --compare-cap e2e-output/five \
  --compare-payment e2e-output/fee > e2e-output/careers.json
trial --report --first 1 --step 2 --out e2e-output/original \
  --compare-quick e2e-output/quick > e2e-output/settings.json
```

The indices are 0 through 47. The seed is 43101 plus the index. Odd indices play
out rival games. Successive pairs cycle through Local, Championship and Premier.
The weekly coach and the min-maxer alternate every six indices. This gives four
careers per combination. To split a long run into three processes use `--step 3`
with `--first 0`, `--first 1` and `--first 2` on the same directory. The upper bound
`--count` is exclusive. The repeat with quick rivals already has its own stride.

A report rejects missing arms, different setups, wrong divisions, mismatched calendars,
invalid payments to the managed club, excess travellers and unexplained missing seasons.
It uses the recorded rules in each file. Use a fresh directory after any code change.
The [follow-up trial](https://github.com/ch-leon/nrl-sim/issues/1943) combines the changes
in the full game, pays all clubs and checks a second set of careers with an ordinary
first year. Keep the experiment off for launch.
