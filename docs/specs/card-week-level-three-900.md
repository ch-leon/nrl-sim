# Four eligible copies to Level III (#900)

**Recommendation: keep the current live default for now.** A fourth copy
cut early active III by about 30 percentage points in both cohorts,
without a clear improvement in ladder finish or title rate. It also
reduced later pitch-facing III opportunities in clubs that struggled
early, so the speed reduction came with a trade-off. This tested an
explicit QA-only bank mechanic, not a ready-to-ship game rule or a judgement
that any higher tier was necessarily earned too early by a real player.

## Exact comparison

The base gameplay is staff-off merged-main [`1a27a05e`](https://github.com/ch-leon/nrl-sim/commit/1a27a05efbbd111b8a62519970b9a30534999e2c);
the #858 runner is `1688874bcf51f0c7a07e8b9663cc2d91004084f0`. The executable revision for this run is
[`7b5e09ff`](https://github.com/ch-leon/nrl-sim/commit/7b5e09ffd4c740710ecffad412c72e388a6e8e78), published on a separate evidence-only branch. Use that exact revision in a disposable checkout and run `npm ci` before reproducing. Do not use current main for the staff-off comparison. The normal game loader, on-disk gameplay source, all fatigue and
recovery values, staff supply, blueprints and prices were unchanged. The
separate QA Vite config accepted the SHA-256-pinned card module source and
intercepted its detached pick results only.

Both arms had Card Week **on**. The control uses the ordinary repeat III
threshold, normally three eligible copies. The variant retains the first
two grants, **banks** the third otherwise-eligible repeat that would grant
III, and applies the normal upgrade on the fourth. The bank uses the same
one keep as ordinary play, including one of the two keeps in a match pick,
without re-applying Level II or paying another reward. Any native play costs
(such as the dilemma's patience charge) also wait for the actual activation.
Refused/expired/
passed picks are not counted. The original additive handling of a player's
ordinary traits is preserved: for example, a first trait card offered to a
player with natural Trait II still activates III in both arms. Those
trait-origin cases are counted separately from repeat-origin III.

The experiment uses fresh one-season slots. It counts retained live
copies with a QA sidecar rather than a new save schema. It does not support
arbitrary mid-season save imports; the sidecar isn't part of a production
migration. The bots read the existing offer faces, so this experiment does
not measure how a player reacts to seeing “banked” in an eventual UI.
When a card remains eligible in the variant, later offers and results can
diverge despite matched opening seeds; that is part of the intervention.

Exact commands, for `<pack>` = `au` or `uk`, `<arm>` = `three` or `four`,
and `<shard>` = 1–4. Add `--bonus-events cup-showground` to both arms in
the optional cohort only. Keep independent output paths.

```sh
unset NRL_SOAK_FIELD
./node_modules/.bin/vite-node --config scripts/vite-level-three-experiment.config.mts scripts/soak.ts -- --personas all --card-week --level-three-copies <arm> --pack <pack> --difficulties easy,normal,hard --seasons 1 --seeds 8 --shard <shard>/4 --json <cohort>-<pack>-<arm>-<shard>.json
```

Seeds: 7919, 15838, 23757, 31676, 39595, 47514, 55433, 63352. Each cohort has **192 matched pairs** across the same two
packs, four personas and three difficulties; 768 new careers and 2,304 save
checks in total. All careers settled 25 intervals. All 384 control careers
matched the separately collected exact #858 treatment outcomes, instant
activation order and save/fixture data after excluding new observer fields.
No variant repeat-origin III occurred before its fourth accepted copy.
Typecheck and six focused tests passed. Two independent full-season replays
of the four-copy AU Normal min-maxer with optional events and seed 7919 were
byte-identical, including observer data. The game clock, field and dependency
lockfile were the same as the #858 run.

## Progression outcomes

Counts are native three-copy → experimental four-copy. “Active” means
played or applied as an upgrade, not merely held. Origin counts can
overlap within a career, but not within one first-activation event.

| Progression | Camp only | Open Cup + Showground |
| --- | --- | --- |
| At least one active III by round 7 | 158/192 → 98/192 | 157/192 → 99/192 |
| At least one repeat-origin active III by round 7 | 150/192 → 80/192 | 153/192 → 80/192 |
| At least one trait-origin active III by round 7 | 23/192 → 35/192 | 27/192 → 34/192 |
| Only trait-origin III by round 7 | 8/192 → 18/192 | 4/192 → 19/192 |
| Any trait-card III by round 7, either origin | 48/192 → 44/192 | 56/192 → 42/192 |
| At least one player-card active III by round 7 | 123/192 → 70/192 | 121/192 → 70/192 |
| Distinct per-career active III card IDs, season total | 1,245 → 671 | 1,215 → 611 |
| … repeat-origin IDs | 1,190 → 611 | 1,155 → 550 |
| … trait-origin IDs | 55 → 60 | 60 → 61 |
| Banked third-copy picks, season total | 0 → 1,037 | 0 → 974 |

## Sporting outcomes

Cells show **control → variant; paired change [95% seed-block bootstrap
interval]**. There are eight sampled seed blocks, not 192 independent
random seeds. The bootstrap resamples 10,000 blocks including every pack,
difficulty and persona in each selected seed. Title rates and their changes
are in percent/percentage points; lower ladder place is better.

| Outcome | Camp only | Open Cup + Showground |
| --- | --- | --- |
| Early active III rate (%) | 82.3 → 51.0; -31.2 [-38.0, -24.0] | 81.8 → 51.6; -30.2 [-38.5, -22.4] |
| League wins | 8.46 → 8.39; -0.07 [-0.30, +0.17] | 8.19 → 8.05; -0.15 [-0.29, -0.02] |
| Final ladder position | 2.17 → 2.11; -0.06 [-0.17, +0.05] | 2.26 → 2.23; -0.02 [-0.22, +0.12] |
| Premiership rate (%) | 54.2 → 50.5; -3.6 [-12.5, +4.7] | 46.4 → 47.4; +1.0 [-7.3, +10.4] |
| End-of-season Board Patience | 3.02 → 3.29; +0.28 [+0.12, +0.42] | 3.07 → 3.30; +0.23 [+0.08, +0.38] |
| End-of-season cash (game dollars) | 175779.20 → 164373.50; -11405.70 [-15508.27, -7710.94] | 210922.73 → 202386.20; -8536.53 [-14081.94, -3183.57] |

Exact titles: 104/192 → 97/192 and 89/192 → 91/192.
End-of-season sackings: 9 → 5 and 2 → 2.
Cup ties actually played: 437 → 426. This is a partial
explanation of differing opportunities in the optional path, not a
matched number of later fixtures.

## Comeback proxies (not measured card value)

Fix the subgroup by the **three-copy** career having at most two wins in
its first seven League matches. Then compare both paired careers.
A later repeat-origin III on a player, dilemma, trait or set play is an
on-field-upgrade *opportunity*, not proof it was a good choice or caused
a comeback. That baseline-defined subgroup can regress to the mean.
Also report the preassigned Hard stratum as a policy-independent check.

| Proxy | Camp only | Open Cup + Showground |
| --- | --- | --- |
| Matched baseline-struggling pairs | 37 | 39 |
| Early wins among these pairs | 1.51 → 1.76 | 1.62 → 2.13 |
| Wins in rounds 8–14 among these pairs | 3.51 → 3.19 | 3.36 → 3.26 |
| Late pitch-facing repeat III activations per career | 3.43 → 1.92 | 3.23 → 1.62 |
| At least one late pitch-facing repeat III | 100.0% → 83.8% | 100.0% → 84.6% |
| At least one late pitch-facing III, both origins | 100.0% → 83.8% | 100.0% → 84.6% |
| Same late activation opportunity, all Hard careers | 100.0% → 89.1% | 100.0% → 84.4% |

In the baseline-struggling group, the chance of a later repeat-origin
pitch-facing Level III fell by 16.2 percentage points in Camp (37 pairs)
and 15.4 points with optional events (39 pairs). Average late wins also
fell in those subgroups, but this is a retrospective, baseline-defined
proxy and does not identify the upgrade's causal value. In the overall
matrix, the optional-event arm had a small regular-win decline; the
ladder and title intervals crossed zero in both cohorts. Board patience
rose with the bank rule, which also defers native play costs such as
the Marquee Gamble patience charge. Those effects cannot all be reduced
to card-rating strength.

Ordinary trait behavior was unchanged under the same state. Trait-origin
activation frequencies still moved after the hands and match outcomes
diverged. That is why the two origins are reported separately.
No tuning values were changed in the live game.
