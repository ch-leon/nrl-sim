# Balance & Tuning

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Current tuning context

Source snapshot reviewed 2026-11-11 at <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Strategy counters, own-style fit and the Tight rebuild are enabled. Expansive remains an open balance question in the dated roadmap; the reported roughly 41% level-rating win share is historical diagnostic context, not a new measurement from this pass. From 2026-11-11, new careers use Handling/Kicking, a four-stat overall, Strength-weighted offloads and XP-based growth. Re-check match and rival outcomes after the remaining progression report and tuning pass. Do not retune star bands or XP amounts outside that pass.

[Counter acceptance report](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/status/2026-11-counters.md) records the switch-on's neutral matrix, full-fit controls, round robin and soak. [Expansive Speed diagnostic](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/balance/plans/expansive-speed.md) explains the source hypothesis and controls. Counter acceptance requires 500 consecutive seeds in both orientations (1,000 matches per cell), signed neutral swings and the specified full-fit bounds. Preserve those requirements rather than substituting the general runner's lower exploratory sample counts.

Useful plan routes: <code>balance/plans/counters-matrix.json</code>, <code>counters-full-fit.json</code>, <code>counters-round-robin.json</code>, <code>expansive-speed.json</code> and <code>expansive-edge.json</code>. Inspect each plan before choosing it. Experimental Expansive switches in counters.ts remain off; do not mistake available knobs for adopted tuning.

No experiment result, verdict or tuning change was created during this review. The procedure below remains the runbook.

## How to run a useful experiment

Source review: 2026-11-07. [Balance runner guide](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/balance/README.md) · [Tuning reference](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/docs/specs/BAK-208-tuning.md). No balance run was performed in this documentation pass.

Use this area when a tuning question needs evidence. Do not catalogue every knob before there is a reason.

### 1. State the question and establish the baseline

- Write the question, hypothesis, and decision target before changing values. Identify the relevant knob(s) from <code>docs/specs/BAK-208-tuning.md</code>; use <code>npm run balance -- --list</code> to see current names and values.
- Select a plan that represents the live situation being changed, with scenarios covering relevant style, squad, fatigue/legs, rating, weather, or tactics effects. Use an experiment plan under <code>balance/plans/experiments/</code> for ad-hoc work; retain the plan with the run.
- Include the plan's baseline (the runner runs an empty-override baseline automatically). Compare candidate variants to that baseline and, where applicable, the previous run of the same plan. Keep the source commit in view; report first line of report (commit), plan, and run folder.
- Use many seeds because one match is one seed and randomness matters. The README calls 20 a fair measurement and recommends 40+ for rare events; follow any plan-specific signed-off seed counts. Counter acceptance plans and soaks can have stricter fixed sample designs that must be preserved.

### 2. Validate the plan before spending compute

- Run <code>npm run balance -- --check --plan balance/plans/<plan>.json</code>.
- Expected: the cell count (variants × scenarios) or actionable errors for misspelled knobs/unknown presets. Correct validation errors before running.
- Estimate runtime from cells × seeds × roughly 0.75 seconds per whole-match seed, divided by jobs; use <code>--jobs</code> within available cores.

### 3. Run and preserve the experiment

- Run <code>npm run balance -- --plan balance/plans/<plan>.json --jobs 4</code>; add <code>--previous <earlier-run-folder></code> when comparing a previous same-plan report. Use <code>--seeds N</code> only if the study design permits overriding plan counts.
- If interrupted, resume with <code>npm run balance -- --resume balance/runs/<run-folder> --jobs 4</code>; completed cells are not rerun.
- For career-level outcomes that the harness cannot measure, use the documented soak command/design (for example <code>npm run soak -- --live-rivals --seasons 3 --seeds 20 --difficulties normal --jobs 4</code>). For sharded acceptance soaks, pool all seven shards and enforce the complete 140-case guard; a single shard is incomplete evidence.
- Only publish a completed run with <code>scripts/balance-log.sh publish balance/runs/<run></code> when the workflow/owner’s push authorization is available. This writes to the <code>balance-log</code> branch and updates its index.

### 4. Read metrics and issue a verdict

- Read <code>balance/runs/<run>/report.md</code>, including per-scenario tables, baseline deltas, targets, and starred changes. <code>*</code> means change is beyond luck (>2 standard errors, only judged with at least 8 matches per row); no star means the difference may be noise.
- Counts are per match and both sides combined (stretches are scaled to 14 minutes). Check target markers (✓, ↑, ↓), Home win, wrestle seconds, end legs, sin bins, short-handed minutes, and bin swing as relevant. Use <code>results*.jsonl</code> for per-side events, detailed counts, and standard errors.
- For a positive verdict, state whether the target was met and whether the observed change exceeds the harness’s noise threshold. For a negative verdict, state which target failed and the direction of the miss.
- <b>Inconclusive:</b> use this when the direction is plausible but not beyond luck, the sample is below the plan’s required size, key evidence is missing, or outcomes conflict across relevant scenarios. Do not promote a knob based on an unstarred difference. Increase seeds (or run the specified acceptance/soak evidence) and reassess.
- Report exactly: run folder, plan, source commit, report tables/metrics as written, verdict (pass/fail/inconclusive), and any remaining evidence needed. Do not round or reinterpret acceptance values; preserve plan-specific seed/orientation rules and checkers.

### 5. Acceptance-plan safeguards

For committed counter acceptance plans, run the prescribed plan and then the corresponding checker, for example <code>npx vite-node scripts/check-counters.ts -- <kind> <run-dir></code>. The checker rejects missing, duplicate, or undersized evidence and applies the defined acceptance bounds. For counter soak comparisons, use <code>python3 scripts/check-counters-soak.py <main.json> <enabled.json></code> and include both six-row tables in the PR. Preserve the documented paired-seed, both-orientation, fit fixture, seed-block, and full-soak requirements; do not substitute a different baseline or a partial shard.

## Experiment record template

- Question and hypothesis:
- Systems and knobs:
- Build / commit:
- Plan and seed set:
- Simulation count:
- Baseline:
- Target metric and acceptance criteria:
- Settings / candidate values:
- Evidence links and results:
- Verdict: Ongoing / Adopt / Reject / Inconclusive.
- Rationale, caveats and follow-up:

<b>Ongoing</b> means evidence collection is still in progress. <b>Inconclusive</b> means the completed evidence cannot support a decision. Adopt records a conclusion; changing shipped defaults is a separate code change with the normal review process.

Every tuning knob and every balance experiment, with results and verdicts.

[Tuning Knobs](../tuning-knobs/README.md)

[Experiments](../experiments/README.md)
