# Goal-line defence · #1629

18 December 2026 · Engine revision 44 (43 before the merge with #1625) · Awaiting Leon’s phone play-test

The line sets up on its own try line when the mark is inside 10 m. A defender
still has to reach the line to become eligible. He brakes earlier at goal and
can come up from the heel. Wingers stay in the field when dropping for kick
cover. The fullback can sweep deeper and the two markers still stand square.

## Before and after

150 full LiveSim matches per version, seeds 1–150, default 60 m field,
equal 60-rated sideSheet teams, both directions. The baseline on 7f874bd1
reproduced the issue’s play and try counts. Setting `live.holdGoalLine` to 0
also reproduced those counts on this change (measured as revision 43,
before #1625 took that number; it ships as 44).

Count a play on the transition from ruck to play. Measure from the mark to
the defending try line when the dummy-half moves the ball. Count a try for
that attacking side through the ensuing play and tackle, stopping at a
change of possession or another phase. The 10 m row includes the 5 m row.

| Measure | Before | After |
| --- | ---: | ---: |
| Try from inside 5 m | 183/363 (50.4%) | 122/341 (35.8%) |
| Try from inside 10 m | 281/823 (34.1%) | 243/916 (26.5%) |
| Line target in-goal inside 10 m | 790/823 | 0/916 |
| At least four defenders more than 1 m in-goal inside 10 m | 677/823 | 7/916 |
| Total tries per match (target 4–7) | 687/150 (4.58) | 631/150 (4.21) |

The target and the players’ positions differ. Counting every on-field
defender except the fullback, including markers, 747 of 916 close plays
still had someone across the line, down from 807 of 823. The average number
across fell from 5.83 to 2.55. Players can cross while braking or separating.
The sim moves them back into shape without snapping their positions.

On the phone, watch a ruck a few metres out in each half. Check that the line
holds at goal and comes forward as the ball is heeled.

## Meeting the pass

25 December 2026 · Engine revision 57 · Leon picked this option after seeing the numbers and a clip

After the line held, close range was still too easy to score from. In 240 matches
on revision 52, most tries from a play-the-ball inside 5 m were runners who
reached the line with no defender within 2 m. While a pass was in the air nobody
reacted: the line stood still and every defender kept his lane until the catch.

Now, when a pass is coming down inside the last 10 m (`live.meetPassM`), the
nearest free defender goes to the receiver while the ball is in the air. Markers
still held at the ruck and men who still owe their retreat don't go.

400 matches per version, seeds 1–400, 60 m field, equal 60-rated sides, no set
plays. Tries are counted as in the table above.

| Measure | Before | One man goes (shipped) | Two men go |
| --- | ---: | ---: | ---: |
| Try from inside 5 m | 346/1042 (33.2%) | 208/993 (20.9%) | 17.2% |
| Try from inside 10 m | 24.7% | 17.5% | 14.5% |
| Try from 10–20 m | 12.0% | 10.7% | 10.7% |
| Tries per match (target 4–7) | 4.52 | 4.19 | 4.05 |
| Points per match | 23.1 | 21.5 | 20.8 |

`balance/plans/meet-the-pass.json` (400 seeds a row, both ways round, before the
direct set plays of #1817) covers attack and defence styles, sides with set plays
and uneven sides: [report](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261224-222616-meet-the-pass/report.md).
Every row stays between 4.2 and 5.0 tries. No style's or side's win share moves by
more than about 3 points, which is within luck for these runs.

On the phone, watch a set a few metres out. A defender should step up to the
runner as the ball leaves the passer's hands.
