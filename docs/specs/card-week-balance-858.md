# Card Week Slice 1a balance (#858)

Card Week **made the first season easier for these bots in both cohorts**, judging by League wins and ladder finish.
That is the effect of enabling the whole feature, not the isolated effect of
fatigue. Board patience was lower with Card Week; recovery reduced some tired
starts but did not eliminate them; early **active** Level III cards were common.
No game values were changed.

## Reproduce

This is the new run on merged-main [`1a27a05e`](https://github.com/ch-leon/nrl-sim/commit/1a27a05efbbd111b8a62519970b9a30534999e2c),
the squash merge of #898/#857 on top of #896/#856 and subsequent League QA.
Exact executable revision: `1688874bcf51f0c7a07e8b9663cc2d91004084f0`; two QA/docs commits on that base
instrument Open Cup, Showground, and fatigue without changing the gameplay tree.
Check out this revision in a disposable worktree and run `npm ci` first.
Do not rerun this baseline at the current main or report head after #862:
those revisions include staff supply, which changes the question.
Staff **supply** (#862) and blueprints (#866) are absent in both arms. Ordinary
staff hiring is still part of each persona's existing policy. The runner,
policies, and observer were byte-identical to the historical scratch runner
`2ea7328b`, but all careers below were run again. Relative to that historical
artifact, 0 of 768 fresh career endpoints and 0 of
384 observed treatment payloads differed after joining by exact case key.
New gameplay-tree inputs include merged runtime League admission and fixture
checks (#884) and match-art prewarm (#886), not fatigue tuning.

Run environment: Node `22.22.3`, npm `10.9.8`, repository lockfile SHA-256
`745b8322101300f7a12bb1794150e5feea8e5debe65c56e52f6a282858bcd52a`.

Run both commands for **AU and UK**, once with no bonus flag and once with
`--bonus-events cup-showground` appended to **both** commands. Use distinct
file names for each pair of cohort/pack outputs. This generated eight files.

```sh
unset NRL_SOAK_FIELD
npm run soak -- --personas all --career-mode league --pack au --difficulties easy,normal,hard --seasons 1 --seeds 8 --jobs 4 --json camp-au-off.json
npm run soak -- --personas all --card-week --observe-fatigue --pack au --difficulties easy,normal,hard --seasons 1 --seeds 8 --jobs 4 --json camp-au-on.json
```

Seeds: 7919, 15838, 23757, 31676, 39595, 47514, 55433, 63352. Each seed is reused for both packs, four personas and three
difficulty levels. Both arms use the normal League entry and the default 100 m
field, two 2.5-minute halves, cheap rival rounds and no tuning overrides.
Camp-only and Cup + Showground are **separate**: 192 exact pairs and 1,152
save checks each, 384 pairs / 768 careers overall. Every career
settled 25 intervals, with no run or save failures. Regular fixture IDs,
rounds, and weeks matched within each pair; advancement can change Finals
or Cup fixtures. End-of-season board sackings remain visible (Camp-only:
9 On / 0 Off;
Cup + Showground: 2 On /
0 Off).

## Season outcomes

Cells are **On / Off · On minus Off [95% seed-block bootstrap interval]**.
The interval resamples the eight seed blocks 10,000 times, keeping each block's
matched packs, personas and difficulties together. It is descriptive and does
not assume 192 independent seeds. A lower ordinal ladder position is better.

| Metric | Camp only | Cup + Showground |
| --- | --- | --- |
| Regular League wins | 8.46 / 7.03 · +1.44 [+1.11, +1.77] | 8.19 / 7.09 · +1.10 [+0.63, +1.57] |
| Final ladder position | 2.17 / 3.10 · -0.94 [-1.34, -0.56] | 2.26 / 2.96 · -0.70 [-1.10, -0.31] |
| End-of-season Board Patience | 3.02 / 3.97 · -0.96 [-1.18, -0.74] | 3.07 / 4.01 · -0.94 [-1.14, -0.75] |
| Own match injuries | 1.16 / 1.14 · +0.02 [-0.09, +0.16] | 1.32 / 1.16 · +0.16 [+0.01, +0.32] |
| Injured player-weeks after treatment | 0.89 / 1.08 · -0.20 [-0.46, +0.06] | 1.08 / 1.03 · +0.05 [-0.23, +0.34] |
| Season-end cash | $175,779 / $127,762 · +$48,018 [+$36,607, +$57,209] | $210,923 / $159,832 · +$51,090 [+$34,986, +$64,440] |

Regular-win gains excluding pairs with a season-end sacking were
+1.52 and
+1.14 respectively.
The sampled win lift was not uniform. Camp-only AU/UK deltas:
+1.91/+0.97.
Cup + Showground AU/UK: +1.46/+0.74.

## Three risks

1. **Fatigue as a tax: the whole package did not increase score-based strike pressure.**
   Actual strikes are enabled only with cards: **40 / 0** Camp-only
   and **38 / 0** Cup + Showground On/Off.
   The zeros in Off do not mean its clubs played better. Applying the identical
   24-point/third-consecutive-loss rule to both arms' settled League scores
   gives **40 vs 70** and
   **38 vs 49** would-trigger events, respectively.
   The reconstruction matches every saved On strike count; the Off events are
   hypothetical and did not deduct patience. Offsetting wins do not establish
   that fatigue alone was harmless: card gains, Cup progression and board
   decisions were not held fixed, and mean patience still fell
   0.96 / 0.94 points.
2. **Recovery did not cancel fatigue; the early rest choice was still rare.**
   Camp-only treatment had **0 of 17,280** actual
   League starts above 60 by round 10, and **0** above 60
   even in the before-offers projection. With Cup + Showground the treatment
   had **83 of 17,280** actual early starts above 60
   (0.48%); before offers, **169** were projected.
   Downward changes were concentrated in 25 matches
   across 192 careers; no one had more than 2 such matches by
   round 10. This is a bot proxy, not a measure of human hesitation.
   Full-season actual counts above 60 were 0/26,847
   and 172/26,793, against zero in both Off arms.
   Treatments played 228 and
   408 recovery cards in all.
   In the optional cohort, the exact action observer found
   18 Fatigue Wipe and 57 Ice Baths projected crossings
   for real starters, and 89 rotation crossings. Do not sum these to
   infer an independent causal total. Injury Repair was used 35
   times and did not directly reduce the fatigue value. The bots act on
   stored fatigue *before* weekly recovery, not the shown kickoff forecast.
   The optional arms played 437 / 374 Cup ties
   and completed 192 / 192
   Showground events; those earned paths are part of the measured package.
3. **Power creep showed in progression, not guaranteed titles.**
   Camp-only ladder first: **118/192 vs 86/192**; premierships:
   **104/192 vs 78/192**.
   Cup + Showground ladder first: **106/192 vs 86/192**; premierships:
   **89/192 vs 66/192**.
   But **158/192** Camp-only and **157/192** optional
   Card Week careers had already **activated** at least one Level III card by
   round 7. Held-at-III counts by then were only 38 and
   31 respectively (these overlap with activated). Across the whole
   season 1245 / 1215 distinct per-career card IDs activated at III;
   Off has no levelled cards. That warrants testing the rate of upgrades,
   not declaring the title automatic.

Observer verification: all 7,165 actual On kickoffs reconciled by
saved fixture ID and player. No fixture or fatigue mismatch; 2
late role differences were retained. Marks above use **strictly** greater
than 60. Pre-offer projections, actual starters and event-level changes
are intentionally separate.

## Proposed tuning next steps

| Setting | Current | Suggested | Why |
| --- | --- | --- | --- |
| Passive recovery and facilities | 20 per week; +2 per recovery facility | Keep | Early Camp-only pressure was absent before card play. This run does not isolate the passive-rate trade-off. |
| League starter / bench / optional match load | 30 / 15 / 20 | Keep pending human feedback | Consecutive earned Cup paths generated some costly decisions; no evidence that increasing everyone’s load is needed today. |
| Recovery hold and Ice Baths | 2 held; subtract 30 | Keep | Actual tired starters remained in the optional cohort, and the Camp-only lack of pressure already existed before offers. |
| Score margin / loss-run strike and Board Patience cost | 24 / 3 / 1 | Keep | Common-rule strike triggers declined; changing the strike rule won't isolate other causes of lower patience. |
| First Level III progression | Normally third eligible copy | Test four copies in a QA follow-up; do not change the default yet | Most careers activate Level III by round 7. An isolated matched sweep should measure whether slowing this preserves comeback value without inflating titles. |
| Player-card margin / price baseline | +4 grey, +18 gold; free in Slice 1a | Keep for the first playtest | Pricing and power are confounded here. Keep this baseline for the planned separate price comparison. |

The comparison does not select a new tuning default. Record a follow-up
experiment ([#900](https://github.com/ch-leon/nrl-sim/issues/900)) before
implementing any Level III progression change. Keep
the staffed user build, blueprint design and pricing experiments separate.

**Playtest handoff:** Enter Open Cup (and try Showground if eligible), then
play to League round 10. Count how many rounds made you honestly debate
resting a starter. The target is **at least three**.

## Raw output checksums

To verify regenerated JSON files (using the standard file names above):

```text
95fc4ca27d665d88f13cf57a02ca6e9c2bb96131db5b435a63834a777e667572  bonus-au-on.json
abc0ce32aca5e4c4d314e91a3a3782375ed63ad4593566f8904d24cb41452866  bonus-uk-on.json
46fb29f10064cf3a8a58ab392d8e8441938acd57aefe8e197ced03a507bfa3d5  camp-au-on.json
58a6b12b30d7706d7679f8ae6331d4a2f224f652c39191e4e80a38ccc4a32ca8  camp-uk-on.json
437973ae5a8fd14e059054de61267b3eefc79050b2056921022c3132eb16519f  bonus-au-off.json
89737737c833f123f6f7649bb35aaffd15d03f7b0cb3f1b6189755edade7b9e0  bonus-uk-off.json
e629c18457661de004236fca595b4aae6040b7b3bc07539d5d512dbfd0b498e6  camp-au-off.json
73631ea996462fc443e88bd8f1b19dbfe0c2fb044c75cad0f60a0bc2463fd485  camp-uk-off.json
```
