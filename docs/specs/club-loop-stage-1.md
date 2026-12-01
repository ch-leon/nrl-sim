# Club loop — Stage 1

Stage 1 of the club loop, approved by Leon on 1 December 2026 (work item PP-21). The
wider design is recorded by [#958](https://github.com/ch-leon/nrl-sim/issues/958).
Buildings make a currency each week, and the coach spends it on training drills
between matches. Stage 1 ships in three issues, built in order:

| Issue | Adds | Section |
| --- | --- | --- |
| [#963](https://github.com/ch-leon/nrl-sim/issues/963) | Saved balances and weekly production | Save section, Production (below) |
| [#964](https://github.com/ch-leon/nrl-sim/issues/964) | Drill rules and the drill action | Drills (below) |
| [#965](https://github.com/ch-leon/nrl-sim/issues/965) | Payout at slot settlement, the Drills screen, removing the shared XP bonus | To come |

After #964 a drill can spend a balance, but nothing pays one out and nothing shows on screen until #965. The numbers are playtest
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

## Drills

A drill spends currency to lift one stat for up to three players. The catalogue is
`DRILLS` in `src/data/drills.ts`; the rules are in `src/systems/drills.ts` and the
action that saves a session is `src/systems/drillCommit.ts`. Nothing shows on screen
until #965.

| Unlocked by | Drill | Session cost | Each chosen player gets |
| --- | --- | --- | --- |
| Training Paddock | Chase the Ute | 8 Electrolytes | Speed +0.50 |
| Training Paddock | Hot Potato | 4 Electrolytes and 4 Smarts | Handling +0.50 |
| Weights Room | Milk Crate Max-Out | 8 Electrolytes | Strength +0.50 |
| Team Gym | The Stairwell of Regret | 8 Electrolytes | Stamina +0.50 |
| Video Room | Pause It There, Gaz | 8 Smarts | Footy IQ +0.50 |
| Coach's Office | Punt It Past the Bins | 8 Smarts | Kicking +0.50 |
| Physio Centre | Ice baths | 8 Electrolytes | Back from injury one week sooner |

- A drill unlocks while any copy of its building is placed, at any level, and locks
  again when the last copy goes. Price and effect are the same at every level. The
  Academy and Scout Office unlock no drill (`drillsFor`).
- A session is one drill and one to three different squad players, for one price
  whatever the number of players.

### Who can train

A stat drill takes a player who is fit (`injuredWeeks` 0), with the club (not away
at a Skills Camp or contest, `awayPlayerIds`), and has room under his ceiling on the
drill's stat, which must be one of the four shown for his position. A match
suspension does not stop training. `drillCandidates` gives every squad player the
reason he can't be picked, or none:

| Reason | When |
| --- | --- |
| `away` | Away from the club |
| `injured` | Injured (stat drills) |
| `not-shown` | The stat isn't one of his four |
| `at-ceiling` | No room left on the stat |
| `not-injured` | Ice baths, and he is fit |

### The gain

`drillGain`: base gain × `ageMod` × the smaller of 1 and (room ÷ 8), rounded to
hundredths, at least 0.01 where there is room, and never past the ceiling. Room is
the ceiling less the current stat.

| Player | Gain from +0.50 |
| --- | ---: |
| 20, eight or more points of room | +0.75 |
| 25, eight or more points of room | +0.50 |
| 25, four points of room | +0.25 |
| 29, eight or more points of room | +0.30 |
| 33, eight or more points of room | +0.13 |

Ice baths take injured players who are with the club and take one week off each
one's injury, down to zero. Age and ceilings play no part.

Drills roll no dice, award no XP or level points, and stay out of the match engine,
so no seed's match changes. A level point and a drill fill the same room under a
ceiling; #547 decides whether a player drilled to all four ceilings, who then banks
level points he can't spend, needs a fix.

### Preview and confirm

- `previewDrill` is the one calculation. It refuses an unknown or locked drill, a
  selection that isn't one to three different squad players, any player who can't
  train (naming each, with the reason), and too little of either currency. A
  preview lists each player's stat (or injury weeks) before and after, the gain, the
  price and the balance left.
- `captureDrillPreview` previews the live career. `confirmDrill` recomputes the
  preview from the live career; if the squad, balance, buildings or gains changed,
  or the preview came from another slot, it returns the new preview (`changed`)
  and applies nothing. A second confirm of a spent preview gets the new one.
- Confirm refuses while a slot is settling (a held week or a League interval in
  progress), while a parked match owns the career, and while a failed settlement or
  an unsaved settled match is waiting (`drillHeldProblem`).
- The debit and the squad changes go into one candidate career, saved through the
  active slot (`saveIfChanged`, verified) before it is installed. A failed save, or
  a refused selection, spends nothing and changes nothing.
- There is no limit on drills a week while this is tested.

### Progression report

`npm run qa:progression` adds four drill setups to the #541 report (whose matrix is
unchanged): no drills, one level-1 Training Paddock, and every building that makes a
currency at level 1 and at level 3. Each plays the matchday 13 (the nine starters and
four interchange players on bench XP, all 25 at the start) over the same three
seasons, with XP and no building bonus, as #965 leaves League careers. Each slot pays
its currency, then the coach runs sessions until no affordable drill adds anything,
each time picking the drill whose three best-placed players gain most.

Seed 541, season 1:

| Setup | Weekly Electrolytes / Smarts | Sessions | Drill points (full rate) | XP points |
| --- | ---: | ---: | ---: | ---: |
| No drills | 0 / 0 | 0 | 0 | 101 |
| One level-1 Paddock | 4 / 0 | 12 | 18.00 (18) | 101 |
| Every producing building, level 1 | 13 / 16 | 90 | 135.00 (135) | 101 |
| Every producing building, level 3 | 25 / 32 | 178 | 258.41 (267) | 101 |

Full rate is sessions × three players × 0.50, the arithmetic behind the issue's
figures of about 18, 135 and 267. By season 3 at level 3 the squad has used most of
its room: drills add 40 points and XP 91.

