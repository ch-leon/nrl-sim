# Australian League Career baseline before geography removal

Issue [#1148](https://github.com/ch-leon/nrl-sim/issues/1148), source
[544b2bf0](https://github.com/ch-leon/nrl-sim/commit/544b2bf0). Normal difficulty,
AU, seed 573, two production seasons in Local, no player recruiting or optional
competition entries. The existing League Career harness settled 50 intervals,
36 player matches and six save round-trips. It reported zero problems and
finished at the season-three entry.

Run on the recorded source with its lockfile dependencies:

```sh
npx vite-node scripts/qa-league-career.ts --pack au --seed 573 --seasons 2 --out e2e-output/au-baseline
```

| Completed season | League W–D–L | Population at next entry | Retirements | Births | Renewals | Expiries |
| --- | --- | ---: | ---: | ---: | ---: | ---: |
| 1 | 8–2–4 | 437 | 54 | 15 | 1 | 3 |
| 2 | 5–4–5 | 407 | 46 | 16 | 1 | 2 |

Measure the ordinary free agents in the harness's saved snapshots using
`overallRating` (mean of the four shown position stats). The opening and annual
ordinary markets held 12 each. Academy prospects are excluded here.

| Snapshot | Ordinary players | Mean overall | Range | Five stars |
| --- | ---: | ---: | --- | ---: |
| Initial league gate | 12 | 50.81 | 41–63.5 | 0 |
| Season 2 accepted | 12 | 56.88 | 41.75–67 | 0 |
| Season 3 accepted | 12 | 56.38 | 41.25–71.25 | 0 |

This career witness covers the first two seasons. The sample below separately
measures the quality generator at each facility level. The
[star bands spec](../specs/star-bands.md#what-a-coach-should-see-by-stage) records
the broader long-career history. The
[fixed player specification](https://github.com/ch-leon/nrl-sim/blob/e923d1a8d793ac4e0bca85cfceedb8f73bb1dd8c/docs/specs/one-league-world-and-fixed-players.md)
sets the later rollout comparisons.

The same seed after geography removal produced an identical career report. The
only differences in each of the six saved snapshots were the removed hometown
field and the removed rival coordinates.

## Opening-market reference for the roster draw

With geography removed and the existing generators still active, run
`prepareLeagueCareer` for seeds 1–64 in each difficulty using standard Local
starts and default facilities. Measure every ordinary unsigned player with
`overallRating`, `starsForOverall`, `signingFee` and `capRoomFor`. All 12 opening
free agents in all 192 careers met both cash and cap checks individually.

| Difficulty | Players | Mean overall | Overall range | 2½–3½ stars | Five stars | Fee range | Positions per pool | Best affordable overall |
| --- | ---: | ---: | --- | ---: | ---: | --- | --- | --- |
| Easy | 768 | 51.76 | 33.25–70.25 | 617 | 0 | $11,500–$32,300 | 5–9 | 56.75–70.25 |
| Normal | 768 | 51.76 | 33.25–70.25 | 617 | 0 | $11,500–$32,300 | 5–9 | 56.75–70.25 |
| Hard | 768 | 52.16 | 33.5–70 | 638 | 0 | $11,800–$32,300 | 4–9 | 55.5–70 |

## Recruit quality at four club setups before geography removal

Measured on AU at `544b2bf0`, following the star-bands spec's direct-generator
method. Start `makeRng(573)` separately for each row and draw 3,000 ordinary
free agents with `generateFreeAgent(rng, poolTarget(settings))`, leaving age and
position unconstrained. Use reputation 30 unless shown. Only the listed
facilities are present. The fee is the regular cash price from `signingFee`
with that row's Scout Office discount. These samples show the pool generator's
range and tail before availability, shortlist discovery or salary-cap checks.

| Club setup | Generator target | Mean overall | Overall range | Five stars | Signing fee range | Annual salary range |
| --- | ---: | ---: | --- | ---: | --- | --- |
| New club | 52 | 52.03 | 32.75–71.25 | 0 of 3,000 | $11,900–$33,900 | $11,900–$33,900 |
| Scout Office L3 | 61 | 61.04 | 43.25–79.5 | 0 of 3,000 | $10,080–$35,560 | $14,400–$50,800 |
| Scout Office and Academy L3 | 68.5 | 69.12 | 50.75–87.5 | 106 of 3,000 | $11,480–$49,630 | $16,400–$70,900 |
| Scout Office and Academy L3, reputation 100 | 75.5 | 76.10 | 56.25–95.5 | 669 of 3,000 | $13,020–$66,010 | $18,600–$94,300 |

| Club setup | 1½ stars | 2 | 2½ | 3 | 3½ | 4 | 4½ | 5 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| New club | 69 | 360 | 739 | 1,026 | 643 | 163 | 0 | 0 |
| Scout Office L3 | 0 | 4 | 202 | 673 | 1,062 | 852 | 207 | 0 |
| Scout Office and Academy L3 | 0 | 0 | 0 | 145 | 586 | 1,189 | 974 | 106 |
| Scout Office and Academy L3, reputation 100 | 0 | 0 | 0 | 3 | 111 | 755 | 1,462 | 669 |

All nine positions appeared in each sample.
