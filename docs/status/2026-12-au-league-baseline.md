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

This is a reproducible single-seed witness for the geography change. The
[star bands spec](../specs/star-bands.md#what-a-coach-should-see-by-stage)
records the broader AU/UK and recruitment-quality measurements. For catalogue
comparison, run the multi-seed cohorts and facility cases in the
[fixed player specification](https://github.com/ch-leon/nrl-sim/blob/e923d1a8d793ac4e0bca85cfceedb8f73bb1dd8c/docs/specs/one-league-world-and-fixed-players.md).

The same seed after geography removal produced an identical career report. The
only difference in each of the six saved snapshots was the removal of the
optional hometown field.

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
