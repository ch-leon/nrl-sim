# Silver City opening trials

**12 December 2026 · Playtest prototypes, default off.** [Tracker #1271](https://github.com/ch-leon/nrl-sim/issues/1271) still needs the paired human test. No coach observations or rollout decision are implied by the automated checks.

For [#1272](https://github.com/ch-leon/nrl-sim/issues/1272), keep the ordinary `?labs=1` link for both groups. Read the note aloud to the briefed group. Use the same build, empty library, Normal difficulty and counterbalanced Silver City presets for the eight coaches.

## Separate follow-ups

For a later trial, append `&derbyTrial=warning` to the Labs link. Enable Card Week, choose Roguelite and select Silver City thin or ready. Only season one of those saved presets responds. Removing the parameter returns to the existing view, including on resume. No switch is saved and the query alone cannot change a draw, selection, booking, reward or match.

- `warning` ([#1273](https://github.com/ch-leon/nrl-sim/issues/1273)) shows the pending Week 5 offer on the opening screen before the first flip. The Round 2 fixture and projected starting halfback come from the saved calendar and the current lineup. The invitation still requires completing camp.
- `cover` ([#1274](https://github.com/ch-leon/nrl-sim/issues/1274)) shows a conditional line on a revealed recruit when a legal signing changes who could replace Finn. Check the reveal, priced pack, Cards and Play confirmation. In thin, the $8,000 hooker Bodhi Stampton frees Hayden Paewai. In ready, Clancy Tacklebox stays first cover and there is no extra line. Try this on its own if coaches want cover but miss the effect of signing in another position.
- `recap` ([#1275](https://github.com/ch-leon/nrl-sim/issues/1275)) adds one line to the existing Round 2 report. Use it if coaches have trouble identifying who started at halfback. For a watched match or Skip, open **Report** at full time. A resumed fixture uses the original kick-off sheets. Keep leaves the coach free to select someone else. A booking alone proves no attendance. Forfeits, missing sheets, an uncovered slot or a different fixture cannot supply a starter. Headless fast-forward still opens no report.

To compare more than one cue after their individual tests, use `?labs=1&derbyTrial=warning,cover,recap`.

Keep these cues off for the spoken comparison. First check whether at least three of four briefed coaches name a need before the reveal and link the different cover to a signing or camp decision, and whether that exceeds the control count. A first tap alone does not qualify.

## Verification

`npx vitest run tests/systems/silverCityTrial.test.ts tests/ui/silverCityTrial.test.ts tests/ui/silverCityRecap.test.ts tests/ui/screens/matchReport.test.ts --maxWorkers=1 --minWorkers=1` covers eligibility, reload, fixture uncertainty, availability and the unchanged control. `CHROMIUM_PATH=/path/to/chromium node scripts/qa-founding-previews.mjs` checks both presets at 320×568, 375×667, 667×375 and 844×390 with Normal and Larger text. The warning was visible before any flip at all 16 combinations. Separate cover checks passed on the same 16 combinations, including opening and cancelling Play without spending or booking.
