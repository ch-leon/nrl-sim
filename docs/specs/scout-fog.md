# Scout fog: potential you have to scout

Issue: [#544](https://github.com/ch-leon/nrl-sim/issues/544). Decision: [10 November 2026](../project/records/decision-log/scout-fog-rival-and-free-agent-potential-shows-as-a-range.md).
Status: built with starting widths. The widths are assumed until play-tested.

## Rules

| Scout Office | Potential of rivals and free agents shows as |
| --- | --- |
| None | a range one and a half stars wide |
| Level 1 | one star wide |
| Level 2 | half a star wide |
| Level 3 | exact |

The widths are `POTENTIAL_FOG_HALF_STARS` in `src/data/facility.ts`.

Always exact, with or without a Scout Office:

- your own squad
- anyone who has played for your club, so selling or releasing him does not hide what you knew
- Academy prospects

## The range gives nothing extra away

- It is worked out from the player and the Scout Office level alone. Opening the screen again, reloading or playing another week shows the same range.
- His real potential is equally likely to be anywhere in it, so the middle is no better a guess than either end.
- A better Scout Office's range is always inside the last one.
- It never starts below the stars he has now or passes five. It slides along instead of shrinking. A player close to five stars has less room, so his range is shorter.
- The faint ceiling bars on his stat tiles are hidden while his potential is a range, because the four ceilings average to it.
- "Grows to" on Recruit reads "Grows to 3–4½★", and the range alone decides whether it shows.

One small hint stays: a player with a lot of room to improve asks for up to 5% more salary, as before.

## What does not change

Display only (`src/systems/scouting.ts`). No ceiling, salary, fee, rival decision, Coach's pick or dice roll reads the fog, and nothing is saved. Existing careers get it when they next load. The screens keep their layout.
