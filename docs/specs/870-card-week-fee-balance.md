# Card Week player-card fee balance (#870)

**18.8% fewer new player-card signings** across the 384 matched careers. The bots signed 2,692 players from cards before #911 and 2,187 after it, while taking 5,783 and 5,924 copies respectively. Both arms used Card Week. This measures the shipped tier fees, active-duplicate hand treatment and persona reserve guard together.

## What showed up

- **Money matters in this comparison.** Mean cash fell from **$107,949 to $73,731** after League round 7 and from **$181,992 to $96,739** at season close. All careers ended at or above $0. The averages describe the complete package, including the recruiting choices the bots made in response.
- **Waiting showed up.** Clubs had **1,228** weeks with a held card they genuinely could not afford, up from **1**. The paid arm also had **1,548** reserve-only club-weeks and **3,666** with a game cap refusal. The 690 paid-arm copies observed cash-short spent a median of **3** such weeks and a 90th percentile of **10**. Played copies still had a median wait of zero. Their 90th percentile rose from **0 to 4** calendar intervals.
- **Fewer cards became recruits.** The bots signed **505** fewer players and made **739** fewer active upgrades. Of **1,891** paid-arm copies discarded or still held at the endpoint, **200** were cash-short at that observation. Three of those also had a measured cap gap. This is an affordability count at disposition, with no assumption about why the remaining copies went unplayed or what the bot would have chosen under a different policy.

## Paired season outcomes

The figures are per-career means. Intervals resample the same eight seed blocks 10,000 times, keeping each block's packs, personas, difficulties and cohorts together.

| Result | Before | After | Paired change and 95% seed-block interval |
| --- | ---: | ---: | ---: |
| Cash after League round 7 | $107,949 | $73,731 | −$34,218 [−$40,221, −$29,052] |
| Ending cash | $181,992 | $96,739 | −$85,253 [−$92,124, −$78,663] |
| Regular League wins | 8.03 | 7.79 | −0.23 [−0.42, −0.04] |
| Ladder position (lower is better) | 2.29 | 2.56 | +0.27 [+0.14, +0.38] |
| Strikes | 0.20 | 0.19 | −0.02 [−0.04, +0.01] |
| New player-card signings | 7.01 | 5.70 | −1.32 [−1.46, −1.15] |
| Active player-card upgrades | 6.20 | 4.27 | −1.92 [−2.08, −1.72] |

