# Club loop — Stage 1

Stage 1 of the club loop, approved by Leon on 1 December 2026 (work item PP-21). The
wider design is recorded by [#958](https://github.com/ch-leon/nrl-sim/issues/958).
Buildings make a currency each week, and the coach spends it on training drills
between matches. Stage 1 ships in three issues, built in order:

| Issue | Adds | Section |
| --- | --- | --- |
| [#963](https://github.com/ch-leon/nrl-sim/issues/963) | Saved balances and weekly production | Save section, Production (below) |
| [#964](https://github.com/ch-leon/nrl-sim/issues/964) | Drill rules and the drill action | To come |
| [#965](https://github.com/ch-leon/nrl-sim/issues/965) | Payout at slot settlement, the Drills screen, removing the shared XP bonus | To come |

After #963 nothing pays out, spends or shows on screen. The numbers are playtest
defaults; [#547](https://github.com/ch-leon/nrl-sim/issues/547) owns tuning.

## Save section

`GameState.clubLoop` (`ClubLoopState` in `src/core/state.ts`) belongs to the career.
Later stages add their own parts to it.

| Key | Holds |
| --- | --- |
| `electrolytes` | Whole-number balance, 0 or more |
| `smarts` | Whole-number balance, 0 or more |
| `snags` | Whole-number balance, 0 or more. Saved in Stage 1, but nothing pays it until Stage 2 |
| `lastPaidSlot` | `{ season, elapsedIntervals }`: the last League slot already paid. `elapsedIntervals` is `competitions.calendar.elapsedIntervals` at that slot |

A slot is paid once. Payout (#965) pays a slot only when the career's season and
calendar counter are past `lastPaidSlot`, and moves the marker in the same change.

### Version and migration

Save version 53 (`CLUB_LOOP_SAVE_VERSION`, `src/core/saveVersions.ts`). Version 51
is the roguelite opening (#955). Version 52 is taken by open pull request #956, so
the step goes straight from 51 to 53. Whichever of the two lands second re-points
its migration step at the version before it.

- A new career starts at zero with `lastPaidSlot` at season 1, slot 0
  (`openClubLoop`).
- The v51 → v53 step starts every balance at zero and marks the career's current
  slot as paid: its season, and its calendar's `elapsedIntervals` (0 when the career
  has no calendar yet). So an old career is never paid for slots it settled before
  the club loop existed.
- Save validation (`src/core/saveValidation.ts`) refuses a v53 save without the
  section, a balance that is negative, fractional or not a number, an unknown key,
  and a marker in a later season than the career. A save older than v53 that
  already holds `clubLoop` is refused as coming from a later format. Load, import
  and export all go through the same checks.

## Production

Each building makes one currency each week. The amounts sit on `FacilityDef.production`
in `src/data/facility.ts`.

| Building | Makes | Level 1 | Level 2 | Level 3 |
| --- | --- | ---: | ---: | ---: |
| Training Paddock | Electrolytes | 4 | 6 | 8 |
| Weights Room | Electrolytes | 4 | 6 | 8 |
| Team Gym | Electrolytes | 5 | 7 | 9 |
| Video Room | Smarts | 4 | 6 | 8 |
| Coach's Office | Smarts | 4 | 6 | 8 |
| Academy | Smarts | 5 | 7 | 9 |
| Scout Office | Smarts | 3 | 5 | 7 |
| Canteen | Snags | 4 | 6 | 8 |
| Grandstand | Snags | 5 | 7 | 9 |
| Sponsor Board | Snags | 3 | 5 | 7 |

The Physio Centre and Medical Bay make nothing.

`weeklyProduction(facilities, snags = SNAGS_PAY)` is the one read model that slot
settlement and the screens both use. It returns the weekly amount of each currency:

- Each building type counts once, at its best placed level. Extra copies add nothing.
- Different building types that make the same currency add together.
- No buildings make nothing.
- `SNAGS_PAY` is `false` in Stage 1, so Snags read zero. Their rates stay in the
  table for Stage 2.
