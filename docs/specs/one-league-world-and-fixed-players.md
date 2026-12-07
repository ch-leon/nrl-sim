# One league world and familiar players

Product specification · 7 December 2026 (Australia/Brisbane)

Approved direction. Remove geographic setup first, then give the league a
consistent cast of clubs and players. Keep recruitment and the opening
challenge in balance. Club and player names, example ratings, and catalogue
headroom are working content decisions.

## 1. Remove town, region and proximity

- Every new League career uses the existing Australian competition as its
  starting world. Keep the 24 club slots, the three eight-club divisions, and
  the current league entry and progression rules. Club display names can
  change in the content pass. Stable club IDs carry the league relationships.
- New Game opens on club setup. Keep club name, coach name, ground name, kit
  colours, difficulty and the available starting modes. Use sensible editable
  defaults that need no town. Remove town search, the town catalogue and its
  loading gate, coordinates, location-based suggestions and kit restrictions,
  and home-country selection of AU or UK. Remove the retired regional path once
  its callers are gone.
- Remove nearest-club derby lookup and its automatic news, presentation and
  board objective branches. Keep ordinary league rival objectives. Give the
  affected sponsor quest its existing three played league-wins objective and
  match settlement rules. The authored Big Mick challenge and Silver City setup still work
  without coordinates. Proximity derbies can return in a future feature.
- Existing saves may require a new career. If a slot is incompatible, use the
  game's recovery or replacement flow and identify the required action. Opening
  the game or failing to load a slot must never erase its bytes.
- This pass retains the current player generator and Recruit balance. It ships
  before any catalogue or roster change.

## 2. Clubs and player profiles

The same rival clubs and identities appear in every career. Clubs can have new
fictional display names, short names and flavour. Keep their opening division,
strength and budget roles, including the Premier Big Three. Existing names can
stay where they work. Club names and rival fixtures should sound at home in a
slightly ridiculous but believable Australian footy competition.

Each canonical player has a stable ID, a name, an entry age, a position,
starting attributes, traits and stat ceilings. The same record is the starting
point whenever that person first enters a career. Club assignment, age after
entry, development, transfers and retirement live in the save. A player's
display name can still follow the existing rename rules. The catalogue and
roster draw must work with real player ownership and history, with one instance
of a person across squads, the unsigned pool and the retirement archive.

### Opening stock

| Candidate pool | Current standard opening places | First catalogue target |
| --- | ---: | ---: |
| Local, including the player's club | 150 | 170 |
| Championship | 160 | 175 |
| Premier, including the Big Three | 154 | 165 |
| Opening market | 12 | 30 |
| **Total** | **476** | **540** |

The count uses seven Local rivals of 20 plus the player's 10, eight
Championship clubs of 20, and five Premier clubs of 20 plus three of 18. The
Academy start uses 17 players. The extra candidates give the draw room to fill
positions and fit each budget on both starts. These are candidate pools, so
only the selected people enter the save at opening. Unplaced people can
surface later if eligible. Extend stock where coverage is thin.

Generate and validate the bulk of the stock once from versioned content. Author
the recognisable players and use fixed, versioned profiles for later intakes
too. A catalogue extension can add new identities for long careers without
changing attributes for an existing ID or recycling retirees. Store canonical
IDs and the career's actual people, including any upgrades already applied.

### Names and attributes

Aim for dry, affectionate Australian club humour. Mix plausible names with a
few you remember after seeing them once. Example working names include the
Wattle Creek Blow-Ins, the Bungendore Bin Chickens and the Dingo Flat
Dropbears. Player names might include **Merv Clatterbuck**, **Darryl Halfstep**
and **Kel Paddock**. Keep names easy to scan in a lineup and distinct enough
to recognise in Recruit, commentary and a match report. Names are fictional.

Use real strengths and weaknesses from the player's visible positional stats.
For example, Merv could be a Premier prop with **88 strength and 38 stamina**
who makes a fierce short stint. Darryl could be a winger with **85 speed and
39 handling** who can get behind the line and still spill the pass. Kel could
be a halfback with **84 kicking and 41 Footy IQ** who can land a beautiful kick
but struggles with his decisions. Those are examples to tune against the
current overall calculation, salary and role. The oddballs should create
selection decisions and memorable matches. Keep broad, well-rounded profiles
in the pool so the joke stays fresh.

## 3. Opening roster draw

- A standard Local club starts with **one fixed captain, one rotating standout
  and eight drawn teammates**. Keep 10 players and cover the nine lineup slots.
  Draw appropriate profiles for each difficulty instead of rewriting a named
  person's profile. Comparable starts at a given difficulty should leave
  similar cap room and reasons to recruit.
