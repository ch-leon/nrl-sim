# Card week: player-card fee balance

**Slice 1b verdict.** Player-card plays fell 26.4% and mean season-end cash fell $74.9k with fees on. Every career still played a player card. Keep the current multiples on this evidence.

## What showed up

1. **Money still does not matter? No.** Mean cash grew $18.9k between round 7 and season close with fees, compared with $63.4k before. The AFTER arm averaged $83.4k at close, with substantial cash still accumulating in some cohorts.
2. **Waiting weeks? Unknown.** The average gap between keeps and plays rose from 1.57 to 5.53 per career. At round 7, 47 of 240 AFTER careers had less cash than the $24k Gold base fee. The run records neither whether those clubs held a Gold card nor how long any card waited. The keep/play gap also includes merged keeps and other reasons a card went unplayed.
3. **Cards priced out? Play declined, and every career still signed at least one card player.** All 240 careers in each arm started with an empty active pile and played at least one player card. Total plays fell from 3,105 to 2,286. Min-maxers made 424 plays across 60 careers after fees, down from 958 before. Plays include upgrades, so the change in total new signings and the effect on individual tiers are unknown.

## Run

29 November 2026 (AEST), Node 24.19.0 and npm 11.9.0. Card week was on in both arms. BEFORE is the last `main` commit with free player cards. AFTER is the commit that closed #869 through PR #911. Both use save v45. [Fee PR](https://github.com/ch-leon/nrl-sim/pull/911)

| Arm | Commit | Player-card fee |
| --- | --- | --- |
| BEFORE | `941001e83410a351195ff433137ec7ce41595405` | No tier fee |
| AFTER | `8c94a40fd49e691ebf5b4d28aa44fa7bdfa93d00` | Common 1×, Rare 2×, Gold 3× the league match base |

The matched matrix reused #858's AU Local League method and seeds. Four personas (min-maxer, casual-weekly, newcomer and careless) × three difficulties (Easy, Normal and Hard) × 20 seeds gave 240 one-season careers per arm. Seed index `i = 1…20` gives `i × 7919` (7,919 to 158,380). Both arms can attend Skills Camp. The bots skip Open Cup and individual challenges. #858's original free-card arm predates the intervening Card week changes and provides historical context for this new free-card run. [Slice 1a baseline](858-card-week-balance.md)

After `npm ci` in each detached worktree, the commands were:

```bash
npm run soak -- --personas all --card-week --pack au --difficulties easy,normal,hard --seasons 1 --seeds 20 --jobs 4 --json work/870-before.json --report work/870-before.md
npm run soak -- --personas all --card-week --pack au --difficulties easy,normal,hard --seasons 1 --seeds 20 --jobs 4 --json work/870-after.json --report work/870-after.md
```

The comparison measures #869 as shipped. AFTER charges the fee on recruitment and on later plays that upgrade the player. Both arms can charge a release payout when replacing a player. The fee commit also requires the bot to keep its recruiting reserve after the play, so the paired differences include that policy change. [Spec 3](card-week-specs-draft.md#spec-3-player-cards-versus-free-agency)

Both soaks exited 0 with zero reported persona problems. All 480 careers reached season close after 14 regular rounds and 25 calendar intervals. Season-close statistics include the 3 BEFORE and 5 AFTER careers that ended in sackings.

## Results

Each cell reads BEFORE → AFTER. Values are career means ± sample standard deviation, except premierships, which are finals titles as a count and rate. Overall is 240 paired careers and each persona/difficulty row is 20. Cash R7 is the balance after regular round 7 settles. League wins and ladder place come from the 14 regular rounds. Player-card counts use `cardsKept.player` and `cardsPlayed.player`, including repeat keeps and upgrade plays and excluding dilemma cards.

**Cash-blocked cards and unaffordable holding weeks:** unavailable in both arms for every cohort. The prescribed soak records counts of keep and play actions by kind and two cash snapshots. It does not record refusal reasons, per-tier play counts or card-in-hand balances by week. Keeps less plays is the difference between action counts, so it cannot identify individual unplayed cards or assign their outcomes to cash, a recruiting reserve, cap room or another cause.

