# One league world and familiar players

Product specification · revised 7 December 2026 (Australia/Brisbane)

Approved direction. Remove geographic setup first, then give the league a
consistent cast of clubs and players. Keep recruitment and the opening
challenge in balance. Club and player names, example ratings, and catalogue
headroom are working content decisions. This revision incorporates the
independent Opus 5.5 review.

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
  match settlement rules. The authored Big Mick challenge and Silver City
  setup still work without coordinates. Proximity derbies can return later.
- Existing saves may require a new career. If a slot is incompatible, use the
  game's recovery or replacement flow and identify the required action. Opening
  the game or failing to load a slot must never erase its bytes.
- This pass retains the current player generator and Recruit balance. It ships
  before any catalogue or roster change. Capture the Australian-only League
  Career and Recruit baseline from pre-removal main while both paths are
  available. Record the commit, sample seeds, settings and results so the
  following issues use the same comparison.

## 2. Clubs and player profiles

The same rival clubs and identities appear in every career. Clubs can have new
fictional display names, short names and flavour. Keep their opening division,
strength and budget roles, including the Premier Big Three. Existing names can
stay where they work. Club names and rival fixtures should sound at home in a
slightly ridiculous but believable Australian footy competition.

Each canonical player has a stable catalogue ID, name, entry age, position,
all six starting attributes (including off-position attributes), injury risk,
starting traits and explicit stat ceilings. Materialise these values in the
versioned catalogue so generation or ceiling formula changes cannot rewrite a
player. Club, morale, age after entry, progression, calculated wages, contracts
and club history belong to the career. The existing rename rules still apply
to the local display name.

### Admission and offers

- All new careers start with the same eligible catalogue for their catalogue
  version and an empty admission record. The opening draw adds only the
  players actually entering that save. Store each admitted catalogue ID
  permanently in that career's player population record. Store the catalogue
  ID on the player and their retirement record alongside the save's current
  player ID. Check catalogue identity across all clubs, the market and retired
  players when validating a save.
- Transfers, releases and returning free agents keep the same player record
  and progression. Retirement or permanent removal never frees an admitted
  ID for a fresh draw. An unsigned player falling off the shortlist stays in
  the underlying free-agent pool. If the same free agent shows up again, they
  are the existing player at their current age and ability.
- Persisted named offers for a new entrant, such as a pending player card,
  reserve the catalogue ID for that offer until acceptance, replacement,
  decline or expiry. An accepted offer admits the person and releases the
  reservation in the same save operation as the fee and ownership change.
  Declined or expired offers release a reservation without admitting the
  person. Transfer or steal offers point to an existing live player.
- Exploratory previews must leave the career unchanged. Save the published
  offer or reproduce the same preview from its unchanged source state.
  Reopening or cancelling the preview cannot be used to reroll. If the source
  changes before confirmation, rerun the existing stale-offer check and
  request a fresh confirmation when the candidate or terms changed.

### Catalogue versions and supply

Generate and validate the bulk of the stock once from versioned content.
Hand-author the recognisable regulars and standouts. Later stock is append-only
and keyed by a fixed catalogue generation revision, cohort and index. Every
profile at that key has the same values across careers. The career seed,
scouting level and requested role choose what can be selected, while the
profile's values come solely from that catalogue entry. A supply extension
adds new immutable entries in the required position, age or quality cohort.
The same extension key always resolves to the same person.

Pin the opening catalogue version and seed in each save and load the saved
people and offers on continue. Catalogue releases may append cohorts or alter
eligible selection lists for future new games. They never regenerate saved
profiles or implicitly revise an existing ID. Same seed, settings and opening
catalogue version reproduce the opening draw.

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
Academy start uses 17 players. Treat 540 as the first stock estimate. Only
selected people enter the opening save. Unplaced people can surface later
where eligible.

Validate supply by position, rating band and wage after allocating fixed
players, allowing adjacent-tier candidates only where rating and budget bands
overlap. Fill the most constrained positions and budgets first, with a seeded
choice among legal candidates and a way to repair assignments when a later
slot is short. The validator must prove complete legal assignments for each
supported difficulty and start. Flexible roles need viable alternatives
within complete draws. Add profiles where coverage or variety fails the
opening cohort check.

