# Card Week: one match keep vs two

**Keep two in the live game. One keep is worth a human A/B if the goal is to slow upgrades.** It reduced active Level III by round 7 from 187 to 109 of 240 careers, with 0.29 fewer regular-season wins and better job security. The cost persisted past halfway: clubs activated 1.65 new Level III cards after round 7 instead of 5.03.

[#902](https://github.com/ch-leon/nrl-sim/issues/902) follows the [Slice 1a balance report](858-card-week-balance.md). Both experimental arms have Card Week on. There are 240 matched club seasons per arm. All reached 14 regular rounds and checked all 25 calendar intervals, with zero persona failures.

## Results

| Outcome | Keep two | Keep one | One minus two (95% CI) |
| --- | ---: | ---: | ---: |
| Careers with active Level III by round 7 | 187/240 (77.9%) | 109/240 (45.4%) | -32.50 [-41.44, -23.56] pp |
| Active Level III cards per career by round 7 | 1.41 | 0.55 | -0.85 [-1.03, -0.67] |
| Careers reaching Level III by round 7, held or active | 188/240 (78.3%) | 118/240 (49.2%) | -29.17 [-37.61, -20.73] pp |
| Level III cards per career by round 7, held or active | 1.51 | 0.62 | -0.89 [-1.06, -0.71] |
| Distinct active Level III cards first activated after round 7 | 5.03 | 1.65 | -3.38 [-3.59, -3.16] |
| Regular League wins | 7.85 | 7.56 | -0.29 [-0.54, -0.05] |
| Premierships | 112/240 (46.7%) | 103/240 (42.9%) | -3.75 [-13.34, +5.84] pp |
| Final ladder place (1 is best) | 2.45 | 2.59 | +0.13 [-0.13, +0.40] |
| Recovery cards played per career | 1.23 | 0.74 | -0.50 [-0.66, -0.33] |
| Tired starters / all real League starters | 0/33,327 (0.00%) | 0/33,237 (0.00%) | +0.00 [+0.00, +0.00] pp |
| Board patience | 3.05 | 3.41 | +0.36 [+0.22, +0.49] |
| Strikes | 0.25 | 0.28 | +0.03 [-0.03, +0.09] |
| Managers sacked | 13/240 (5.4%) | 6/240 (2.5%) | -2.92 [-4.83, -1.01] pp |
| End cash ($k) | 174.13 | 154.04 | -20.09 [-25.75, -14.43] |

- **Progression:** The share of careers activating a Level III by halfway fell 32.5 percentage points. The count of newly activated Level III cards after halfway fell by two-thirds. The late drop appeared in all 12 persona/difficulty cells. The bots still won 7.56 games and 103 premierships with one keep, above the original Card-week-off control's 6.59 games and 84 premierships. The two-keep vs one-keep title and ladder differences were not clear in this sample.
- **Recovery and fatigue:** Plays fell from 296 to 177: Fatigue Wipe 141 → 92, Ice Baths 115 → 67, Injury Repair 40 → 18. The first two reduced stored fatigue when played; Injury Repair reduced injury time. Both arms held everyone to 50 or less at kickoff. Kickoffs at 50 rose from 80 to 289; among the 26,225 starts matched on fixture, starter slot and person, they still rose from 34 to 113. We cannot attribute the kickoff changes to recovery alone. Lineups, passive recovery and event load also matter. This sample skipped Open Cup and individual challenges and had 238 careers completing Skills Camp in each arm.
- **Board:** Sackings fell from 13 to 6 and average patience rose despite slightly fewer wins. Dilemma plays fell from 235 to 129; strikes did not clearly fall. Fewer costly choices are consistent with the patience result, but this run does not isolate the source of the change.
- **Five shown:** All 3,312 resolved match offers in the one-keep arm had five faces and accepted exactly one keep. The five-card draw rule was unchanged. The original two-keep code generated 23 shorter late offers across 16 min-maxer careers, all in calendar week 20 or later, when fewer cards were eligible. All first match offers matched face for face and accepted the same first card. Dropping the 16 affected pairs as a sensitivity check leaves a 33.2 pp reduction in early active III, 0.28 fewer wins and 0.32 more patience in the 224 pairs that always saw five. No padding or extra card eligibility was added.

## Human follow-up

If we want slower progression, try one keep alongside two on phone in the same AU Normal starting scenario. Play both through round 7. Note when the pick makes you choose between improving the squad and managing injuries or fatigue, and when one option feels automatic. If one keep feels better there, continue a season and try Open Cup or a Showground challenge before changing the default. The key question is whether the team can still improve late if you start badly, without feeling starved of useful picks or recovery.

## Design

- The [#903 report](858-card-week-balance.md) used gameplay commit [`40fe0f9f`](https://github.com/ch-leon/nrl-sim/commit/40fe0f9fc63dc5270ac67b435317060f4d2184a9), save format v43, staff card supply present and player cards free. This is that AU Local League matrix, not the earlier AU/UK staff-off test. It pairs 20 seeds (`7919 × 1…20`) across min-maxer, casual-weekly, newcomer and careless on Easy, Normal and Hard: 240 careers per group. Skills Camp is available. Bots skip Open Cup and individual challenges.
- The QA-only change caps `keepsRemaining(offer)` at one for `offer.kind === 'match'`. The draw stays at five shown, all card weights unchanged. It preserves the three opening picks, one Decree from three and existing staff card supply. It never changes the bot ranking, the save format, the Level III rule or a live tuning value. Reduced keeps do cause bot RNG consumption and later deck and match paths to diverge; those are downstream consequences of this rule, not an attempt to hold the entire season fixed.
- The old Card week off and on controls were rerun unmodified with the original `npm run soak` commands. The two observed Card week on arms use the same production seed and installed League flow through standard save slots. Each saves and reloads at opening, entry and season close. Differences are paired within each persona/difficulty/seed. The descriptive 95% intervals use the same method as #903: average each seed's differences across cells, then use a paired t interval across the 20 seed averages.
- "Reached Level III" is the original #903 count of distinct cards by ID, held or active. "Active Level III" requires the card to be in the active state after an accepted action. "By round 7" includes card selection just after that match, before the next regular game, as in #903. Regular wins count 14 rounds; premierships are finals outcomes. Patience and sacking use the end-of-season snapshot.
- Tired means **over 60 weekly fatigue at the real League kickoff**, including finals, excluding trials and forfeits. The recovery observer logs changes to actual player fatigue/injury for Fatigue Wipe, Ice Baths or Injury Repair separately. The kickoff comparison independently joins the same saved fixture, ordered starter slot and person ID across arms. A changed roster or different final is not attributed to a card healing that player.

## Reproduce

Evidence was collected on Node 22.22.3 (arm64), npm 10.9.8. #903 states Node 24.19.0. Its original raw machine files weren't available. Controls therefore establish parity at every published numeric table/cell and narrative check and two pinned Card-week-off match fingerprints, not byte equality to the historical raw files. The instrumented keep-two control is verified separately against the freshly reproduced keep-two raw output.

At `40fe0f9fc63dc5270ac67b435317060f4d2184a9`, use the two original [commands in #903](858-card-week-balance.md#run). For the QA run use the [isolated QA-only revision](https://github.com/ch-leon/nrl-sim/tree/3e27c9f122a0f2e4a5b1ddff4d54b76ce377d111) on that exact base. It is not part of the main-bound change. Run each of `keep=1` and `keep=2` for four shards (no other tuning):

```bash
env -u NRL_SOAK_FIELD NRL_QA_MATCH_KEEP="$keep" \
  node_modules/.bin/vite-node --config scripts/vite-match-keep-experiment.config.mts \
  scripts/soak.ts -- --personas all --card-week --pack au --difficulties easy,normal,hard \
  --seasons 1 --seeds 20 --shard "$part/4" --json "work/902-$keep-$part.json"
```

The guarded config overrides exactly the keep-check return in the pinned source at runtime for keep-one only, and refuses production builds. It does not touch the shipping source. Focused tests exercise a real normal-slot League, the pick modal and its Take button, first direct play, reload, a kicked-off third-match staff grant and a reroll, plus startup and Decree picks under both keep counts. The default production-focused suite has 144 passes; the experimental entry tests have two passes per arm; the two pinned Card-week-off fingerprints and typecheck passed. The one-keep replay reran all four Normal personas at seed 7,919 twice and compared complete output bytes.

The two-keep telemetry replay matched all 240 fresh two-keep control careers exactly after removing the new observer field. The old controls matched all 817 published numeric checks over 49 table rows and the narrative counts, plus both match fingerprints. Both experimental arms had the same first regular fixture/kickoff/result, three starter picks and first match slate and accepted first keep in all 240 pairs.

## By persona and difficulty

Each row is 20 pairs. These are descriptive, not separate acceptance gates.

| Persona / difficulty | Regular wins, two → one | Active III by R7, careers | Titles | Patience |
| --- | ---: | ---: | ---: | ---: |
| min-maxer / easy | 9.35 → 8.95 | 19/20 → 13/20 | 12/20 → 12/20 | 4.40 → 4.70 |
| min-maxer / normal | 8.55 → 7.95 | 20/20 → 14/20 | 15/20 → 12/20 | 3.80 → 4.85 |
| min-maxer / hard | 7.55 → 7.10 | 20/20 → 18/20 | 8/20 → 8/20 | 3.45 → 4.00 |
| casual-weekly / easy | 8.55 → 8.25 | 13/20 → 7/20 | 12/20 → 11/20 | 3.20 → 3.60 |
| casual-weekly / normal | 6.85 → 6.95 | 13/20 → 8/20 | 10/20 → 6/20 | 2.65 → 2.85 |
| casual-weekly / hard | 6.55 → 6.35 | 13/20 → 6/20 | 7/20 → 6/20 | 2.15 → 2.40 |
| newcomer / easy | 8.65 → 8.25 | 14/20 → 8/20 | 12/20 → 9/20 | 3.50 → 3.60 |
| newcomer / normal | 7.85 → 7.25 | 13/20 → 6/20 | 7/20 → 8/20 | 3.15 → 3.15 |
| newcomer / hard | 5.65 → 5.60 | 12/20 → 8/20 | 3/20 → 4/20 | 2.70 → 2.65 |
| careless / easy | 10.05 → 9.15 | 17/20 → 7/20 | 11/20 → 11/20 | 2.65 → 3.25 |
| careless / normal | 7.40 → 8.05 | 15/20 → 5/20 | 7/20 → 9/20 | 2.55 → 3.10 |
| careless / hard | 7.20 → 6.85 | 18/20 → 9/20 | 8/20 → 7/20 | 2.40 → 2.75 |