Camp-only ending cash fell $76,555 per career and wins fell 0.34. Cup + Showground ending cash fell $93,951 and wins fell 0.12. The cohort, pack, difficulty and persona breakdowns are in the [full tables](https://github.com/ch-leon/nrl-sim/blob/f45db50ff4a46baa26cecd60fe99e6f7ecccc1e4/runs/20261129-870-card-week-fees/tables.md).

## What the bots actually held and spent

| Player cards | Before | After |
| --- | ---: | ---: |
| Faces dealt by saved grant and card ID | 12,645 | 13,078 |
| Takes into a new hand slot | 2,951 | 4,966 |
| Takes merged into a held stack | 452 | 883 |
| Takes played directly from the pick | 0 | 75 |
| Takes immediately applied as an active upgrade | 2,380 | 0 |
| Play actions | 5,072 | 3,828 |
| Copies consumed by play | 5,209 | 4,033 |
| Copies discarded / still held at endpoint | 3 / 571 | 575 / 1,316 |
| Tier fees for new signings / active upgrades | $0 / $0 | $27,208,000 / $17,816,000 |
| Release payouts for new signings | $8,540,204 | $5,937,095 |

An arrival is a resolved face counted once per grant and card ID. A take consumes one keep and acquires one copy, even when it merges. A play can consume several copies. Marquee Gamble is separate and its take/play counts were 178/160 before and 222/199 after. Active player upgrades paid zero release payout in both arms.

Cash short compares available money with the tier fee plus any quoted release payout. Of 2,984 paid-arm cash-short copy-weeks, the fee alone exceeded cash in 2,778 and the release accounted for the remaining 206. The reserve-only measure counts a game-legal play that would leave cash at or below the persona's recruiting reserve ($50,000 for min-maxer, $30,000 for casual-weekly, and $0 for the other two). Cap refusals are the game's salary-cap messages. A club-week can count under more than one reason when different cards are held. The min-maxer accounted for 1,241 of the 1,548 reserve-only weeks. The careless persona accounted for 1,145 of the 1,228 actual cash-short weeks.

Cap boosts were played **92 → 112** times, adding $1.61m → $1.96m to the annual caps at the point of play. Mean cap headroom after round 7 was **$4,901 → $6,727**, and **$171,621 → $164,034** at the season endpoint. Headroom is the published cap less signed salary commitment at each observation. Five coaches before and eight after were sacked at the season endpoint.

## Provisional multiples under the tested policy

The comparison supports using these values as the baseline for a follow-up after Leon's duplicate-fee decision and round-10 phone feedback. The phone feedback and the decision are still pending.

| Tier | Now (Local) | Conditional suggestion | Why |
| --- | --- | --- | --- |
| Common | 1× ($8,000) | Keep 1× as the comparison value | New signings stayed near even, 1,069 → 1,065. |
| Rare | 2× ($16,000) | Keep 2× as the comparison value | New signings fell 1,476 → 1,030 and active upgrades 1,021 → 494. Test how much the duplicate rule and reserve guard contribute before choosing a new fee. |
| Gold | 3× ($24,000) | Keep 3× as the comparison value | New signings fell 147 → 92 on a much smaller pool of Gold offers. The run combines price, hand treatment and reserve pressure. |

After Leon's decision, hold signing fees and the reserve policy fixed to compare free and paid active upgrades. A separate price comparison can then use the chosen duplicate policy.


## Recipe

The executable revisions are [941001e83410a351195ff433137ec7ce41595405](https://github.com/ch-leon/nrl-sim/commit/941001e83410a351195ff433137ec7ce41595405) and its direct child [8c94a40fd49e691ebf5b4d28aa44fa7bdfa93d00](https://github.com/ch-leon/nrl-sim/commit/8c94a40fd49e691ebf5b4d28aa44fa7bdfa93d00). Both already have blueprints, the three card tiers and Cap boost. Training #913 is outside the two snapshots.

The comparison uses the matrix and endpoint from the [official #858 report](card-week-balance-858.md). Both arms have Card Week and fatigue observations enabled. Each arm has eight seeds (`7919`, `15838`, `23757`, `31676`, `39595`, `47514`, `55433`, `63352`), AU and UK, all four personas, Easy/Normal/Hard, and two separate event cohorts. Camp-only omits the bonus flag. Cup + Showground adds `--bonus-events cup-showground` to both arms. Each career is run for one season with the normal League entry, 100 m field, 2 × 2.5-minute halves, forty-twenty enabled, cheap rival rounds and no tuning overrides. Staff can still be hired through the ordinary policy. A scratch-only guard disables staff card supply and cadence in both arms to match #901's no-supply cohort.

The lockfile in both arms and the #901 recipe has SHA-256 `745b8322101300f7a12bb1794150e5feea8e5debe65c56e52f6a282858bcd52a`. The run used Node `22.22.3`, npm `10.9.8`, and the locked dependencies installed with `npm ci` in each detached worktree.

Get the two patches, runner, verifier and renderer from the [raw evidence folder](https://github.com/ch-leon/nrl-sim/tree/f45db50ff4a46baa26cecd60fe99e6f7ecccc1e4/runs/20261129-870-card-week-fees). From a checkout of the repository, set `EVIDENCE` to that downloaded folder. Use fresh directories for a new measurement.

```sh
export NRL_870_OUT="$(mktemp -d)"
export NRL_870_BEFORE="$NRL_870_OUT/before"
export NRL_870_AFTER="$NRL_870_OUT/after"
git worktree add --detach "$NRL_870_BEFORE" 941001e83410a351195ff433137ec7ce41595405
git worktree add --detach "$NRL_870_AFTER" 8c94a40fd49e691ebf5b4d28aa44fa7bdfa93d00
npm install --prefix "$NRL_870_OUT/toolchain" --cache "$NRL_870_OUT/npm-cache" \
  --no-save --no-audit --no-fund node@22.22.3 npm@10.9.8
export PATH="$NRL_870_OUT/toolchain/node_modules/.bin:$PATH"
unset NRL_SOAK_FIELD
(cd "$NRL_870_BEFORE" && npm ci --cache "$NRL_870_OUT/npm-cache")
(cd "$NRL_870_AFTER" && npm ci --cache "$NRL_870_OUT/npm-cache")
git -C "$NRL_870_BEFORE" apply --include=src/systems/cardWeek.ts "$EVIDENCE/before-observation.patch"
git -C "$NRL_870_AFTER" apply --include=src/systems/cardWeek.ts "$EVIDENCE/after-observation.patch"
bash "$EVIDENCE/run-matrix.sh" pilot-control
git -C "$NRL_870_BEFORE" apply --exclude=src/systems/cardWeek.ts "$EVIDENCE/before-observation.patch"
git -C "$NRL_870_AFTER" apply --exclude=src/systems/cardWeek.ts "$EVIDENCE/after-observation.patch"
bash "$EVIDENCE/run-matrix.sh" pilot-observed
python3 "$EVIDENCE/verify_matrix.py" "$NRL_870_OUT/pilot-observed" --control "$NRL_870_OUT/pilot-control"
bash "$EVIDENCE/run-matrix.sh" full
python3 "$EVIDENCE/verify_matrix.py" "$NRL_870_OUT/full"
python3 "$EVIDENCE/summarise.py" "$NRL_870_OUT/full" --summary "$NRL_870_OUT/summary.json"
```

The full driver runs this command in each revision, substituting `au` or `uk` and appending the cohort flag where applicable. Each completed arm writes its own JSON, Markdown and process log so an interrupted run can resume at the next arm.

```sh
NRL_870_OBSERVE=1 NRL_870_ARM=before npm run soak -- --personas all --card-week \
  --observe-fatigue --pack au --difficulties easy,normal,hard --seasons 1 \
  --seeds 8 --jobs 4 --json camp-au-before.json --report camp-au-before.md
```

The matched pilot used seed `7919`, min-maxer on Normal, in both packs and both cohorts. Every official output, including saved fixtures, decisions, and fatigue diagnostics, matched the staff-off controls after removing the added `feeEvidence` field (8/8). Both scratch arms passed `npx tsc --noEmit`. The observer reads offered faces, decisions and before/after state. For each successful player-card play it checks that the actual cash debit equals the production tier fee plus any release payout. During verification every copy taken is accounted for as played, discarded or still held. The full verifier also checks the exact matrix keys, regular fixture IDs and dates within each pair, save-reload receipts, separate Cap boost receipts, and zero staff-supply cards or cadence.

Cash at round 7 is measured after that League fixture settles. Ending cash includes sacked careers at their saved season endpoint. The held-card observer visits the decision point once per calendar interval. It cannot measure a temporary lack of cash between observations, a card declined for an earlier invisible reason, or a human who would draw down a reserve or shop for a different player. All the displayed prices are for the Local schedule used in this run. The individual effects of the fee, the change to active-duplicate Take and the bot reserve rule require separate runs.

The full run matched all 384 pairs, recorded zero run or save problems and verified all 2,304 slot save/reloads. Every career reached 25 intervals.
