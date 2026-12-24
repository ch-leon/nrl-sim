# Short Roguelite run

Status: **proposal**. A rough trial is built, in Developer settings only and never in a
release build. Nothing past the trial is approved. If it isn't fun, it stops here.

## Why

A Roguelite career runs for seasons and has no finish. The idea is a run you can win or
lose in about half an hour, then start again.

## The trial's rules

All numbers are in `SHORT_RUN` (`src/labs/shortRun/rules.ts`).

- Nine matches in three legs: the bush, the regions, the big smoke. The clubs come from
  Local, Championship and Premier League, three from each, and get stronger each match.
- Three lives. A loss costs one and the run moves on. A draw costs nothing.
- The grand final has to be won. Lose it with a life left and you play it again.
- Start by opening five cards. All five are yours.
- One stop after each match: **card night** (see five, keep two), **trial day** (sign one
  of three better players) or **ice baths** (everyone gets 30 tiredness back).
- Win a leg final and pick one of three Decrees for the rest of the run. A second takes
  over from the first.
- Cards work straight away. There is no hand, cash, salary cap, wages, buildings,
  sponsors or board, and cards about those are left out. So are Tight ship, Youth first
  and Fresh Legs, which read things a run doesn't have.
- A start costs 30 tiredness and 15 comes back between matches.
- Every coach call is open.

## Strength counts for more

Ordinary matches keep a fifth of the gap between two sides (`RATING.spread` 0.2). A run
keeps two fifths (`SHORT_RUN.ratingSpread` 0.4), because a run's choices are only worth
making if a better side wins more often. It is passed with each run match as
`LiveOptions.ratingSpread`. No other match sets it, so nothing else plays differently.

## Measured

`npx vite-node scripts/short-run.ts [runs] [first seed]` plays runs with a scripted coach
who takes the best card on show and rests a tired side. Over 40 runs
(24 December 2026) he won 16. Another 9 also got as far as the last match, and 15 went out
earlier. He won between 48% (grand final) and 95% of the matches at each step. The nine
opponents' average stats go from 29 to 43; his own nine went from 38 to 46. The watched
match takes about two and a half minutes at 4×.

## Not in the trial

Picking a captain, unlocks that carry over, finished screens, and a weekly run everyone
shares. A run's only memory is this device's runs played, most wins and runs won, and
leaving throws that away.

## Tests

`tests/labs/shortRun.test.ts` (rules and a whole scripted run), `tests/labs/devCareer.test.ts`
(way in and out), `tests/match/league/spread.test.ts` (the option changes nothing when left out).