### Names and attributes

Aim for dry, affectionate Australian club humour. Mix plausible names with a
few you remember after seeing them once. Example working names include the
Wattle Creek Blow-Ins, the Bungendore Bin Chickens and the Dingo Flat
Dropbears. Player names might include **Merv Clatterbuck**, **Darryl Halfstep**
and **Kel Paddock**. Keep names easy to scan in a lineup and distinct enough
to recognise in Recruit, commentary and a match report. Names are fictional.

Use real strengths and weaknesses from the player's visible positional stats.
For example, Merv could be a Premier prop with **88 strength and 38 stamina**
whose sprint tank drains early. Darryl could be a winger with **85 speed and
39 handling** who can chase a kick down but struggles under a contested bomb.
Kel could be a halfback with **84 kicking and 41 Footy IQ**. Check that kicking
and handling stay independent when a profile deliberately gives them
different values. Where a weakness is part of the character, tune its ceiling
so normal training won't erase it in one season. Check the strengths and
weaknesses in matched games against a balanced player at the same overall.
Use existing attributes, trait labels where they fit, and the player panel.
Keep a mix of plausible, comic and well-rounded profiles. Screen written names
for accidental real-player matches and readability in narrow layouts.

John Sampson is the example of a known five-star with a fixed profile.
Place an 82+ version in later eligible stock, outside the opening market.
His actual club and availability can vary, and his stats can change after he
enters a career. Exact names and ratings are content tuning.

## 3. Opening roster draw

- A standard Local club starts with **one fixed captain, one rotating standout
  and eight drawn teammates**. The captain is the same person at every
  standard Local difficulty. The rotating player fills the standout role,
  around 78–81 overall on the Normal baseline. Keep 10 players and cover the
  nine lineup slots. Select profiles appropriate to the difficulty.
  Comparable starts should leave similar cap room and reasons to recruit.
- Each rival starts with one or two club regulars. Fill its remaining places
  using the career seed and eligibility for position, tier, club strength and
  budget. Keep ordinary rivals at 20 and the Big Three at 18 on opening day.
  A rivalry can become familiar through repeat fixtures and returning players.
- After club assignments, draw the 12 opening free agents from eligible
  unassigned profiles at the existing opening quality. No player can start
  both on a roster and in Recruit.
- Identical career seed, setup and catalogue version reproduce the
  assignment. Different seeds vary the supporting cast and can put a
  distinctive player at a different club. Fixture, match and other dice keep their
  separate responsibilities. Continuing a save loads the saved rosters.
- Preserve the Academy Club's separate 17-player starter and reserve
  structure, including its two junior slots. The standard Local captain rule
  applies only to Local. Give both Silver City starts and the developer
  Playtest Career explicit player squad lists and pin each scenario's opening
  allocation version and schedule inputs. Extensions cannot change the
  preset's opening squads, market or fixture snapshots. Both Silver City
  presets use the same Finn Marlow and distinct profiles for the ready
  halfback cover and the thin prop cover.
- When shipped in slices, carry forward any compatible post-#1148 AU save
  with its generated players and offers as they are. Add catalogue identity
  only to later catalogue admissions and pin a version when the save starts
  using them. Keep the existing player IDs, histories and retirement records.
  Use the incompatible-slot flow if a save cannot be supported.

## 4. Preserve recruitment balance

