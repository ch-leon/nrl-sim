# Silver City fixture check and coach record

**12 December 2026 · [#1272](https://github.com/ch-leon/nrl-sim/issues/1272) · Human comparison pending**

## Automated fixture

`npx vite-node scripts/qa-silver-city.ts` printed local gameplay revision `ed8224e78a738eb45b6977e8c782219841d5bf57`. Repeat on the build used with coaches and record its revision. The script fails on any difference in pack across runs, fees, projected cover, rating, kick-off starter or trial recap. It checks a saved, held fixture for each decision and writes two untracked report examples to `e2e-output/recruitment-reports/`.

Both season-one Silver City presets used seed 941, Normal difficulty, an empty library, $60,000 and the default lineup. The eight cards were hooker, prop, Coach’s Office blueprint, cash injection, stamina training, Assistant Coach, Rare fullback and Analyst, in that order. These checks applied only the listed signings in pack order. Send completed the Showground contest. Keep left Finn available.

| Founding signings | Cash spent | Thin, Send | Ready, Send | Both presets, Keep |
| --- | ---: | --- | --- | --- |
| None | $0 | Reg Tie-Up, 24 | Clancy Tacklebox, 50 | Finn Marlow |
| Hooker | $8,000 | Hayden Paewai, 38 | Clancy Tacklebox, 50 | Finn Marlow |
| Fullback | $16,000 | Deakin Thornwell, 32 | Clancy Tacklebox, 50 | Finn Marlow |
| All three | $32,000 | Hayden Paewai, 38 | Clancy Tacklebox, 50 | Finn Marlow |

All 16 starters matched the Week 6 kick-off sheets. Ratings are effective halfback ratings at Week 5. Both hooker cases checked through a held-match reload retained their original sheets. The results establish the fixture only.

## Human record

Use the [spoken protocol](https://github.com/ch-leon/nrl-sim/blob/ffdd74a24747e47a75281c296775626a49c91e4b/docs/plans/2026-12-12-silver-city-derby.md) with `?labs=1`. Leave all [extra cues](../specs/silver-city-trials.md) off. Bring no cards from the library. Allow all signings and other choices. Record the revision, date and pack once per build. Recheck the fixture on a changed build before combining results.

Copy this row for **each run**. Use anonymous IDs. In each group, numbers 1 and 2 start thin and numbers 3 and 4 start ready. Each coach then swaps presets and keeps their original briefing.

| Coach ID, group, preset, order | Need in their words before flip | First signing, fees, deferred options and why | Predicted cover before Week 5 offer | Send or Keep and why | Actual halfback, injury or manual changes | What changed between runs and why |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

Count a coach once if they name a need before the reveal and connect the different cover to a signing or camp decision. A first tap alone is insufficient. Record everyone who buys all three or chases the permanent card regardless of cover.

| Group | Coaches observed | Qualified coaches | Bought all three | Chased unlock regardless |
| --- | --- | --- | --- | --- |
| Spoken briefing | Pending | Pending | Pending | Pending |
| Current opening | Pending | Pending | Pending | Pending |

Try the warning if at least three briefed coaches qualify and they outnumber controls. If both groups adapt or the result is unclear, keep the current opening. If coaches want cover but miss the connection, test the signing cue separately. If everyone buys all three or pursues the unlock regardless, record why and consider a later last-keep choice. No rollout decision has been made.
