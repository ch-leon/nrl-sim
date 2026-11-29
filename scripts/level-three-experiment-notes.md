# #900: repeat-copy Level III experiment

Use the exact staff-off #858 runner tree (gameplay base `1a27a05e`, QA runner
`1688874b`). The normal application loader and saved JSON schema are unchanged.
The dedicated Vite QA config accepts the exact, SHA-256-pinned source for
`cardWeek.ts` and overlays three detached pick-result calls. It has no build
mode. Fresh one-season normal slots only; do not load somebody's existing save.

Both arms count successful card actions with the native take/play/discard
receipts. They track the retained live lineage of a card and separately trace
ordinary trait credit. A third repeat which would have created III is kept in
the four-copy arm, with its exact native pick expenditure (one keep, not an
extra offer), but it does not replay Level II or give a duplicate reward. The
fourth eligible repeat uses its unchanged normal III action. First grants,
two-copy effects, a rejected pick, and additive trait progression are native.
A clone calculated for the offer preview cannot move the committed ledger.

Counts use accepted, retained copies (including a banked copy); the scratch
ledger is not in the save and should not be treated as a production migration.
A normal new career is deterministic. The experiment cannot resume its ledger
from an arbitrary mid-season save and does not attempt long-lived progression.
The bots still see regular offer text. Changed eligibility and later draws are
part of the intervention, not initial seed mismatch.

```sh
./node_modules/.bin/vitest run --config scripts/vite-level-three-experiment.config.mts tests/qa/cardWeekLevelThreeExperiment.test.ts
./node_modules/.bin/vite-node --config scripts/vite-level-three-experiment.config.mts scripts/soak.ts -- --personas all --card-week --level-three-copies three --pack au --difficulties easy,normal,hard --seasons 1 --seeds 8 --shard 1/4 --json camp-au-three-1.json
```

Use independent `--shard 1/4` through `4/4` processes. Use the same seeds,
packs, personas, difficulties and optional event flags as #858 for both arms
and both cohorts. The official #858 outcomes are an integrity control, not a
substitute for running new paired cohorts.
