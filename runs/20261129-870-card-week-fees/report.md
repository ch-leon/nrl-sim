# Card Week player-card fee balance (#870)

The as-shipped comparison across 384 matched pairs found **18.8% fewer new player-card signings**. All 768 careers completed the one-season horizon and passed 2,304 slot save/reload checks.

Each cohort and source revision has compressed official output under `full/`. The original per-run reports, process logs and exit codes are beside the JSON files. `pilot-control/` and `pilot-observed/` hold the parity check outputs.

Verify compressed bytes with `sha256sum -c ARCHIVE-SHA256SUMS`. `SHA256SUMS` records the original JSON bytes before compression. Run `python3 verify_matrix.py full` to validate the matched matrix, and `python3 summarise.py full` to recreate the tables.

## Recipe

The executable revisions are [941001e83410a351195ff433137ec7ce41595405](https://github.com/ch-leon/nrl-sim/commit/941001e83410a351195ff433137ec7ce41595405) and its direct child [8c94a40fd49e691ebf5b4d28aa44fa7bdfa93d00](https://github.com/ch-leon/nrl-sim/commit/8c94a40fd49e691ebf5b4d28aa44fa7bdfa93d00). Both already have blueprints, the three card tiers and Cap boost. Training #913 is outside the two snapshots.

The comparison uses the matrix and endpoint from the [official #858 report](https://github.com/ch-leon/nrl-sim/blob/6dc0c85486364ba21fa2931fdd280c9dcd2b9885/docs/specs/card-week-balance-858.md). Both arms have Card Week and fatigue observations enabled. Each arm has eight seeds (`7919`, `15838`, `23757`, `31676`, `39595`, `47514`, `55433`, `63352`), AU and UK, all four personas, Easy/Normal/Hard, and two separate event cohorts. Camp-only omits the bonus flag. Cup + Showground adds `--bonus-events cup-showground` to both arms. Each career is run for one season with the normal League entry, 100 m field, 2 × 2.5-minute halves, forty-twenty enabled, cheap rival rounds and no tuning overrides. Staff can still be hired through the ordinary policy. A scratch-only guard disables staff card supply and cadence in both arms to match #901's no-supply cohort.

The lockfile in both arms and the #901 recipe has SHA-256 `745b8322101300f7a12bb1794150e5feea8e5debe65c56e52f6a282858bcd52a`. The run used Node `22.22.3`, npm `10.9.8`, and the locked dependencies installed with `npm ci` in each detached worktree.

Get the two patches, runner, verifier and renderer from the [raw evidence folder](./). From a checkout of the repository, set `EVIDENCE` to that downloaded folder. Use fresh directories for a new measurement.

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

## Cash and League results

Values are **before → after · paired change [95% seed-block interval]**. The interval resamples the same eight seeds across their matched packs, personas, difficulties and cohorts 10,000 times. It describes this cohort.

| Mean per career | All | Camp only | Cup + Showground |
| --- | --- | --- | --- |
| Cash after League round 7 | $107,949 → $73,731 · -$34,218 [-$40,221, -$29,052], n=384 | $93,078 → $61,281 · -$31,797 [-$36,314, -$27,780], n=192 | $122,820 → $86,180 · -$36,640 [-$44,469, -$29,858], n=192 |
| Ending cash | $181,992 → $96,739 · -$85,253 [-$92,124, -$78,663], n=384 | $160,911 → $84,356 · -$76,555 [-$80,964, -$71,705], n=192 | $203,073 → $109,123 · -$93,951 [-$104,693, -$84,570], n=192 |
| Regular League wins | 8.03 → 7.79 · -0.23 [-0.42, -0.04], n=384 | 8.37 → 8.03 · -0.34 [-0.60, -0.07], n=192 | 7.68 → 7.56 · -0.12 [-0.29, +0.02], n=192 |
| Ladder position (lower is better) | 2.29 → 2.56 · +0.27 [+0.14, +0.38], n=384 | 2.08 → 2.35 · +0.27 [+0.12, +0.41], n=192 | 2.51 → 2.77 · +0.26 [+0.15, +0.38], n=192 |
| Strikes | 0.20 → 0.19 · -0.02 [-0.04, +0.01], n=384 | 0.14 → 0.15 · +0.01 [-0.04, +0.05], n=192 | 0.27 → 0.23 · -0.04 [-0.06, -0.01], n=192 |
| New player-card signings | 7.01 → 5.70 · -1.32 [-1.46, -1.15], n=384 | 6.69 → 5.44 · -1.25 [-1.44, -1.06], n=192 | 7.33 → 5.95 · -1.38 [-1.65, -1.07], n=192 |
| Active player-card upgrades | 6.20 → 4.27 · -1.92 [-2.08, -1.72], n=384 | 6.30 → 4.15 · -2.15 [-2.37, -1.90], n=192 | 6.09 → 4.40 · -1.70 [-1.92, -1.45], n=192 |

## Player-card arrivals, keeps and plays

Marquee Gamble is separate. The deal counts each unique saved `(grant, card ID)` once, including unviewed faces. A take consumes one keep and represents one copy. One played stack may use several copies. The play counts are actions.

| Player-card count | Before | After |
| --- | --- | --- |
| Faces dealt | 12645 | 13078 |
| Faces first evaluated by the bot | 12215 | 12630 |
| Dealt faces never evaluated | 430 | 448 |
| Takes / copies acquired | 5783 | 5924 |
| Takes into a new hand slot | 2951 | 4966 |
| Takes merged into a held stack | 452 | 883 |
| Takes played directly from the pick | 0 | 75 |
| Takes immediately applied as an active upgrade | 2380 | 0 |
| Play actions | 5072 | 3828 |
| New signing actions | 2692 | 2187 |
| Active upgrade actions | 2380 | 1641 |
| Copies consumed by play | 5209 | 4033 |
| Copies discarded | 3 | 575 |
| Copies held at the endpoint | 571 | 1316 |
| Marquee Gamble takes | 178 | 222 |
| Marquee Gamble plays | 160 | 199 |

| Tier | Fee on this Local schedule | Dealt B / A | Taken B / A | Signings B / A | Upgrades B / A | Paid fees S / U (after) | Release payouts (B / A) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Common | $8,000 | 5,963 / 6,235 | 2,653 / 2,678 | 1,069 / 1,065 | 1,247 / 1,101 | $8,520,000 / $8,808,000 | $3,590,135 / $3,002,484 |
| Rare | $16,000 | 6,223 / 6,363 | 2,860 / 2,977 | 1,476 / 1,030 | 1,021 / 494 | $16,480,000 / $7,904,000 | $4,629,108 / $2,760,691 |
| Gold | $24,000 | 459 / 480 | 270 / 269 | 147 / 92 | 112 / 46 | $2,208,000 / $1,104,000 | $320,961 / $173,920 |

| Cash actually paid | Before | After |
| --- | --- | --- |
| Tier fees for new signings | $0 | $27,208,000 |
| Tier fees for active upgrades | $0 | $17,816,000 |
| Release payouts for new signings | $8,540,204 | $5,937,095 |
| Release payouts for active upgrades | $0 | $0 |

## Cash, reserve, cap and the wait

Held weeks are sampled once per career interval after Card Week decisions and before ordinary management. A club-week counts once per reason. It can count under more than one reason when several cards are held. A copy-week counts each held copy, including each copy in a merged stack. An actual cap refusal comes from the play quote. A cap gap is the quoted incoming salary shortfall after a still-present named release and can coexist with an earlier cash refusal. The reserve guard counts game-legal cards whose play would leave cash at or below the persona’s reserve. Endpoint and discard cash status are observed affordability, so they can overlap other blockers.

| Measure | Before | After |
| --- | --- | --- |
| Club-weeks holding a player card | 3847 | 5918 |
| Club-weeks with an actual cash-short card | 1 | 1228 |
| Cash-short copy-weeks | 1 | 2984 |
| Careers with a cash-short held week | 1 | 108 |
| Cash-short copy-weeks where the tier fee alone exceeded cash | 0 | 2778 |
| Remaining cash-short copy-weeks involving a release | 1 | 206 |
| Club-weeks with a reserve-only block | 0 | 1548 |
| Reserve-only copy-weeks | 0 | 4274 |
| Careers with a reserve-only held week | 0 | 138 |
| Club-weeks with a game cap refusal | 3388 | 3666 |
| Game cap-refusal copy-weeks | 8219 | 13071 |
| Mathematical cap-gap copy-weeks | 9362 | 15220 |
| Copy-weeks with both cash shortfall and cap gap | 1 | 1534 |
| Cash-short faces at first evaluation | 0 | 1181 |
| Reserve-only faces at first evaluation | 0 | 2265 |
| Faces with a game cap refusal at first evaluation | 1120 | 1377 |
| Copies never played by the endpoint | 574 | 1891 |
| Cash-short copies at discard | 0 | 43 |
| Cash-short copies still held at the endpoint | 0 | 157 |
| Unplayed copies cash-short at discard or endpoint | 0 | 200 |
| Of those, copies with a measured cap gap | 0 | 3 |

Wait is elapsed calendar intervals since take. Zero includes direct and other same-interval plays. Endpoint-held copies are right-censored. The table gives median / nearest-rank p90 / maximum (copy count).

| Copy outcome | Before | After |
| --- | --- | --- |
| All plays | 0 / 0 / 24 (5,209) | 0 / 4 / 24 (4,033) |
| Played to sign | 0 / 1 / 24 (2,829) | 0 / 6 / 24 (2,373) |
| Played to upgrade | 0 / 0 / 0 (2,380) | 0 / 1 / 16 (1,660) |
| Discarded | 0 / 0 / 0 (3) | 0 / 0 / 0 (575) |
| Still held at endpoint | 11 / 25 / 25 (571) | 11 / 25 / 25 (1,316) |

The next table counts observed blocked intervals per affected copy. Intervals can be nonconsecutive.

| Reason | Before | After |
| --- | --- | --- |
| Cash short | 1 / 1 / 1 (1) | 3 / 10 / 23 (690) |
| Reserve only | — (0) | 3 / 11 / 20 (885) |
| Game cap refusal | 10 / 24 / 25 (740) | 9 / 19 / 25 (1,310) |

## Cap boost and headroom

| Measure | Before | After |
| --- | --- | --- |
| Cap boosts played | 92 | 112 |
| Careers that used a boost | 79 | 98 |
| Total annual cap added at the actual boost plays | $1,610,000 | $1,960,000 |
| Careers finishing below $0 | 0 | 0 |
| Sacked at season close | 5 | 8 |

| Mean per career | Before → after · paired change |
| --- | --- |
| Published annual cap at endpoint | $354,193 → $355,104 · +$911 [+$273, +$1,504], n=384 |
| Purchased cap level | 0.24 → 0.29 · +0.05 [+0.02, +0.09], n=384 |
| Cap headroom after League round 7 | $4,901 → $6,727 · +$1,827 [+$349, +$3,338], n=384 |
| Cap headroom at endpoint | $171,621 → $164,034 · -$7,588 [-$11,302, -$3,942], n=384 |

Headroom is published cap less signed salary commitment. It is recorded separately from cash and from the roster needed for a particular offer.

## Split by persona and difficulty

| Group | n pairs | R7 cash B / A | End cash B / A | Signings B / A per career | Upgrades B / A per career | Cash-short club-weeks B / A | Reserve-only club-weeks B / A | Cap refusal club-weeks B / A |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| careless | 96 | $50,154 / $25,549 | $111,580 / $25,270 | 8.12 / 7.06 | 6.72 / 4.76 | 1 / 1145 | 0 / 0 | 642 / 530 |
| casual-weekly | 96 | $154,425 / $98,280 | $257,900 / $136,927 | 5.82 / 5.72 | 4.90 / 4.68 | 0 / 0 | 0 / 307 | 558 / 804 |
| min-maxer | 96 | $58,869 / $60,267 | $79,372 / $61,654 | 8.49 / 4.51 | 8.27 / 3.03 | 0 / 9 | 0 / 1241 | 1606 / 1672 |
| newcomer | 96 | $168,349 / $110,827 | $279,117 / $163,107 | 5.60 / 5.49 | 4.91 / 4.62 | 0 / 74 | 0 / 0 | 582 / 660 |
| easy | 128 | $125,614 / $93,985 | $205,378 / $127,015 | 6.18 / 5.12 | 5.49 / 3.85 | 0 / 298 | 0 / 373 | 1724 / 1760 |
| hard | 128 | $94,721 / $58,751 | $162,944 / $76,381 | 7.73 / 6.20 | 6.73 / 4.34 | 0 / 515 | 0 / 719 | 619 / 840 |
| normal | 128 | $103,512 / $68,456 | $177,656 / $86,823 | 7.12 / 5.76 | 6.38 / 4.63 | 1 / 415 | 0 / 456 | 1045 / 1066 |
| AU | 192 | $110,907 / $74,324 | $179,808 / $91,706 | 7.05 / 5.73 | 6.29 / 4.28 | 1 / 593 | 0 / 744 | 1589 / 1846 |
| UK | 192 | $104,991 / $73,137 | $184,176 / $101,773 | 6.97 / 5.66 | 6.11 / 4.27 | 0 / 635 | 0 / 804 | 1799 / 1820 |
