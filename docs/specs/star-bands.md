# Star bands

Every player's rating shows as stars, from half a star to five in half steps. The
stars come from his overall: the plain average of the four stats shown for his
position (1–100). The bands are `STAR_BANDS` in [`src/config.ts`](../../src/config.ts),
read by `starsForOverall` in [`src/data/player.ts`](../../src/data/player.ts).

Approved by Leon on 6 Dec 2026.

## Why they changed

The old bands gave a half star every 6 points and reached 5 stars at 60. The league
average is about 55, so nearly every decent player read 4½ or 5 stars. In week 7 of a
first season the whole recruit list looked like five-star players, and so did a lot
of the rival clubs. You couldn't tell a good player from a great one.

## What the stars mean now

| Stars | Overall from | Who you'll see there |
|---|---|---|
| ½ | 0 | Old players well past their best |
| 1 | 26 | Fringe depth players |
| 1½ | 32 | The weakest of a new squad |
| 2 | 38 | A new Local squad |
| 2½ | 44 | A typical Local first-grader |
| 3 | 50 | League average (about 55); a new club's recruits; Championship |
| 3½ | 57 | Premier League first-graders |
| 4 | 64 | Good players; recruits for a club with a full Scout Office and Academy |
| 4½ | 72 | A new career's star player; the best Premier sides; a maxed club's recruits |
| 5 | 82 | Genuine stars: none at the start, about 1–3% of the league by seasons 5–10 |

Each step is 6 points wide at the bottom, then 7, then 8, and the last one before 5
stars is 10. Players are spread thinly at the top. With even steps, 5 stars would
either come too easily for a maxed club or squeeze the good players into one band.
Wider top steps also make the last stars the hardest to earn.

## What a coach should see, by stage

These are measured numbers (see Method below).

- **A new Local career.** Most of the 10 starters are 38–43 overall: 2 stars, a few at
  1½. The one star player is 78–81: 4½ stars.
- **The divisions.** Local first-graders average about 44 (2½ stars), the Championship
  about 54 (3 stars) and the Premier League about 61 (3½ stars). The best Premier
  sides' first-graders are 72–78: 4½ stars.
- **Recruits.** A new club's recruit list is centred on 52: mostly 2½ to 3½ stars,
  about 3. So recruits really are better than a new Local squad. That gap is real, and
  now you can see it. The Scout Office and Academy lift the list: Scout Office level 3
  brings it to about 61 (3½), Scout Office and Academy at level 3 to about 69 (4), and
  both at level 3 with reputation 100 to about 76 (4½, with about one in five at 5).
- **The league's best player.** About 81 at the start (4½), then 84 or more from the
  end of season 1 (5 stars). By season 10 the very best are 92–98.
- **Five stars.** No rival has one at the start. By seasons 5–10 about 1–3% of rival
  players do (3% of first-graders at season 10).

## Potential uses the same scale

A player's Potential line and the Recruit screen's "Grows to" both use the same
bands, on the average of his four stat ceilings (`potentialStars` in
`src/systems/potential.ts`). So "Grows to ★★★★" means the same as four stars today.
At the start, rival potential spreads from about 2 to 5 stars, and about 10% show 5
(it was 57%).

The Recruit screen only shows "Grows to" when a player's potential is at least one
whole star above his stars now (`src/ui/screens/recruit.ts`). The top steps are wider,
so a good young recruit gets that line a little less often than before. That's
expected: one more star near the top is now a bigger jump.

## Display only

Only the stars change. No stat, rating, wage, fee, match or AI rule moves, and no
player gets better or worse. There's no new save version and no migration: old
saves just show the new stars. Everything that shows stars picks up the change
through `starsForOverall`, `playerStars` or `potentialStars`: Squad, Lineup, Recruit,
the player page, Contracts, a rival's squad, the Missions screen's player rows, the
match report's player of the match, the Bush Bus recruit ("about so many stars") and
the iOS app's club snapshot. The next-opponent card uses the same bands on the rival
club's strength rather than one player's overall: a strength of 42 shows 2 stars, 52
shows 3 and 70 shows 4.

Tables that show the number beside the stars round the number but not the stars, so a
player on 81.9 reads "4½★ 82". He reaches 5 stars at a true 82. That quirk was there
before as well ("4½★ 60" on the old bands).

## Left as they are on purpose

- **Card Week Gold cards.** A Gold player card is built 18 points above the club's best
  man at that position (`PLAYER_CARD_MARGIN` in `src/data/cards.ts`). In Local that's
  about 60–63, which now reads 3½ stars instead of 5. Leon chose to leave it: Gold
  means clearly better than your man, not a 5-star player.
- **Young Gun.** The trait is given to a player aged 20 or under with an overall of 60
  or more. Sixty now reads 3½ stars. The threshold is unchanged.

## Method

Production League careers through the QA harness (`src/qa/leagueCareer.ts`, normal
difficulty), with no signings: AU seeds 1–6 and UK seeds 11–12, 10 seasons each. The
board's patience was reset each season so the idle club wasn't sacked. The rival
squads and the recruit pool are real. The idle club's own squad after season 1
isn't. Recruit pools came from 3,000 `generateFreeAgent` draws around `poolTarget`
for each club setup. UK uses the same rating numbers as AU and measured the same.
The options compared were 5 stars at 60 (old), 80, 82 and 85; 82 fitted best.
