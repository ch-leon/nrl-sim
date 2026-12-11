# Player progression: stars, potential and XP

[Project library](../../README.md) · [Product Documents](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

> <b>Status: Design approved and partly implemented for new careers (save format 24).</b> Shipped: Handling/Kicking split; four shown stats, overall and plain stars; potential ceilings and a plain Potential line; XP levels with auto-spend by training focus; capped generic training-building XP boost (no adjacency); offloads weighted about two-thirds Strength, with one headline trait (traitless players show none); Academy ceiling boost for arriving juniors; rival growth toward ceilings. Not yet shipped: the spending screen and unspent flag, the progression report, scout fog, position-specific help text and the tuning pass. Full screen layout still waits for Claude Design mockups. Rechecked against main at [9985b29](https://github.com/ch-leon/nrl-sim/commit/9985b290181bbff2080305638963a3b1dfda72a3) on 2026-11-11.

<b>Affects:</b> [Squad development, selection and player movement](../game-systems/squad-development-selection-and-player-movement.md) · [Live Nines match simulation and playback](../game-systems/live-nines-match-simulation-and-playback.md) · [Club grounds and facilities](../game-systems/club-grounds-and-facilities.md) · [League season, fixtures and finals](../game-systems/league-season-fixtures-and-finals.md)

## Problem

These described the game before the 2026-11-11 progression ships:

- <b>Too much reading (playtest).</b> A friend's playtest found the player page overwhelming: five stat bars with weekly decimals, every trait with its tip, morale, injury risk, tallies and a career projection, all at once.
- <b>Facility value is unclear (playtest).</b> It isn't obvious what a facility does or why you'd pick one over another.
- <b>Growth exploit (Le, confirmed in source).</b> Every training facility's gain is added together and applied to every player, with no per-player ceiling ([training.ts](https://github.com/ch-leon/nrl-sim/blob/e4ac24f1/src/systems/training.ts)). A rough one-season simulation: one Training Paddock takes a 55-rated player to about 65 (the design target), but every training facility at level 1 takes him to about 93, and 45- and 65-rated players land in the same place. Starting quality stops mattering, which undermines recruitment, youth and contracts. Rivals grow only about 1.5–4 overall a season ([rivals.ts](https://github.com/ch-leon/nrl-sim/blob/e4ac24f1/src/systems/rivals.ts)).
- <b>Hidden adjacency (source).</b> Training uses a generic rule (any neighbouring building +10%, up to +40%). The named adjacency pairs in the Facilities catalogue are not what the game uses, and the build screen doesn't mention adjacency at all.

## Goals

- Read a player in about two seconds: how good he is, how good he could be, and whether he's improving.
- Starting quality and potential matter for a whole career.
- Facilities change how fast players develop, never how far.
- Tuning targets per season: a mid-career player with a good setup gains +3 to 4 overall; a young, high-potential player gains +6 to 8; no player passes his ceiling.

## Out of scope

- <b>Old saves.</b> New careers only. Save format goes from 23 to 24; older saves show a friendly "start a new career" message instead of breaking.
- <b>Screen layout.</b> See "What the screens must show" below.
- <b>Broader facility rework</b> (merging overlapping buildings, scarcity or building plots, adjacency as a mechanic). Separate spec. This spec only covers facilities where they touch player growth.

## Design

### 1. Six stats

The engine's single "skill" stat currently drives passing, catching, goal-kicking and kick-offs. It splits in two:

| Stat | What it does in a match |
| --- | --- |
| Speed | Top pace, chasing kicks, covering the edge |
| Strength | Carrying into contact, making and busting tackles, the wrestle |
| Stamina | How long before fatigue slows him down |
| Handling | Passing, catching, offloads, ball security under pressure |
| Kicking | Goal-kicking, kick-offs, kicks in general play |
| Footy IQ | Defensive reads, ball-play, set plays, captaincy |

### 2. Four stats shown per position group

Every player has all six stats, but shows only the four that matter for his position. Level-ups only go into those four, and his overall and stars come from them.

| Group | Positions | Shows |
| --- | --- | --- |
| Outside backs | Fullback, winger, centre | Speed, Handling, Strength, Footy IQ |
| Halves | Five-eighth, halfback | Handling, Kicking, Footy IQ, Speed |
| Hooker | Hooker | Handling, Footy IQ, Stamina, Strength |
| Forwards | Prop, second-row, lock | Strength, Stamina, Speed, Footy IQ |

Hidden stats are set when the player is created (low for off-role skills), never grow, and still have a small effect in matches.

### 3. Overall and stars

- Overall is the plain average of a player's four shown stats. This replaces today's single formula, which weights every position 25% on skill.
- Stars run from ½ to 5 in half steps, starting at roughly one half-star per 6 points of overall. Bands live in config and are tuned through balance testing.
- Stars replace the overall number as the headline everywhere a player is listed.

### 4. Potential (visible ceilings)

- Every shown stat gets a ceiling when the player is created. Younger players get bigger gaps between current value and ceiling.
- Potential stars are calculated from the ceilings.
- Ceilings never change. Ageing still pulls veterans down from where they are (existing veteran decline).
- Replaces the current career projection ([potential.ts](https://github.com/ch-leon/nrl-sim/blob/e4ac24f1/src/systems/potential.ts)), which deliberately had no stored potential. This needs a new Decision.

### 5. XP, levels and stat points

XP is the only way stats grow.

- <b>XP sources:</b> playing (starters more than the bench), match moments (tries, line breaks, Player of the Match) and a small weekly training trickle so bench players don't stall.
- <b>Age</b> speeds or slows XP, reusing today's age multipliers. <b>Workhorse</b> and <b>Young Gun</b> traits boost XP.
- <b>Each level</b> awards stat points that bank on the player.
- <b>Manual spending:</b> you spend points on one of his four shown stats, up to its ceiling. Players with unspent points are flagged on the Squad screen.
- <b>"Spend by focus" button</b> (confirmed 10 Nov): spends banked points using the squad training focus, so a 30-player squad doesn't become a chore. The training focus stays for this reason.
- <b>Until the spending screen ships</b>, points auto-spend by focus so levelling works end to end and balance testing can start.
- Rival and free-agent players spend points automatically.

This creates a new selection decision: play the high-potential youngster to develop him, or the proven veteran to win now.

### 6. Facilities (player growth only)

| Facility | Role in progression |
| --- | --- |
| Training buildings | Each adds a generic percentage to XP rate, with a cap on the total (confirmed 10 Nov; making buildings distinct is for the facilities spec). Adjacency no longer affects training. |
| Scout Office | Scout fog: without it, free agents' and rivals' potential shows as a star range. Each level narrows the range; level 3 shows exact stars. Your own players' potential is always exact. |
| Academy | Juniors arrive with higher potential at higher Academy levels. |
| Medical | Unchanged. |

### 7. Offloads

- Offloads weighted about two-thirds Strength and one-third Handling (today: equal skill and strength). Good forwards offload well without needing Handling on their page.
- Each player with traits gets one headline trait. Offload King takes priority for forwards who have it, so specialist offloaders stand out. Players with no traits show no headline and keep the existing copy.

### 8. Footy IQ by position

No engine change. What it does, per group:

| Group | Footy IQ means |
| --- | --- |
| Halves | Running the attack (with Handling); powers the Expansive plan |
| Outside backs | Reading the edge in defence (with Speed); powers the Slide defence; fullback sweeping |
| Hooker | Middle defence (with Strength) and a small part in the wrestle |
| Forwards | Contact defence (with Strength); powers Compressed and Rush defences |

For everyone: each set play needs a minimum Footy IQ from the players involved, and the captain's Footy IQ shapes penalty decisions. Help text must change by position.

### 9. Rival clubs

Rival players get ceilings and the same overall formula. They grow toward their ceilings by age with a simple rule (no full XP simulation), keeping the league anchor that holds the league average steady.

## What the screens must show

No layout. These are the data requirements for Claude Design and the agents.

- Rating stars and potential stars (a star range under scout fog)
- Four stat bars showing current value and ceiling, without numbers as the headline
- XP level and progress to the next level
- Unspent stat points, a way to spend them, and the "spend by focus" action
- One headline trait, with the rest available on request
- Morale, condition, age, contract and value, in plain words where possible
- Position-specific help text for each shown stat
- Season and career tallies, available but not on the first view

<b>Reference:</b> Retro Bowl's player screen (rating and potential stars, four position-specific attribute bars with ceiling outlines, XP level bar, morale face, condition in words).

## Risks

- <b>Match balance.</b> The Handling/Kicking split, the new overall formula and the offload weighting all shift results. Re-check in the Match lab and against the [balance guide](https://github.com/ch-leon/nrl-sim/blob/main/balance/README.md).
- <b>Rival strength and wages.</b> Both are calculated from overall, so both will move.
- <b>Match RNG.</b> New random rolls at player creation change every seeded career. Acceptable because only new careers are supported.
- <b>Save format.</b> 23 → 24, no migration.
- <b>UK pack.</b> Stat wording (including its Footy IQ term) needs checking.

## Tuning approach

Agents pick rough starting values for star bands, XP amounts and facility XP bonuses. A progression report (a simulated three seasons covering young, peak and veteran players at low, mid and high potential, under no facilities, a good setup and everything maxed) shows levels per season, weeks to first level and overall change. Tuning iterates against the targets above, then Le playtests.

## Delivery plan (filed in GitHub, see tracker below)

One change per issue. Each issue opens with: read [AGENTS.md](../../../../AGENTS.md), [CLAUDE.md](../../../../CLAUDE.md) and docs/hub before starting.

1. Split skill into Handling and Kicking; save format 24 with old-save message
2. Position groups, overall and stars (depends on 1)
3. Potential ceilings for all players; remove career projection (2)
4. XP and levels; training facilities become XP multipliers; remove adjacency from training (3)
5. Spending stat points, unspent flag, "spend by focus" (4)
6. Progression report (4)
7. Rival development toward ceilings (3)
8. Offload weighting and headline trait (1)
9. Scout fog (3)
10. Academy junior potential (3)
11. Position-specific stat help text (2)
12. Tuning pass against targets (5, 6, 7)

Items that need a screen (5, and the display parts of 2, 9 and 11) should use the Claude Design mockups once ready. Until then, stars, potential and XP level show in a plain temporary way on the existing screens so they can be seen during balance testing.

## Decisions (logged 10 Nov 2026)

1. [Players have visible potential: a ceiling on each shown stat](../decision-log/players-have-visible-potential-a-ceiling-on-each-shown-stat.md)
2. [Six player stats, four shown per position group](../decision-log/six-player-stats-four-shown-per-position-group.md)
3. [Stats grow only through XP; facilities change the rate, not the ceiling](../decision-log/stats-grow-only-through-xp-facilities-change-the-rate-not-the-ceiling.md)
4. [Progression rework supports new careers only (save format 24, no migration)](../decision-log/progression-rework-supports-new-careers-only-save-format-24-no-migration.md)
5. [Offloads lean on Strength; Offload King is the specialist trait](../decision-log/offloads-lean-on-strength-offload-king-is-the-specialist-trait.md)
6. [Manual stat-point spending, with a 'spend by focus' button](../decision-log/manual-stat-point-spending-with-a-spend-by-focus-button.md)
7. [Scout fog: rival and free-agent potential shows as a range](../decision-log/scout-fog-rival-and-free-agent-potential-shows-as-a-range.md)

## Change log

- 2026-11-09 v0.1 drafted from chat with Le after a friend's playtest and a Retro Bowl comparison.
- 2026-11-10 v0.2: Le approved the save-format bump, kept "spend by focus" and the training focus, chose a generic XP boost for training buildings for now, and agreed temporary auto-spend and temporary display until the Claude Design mockups land. Seven decisions logged.
- 2026-11-11 The non-screen progression items shipped for new careers (save format 24). Traitless players show no headline trait. Remaining work: spending screen, progression report, scout fog, position-specific help text and the tuning pass. State moved to Approved.

## GitHub tracker

Work is filed under [Player progression: stars, potential and XP (tracker)](https://github.com/ch-leon/nrl-sim/issues/535).

## Record properties

- **State.** Approved
- **Document type.** Product spec
- **Canonical location.** former workspace
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)
- **Version.** 0.2
- **Last reconciled.** 2026-11-11
- **Approved date.** 2026-11-11
