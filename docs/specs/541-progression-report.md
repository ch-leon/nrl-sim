# Three-season XP progression report

[#541](https://github.com/ch-leon/nrl-sim/issues/541) adds a read-only baseline
for the later [#547 tuning pass](https://github.com/ch-leon/nrl-sim/issues/547).
It does not change XP, ceilings, star bands, facility bonuses, or saves. (The
game later dropped the facility bonus from League careers with Card Week off, #965;
see Training setup.)

```sh
npm run qa:progression -- --seed 541 --out e2e-output/progression
npm run qa:progression -- --help
```

The seed defaults to 541 and accepts any unsigned 32-bit integer. Without
`--out` the report prints to stdout only. With it, the command also writes
`report.md` and `report.json`. Use a new output directory to keep an earlier
run. Repeating a seed on the same setup reproduces both files byte for byte.

## What the matrix measures

- **Age:** 19, 25 and 31 at the start. Each prospect ages one year between
  seasons using the game rule; the youngest stays in the young XP band and
  the oldest plays ages 31 to 33, before retirement checks can remove him.
- **Potential:** low, mid and high mean the 12.5%, 50% and 87.5% rank in a
  seeded 64-player sample of the game's starting stat ceilings at that age
  and starting ability. The four stat ceilings use the real generator and
  stay fixed. Headroom is age-relative, so a high veteran ceiling can be
  lower than a low young ceiling. The report includes the absolute ceiling
  and actual UI stars; distinct ceilings can share a star label.
- **Training setup:** no buildings; a level-2 Training Paddock and Weights
  Room; or each XP-producing building at level 3. The production multiplier
  applies the cap. Non-XP buildings and costs have no part in the comparison.
  Since [#965](https://github.com/ch-leon/nrl-sim/issues/965) the buildings' XP
  bonus applies only in Card Week careers: a League career with Card Week off
  develops at the "no buildings" rate whatever it builds, and drills add the
  rest (Drill setups, below). The matrix still passes each setup's buildings to
  the XP code, so its figures are unchanged.
- **Workload:** a healthy, ever-present prop with identical starting stats
  in every cell. No Workhorse or Young Gun bonuses. Each AU Local League
  season uses its authored calendar: 25 training intervals, two trials and
  14 regular starts. The normal match sim generates a seeded set of results,
  shared by all 27 cells. Real tries, line breaks and player-of-match awards
  go through the game XP code. Training precedes the match; points use the
  game's Balanced spending rule, and veteran physical decline still applies.

The table shows end level and levels gained each season, the first interval
that reaches Level 2, annual overall change and the change over all three
years. Overall is the unrounded four-stat average, formatted to two decimals
in Markdown. JSON includes each stat and ceiling, partial XP, unspent points,
match seeds and the focal player's award-driving moments. The report stops if
a stat exceeds its ceiling or a ceiling changes.

This is a controlled workload, not a full-career forecast. Development does
not alter results on the shared match tape. The report does not model injury
or minutes lost, selections, finals, optional events, Card Week bonuses,
economics, or other positions. Check those separately before treating the
measured development rate as representative of all league careers.

## Drill setups (#964)

The report (JSON `schema` 2) adds a second table for the club loop's drills: no
drills, one level-1 Training Paddock, and every producing building at level 1 and
at level 3. It plays the matchday 13 over the same match tape, with XP and no
building bonus, and adds sessions with the game's drill rules. Its bench players
are drawn after every draw above, so the matrix is unchanged. The setup and the
seed-541 figures are in `docs/specs/club-loop-stage-1.md` (Progression report).

Since [#1000](https://github.com/ch-leon/nrl-sim/issues/1000) the report is JSON `schema`
3 and adds a Missions section: the same drill setups for a squad of 17, without and with
missions. Its reserves and offer seed are drawn after the bench, so every table above is
unchanged. The setup and figures are in `docs/specs/club-loop-stage-3a.md` (Built in
#1000).