Keep [the approved star bands and recruitment targets](https://github.com/ch-leon/nrl-sim/blob/main/docs/specs/star-bands.md)
as the baseline. A new club's ordinary Recruit list centres on **52 overall**
and typically shows **2½–3½ stars**. The measured reference centres are about
**61** with Scout Office L3, **69** with Scout Office and Academy L3 and **76**
with both maxed and reputation 100. Five stars begins at **82**. An early
five-star arrival must not become a reliable opening draw or a way to skip the
early recruitment progression. A named five-star player can be a memorable
later find.

- Keep the existing quality target formula, spread, potential presentation,
  transfer fees, salary caps and availability rules. Sample desired quality
  and other source-specific properties from the existing rules, then choose
  among eligible fixed profiles near that draw. A single nearest player for
  the whole list would flatten the spread. Keep low-cost depth and the mature
  upper tail. Compare the full recruit distribution and the chance of seeing
  the same best affordable opening signing across seeds.
- Preserve existing free agents and their progression. The annual intake fills
  only a deficit below 12 ordinary unsigned players after rival recruitment.
  The Recruit shortlist discovers players from that persistent pool. Annual
  Academy intakes still add 3, 4 or 5 prospects aged 17–19 from fixed youth
  profiles whose starting quality and potential match the facility level.
- Send the Scouts keeps its cost schedule, 4/6/8 new faces, list placement
  and availability. The Bush Bus keeps its position group, displayed quality
  range and its level-3 Scout Office age cap. Select from the appropriate
  profiles and keep preview and confirm consistent.
- Give AI emergency scholarships and generated Card Week recruits or rival
  replacements their own eligible cohorts. Keep specialist elite stock out
  of the ordinary opening market. For generated player cards and dilemmas,
  keep the current position, club-best-position exclusion, capped target
  `min(99, position floor + card margin)`, and strict improvement over the
  current position floor. Use the current target spread and keep card
  weights, prices, salary and cap checks, replacement rules and the existing
  refusal cases. Extend eligible fixed stock when supply is thin so scarcity
  cannot silently change offer odds. Use the actual player for transfers and
  steal cards. Existing explicit card upgrades apply in the save.
- For sources promising an intake or a mission recruit, provision enough
  eligible profiles or extend the proper cohort within the published age,
  role and quality rules. Actions that already have a refusal path retain it.
  Save and reload must preserve admissions, reservations, academy intake,
  scouts and rollover. A retried action cannot duplicate a player or charge.

## Acceptance checks

- Start on desktop and phone without the town step. Enter Local, play through
  league selection and a former proximity fixture, and check the board, News,
  match presentation and sponsor progress. Confirm normal, Academy, Silver City
  and developer starts take the intended route. Check the incompatible-slot
  recovery when applicable.
- In #1149 and #1150, exercise at least 1,000 seeds across the standard
  difficulties and variation-enabled presets, plus the pinned scenarios.
  Require legal position coverage, cap room and unique ownership for every
  draw. Report repeat assignment rates for flexible slots and first-grade
  strength by division. Snapshot the pinned starts and show that adding
  stock doesn't change their rosters or fixtures. Changing the roster stream
  alone cannot change the draw for the same schedule seed and fields.
- In #1150, compare the opening market and the first three seasons against
  the frozen AU baseline. In #1151, extend the ordinary market comparison
  through season 10. In #1152, compare Card Week offers by role, rating,
  price, and refusal/availability rates in seasons 1, 5 and 10. Measure
  early and mature Recruit star and overall spread, five-star frequency,
  position coverage, fees and affordable options. Document baseline ranges
  and comparison tolerances before evaluating the new draws. Use the existing
  League Career QA harness and cover the recruitment paths in their normal
  entry points.
- In #1152, run a year-25 supply stress check for both a mature management
  career with frequent Scouts and Bush Bus use and a separate Card Week
  career. Check catalogue IDs never enter twice, declined offers don't
  deplete supply, admissions and existing players retain their identity
  through retirement, new careers reproduce fixed profiles, and intake
  shortfalls or new offer refusals are investigated. Demonstrate the named
  profiles' intended strengths and weaknesses in matches and on phone.
- Run the repo's standard checks and independent checker. Each gameplay PR
  updates the project hub and supplies the required CI, WebKit and QA evidence.

## Delivery order

1. Remove town, region and proximity from League Career. [#1148](https://github.com/ch-leon/nrl-sim/issues/1148)
2. Create the club and player catalogue. [#1149](https://github.com/ch-leon/nrl-sim/issues/1149)
3. Deal opening squads and free agents from the catalogue. [#1150](https://github.com/ch-leon/nrl-sim/issues/1150)
4. Use the catalogue for annual intakes, Academy prospects and scouting. [#1151](https://github.com/ch-leon/nrl-sim/issues/1151)
5. Use the catalogue for special recruits and prove multi-season continuity. [#1152](https://github.com/ch-leon/nrl-sim/issues/1152)