| Cohort | Cash R7 ($k) | Cash at close ($k) | Player cards kept | Player cards played | Keeps less plays |
| --- | --- | --- | --- | --- | --- |
| Overall | 94.87 ± 51.70 → 64.48 ± 37.42 | 158.29 ± 86.85 → 83.38 ± 58.99 | 14.51 ± 4.71 → 15.05 ± 5.44 | 12.94 ± 4.11 → 9.53 ± 2.81 | 1.57 ± 2.16 → 5.53 ± 6.34 |
| min-maxer / easy | 58.58 ± 5.93 → 61.50 ± 5.67 | 79.47 ± 18.64 → 65.90 ± 10.16 | 19.65 ± 3.12 → 20.15 ± 3.48 | 14.20 ± 3.93 → 6.85 ± 2.16 | 5.45 ± 2.42 → 13.30 ± 3.67 |
| min-maxer / normal | 61.90 ± 4.91 → 62.32 ± 4.95 | 66.62 ± 13.44 → 62.20 ± 6.71 | 18.90 ± 2.47 → 23.40 ± 2.14 | 15.60 ± 3.07 → 6.65 ± 2.32 | 3.30 ± 2.25 → 16.75 ± 2.73 |
| min-maxer / hard | 61.16 ± 4.88 → 60.21 ± 6.51 | 59.91 ± 14.88 → 60.63 ± 6.32 | 20.80 ± 2.44 → 23.75 ± 2.97 | 18.10 ± 2.07 → 7.70 ± 2.23 | 2.70 ± 1.87 → 16.05 ± 3.72 |
| casual-weekly / easy | 160.84 ± 22.79 → 113.62 ± 24.67 | 262.65 ± 27.52 → 164.16 ± 41.13 | 9.90 ± 2.83 → 10.05 ± 2.33 | 8.70 ± 2.90 → 8.30 ± 2.08 | 1.20 ± 1.74 → 1.75 ± 2.05 |
| casual-weekly / normal | 132.19 ± 20.80 → 82.37 ± 25.09 | 224.48 ± 31.49 → 110.92 ± 45.75 | 10.70 ± 2.41 → 10.85 ± 2.46 | 10.30 ± 2.32 → 10.10 ± 2.10 | 0.40 ± 1.05 → 0.75 ± 1.45 |
| casual-weekly / hard | 118.84 ± 18.70 → 64.72 ± 22.31 | 211.11 ± 33.48 → 88.63 ± 38.40 | 11.65 ± 2.70 → 12.30 ± 2.00 | 11.10 ± 2.34 → 10.30 ± 1.66 | 0.55 ± 1.05 → 2.00 ± 2.18 |
| newcomer / easy | 168.09 ± 22.48 → 119.81 ± 28.94 | 276.95 ± 24.05 → 177.22 ± 36.54 | 10.35 ± 2.16 → 9.80 ± 2.42 | 9.25 ± 2.27 → 8.55 ± 2.42 | 1.10 ± 1.52 → 1.25 ± 1.48 |
| newcomer / normal | 139.08 ± 17.15 → 85.18 ± 29.66 | 235.87 ± 25.40 → 117.02 ± 46.55 | 10.40 ± 2.16 → 10.60 ± 1.98 | 9.70 ± 2.13 → 10.10 ± 2.36 | 0.70 ± 1.30 → 0.50 ± 1.05 |
| newcomer / hard | 127.39 ± 20.55 → 65.52 ± 28.12 | 221.30 ± 29.77 → 93.08 ± 43.71 | 12.40 ± 2.60 → 12.45 ± 3.07 | 11.85 ± 2.37 → 11.40 ± 2.35 | 0.55 ± 0.89 → 1.05 ± 1.36 |
| careless / easy | 43.88 ± 22.90 → 21.70 ± 11.82 | 87.22 ± 26.61 → 24.13 ± 11.61 | 17.20 ± 3.07 → 15.45 ± 3.07 | 15.35 ± 3.44 → 11.65 ± 2.83 | 1.85 ± 1.95 → 3.80 ± 2.42 |
| careless / normal | 37.65 ± 17.87 → 18.07 ± 9.27 | 95.18 ± 32.54 → 17.89 ± 12.98 | 16.60 ± 3.42 → 15.75 ± 2.27 | 16.15 ± 3.54 → 11.40 ± 2.68 | 0.45 ± 0.89 → 4.35 ± 2.08 |
| careless / hard | 28.84 ± 14.31 → 18.74 ± 8.20 | 78.70 ± 35.95 → 18.76 ± 20.15 | 15.60 ± 2.95 → 16.05 ± 2.26 | 14.95 ± 3.05 → 11.30 ± 1.38 | 0.65 ± 1.42 → 4.75 ± 2.59 |