- Each rival starts with one or two club regulars. Fill its remaining places
  using the career seed and eligibility for position, tier, club strength and
  budget. Keep ordinary rivals at 20 and the Big Three at 18 on opening day.
  A rivalry can become familiar through repeat fixtures and returning players.
- After club assignments, draw the 12 opening free agents from eligible
  unassigned profiles at the existing opening quality. No player can start
  both on a roster and in Recruit.
- Identical career seed and setup reproduce the assignment. Different seeds
  give different supporting casts and, sometimes, different clubs for a
  distinctive player. Fixture, match and other gameplay dice keep their
  separate responsibilities. Continuing a save loads the saved rosters.
- Keep the Academy Club's starter and reserve structure and two junior
  prospects, the fixed and repeatable Silver City starts and shared Finn
  Marlow, and the repeatable developer Playtest Career. Give these pathways
  eligible profiles and keep them compatible with the same ownership rules.

## 4. Preserve recruitment balance

Keep [the approved star bands and recruitment targets](https://github.com/ch-leon/nrl-sim/blob/main/docs/specs/star-bands.md)
as the baseline. A new club's ordinary Recruit list centres on **52 overall**
and typically shows **2½–3½ stars**. The measured reference centres are about
**61** with Scout Office L3, **69** with Scout Office and Academy L3 and **76**
with both maxed and reputation 100. Five stars begins at **82**. An early
five-star arrival must not become a reliable opening draw or a way to skip the
early recruitment progression. A named five-star player can be a memorable
later find.

- Keep the existing quality target formula, expected spread, potential
  presentation, transfer fees, salary caps, and availability rules. Apply
  quality by selecting eligible people near the current target instead of
  changing the name's stats. Maintain the lower-cost depth options and the
  upper tail for mature scouting. Check the spread as well as the average.
- Preserve existing free agents and their progression. The annual intake fills
  only a deficit below 12 ordinary unsigned players after rival recruitment.
  The Recruit shortlist discovers players from that persistent pool. Annual
  Academy intakes still add 3, 4 or 5 prospects aged 17–19 from fixed youth
  profiles whose starting quality and potential match the facility level.
- Send the Scouts keeps its cost schedule, 4/6/8 new faces, list placement
  and availability. The Bush Bus keeps its position group, displayed quality
  range and its level-3 Scout Office age cap. Select from the appropriate
  profiles and keep preview and confirm consistent.
- Use the same identity rules for special new players, including AI emergency
  scholarships and generated Card Week recruits or replacements. Preserve their
  existing role, quality, odds and price rules, and use the original player for
  transfers and steal cards. Keep the existing explicit in-career card
  upgrades and authored characters. A card upgrade applies to the acquired
  person in that save.
- Give each origin enough eligible stock. Where a position, age and quality
  filter cannot all be met, use a deterministic supply extension within those
  rules or the existing valid refusal for that action. Retrying an advance or
  a purchase cannot duplicate a player, change the quoted candidate or charge
  twice. Academy, scouting and rollover results must survive saving and loading.

## Acceptance checks

- Start on desktop and phone without the town step. Enter Local, play through
  league selection and a former proximity fixture, and check the board, News,
  match presentation and sponsor progress. Confirm normal, Academy, Silver City
  and developer starts take the intended route. Check the incompatible-slot
  recovery when applicable.
- Exercise opening draws across seeds, difficulties and supported starting
  presets. Verify unique ownership, legal positional coverage and cap room.
  Compare first-grade strength across Local, Championship, ordinary Premier and
  the Big Three with the baseline before tuning. Verify fixed signatures stay
  at their intended clubs and other assignments actually vary.
- Compare Recruit across baseline and mature facility setups against the
  pre-change AU baseline. Report overall and star spread, available positions,
  fees and affordable options, and five-star frequency. Compare ordinary
  market intake, Academy, scouts, Bush Bus and the special recruit routes
  against their current constraints. Use the existing League Career QA
  harness for multi-season evidence through year 10.
- Run the repo's standard checks and independent checker. Each gameplay PR
  updates the project hub and supplies the required CI, WebKit and QA evidence.

## Delivery order

1. Remove town, region and proximity from League Career. [#1148](https://github.com/ch-leon/nrl-sim/issues/1148)
2. Create the club and player catalogue. [#1149](https://github.com/ch-leon/nrl-sim/issues/1149)
3. Deal opening squads and free agents from the catalogue. [#1150](https://github.com/ch-leon/nrl-sim/issues/1150)
4. Use the catalogue for annual intakes, Academy prospects and scouting. [#1151](https://github.com/ch-leon/nrl-sim/issues/1151)
5. Use the catalogue for special recruits and prove multi-season continuity. [#1152](https://github.com/ch-leon/nrl-sim/issues/1152)