| Cohort | League wins | Ladder place | Premierships | Strikes |
| --- | --- | --- | --- | --- |
| Overall | 8.27 ± 2.58 → 7.92 ± 2.61 | 2.19 ± 1.86 → 2.44 ± 1.97 | 127/240 (52.9%) → 106/240 (44.2%) | 0.17 ± 0.44 → 0.19 ± 0.48 |
| min-maxer / easy | 10.45 ± 1.90 → 9.60 ± 2.16 | 1.15 ± 0.49 → 1.60 ± 1.19 | 14/20 (70.0%) → 12/20 (60.0%) | 0.00 ± 0.00 → 0.10 ± 0.31 |
| min-maxer / normal | 9.00 ± 2.08 → 7.95 ± 2.11 | 1.45 ± 1.19 → 2.10 ± 1.83 | 11/20 (55.0%) → 5/20 (25.0%) | 0.35 ± 0.59 → 0.15 ± 0.37 |
| min-maxer / hard | 8.05 ± 2.19 → 6.35 ± 2.81 | 2.10 ± 1.55 → 3.70 ± 2.74 | 8/20 (40.0%) → 7/20 (35.0%) | 0.10 ± 0.31 → 0.30 ± 0.57 |
| casual-weekly / easy | 8.50 ± 2.52 → 8.75 ± 2.27 | 2.10 ± 1.55 → 1.80 ± 1.32 | 13/20 (65.0%) → 14/20 (70.0%) | 0.20 ± 0.52 → 0.05 ± 0.22 |
| casual-weekly / normal | 7.70 ± 2.00 → 7.90 ± 1.92 | 2.45 ± 1.73 → 2.25 ± 1.41 | 9/20 (45.0%) → 8/20 (40.0%) | 0.05 ± 0.22 → 0.05 ± 0.22 |
| casual-weekly / hard | 6.90 ± 3.13 → 6.35 ± 3.01 | 3.65 ± 2.91 → 3.50 ± 2.37 | 6/20 (30.0%) → 5/20 (25.0%) | 0.35 ± 0.59 → 0.45 ± 0.83 |
| newcomer / easy | 8.05 ± 2.61 → 8.25 ± 2.51 | 2.10 ± 1.71 → 2.05 ± 1.73 | 11/20 (55.0%) → 11/20 (55.0%) | 0.15 ± 0.37 → 0.10 ± 0.31 |
| newcomer / normal | 7.05 ± 2.39 → 7.10 ± 2.38 | 3.00 ± 2.25 → 3.00 ± 2.34 | 11/20 (55.0%) → 10/20 (50.0%) | 0.35 ± 0.59 → 0.20 ± 0.52 |
| newcomer / hard | 7.65 ± 2.41 → 7.50 ± 2.12 | 2.25 ± 1.65 → 2.25 ± 1.65 | 9/20 (45.0%) → 5/20 (25.0%) | 0.10 ± 0.31 → 0.10 ± 0.31 |
| careless / easy | 10.05 ± 2.09 → 9.65 ± 2.01 | 1.35 ± 0.67 → 1.60 ± 1.10 | 9/20 (45.0%) → 13/20 (65.0%) | 0.00 ± 0.00 → 0.15 ± 0.37 |
| careless / normal | 8.85 ± 2.06 → 8.55 ± 2.42 | 1.55 ± 1.47 → 2.10 ± 1.89 | 16/20 (80.0%) → 10/20 (50.0%) | 0.05 ± 0.22 → 0.15 ± 0.49 |
| careless / hard | 7.00 ± 2.96 → 7.05 ± 3.14 | 3.15 ± 2.32 → 3.30 ± 2.23 | 10/20 (50.0%) → 6/20 (30.0%) | 0.30 ± 0.66 → 0.45 ± 0.69 |

## Recommended multiples

- **Common.** Now 1× ($8k Local). Suggested 1×. This keeps the lowest entry price at one match base. Only 1 of 240 careers was below the base fee at round 7, before any release payout or reserve.
- **Rare.** Now 2× ($16k Local). Suggested 2×. All careers still used player cards, and aggregate use dropped materially. The counts provide no Rare-specific evidence for moving the middle price.
- **Gold.** Now 3× ($24k Local). Suggested 3×. At round 7, 47 of 240 careers were below even the base price, so the top price can already require saving. The run cannot tell how often that affected a Gold offer.

No change is recommended. No follow-up tuning issue was opened. This run covers Local League, and the recommendations retain the current multiples in all divisions.

## Match fingerprints

The pinned Card-week-off SHA-256 tests passed on both measured commits and the report branch. The fingerprint covers match sheets, options and results.

| Seed | SHA-256 |
| --- | --- |
| 577 | `bc92f66b85783f532e15779d3678a762d416afb72e38879f4c2098ddb3114ea8` |
| 911 | `58f76cb2bd5040efffd523612bec4f845bec560bb353740a88d0999a5f717d62` |
