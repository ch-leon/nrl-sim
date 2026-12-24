# Balance: plays

What is a playbook worth, and do its plays finish (#326, #1813)? The home side takes set plays into the match; the away side is the same nine on the same attack style without them. Each style with its own family (Balanced and Tight share the direct plays), then each play alone in the style it leans to, with every man on both sides at footy IQ 50, 60 and 70 and every other stat at 60. The 'IQ 50 v 60' rows put the side with plays ten points short of the other; the 'no plays' rows beside them say what the ten points cost on their own. Every row plays each seed both ways round, so the points share is over twice the seeds. Read the Set plays table at the top of the report: how each launch ended, and its metres beside ordinary plays from the same spots. The targets are in docs/specs/326-set-plays-that-work.md.

**commit** ca9e735 · **branch** claude/project-thread-352gur · **started** 2026-12-24T02:14:34.803Z

500 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## Set plays

Points share is the tracked side's wins plus half its draws. The endings are shares of the launches. Metres run to the end of the play and set each launch beside ordinary plays off the same restart, tackle and 10 m of field, by the side itself and by the other side; ± is one standard error. Kick plays have no metres. The rules are in balance/README.md.

| Scenario | Variant | Side | Play | Points share | Launches a match | Came off | Broke down | Intercepted | Tackled first | Fell apart | Metres | Ordinary, same side | Ordinary, other side | Try | Ordinary try, same side | Ordinary try, other side |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Balanced, direct plays, IQ 50 | baseline | home | Block play | 49.8% ± 1.5% | 3.42 | 58.0% | 23.0% | 0.1% | 6.5% | 12.4% | 7.9 ± 0.2 | 9.1 ± 0.2 | 9.0 ± 0.1 | 2.9% | 3.0% | 3.2% |
| Balanced, direct plays, IQ 50 | baseline | home | Inside ball | 49.8% ± 1.5% | 2.08 | 64.9% | 15.3% | 0.0% | 7.6% | 12.2% | 6.6 ± 0.2 | 7.4 ± 0.2 | 7.2 ± 0.1 | 12.6% | 13.7% | 14.7% |
| Balanced, direct plays, IQ 50 | baseline | home | Short-side raid | 49.8% ± 1.5% | 0.48 | 19.7% | 20.1% | 0.0% | 4.6% | 55.6% | 7.4 ± 0.4 | 7.5 ± 0.2 | 7.9 ± 0.1 | 13.0% | 10.3% | 10.9% |
| Tight, direct plays, IQ 50 | baseline | home | Inside ball | 47.5% ± 1.5% | 2.09 | 69.0% | 11.1% | 0.0% | 7.5% | 12.3% | 6.5 ± 0.2 | 7.5 ± 0.2 | 6.9 ± 0.1 | 14.1% | 14.5% | 13.7% |
| Tight, direct plays, IQ 50 | baseline | home | Block play | 47.5% ± 1.5% | 3.49 | 62.3% | 17.2% | 0.1% | 8.3% | 12.1% | 7.8 ± 0.2 | 9.1 ± 0.2 | 8.4 ± 0.1 | 2.7% | 3.3% | 2.6% |
| Tight, direct plays, IQ 50 | baseline | home | Short-side raid | 47.5% ± 1.5% | 0.50 | 17.1% | 27.4% | 0.2% | 4.6% | 50.7% | 7.6 ± 0.3 | 8.1 ± 0.2 | 7.8 ± 0.1 | 7.2% | 8.3% | 7.6% |
| Expansive, width plays, IQ 50 | baseline | home | Second-man play | 50.8% ± 1.5% | 2.91 | 7.2% | 40.4% | 0.2% | 7.4% | 44.8% | 7.1 ± 0.1 | 8.5 ± 0.2 | 8.3 ± 0.1 | 4.3% | 6.3% | 6.2% |
| Expansive, width plays, IQ 50 | baseline | home | Cut-out to the winger | 50.8% ± 1.5% | 3.40 | 16.4% | 30.4% | 0.5% | 6.6% | 46.1% | 9.2 ± 0.2 | 8.8 ± 0.2 | 8.3 ± 0.1 | 7.4% | 6.8% | 7.1% |
| Kick-chase, kicking plays, IQ 50 | baseline | home | Kick-pass to the corner | 53.7% ± 1.5% | 1.71 | 60.4% | 32.7% | 0.0% | 0.2% | 6.7% | — | — | — | 21.1% | 20.1% | 18.9% |
| Kick-chase, kicking plays, IQ 50 | baseline | home | Chip and chase | 53.7% ± 1.5% | 1.46 | 57.3% | 37.0% | 0.0% | 0.0% | 5.6% | — | — | — | 1.5% | 1.3% | 2.5% |
| All-out, razzle plays, IQ 50 | baseline | home | The long ball | 50.6% ± 1.5% | 2.22 | 26.7% | 38.0% | 0.7% | 2.6% | 32.0% | 6.5 ± 0.2 | 7.9 ± 0.4 | 7.9 ± 0.2 | 3.2% | 6.9% | 5.9% |
| All-out, razzle plays, IQ 50 | baseline | home | The Rambo | 50.6% ± 1.5% | 0.58 | 63.2% | 31.6% | 0.0% | 0.0% | 5.2% | 6.6 ± 0.2 | 8.1 ± 0.5 | 8.0 ± 0.2 | 16.0% | 23.4% | 25.7% |
| Block play alone, IQ 50 | baseline | home | Block play | 48.6% ± 1.5% | 3.82 | 62.3% | 17.4% | 0.1% | 8.0% | 12.3% | 7.6 ± 0.1 | 8.9 ± 0.2 | 8.3 ± 0.1 | 2.6% | 3.4% | 2.8% |
| Inside ball alone, IQ 50 | baseline | home | Inside ball | 51.0% ± 1.6% | 3.36 | 72.1% | 10.6% | 0.1% | 6.2% | 11.1% | 7.2 ± 0.1 | 7.9 ± 0.1 | 7.5 ± 0.1 | 8.7% | 9.9% | 9.3% |
| Short-side raid alone, IQ 50 | baseline | home | Short-side raid | 51.0% ± 1.5% | 2.32 | 21.9% | 18.7% | 0.1% | 3.7% | 55.6% | 7.8 ± 0.2 | 8.4 ± 0.1 | 8.3 ± 0.1 | 12.7% | 11.6% | 11.3% |
| Cut-out to the winger alone, IQ 50 | baseline | home | Cut-out to the winger | 52.1% ± 1.5% | 4.17 | 15.1% | 30.8% | 0.6% | 6.9% | 46.5% | 9.1 ± 0.1 | 8.7 ± 0.2 | 8.2 ± 0.1 | 7.5% | 8.2% | 7.9% |
| Second-man play alone, IQ 50 | baseline | home | Second-man play | 48.8% ± 1.5% | 4.07 | 8.3% | 41.4% | 0.3% | 7.6% | 42.4% | 7.3 ± 0.1 | 8.3 ± 0.1 | 8.1 ± 0.1 | 5.2% | 7.2% | 6.6% |
| Block shift alone, IQ 50 | baseline | home | Block shift | 51.1% ± 1.5% | 3.10 | 5.7% | 43.2% | 0.1% | 8.4% | 42.7% | 6.6 ± 0.1 | 7.8 ± 0.2 | 7.8 ± 0.1 | 8.6% | 11.5% | 11.3% |
| Kick-pass to the corner alone, IQ 50 | baseline | home | Kick-pass to the corner | 55.1% ± 1.5% | 1.91 | 61.1% | 32.8% | 0.0% | 0.2% | 5.9% | — | — | — | 22.0% | 17.1% | 18.7% |
| Chip and chase alone, IQ 50 | baseline | home | Chip and chase | 50.0% ± 1.5% | 1.70 | 59.4% | 35.6% | 0.0% | 0.0% | 5.0% | — | — | — | 1.5% | 2.3% | 2.9% |
| The Rambo alone, IQ 50 | baseline | home | The Rambo | 49.5% ± 1.5% | 1.26 | 64.1% | 32.9% | 0.0% | 0.0% | 3.0% | 5.8 ± 0.2 | 7.2 ± 0.5 | 7.1 ± 0.2 | 12.5% | 15.0% | 16.8% |
| The long ball alone, IQ 50 | baseline | home | The long ball | 49.0% ± 1.5% | 2.46 | 23.3% | 37.5% | 0.8% | 2.6% | 35.8% | 6.6 ± 0.1 | 7.3 ± 0.3 | 8.3 ± 0.2 | 5.2% | 7.1% | 9.2% |
| Balanced, direct plays, IQ 60 | baseline | home | Block play | 46.0% ± 1.5% | 3.41 | 69.5% | 8.1% | 0.0% | 7.7% | 14.7% | 7.6 ± 0.2 | 8.8 ± 0.2 | 8.7 ± 0.1 | 2.7% | 2.9% | 3.3% |
| Balanced, direct plays, IQ 60 | baseline | home | Short-side raid | 46.0% ± 1.5% | 0.52 | 28.7% | 6.0% | 0.0% | 4.5% | 60.8% | 7.5 ± 0.3 | 7.6 ± 0.2 | 8.0 ± 0.1 | 9.5% | 9.6% | 9.2% |
| Balanced, direct plays, IQ 60 | baseline | home | Inside ball | 46.0% ± 1.5% | 2.03 | 70.1% | 8.6% | 0.0% | 7.6% | 13.7% | 6.3 ± 0.2 | 7.2 ± 0.2 | 7.1 ± 0.1 | 11.8% | 14.9% | 14.4% |
| Tight, direct plays, IQ 60 | baseline | home | Block play | 48.1% ± 1.5% | 3.54 | 71.5% | 3.7% | 0.0% | 9.6% | 15.2% | 7.7 ± 0.2 | 8.6 ± 0.2 | 8.0 ± 0.1 | 3.0% | 3.0% | 2.7% |
| Tight, direct plays, IQ 60 | baseline | home | Inside ball | 48.1% ± 1.5% | 2.10 | 76.5% | 3.8% | 0.0% | 8.8% | 11.0% | 6.7 ± 0.2 | 7.1 ± 0.1 | 6.8 ± 0.1 | 13.0% | 13.9% | 12.2% |
| Tight, direct plays, IQ 60 | baseline | home | Short-side raid | 48.1% ± 1.5% | 0.53 | 22.0% | 7.5% | 0.0% | 5.5% | 65.0% | 7.7 ± 0.4 | 7.6 ± 0.2 | 7.3 ± 0.1 | 8.5% | 8.9% | 7.7% |
| Expansive, width plays, IQ 60 | baseline | home | Second-man play | 53.1% ± 1.5% | 2.96 | 12.0% | 11.1% | 0.0% | 11.7% | 65.2% | 7.4 ± 0.2 | 7.7 ± 0.2 | 7.7 ± 0.1 | 5.3% | 6.6% | 6.3% |
| Expansive, width plays, IQ 60 | baseline | home | Cut-out to the winger | 53.1% ± 1.5% | 3.45 | 19.7% | 13.6% | 0.3% | 8.1% | 58.3% | 9.5 ± 0.2 | 8.1 ± 0.2 | 7.8 ± 0.1 | 7.8% | 7.7% | 7.4% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Kick-pass to the corner | 56.0% ± 1.5% | 1.79 | 82.8% | 11.9% | 0.0% | 0.1% | 5.2% | — | — | — | 22.6% | 18.0% | 18.4% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Chip and chase | 56.0% ± 1.5% | 1.55 | 80.4% | 15.2% | 0.0% | 0.0% | 4.4% | — | — | — | 0.9% | 0.8% | 1.8% |
| All-out, razzle plays, IQ 60 | baseline | home | The long ball | 52.4% ± 1.5% | 2.27 | 36.3% | 18.6% | 0.4% | 3.2% | 41.5% | 7.5 ± 0.2 | 7.5 ± 0.4 | 7.7 ± 0.2 | 4.8% | 4.9% | 5.6% |
| All-out, razzle plays, IQ 60 | baseline | home | The Rambo | 52.4% ± 1.5% | 0.58 | 83.4% | 9.2% | 0.0% | 0.0% | 7.4% | 7.2 ± 0.3 | 7.9 ± 0.5 | 7.4 ± 0.2 | 20.9% | 22.4% | 20.9% |
| Block play alone, IQ 60 | baseline | home | Block play | 48.0% ± 1.5% | 3.84 | 72.4% | 3.0% | 0.0% | 9.6% | 14.9% | 7.8 ± 0.2 | 8.4 ± 0.2 | 7.9 ± 0.1 | 2.4% | 2.5% | 2.4% |
| Inside ball alone, IQ 60 | baseline | home | Inside ball | 48.7% ± 1.5% | 3.35 | 77.4% | 4.3% | 0.0% | 6.7% | 11.6% | 7.3 ± 0.1 | 7.4 ± 0.1 | 7.2 ± 0.1 | 9.7% | 8.8% | 8.5% |
| Short-side raid alone, IQ 60 | baseline | home | Short-side raid | 52.7% ± 1.5% | 2.32 | 27.4% | 3.5% | 0.0% | 4.4% | 64.8% | 8.1 ± 0.2 | 7.9 ± 0.1 | 8.0 ± 0.1 | 12.2% | 10.4% | 10.2% |
| Cut-out to the winger alone, IQ 60 | baseline | home | Cut-out to the winger | 50.6% ± 1.5% | 4.15 | 19.8% | 13.0% | 0.4% | 8.1% | 58.7% | 9.7 ± 0.2 | 7.8 ± 0.1 | 7.6 ± 0.1 | 8.8% | 7.0% | 6.8% |
| Second-man play alone, IQ 60 | baseline | home | Second-man play | 48.8% ± 1.5% | 4.12 | 11.7% | 9.9% | 0.0% | 13.1% | 65.2% | 7.9 ± 0.1 | 7.9 ± 0.1 | 7.7 ± 0.1 | 6.3% | 6.8% | 6.1% |
| Block shift alone, IQ 60 | baseline | home | Block shift | 47.4% ± 1.5% | 3.02 | 8.6% | 17.4% | 0.1% | 13.9% | 60.1% | 6.8 ± 0.1 | 7.7 ± 0.2 | 7.6 ± 0.1 | 9.4% | 11.8% | 10.7% |
| Kick-pass to the corner alone, IQ 60 | baseline | home | Kick-pass to the corner | 57.1% ± 1.5% | 1.92 | 84.7% | 10.5% | 0.0% | 0.2% | 4.6% | — | — | — | 21.8% | 16.2% | 16.9% |
| Chip and chase alone, IQ 60 | baseline | home | Chip and chase | 49.0% ± 1.5% | 1.80 | 80.2% | 14.5% | 0.0% | 0.0% | 5.2% | — | — | — | 1.4% | 1.8% | 2.1% |
| The Rambo alone, IQ 60 | baseline | home | The Rambo | 49.9% ± 1.5% | 1.24 | 84.5% | 12.7% | 0.0% | 0.0% | 2.8% | 6.4 ± 0.2 | 7.1 ± 0.4 | 6.5 ± 0.2 | 14.3% | 15.4% | 13.8% |
| The long ball alone, IQ 60 | baseline | home | The long ball | 50.7% ± 1.5% | 2.50 | 31.7% | 18.4% | 0.5% | 3.2% | 46.3% | 7.3 ± 0.2 | 7.6 ± 0.3 | 7.7 ± 0.2 | 6.6% | 8.0% | 7.8% |
| Balanced, direct plays, IQ 70 | baseline | home | Block play | 49.9% ± 1.5% | 3.47 | 68.1% | 9.0% | 0.0% | 8.2% | 14.7% | 7.2 ± 0.1 | 8.4 ± 0.2 | 8.2 ± 0.1 | 2.5% | 2.6% | 2.8% |
| Balanced, direct plays, IQ 70 | baseline | home | Short-side raid | 49.9% ± 1.5% | 0.48 | 26.1% | 9.1% | 0.0% | 6.4% | 58.4% | 7.9 ± 0.4 | 7.4 ± 0.2 | 7.1 ± 0.1 | 10.8% | 9.7% | 9.0% |
| Balanced, direct plays, IQ 70 | baseline | home | Inside ball | 49.9% ± 1.5% | 2.06 | 71.4% | 7.7% | 0.0% | 7.6% | 13.4% | 6.0 ± 0.2 | 6.9 ± 0.1 | 6.9 ± 0.1 | 11.7% | 14.2% | 12.8% |
| Tight, direct plays, IQ 70 | baseline | home | Block play | 50.2% ± 1.5% | 3.50 | 71.2% | 4.0% | 0.0% | 9.7% | 15.1% | 7.7 ± 0.2 | 8.1 ± 0.2 | 7.8 ± 0.1 | 3.3% | 2.9% | 2.3% |
| Tight, direct plays, IQ 70 | baseline | home | Inside ball | 50.2% ± 1.5% | 2.06 | 75.7% | 3.4% | 0.0% | 9.3% | 11.5% | 6.5 ± 0.2 | 7.0 ± 0.1 | 6.5 ± 0.1 | 13.3% | 12.8% | 12.1% |
| Tight, direct plays, IQ 70 | baseline | home | Short-side raid | 50.2% ± 1.5% | 0.55 | 22.9% | 5.9% | 0.0% | 5.1% | 66.1% | 8.3 ± 0.4 | 7.2 ± 0.2 | 7.2 ± 0.1 | 10.1% | 7.4% | 7.5% |
| Expansive, width plays, IQ 70 | baseline | home | Cut-out to the winger | 49.3% ± 1.5% | 3.44 | 19.5% | 10.5% | 0.4% | 9.0% | 60.6% | 9.2 ± 0.2 | 7.5 ± 0.2 | 7.5 ± 0.1 | 7.3% | 5.6% | 6.5% |
| Expansive, width plays, IQ 70 | baseline | home | Second-man play | 49.3% ± 1.5% | 2.93 | 12.3% | 10.3% | 0.0% | 13.1% | 64.3% | 7.1 ± 0.2 | 7.2 ± 0.2 | 7.3 ± 0.1 | 5.1% | 5.1% | 5.8% |
| Kick-chase, kicking plays, IQ 70 | baseline | home | Kick-pass to the corner | 57.3% ± 1.5% | 1.85 | 83.2% | 11.2% | 0.0% | 0.3% | 5.4% | — | — | — | 19.7% | 17.6% | 17.6% |
| Kick-chase, kicking plays, IQ 70 | baseline | home | Chip and chase | 57.3% ± 1.5% | 1.57 | 84.1% | 11.3% | 0.0% | 0.0% | 4.5% | — | — | — | 0.8% | 1.5% | 1.8% |
| All-out, razzle plays, IQ 70 | baseline | home | The long ball | 50.0% ± 1.5% | 2.27 | 44.6% | 3.4% | 0.3% | 4.0% | 47.7% | 7.9 ± 0.2 | 7.1 ± 0.4 | 7.5 ± 0.2 | 5.6% | 6.0% | 5.4% |
| All-out, razzle plays, IQ 70 | baseline | home | The Rambo | 50.0% ± 1.5% | 0.61 | 89.5% | 3.0% | 0.0% | 0.0% | 7.6% | 7.6 ± 0.3 | 8.2 ± 0.5 | 7.6 ± 0.2 | 21.8% | 26.9% | 19.2% |
| Block play alone, IQ 70 | baseline | home | Block play | 51.1% ± 1.5% | 3.86 | 73.1% | 2.8% | 0.0% | 9.5% | 14.6% | 7.6 ± 0.2 | 8.0 ± 0.1 | 7.8 ± 0.1 | 2.8% | 2.3% | 2.2% |
| Inside ball alone, IQ 70 | baseline | home | Inside ball | 49.5% ± 1.5% | 3.32 | 77.0% | 3.8% | 0.0% | 7.0% | 12.2% | 7.2 ± 0.1 | 7.4 ± 0.1 | 7.1 ± 0.1 | 9.1% | 7.8% | 8.3% |
| Short-side raid alone, IQ 70 | baseline | home | Short-side raid | 53.5% ± 1.5% | 2.44 | 27.9% | 2.7% | 0.0% | 4.9% | 64.5% | 8.3 ± 0.2 | 7.6 ± 0.1 | 7.7 ± 0.1 | 12.5% | 9.9% | 10.0% |
| Cut-out to the winger alone, IQ 70 | baseline | home | Cut-out to the winger | 50.3% ± 1.5% | 4.17 | 20.2% | 10.9% | 0.5% | 9.0% | 59.3% | 9.3 ± 0.1 | 7.6 ± 0.2 | 7.4 ± 0.1 | 7.8% | 7.0% | 6.8% |
| Second-man play alone, IQ 70 | baseline | home | Second-man play | 49.5% ± 1.5% | 4.16 | 12.1% | 10.8% | 0.0% | 12.9% | 64.3% | 7.5 ± 0.1 | 7.5 ± 0.1 | 7.3 ± 0.1 | 4.9% | 6.0% | 5.3% |
| Block shift alone, IQ 70 | baseline | home | Block shift | 49.5% ± 1.5% | 3.17 | 9.7% | 11.2% | 0.0% | 16.1% | 63.0% | 6.5 ± 0.1 | 7.2 ± 0.2 | 7.0 ± 0.1 | 9.3% | 10.3% | 10.0% |
| Kick-pass to the corner alone, IQ 70 | baseline | home | Kick-pass to the corner | 57.2% ± 1.5% | 1.90 | 84.1% | 10.7% | 0.0% | 0.2% | 4.9% | — | — | — | 20.4% | 17.1% | 16.0% |
| Chip and chase alone, IQ 70 | baseline | home | Chip and chase | 53.1% ± 1.5% | 1.83 | 85.4% | 10.0% | 0.0% | 0.0% | 4.5% | — | — | — | 1.0% | 1.4% | 2.0% |
| The Rambo alone, IQ 70 | baseline | home | The Rambo | 48.2% ± 1.5% | 1.31 | 93.3% | 3.4% | 0.0% | 0.0% | 3.3% | 6.7 ± 0.2 | 6.8 ± 0.4 | 6.6 ± 0.2 | 14.5% | 15.8% | 14.8% |
| The long ball alone, IQ 70 | baseline | home | The long ball | 50.9% ± 1.5% | 2.54 | 38.9% | 3.1% | 0.3% | 4.4% | 53.2% | 7.8 ± 0.2 | 7.4 ± 0.3 | 7.7 ± 0.2 | 7.6% | 7.5% | 7.8% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Block play | 48.1% ± 1.5% | 3.37 | 64.7% | 13.4% | 0.1% | 7.7% | 14.0% | 7.6 ± 0.2 | 8.9 ± 0.2 | 8.9 ± 0.1 | 2.6% | 3.2% | 3.2% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Short-side raid | 48.1% ± 1.5% | 0.49 | 23.6% | 13.3% | 0.2% | 5.5% | 57.3% | 8.4 ± 0.4 | 7.8 ± 0.2 | 7.9 ± 0.1 | 14.4% | 10.5% | 10.0% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Inside ball | 48.1% ± 1.5% | 2.03 | 68.9% | 9.6% | 0.0% | 8.3% | 13.1% | 6.5 ± 0.2 | 7.2 ± 0.2 | 7.3 ± 0.1 | 12.5% | 15.2% | 14.5% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Block play | 48.4% ± 1.5% | 3.51 | 66.7% | 10.6% | 0.0% | 9.3% | 13.5% | 7.7 ± 0.2 | 8.6 ± 0.2 | 8.2 ± 0.1 | 2.9% | 2.9% | 2.8% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Short-side raid | 48.4% ± 1.5% | 0.54 | 22.5% | 14.5% | 0.0% | 3.9% | 59.0% | 7.6 ± 0.3 | 7.9 ± 0.2 | 7.5 ± 0.1 | 8.2% | 8.7% | 8.1% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Inside ball | 48.4% ± 1.5% | 2.08 | 75.1% | 5.1% | 0.0% | 8.1% | 11.6% | 6.7 ± 0.2 | 7.1 ± 0.1 | 6.6 ± 0.1 | 14.2% | 14.4% | 12.8% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Second-man play | 48.3% ± 1.5% | 2.88 | 10.0% | 28.2% | 0.1% | 9.7% | 52.0% | 7.2 ± 0.2 | 7.7 ± 0.2 | 7.7 ± 0.1 | 5.2% | 6.2% | 6.7% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Cut-out to the winger | 48.3% ± 1.5% | 3.45 | 17.0% | 22.3% | 0.3% | 8.6% | 51.7% | 9.2 ± 0.2 | 8.0 ± 0.2 | 7.9 ± 0.1 | 8.0% | 7.1% | 8.0% |
| Kick-chase, kicking plays, IQ 50 v 60 | baseline | home | Chip and chase | 54.1% ± 1.5% | 1.50 | 70.8% | 24.2% | 0.0% | 0.0% | 5.0% | — | — | — | 1.1% | 1.2% | 2.2% |
| Kick-chase, kicking plays, IQ 50 v 60 | baseline | home | Kick-pass to the corner | 54.1% ± 1.5% | 1.73 | 74.0% | 20.9% | 0.0% | 0.0% | 5.1% | — | — | — | 21.6% | 16.0% | 18.7% |
| All-out, razzle plays, IQ 50 v 60 | baseline | home | The long ball | 49.6% ± 1.5% | 2.30 | 32.0% | 28.8% | 0.3% | 2.8% | 36.1% | 7.0 ± 0.2 | 8.2 ± 0.4 | 8.0 ± 0.2 | 4.6% | 7.1% | 5.7% |
| All-out, razzle plays, IQ 50 v 60 | baseline | home | The Rambo | 49.6% ± 1.5% | 0.59 | 73.2% | 19.0% | 0.0% | 0.0% | 7.8% | 7.2 ± 0.3 | 7.9 ± 0.6 | 7.9 ± 0.2 | 18.8% | 21.0% | 23.2% |

## Balanced, direct plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 8.2 ↓ | 2.1 | 16.4 | 0.2 | 2.6 ↓ | 4.0 ↓ | 4.9 ↓ | 4.9 ✓ | 0.3 | 25.3 | 5.8 | 0.6 | 0.8 | 53.6 | 4.1 | 1.9 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.2 | 0.5 | 52.6 | 0.8 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.4 | 1.0 | 0.4 | 0.1 | 75.3 ✓ | 1.124 | 0.264 ✓ | 0.052 ✓ | 0.260 ↑ | 0.548 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 0.8 | 0.5 | 0.7 | 0.4 | 0.5 | 2.7 | 1.4 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.0 | 420.8 | 5.6 | 2.3 | 0.8 | 0.5 | 47% (5% drawn) | 47.1% (5.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 47 | 14 | 2.3 | 7.9 | 7.9 | — | 4.32 | 3.87 | 14 | 1 | 5 | 16 | 15 | 48 | 55 | 24 | 21 | 31 | 5.3 | 0.78 | 32.5 | 9.5 | 3.4 |

_Tries 4.9 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/143 | 4.2% | 8.8 (6) | 9.0 (137) | 0/6 | 38/137 |
| baseline | 20m | 11/34 | 32.4% | 11.8 (11) | 15.7 (23) | 1/11 | 11/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1912 | 2 | 124 | 114/500 (22.8%) | 78 | 1 | 11 | 15 | 15 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Tight, direct plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.0 ↓ | 7.5 ↓ | 1.8 | 17.1 | 0.3 | 2.2 ↓ | 3.8 ↓ | 5.0 ↓ | 4.8 ✓ | 0.4 | 25.3 | 6.7 | 0.5 | 0.8 | 53.4 | 5.0 | 2.4 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.4 | 0.3 | 0.6 | 61.0 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 77.9 ✓ | 1.318 | 0.300 ✓ | 0.058 ✓ | 0.312 ↑ | 0.648 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.6 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.3 | 1.1 | 0.4 | 0.4 | 2.9 | 1.5 | 0.2 | 0.4 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 49.8 | 420.0 | 4.7 | 1.7 | 0.6 | 0.4 | 46% (5% drawn) | 45.2% (4.7% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 46 | 14 | 1.9 | 7.9 | 7.9 | — | 3.66 | 3.81 | 12 | 1 | 5 | 15 | 20 | 47 | 54 | 31 | 16 | 30 | 5.2 | 0.48 | 33.6 | 10.5 | 2.3 |

_Tries 4.8 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/149 | 2.7% | 11.1 (4) | 10.1 (145) | 0/4 | 50/145 |
| baseline | 20m | 13/38 | 34.2% | 13.9 (13) | 12.1 (25) | 1/13 | 12/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1958 | 2 | 149 | 138/500 (27.6%) | 98 | 2 | 11 | 24 | 9 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Expansive, width plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.8 ↓ | 7.7 ↓ | 2.2 | 16.5 | 0.3 | 2.9 ↓ | 3.9 ↓ | 4.2 ↓ | 4.9 ✓ | 0.3 | 25.2 | 6.4 | 0.5 | 0.8 | 53.8 | 4.7 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.2 | 0.5 | 47.0 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.3 | 0.4 | 0.1 | 75.5 ✓ | 0.842 | 0.200 ✓ | 0.024 ↓ | 0.208 ↑ | 0.410 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.3 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.3 | 420.7 | 5.2 | 2.1 | 0.7 | 0.4 | 51% (5% drawn) | 48.2% (5.2% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 49 | 16 | 2.2 | 8.1 | 8.1 | — | 3.97 | 3.78 | 11 | 1 | 5 | 15 | 18 | 49 | 45 | 28 | 27 | 32 | 5.6 | 0.48 | 33.4 | 8.6 | 2.5 |

_Tries 4.9 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/168 | 1.8% | 13.5 (3) | 9.2 (165) | 0/3 | 53/165 |
| baseline | 20m | 14/50 | 28.0% | 15.3 (14) | 19.9 (36) | 1/14 | 20/36 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1905 | 2 | 136 | 120/500 (24.0%) | 78 | 2 | 10 | 21 | 15 | 0 | 2 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-chase, kicking plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 7.4 ↓ | 2.1 | 15.9 | 0.2 | 1.5 ↓ | 4.2 ↓ | 5.9 ↓ | 5.1 ✓ | 0.3 | 26.2 | 5.5 | 0.4 | 0.8 | 55.6 | 4.6 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.0 | 0.1 | 0.0 | 0.5 | 58.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.7 | 0.4 | 0.1 | 77.1 ✓ | 0.906 | 0.086 ↓ | 0.028 ↓ | 0.302 ↑ | 0.490 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.8 | 0.6 | 0.5 | 0.4 | 0.3 | 0.6 | 0.4 | 1.3 | 2.8 | 1.7 | 0.1 | 0.3 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.4 | 425.0 | 6.1 | 2.7 | 0.8 | 0.6 | 54% (4% drawn) | 51.2% (5.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 40 | 13 | 2.0 | 8.0 | 8.0 | — | 3.87 | 3.49 | 14 | 0 | 3 | 15 | 21 | 48 | 54 | 29 | 17 | 25 | 5.4 | 2.31 | 31.4 | 6.7 | 2.5 |

_Tries 5.1 and last tackles 4.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/152 | 3.3% | 8.0 (5) | 9.1 (147) | 0/5 | 46/147 |
| baseline | 20m | 2/8 | 25.0% | 14.6 (2) | 12.9 (6) | 1/2 | 4/6 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2266 | 2 | 209 | 176/500 (35.2%) | 141 | 4 | 16 | 23 | 13 | 0 | 0 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## All-out, razzle plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.2 ↓ | 8.5 ↓ | 2.3 | 18.2 | 0.2 | 3.7 ↓ | 4.1 ↓ | 3.5 ↓ | 5.4 ✓ | 0.3 | 28.0 | 6.0 | 0.6 | 0.9 | 53.8 | 4.4 | 2.1 | 0.5 | 0.3 | 0.0 | 0.1 | 3.0 | 0.1 | 0.1 | 0.1 | 0.4 | 36.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.5 | 0.4 | 0.1 | 73.5 ✓ | 0.704 | 0.174 ↓ | 0.024 ↓ | 0.152 ↑ | 0.354 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.4 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.5 | 0.3 | 49.9 | 430.0 | 6.1 | 2.7 | 0.9 | 0.6 | 50% (6% drawn) | 47.9% (5.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 42 | 15 | 2.2 | 8.0 | 8.0 | — | 4.42 | 4.08 | 10 | 1 | 13 | 15 | 16 | 45 | 41 | 26 | 33 | 22 | 5.6 | 0.35 | 32.9 | 10.2 | 3.3 |

_Tries 5.4 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/155 | 1.9% | 9.0 (3) | 8.2 (152) | 0/3 | 39/152 |
| baseline | 20m | 3/30 | 10.0% | 10.5 (3) | 8.4 (27) | 0/3 | 8/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1857 | 2 | 128 | 116/500 (23.2%) | 83 | 0 | 13 | 12 | 13 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Block play alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.3 ↓ | 7.3 ↓ | 1.9 | 16.6 | 0.3 | 2.2 ↓ | 3.7 ↓ | 5.2 ↓ | 4.7 ✓ | 0.3 | 24.5 | 6.6 | 0.5 | 0.8 | 53.2 | 5.1 | 2.4 | 0.5 | 0.3 | 0.0 | 0.1 | 2.6 | 0.1 | 0.4 | 0.2 | 0.7 | 64.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.7 | 0.4 | 0.1 | 78.3 ✓ | 1.422 | 0.312 ↑ | 0.032 ↓ | 0.394 ↑ | 0.684 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.1 | 0.5 | 0.6 | 0.3 | 1.2 | 0.5 | 0.3 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 49.9 | 417.8 | 4.9 | 1.8 | 0.6 | 0.5 | 46% (6% drawn) | 46.3% (4.6% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 49 | 14 | 2.0 | 7.8 | 7.8 | — | 3.61 | 3.70 | 13 | 0 | 5 | 16 | 19 | 47 | 54 | 30 | 15 | 28 | 5.3 | 0.51 | 34.0 | 10.2 | 2.0 |

_Tries 4.7 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/130 | 5.4% | 10.2 (7) | 9.1 (123) | 1/7 | 37/123 |
| baseline | 20m | 11/51 | 21.6% | 10.0 (11) | 15.4 (40) | 0/11 | 19/40 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1883 | 2 | 127 | 115/500 (23.0%) | 74 | 4 | 10 | 21 | 16 | 0 | 1 | 1 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Inside ball alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.1 ↓ | 7.6 ↓ | 1.9 | 16.5 | 0.3 | 1.9 ↓ | 3.7 ↓ | 5.1 ↓ | 4.8 ✓ | 0.3 | 24.8 | 6.6 | 0.5 | 0.7 | 51.8 | 5.1 | 2.4 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.4 | 0.2 | 0.7 | 66.8 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 78.4 ✓ | 1.444 | 0.310 ↑ | 0.042 ↓ | 0.406 ↑ | 0.686 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.3 | 1.2 | 0.5 | 0.3 | 2.9 | 1.6 | 0.2 | 0.3 | 0.2 | 2.6 | 0.1 | 2.4 | 0.3 | 49.9 | 419.8 | 4.9 | 1.7 | 0.6 | 0.4 | 50% (3% drawn) | 49.4% (3.2% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 48 | 15 | 2.2 | 7.6 | 7.6 | — | 3.74 | 3.83 | 12 | 1 | 4 | 17 | 18 | 47 | 56 | 28 | 16 | 26 | 5.4 | 0.49 | 33.6 | 7.5 | 2.3 |

_Tries 4.8 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/173 | 2.9% | 9.1 (5) | 9.3 (168) | 0/5 | 61/168 |
| baseline | 20m | 9/33 | 27.3% | 14.3 (9) | 17.8 (24) | 1/9 | 10/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1896 | 2 | 144 | 132/500 (26.4%) | 98 | 5 | 9 | 13 | 11 | 0 | 1 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Short-side raid alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.0 ↓ | 8.9 ↓ | 2.3 | 17.8 | 0.2 | 3.6 ↓ | 4.2 ↓ | 3.7 ↓ | 5.4 ✓ | 0.4 | 27.9 | 5.9 | 0.6 | 0.9 | 58.2 | 4.5 | 2.2 | 0.6 | 0.2 | 0.0 | 0.0 | 3.0 | 0.1 | 0.1 | 0.1 | 0.4 | 37.5 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.7 | 0.4 | 0.0 | 72.7 ✓ | 0.708 | 0.136 ↓ | 0.018 ↓ | 0.180 ↑ | 0.374 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.4 | 1.1 | 0.1 | 0.5 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 49.9 | 429.9 | 6.0 | 2.6 | 0.9 | 0.6 | 51% (5% drawn) | 48.6% (4.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.70 | 43 | 18 | 2.7 | 8.4 | 8.4 | — | 4.55 | 4.31 | 10 | 1 | 13 | 14 | 16 | 45 | 42 | 27 | 31 | 23 | 5.5 | 0.38 | 32.7 | 9.6 | 4.9 |

_Tries 5.4 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/169 | 5.3% | 11.1 (9) | 9.0 (160) | 0/9 | 42/160 |
| baseline | 20m | 13/38 | 34.2% | 11.0 (13) | 16.3 (25) | 1/13 | 15/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1845 | 2 | 126 | 118/500 (23.6%) | 64 | 3 | 10 | 22 | 15 | 0 | 0 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Cut-out to the winger alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.9 ↓ | 7.8 ↓ | 2.4 | 16.4 | 0.3 | 2.8 ↓ | 3.9 ↓ | 4.2 ↓ | 5.0 ✓ | 0.3 | 25.8 | 6.5 | 0.5 | 0.8 | 53.6 | 4.8 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 46.2 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 75.8 ✓ | 0.870 | 0.218 ✓ | 0.016 ↓ | 0.212 ↑ | 0.424 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.6 | 0.3 | 0.8 | 0.3 | 0.7 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.3 | 50.4 | 423.8 | 5.4 | 2.2 | 0.7 | 0.5 | 50% (6% drawn) | 49.5% (5.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 45 | 12 | 2.2 | 7.8 | 7.8 | — | 4.07 | 3.73 | 12 | 1 | 5 | 17 | 16 | 49 | 45 | 31 | 25 | 28 | 5.8 | 0.50 | 33.4 | 7.8 | 4.0 |

_Tries 5.0 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/148 | 4.7% | 13.1 (7) | 9.3 (141) | 1/7 | 42/141 |
| baseline | 20m | 12/30 | 40.0% | 12.8 (12) | 19.3 (18) | 1/12 | 11/18 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1927 | 2 | 147 | 128/500 (25.6%) | 90 | 3 | 14 | 18 | 10 | 0 | 0 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Second-man play alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.1 ↓ | 7.6 ↓ | 2.3 | 16.7 | 0.3 | 3.0 ↓ | 4.0 ↓ | 4.3 ↓ | 4.8 ✓ | 0.3 | 25.2 | 6.6 | 0.6 | 0.8 | 53.6 | 4.9 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.5 | 47.6 | 0.9 | 0.0 | 0.6 | 0.1 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 75.7 ✓ | 0.886 | 0.186 ↓ | 0.038 ↓ | 0.214 ↑ | 0.448 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 0.8 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.1 | 420.6 | 5.3 | 2.1 | 0.6 | 0.5 | 46% (6% drawn) | 46.4% (4.8% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 45 | 15 | 2.3 | 7.9 | 7.9 | — | 3.98 | 3.66 | 11 | 1 | 6 | 16 | 18 | 48 | 45 | 29 | 25 | 26 | 5.7 | 0.49 | 32.8 | 8.2 | 3.9 |

_Tries 4.8 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/156 | 3.2% | 14.2 (5) | 9.2 (151) | 2/5 | 40/151 |
| baseline | 20m | 13/47 | 27.7% | 12.9 (13) | 18.6 (34) | 1/13 | 20/34 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1951 | 2 | 149 | 126/500 (25.2%) | 105 | 1 | 14 | 11 | 9 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Block shift alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.1 ↓ | 7.7 ↓ | 2.5 | 16.4 | 0.3 | 2.9 ↓ | 3.9 ↓ | 4.4 ↓ | 4.9 ✓ | 0.3 | 25.4 | 6.4 | 0.5 | 0.8 | 53.8 | 4.8 | 2.2 | 0.6 | 0.3 | 0.0 | 0.1 | 2.8 | 0.1 | 0.3 | 0.2 | 0.5 | 50.4 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 76.2 ✓ | 0.790 | 0.180 ↓ | 0.024 ↓ | 0.172 ↑ | 0.414 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.1 | 0.8 | 0.7 | 0.4 | 0.9 | 0.3 | 0.6 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.5 | 420.5 | 5.4 | 2.1 | 0.7 | 0.5 | 50% (6% drawn) | 48.8% (4.7% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 46 | 15 | 2.3 | 8.0 | 8.0 | — | 3.90 | 3.83 | 12 | 1 | 6 | 17 | 18 | 46 | 46 | 28 | 26 | 24 | 5.9 | 0.43 | 33.3 | 6.9 | 3.3 |

_Tries 4.9 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/141 | 1.4% | 18.8 (2) | 9.2 (139) | 1/2 | 35/139 |
| baseline | 20m | 10/52 | 19.2% | 15.4 (10) | 17.6 (42) | 1/10 | 22/42 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1885 | 2 | 127 | 116/500 (23.2%) | 79 | 1 | 10 | 16 | 16 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-pass to the corner alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 7.3 ↓ | 2.1 | 15.8 | 0.2 | 1.5 ↓ | 4.2 ↓ | 5.7 ↓ | 5.0 ✓ | 0.3 | 25.9 | 5.4 | 0.5 | 0.7 | 53.2 | 4.5 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.0 | 0.1 | 0.0 | 0.5 | 62.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.3 | 0.4 | 0.1 | 76.8 ✓ | 1.046 | 0.090 ↓ | 0.030 ↓ | 0.336 ↑ | 0.590 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.9 | 0.7 | 0.6 | 0.7 | 0.3 | 0.7 | 0.5 | 1.4 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.9 | 423.9 | 6.2 | 2.6 | 0.8 | 0.5 | 56% (5% drawn) | 53.1% (4.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 46 | 15 | 2.1 | 7.6 | 7.6 | — | 3.85 | 3.47 | 15 | 1 | 3 | 14 | 22 | 46 | 61 | 26 | 13 | 23 | 5.5 | 1.70 | 31.5 | 8.3 | 2.9 |

_Tries 5.0 and last tackles 4.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/156 | 3.2% | 6.6 (5) | 8.8 (151) | 0/5 | 40/151 |
| baseline | 20m | 4/19 | 21.1% | 18.6 (4) | 13.1 (15) | 2/4 | 8/15 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2284 | 2 | 210 | 179/500 (35.8%) | 139 | 4 | 18 | 16 | 16 | 0 | 1 | 16 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Chip and chase alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.9 ↓ | 7.4 ↓ | 2.1 | 15.9 | 0.2 | 1.5 ↓ | 4.0 ↓ | 5.7 ↓ | 4.9 ✓ | 0.3 | 25.5 | 5.4 | 0.5 | 0.8 | 58.2 | 4.6 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.0 | 0.0 | 0.8 | 63.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.3 | 0.1 | 77.1 ✓ | 1.418 | 0.174 ↓ | 0.022 ↓ | 0.526 ↑ | 0.696 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.1 | 0.9 | 0.5 | 0.4 | 0.5 | 0.4 | 0.9 | 0.4 | 0.3 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.7 | 0.1 | 2.5 | 0.3 | 50.0 | 422.3 | 6.2 | 2.8 | 0.8 | 0.6 | 48% (6% drawn) | 47.3% (5.4% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 48 | 16 | 2.4 | 8.0 | 8.0 | — | 3.84 | 3.55 | 12 | 0 | 3 | 15 | 18 | 53 | 58 | 27 | 15 | 23 | 5.4 | 1.76 | 32.3 | 6.7 | 2.1 |

_Tries 4.9 and last tackles 4.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/157 | 1.3% | 8.5 (2) | 9.0 (155) | 0/2 | 45/155 |
| baseline | 20m | 3/13 | 23.1% | 12.6 (3) | 13.1 (10) | 0/3 | 8/10 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1930 | 2 | 150 | 134/500 (26.8%) | 90 | 4 | 18 | 13 | 18 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## The Rambo alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 8.6 ↓ | 2.3 | 18.1 | 0.2 | 3.7 ↓ | 4.1 ↓ | 3.6 ↓ | 5.4 ✓ | 0.3 | 27.7 | 5.8 | 0.6 | 0.9 | 61.0 | 4.6 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 3.0 | 0.0 | 0.1 | 0.1 | 0.4 | 36.9 | 0.8 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.6 | 0.4 | 0.1 | 74.3 ✓ | 0.684 | 0.160 ↓ | 0.014 ↓ | 0.158 ↑ | 0.352 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.5 | 0.2 | 0.4 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.5 | 0.4 | 50.0 | 428.7 | 6.2 | 2.7 | 0.9 | 0.6 | 48% (4% drawn) | 47.1% (4.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.66 | 42 | 13 | 2.3 | 8.1 | 8.1 | — | 4.58 | 4.02 | 10 | 1 | 14 | 14 | 17 | 45 | 40 | 26 | 33 | 22 | 5.7 | 0.37 | 32.9 | 8.3 | 2.4 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/151 | 2.0% | 8.5 (3) | 8.3 (148) | 0/3 | 36/148 |
| baseline | 20m | 9/32 | 28.1% | 13.3 (9) | 14.2 (23) | 0/9 | 13/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1801 | 2 | 129 | 115/500 (23.0%) | 73 | 4 | 16 | 11 | 18 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## The long ball alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.1 ↓ | 8.5 ↓ | 2.3 | 18.2 | 0.2 | 3.7 ↓ | 4.1 ↓ | 3.5 ↓ | 5.4 ✓ | 0.3 | 27.9 | 6.0 | 0.6 | 0.9 | 53.4 | 4.5 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.9 | 0.1 | 0.1 | 0.1 | 0.4 | 37.3 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.2 | 0.4 | 0.1 | 73.3 ✓ | 0.700 | 0.154 ↓ | 0.022 ↓ | 0.164 ↑ | 0.360 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.4 | 2.3 | 1.1 | 0.1 | 0.4 | 0.3 | 2.6 | 0.2 | 2.5 | 0.3 | 49.8 | 429.0 | 6.1 | 2.7 | 0.9 | 0.6 | 46% (7% drawn) | 45.8% (6.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 42 | 13 | 2.1 | 8.1 | 8.1 | — | 4.39 | 4.13 | 9 | 1 | 13 | 15 | 16 | 46 | 41 | 26 | 32 | 22 | 5.6 | 0.33 | 32.9 | 10.8 | 3.7 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/148 | 2.0% | 13.6 (3) | 8.0 (145) | 0/3 | 40/145 |
| baseline | 20m | 4/32 | 12.5% | 13.4 (4) | 9.5 (28) | 0/4 | 8/28 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1802 | 2 | 122 | 110/500 (22.0%) | 85 | 1 | 11 | 11 | 8 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Balanced, direct plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.8 ↓ | 7.9 ↓ | 2.0 | 14.9 | 0.1 | 2.8 ↓ | 4.1 ↓ | 4.8 ↓ | 4.6 ✓ | 0.3 | 23.8 | 5.9 | 0.5 | 0.8 | 54.2 | 4.4 | 1.9 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 53.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 74.9 ✓ | 1.152 | 0.264 ✓ | 0.034 ↓ | 0.276 ↑ | 0.578 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.7 | 1.5 | 0.2 | 0.3 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 49.4 | 417.0 | 1.4 | 0.4 | 0.2 | 0.1 | 44% (5% drawn) | 43.7% (4.6% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 44 | 11 | 1.7 | 7.9 | 7.9 | — | 4.16 | 3.73 | 14 | 1 | 5 | 15 | 16 | 49 | 55 | 24 | 21 | 31 | 5.2 | 0.73 | 32.7 | 8.0 | 2.2 |

_Tries 4.6 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/146 | 8.2% | 9.7 (12) | 8.6 (134) | 0/12 | 41/134 |
| baseline | 20m | 20/47 | 42.6% | 10.6 (20) | 15.0 (27) | 1/20 | 10/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1975 | 2 | 152 | 132/500 (26.4%) | 104 | 1 | 17 | 12 | 9 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Tight, direct plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.4 ↓ | 7.1 ↓ | 1.7 | 15.6 | 0.1 | 2.2 ↓ | 3.8 ↓ | 5.1 ↓ | 4.4 ✓ | 0.3 | 23.3 | 6.8 | 0.4 | 0.7 | 50.8 | 5.2 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 64.6 | 1.0 | 0.1 | 0.6 | 0.1 | 0.3 | 0.8 | 0.6 | 1.3 | 0.4 | 0.1 | 77.4 ✓ | 1.438 | 0.302 ↑ | 0.050 ✓ | 0.390 ↑ | 0.696 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.5 | 0.4 | 1.2 | 0.5 | 0.3 | 2.9 | 1.5 | 0.2 | 0.4 | 0.1 | 2.6 | 0.1 | 2.4 | 0.3 | 50.4 | 414.4 | 1.2 | 0.3 | 0.1 | 0.1 | 47% (6% drawn) | 45.7% (4.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 50 | 16 | 2.1 | 7.8 | 7.8 | — | 3.49 | 3.60 | 12 | 1 | 4 | 17 | 18 | 48 | 54 | 28 | 17 | 31 | 5.2 | 0.49 | 33.5 | 7.3 | 2.9 |

_Tries 4.4 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/150 | 6.0% | 11.3 (9) | 8.8 (141) | 1/9 | 40/141 |
| baseline | 20m | 21/52 | 40.4% | 13.1 (21) | 14.6 (31) | 1/21 | 14/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1952 | 2 | 140 | 123/500 (24.6%) | 84 | 2 | 10 | 21 | 15 | 0 | 3 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Expansive, width plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.3 ↓ | 2.1 | 14.5 | 0.1 | 3.1 ↓ | 4.1 ↓ | 4.2 ↓ | 4.5 ✓ | 0.3 | 23.6 | 6.7 | 0.6 | 0.8 | 53.4 | 4.9 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.1 | 0.5 | 47.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.4 | 0.4 | 0.1 | 74.3 ✓ | 0.874 | 0.202 ✓ | 0.030 ↓ | 0.206 ↑ | 0.436 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.6 | 0.4 | 0.8 | 0.3 | 0.7 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.2 | 416.0 | 1.3 | 0.4 | 0.1 | 0.1 | 50% (8% drawn) | 50.0% (6.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 51 | 15 | 2.0 | 8.1 | 8.1 | — | 3.73 | 3.59 | 11 | 2 | 6 | 14 | 18 | 49 | 44 | 28 | 28 | 33 | 5.5 | 0.45 | 33.0 | 8.0 | 3.6 |

_Tries 4.5 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/144 | 6.3% | 12.4 (9) | 9.0 (135) | 1/9 | 35/135 |
| baseline | 20m | 18/43 | 41.9% | 11.4 (18) | 12.7 (25) | 1/18 | 12/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1965 | 2 | 131 | 121/500 (24.2%) | 87 | 4 | 9 | 16 | 8 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-chase, kicking plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 7.0 ↓ | 2.2 | 13.6 | 0.1 | 1.6 ↓ | 4.3 ↓ | 6.9 ↓ | 4.8 ✓ | 0.2 | 24.1 | 5.5 | 0.4 | 0.8 | 57.8 | 4.8 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.3 | 0.0 | 0.1 | 0.1 | 0.5 | 62.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.5 | 0.4 | 0.1 | 78.3 ✓ | 0.932 | 0.072 ↓ | 0.020 ↓ | 0.332 ↑ | 0.508 | 0.5 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.4 | 0.4 | 0.6 | 0.4 | 1.7 | 2.8 | 1.8 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.6 | 0.3 | 50.1 | 420.0 | 1.5 | 0.5 | 0.2 | 0.1 | 50% (6% drawn) | 53.5% (5.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 46 | 15 | 2.2 | 7.7 | 7.7 | — | 3.76 | 3.28 | 15 | 0 | 3 | 13 | 24 | 45 | 62 | 24 | 14 | 25 | 5.4 | 3.18 | 30.5 | 8.0 | 3.8 |

_Tries 4.8 and last tackles 4.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/154 | 5.8% | 10.5 (9) | 8.3 (145) | 0/9 | 37/145 |
| baseline | 20m | 4/16 | 25.0% | 15.7 (4) | 15.7 (12) | 0/4 | 9/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2451 | 2 | 258 | 209/500 (41.8%) | 172 | 3 | 23 | 25 | 16 | 0 | 1 | 18 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## All-out, razzle plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.2 ↓ | 2.3 | 16.4 | 0.0 | 3.6 ↓ | 4.0 ↓ | 3.8 ↓ | 5.1 ✓ | 0.3 | 26.6 | 6.1 | 0.5 | 0.8 | 56.2 | 4.7 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.0 | 0.2 | 0.1 | 0.4 | 39.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.4 | 0.4 | 0.1 | 73.0 ✓ | 0.728 | 0.142 ↓ | 0.020 ↓ | 0.200 ↑ | 0.366 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.3 | 2.4 | 1.1 | 0.1 | 0.5 | 0.3 | 2.6 | 0.2 | 2.5 | 0.4 | 50.3 | 425.2 | 1.5 | 0.5 | 0.2 | 0.1 | 52% (6% drawn) | 50.1% (4.6% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 49 | 16 | 2.5 | 8.0 | 8.0 | — | 4.28 | 3.91 | 9 | 1 | 13 | 15 | 17 | 44 | 43 | 25 | 32 | 22 | 5.7 | 0.37 | 32.5 | 6.6 | 4.1 |

_Tries 5.1 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/153 | 2.6% | 12.4 (4) | 8.3 (149) | 0/4 | 41/149 |
| baseline | 20m | 7/36 | 19.4% | 11.3 (7) | 11.7 (29) | 0/7 | 9/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1870 | 2 | 126 | 115/500 (23.0%) | 72 | 1 | 9 | 17 | 21 | 0 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Block play alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 7.1 ↓ | 1.9 | 15.5 | 0.1 | 2.2 ↓ | 3.8 ↓ | 5.4 ↓ | 4.6 ✓ | 0.3 | 23.8 | 6.7 | 0.5 | 0.8 | 50.8 | 5.5 | 2.4 | 0.6 | 0.3 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 65.3 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.1 | 0.4 | 0.1 | 78.2 ✓ | 1.480 | 0.340 ↑ | 0.040 ↓ | 0.404 ↑ | 0.696 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.0 | 0.5 | 0.6 | 0.4 | 1.3 | 0.5 | 0.3 | 3.0 | 1.6 | 0.2 | 0.3 | 0.1 | 2.5 | 0.1 | 2.3 | 0.3 | 50.0 | 416.6 | 1.2 | 0.3 | 0.1 | 0.1 | 44% (4% drawn) | 45.9% (4.3% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 46 | 16 | 1.8 | 8.1 | 8.1 | — | 3.53 | 3.55 | 14 | 0 | 4 | 14 | 20 | 48 | 56 | 28 | 16 | 28 | 5.3 | 0.50 | 33.3 | 8.1 | 2.0 |

_Tries 4.6 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/131 | 6.9% | 13.5 (9) | 8.9 (122) | 1/9 | 39/122 |
| baseline | 20m | 10/31 | 32.3% | 12.3 (10) | 12.7 (21) | 0/10 | 8/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2056 | 2 | 143 | 122/500 (24.4%) | 84 | 3 | 11 | 26 | 14 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Inside ball alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 7.0 ↓ | 1.9 | 15.3 | 0.1 | 2.0 ↓ | 3.8 ↓ | 5.2 ↓ | 4.6 ✓ | 0.3 | 23.8 | 6.8 | 0.4 | 0.7 | 50.2 | 5.3 | 2.4 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 64.7 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 77.8 ✓ | 1.408 | 0.310 ↑ | 0.044 ↓ | 0.380 ↑ | 0.674 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.6 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.4 | 1.2 | 0.5 | 0.4 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.5 | 0.2 | 2.3 | 0.3 | 49.9 | 416.4 | 1.2 | 0.3 | 0.1 | 0.1 | 46% (4% drawn) | 46.2% (5.0% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 50 | 15 | 2.1 | 8.1 | 8.1 | — | 3.47 | 3.57 | 13 | 1 | 4 | 14 | 19 | 49 | 55 | 28 | 17 | 26 | 5.4 | 0.47 | 33.5 | 7.2 | 2.7 |

_Tries 4.6 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/152 | 7.9% | 10.6 (12) | 9.7 (140) | 0/12 | 37/140 |
| baseline | 20m | 12/43 | 27.9% | 12.3 (12) | 16.6 (31) | 0/12 | 13/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2050 | 2 | 175 | 151/500 (30.2%) | 107 | 0 | 17 | 24 | 20 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Short-side raid alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.2 ↓ | 2.1 | 16.0 | 0.1 | 3.6 ↓ | 4.1 ↓ | 3.9 ↓ | 5.0 ✓ | 0.4 | 26.0 | 6.0 | 0.5 | 0.8 | 54.6 | 4.8 | 2.2 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 41.7 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.7 | 0.5 | 0.9 | 0.4 | 0.1 | 72.9 ✓ | 0.732 | 0.160 ↓ | 0.026 ↓ | 0.154 ↑ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.4 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.6 | 0.4 | 50.2 | 423.2 | 1.5 | 0.5 | 0.2 | 0.1 | 53% (6% drawn) | 49.9% (5.6% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 48 | 16 | 2.3 | 8.2 | 8.2 | — | 4.20 | 3.99 | 11 | 1 | 13 | 13 | 17 | 45 | 44 | 25 | 31 | 23 | 5.5 | 0.37 | 32.7 | 12.4 | 6.2 |

_Tries 5.0 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/145 | 9.7% | 10.1 (14) | 8.8 (131) | 0/14 | 42/131 |
| baseline | 20m | 11/33 | 33.3% | 12.0 (11) | 14.0 (22) | 0/11 | 13/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1854 | 2 | 139 | 124/500 (24.8%) | 92 | 0 | 13 | 11 | 15 | 0 | 1 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Cut-out to the winger alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.4 ↓ | 7.2 ↓ | 2.3 | 14.5 | 0.1 | 3.0 ↓ | 4.0 ↓ | 4.2 ↓ | 4.6 ✓ | 0.3 | 23.6 | 6.8 | 0.5 | 0.7 | 50.0 | 5.0 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.0 | 0.2 | 0.2 | 0.5 | 48.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.8 | 0.4 | 0.1 | 75.3 ✓ | 0.798 | 0.200 ✓ | 0.024 ↓ | 0.198 ↑ | 0.376 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.7 | 0.6 | 0.4 | 0.9 | 0.3 | 0.6 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.3 | 417.3 | 1.4 | 0.4 | 0.1 | 0.1 | 50% (6% drawn) | 47.5% (6.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 47 | 15 | 1.9 | 8.1 | 8.1 | — | 3.69 | 3.49 | 11 | 1 | 6 | 15 | 17 | 49 | 45 | 29 | 26 | 28 | 5.8 | 0.40 | 33.0 | 8.6 | 5.6 |

_Tries 4.6 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/141 | 8.5% | 9.9 (12) | 9.3 (129) | 0/12 | 35/129 |
| baseline | 20m | 16/54 | 29.6% | 13.4 (16) | 15.2 (38) | 0/16 | 16/38 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1973 | 2 | 150 | 136/500 (27.2%) | 97 | 2 | 9 | 19 | 13 | 0 | 2 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Second-man play alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.5 ↓ | 2.3 | 14.7 | 0.1 | 3.1 ↓ | 4.1 ↓ | 4.2 ↓ | 4.5 ✓ | 0.3 | 23.6 | 6.5 | 0.5 | 0.8 | 55.8 | 5.1 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.0 | 0.2 | 0.2 | 0.5 | 49.1 | 1.0 | 0.0 | 0.5 | 0.0 | 0.2 | 0.8 | 0.6 | 1.7 | 0.4 | 0.1 | 75.2 ✓ | 0.822 | 0.198 ↓ | 0.014 ↓ | 0.210 ↑ | 0.400 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.7 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 49.9 | 415.0 | 1.4 | 0.4 | 0.1 | 0.1 | 45% (5% drawn) | 46.0% (5.6% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 50 | 13 | 2.1 | 7.9 | 7.9 | — | 3.92 | 3.56 | 12 | 1 | 6 | 16 | 18 | 48 | 45 | 27 | 27 | 26 | 5.7 | 0.41 | 33.0 | 9.7 | 3.1 |

_Tries 4.5 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 13/159 | 8.2% | 10.3 (13) | 8.7 (146) | 0/13 | 45/146 |
| baseline | 20m | 11/45 | 24.4% | 13.3 (11) | 18.4 (34) | 1/11 | 16/34 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1981 | 2 | 142 | 126/500 (25.2%) | 92 | 1 | 10 | 16 | 11 | 0 | 0 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Block shift alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.2 ↓ | 7.6 ↓ | 2.4 | 14.7 | 0.1 | 3.2 ↓ | 3.9 ↓ | 4.3 ↓ | 4.6 ✓ | 0.3 | 24.1 | 6.7 | 0.5 | 0.7 | 50.4 | 5.0 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.5 | 50.4 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.2 | 0.4 | 0.1 | 75.9 ✓ | 0.844 | 0.174 ↓ | 0.036 ↓ | 0.230 ↑ | 0.404 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.6 | 0.3 | 0.9 | 0.4 | 0.7 | 0.3 | 0.5 | 2.7 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 49.9 | 417.3 | 1.4 | 0.4 | 0.2 | 0.1 | 46% (5% drawn) | 45.0% (4.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 52 | 16 | 2.0 | 7.8 | 7.8 | — | 3.83 | 3.74 | 12 | 1 | 7 | 16 | 17 | 48 | 47 | 27 | 27 | 24 | 5.9 | 0.43 | 33.0 | 7.5 | 4.7 |

_Tries 4.6 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/154 | 9.7% | 11.4 (15) | 9.0 (139) | 0/15 | 41/139 |
| baseline | 20m | 9/39 | 23.1% | 10.1 (9) | 15.3 (30) | 0/9 | 17/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1976 | 2 | 165 | 144/500 (28.8%) | 107 | 5 | 14 | 14 | 13 | 0 | 0 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-pass to the corner alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.2 ↓ | 7.1 ↓ | 2.2 | 14.0 | 0.0 | 1.6 ↓ | 4.1 ↓ | 6.4 ↓ | 4.9 ✓ | 0.2 | 25.1 | 5.5 | 0.4 | 0.8 | 57.4 | 4.7 | 2.0 | 0.7 | 0.3 | 0.0 | 0.0 | 2.5 | 0.0 | 0.1 | 0.1 | 0.6 | 69.3 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 78.0 ✓ | 1.108 | 0.092 ↓ | 0.020 ↓ | 0.356 ↑ | 0.640 | 0.5 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 0.9 | 0.6 | 0.7 | 0.2 | 0.7 | 0.5 | 1.8 | 3.0 | 1.7 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.4 | 422.8 | 1.6 | 0.5 | 0.2 | 0.1 | 53% (5% drawn) | 54.3% (5.7% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 44 | 13 | 2.1 | 7.7 | 7.7 | — | 3.80 | 3.34 | 15 | 0 | 3 | 15 | 24 | 43 | 67 | 21 | 12 | 23 | 5.4 | 2.10 | 30.4 | 9.1 | 1.9 |

_Tries 4.9 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/136 | 8.1% | 9.0 (11) | 9.3 (125) | 0/11 | 43/125 |
| baseline | 20m | 5/20 | 25.0% | 11.0 (5) | 14.9 (15) | 0/5 | 8/15 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2439 | 2 | 255 | 209/500 (41.8%) | 166 | 7 | 21 | 27 | 16 | 0 | 1 | 17 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Chip and chase alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 7.0 ↓ | 2.0 | 14.0 | 0.1 | 1.5 ↓ | 4.2 ↓ | 6.2 ↓ | 4.4 ✓ | 0.3 | 22.7 | 5.7 | 0.4 | 0.8 | 53.2 | 4.7 | 2.1 | 0.7 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.1 | 0.1 | 0.8 | 69.5 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.6 | 0.3 | 0.1 | 76.7 ✓ | 1.324 | 0.104 ↓ | 0.024 ↓ | 0.554 ↑ | 0.642 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.7 | 0.5 | 0.5 | 0.4 | 0.8 | 0.4 | 0.3 | 2.9 | 1.7 | 0.2 | 0.3 | 0.2 | 2.8 | 0.2 | 2.5 | 0.4 | 50.2 | 414.2 | 1.6 | 0.5 | 0.2 | 0.1 | 48% (7% drawn) | 46.1% (5.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 48 | 15 | 1.9 | 7.8 | 7.8 | — | 3.62 | 3.41 | 11 | 0 | 3 | 16 | 18 | 52 | 62 | 24 | 14 | 23 | 5.4 | 2.25 | 32.0 | 6.4 | 4.4 |

_Tries 4.4 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/139 | 5.8% | 8.2 (8) | 8.8 (131) | 0/8 | 38/131 |
| baseline | 20m | 13/23 | 56.5% | 17.5 (13) | 21.7 (10) | 2/13 | 7/10 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1945 | 2 | 148 | 128/500 (25.6%) | 93 | 1 | 16 | 16 | 14 | 0 | 1 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## The Rambo alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 8.3 ↓ | 2.3 | 16.5 | 0.1 | 3.6 ↓ | 4.1 ↓ | 3.9 ↓ | 5.1 ✓ | 0.3 | 26.6 | 6.1 | 0.6 | 0.8 | 53.8 | 4.8 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 40.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.5 | 0.4 | 0.1 | 73.7 ✓ | 0.730 | 0.134 ↓ | 0.034 ↓ | 0.166 ↑ | 0.396 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.7 | 0.4 | 0.6 | 0.2 | 0.4 | 2.5 | 1.2 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.6 | 0.3 | 49.7 | 425.9 | 1.6 | 0.5 | 0.2 | 0.1 | 46% (6% drawn) | 47.2% (5.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 47 | 12 | 2.1 | 7.8 | 7.8 | — | 4.39 | 3.96 | 10 | 1 | 14 | 14 | 16 | 44 | 45 | 24 | 31 | 21 | 5.8 | 0.40 | 32.4 | 8.1 | 6.9 |

_Tries 5.1 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/142 | 8.5% | 12.6 (12) | 8.9 (130) | 2/12 | 42/130 |
| baseline | 20m | 13/33 | 39.4% | 13.3 (13) | 17.9 (20) | 0/13 | 11/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1891 | 2 | 129 | 116/500 (23.2%) | 77 | 5 | 11 | 16 | 11 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## The long ball alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.0 ↓ | 2.3 | 16.3 | 0.1 | 3.6 ↓ | 4.0 ↓ | 3.9 ↓ | 5.1 ✓ | 0.3 | 26.4 | 6.1 | 0.5 | 0.8 | 54.4 | 4.8 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.0 | 0.2 | 0.1 | 0.4 | 39.7 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.1 ✓ | 0.756 | 0.156 ↓ | 0.024 ↓ | 0.194 ↑ | 0.382 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.4 | 2.4 | 1.2 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.2 | 424.8 | 1.5 | 0.5 | 0.2 | 0.1 | 48% (6% drawn) | 48.1% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 48 | 13 | 2.2 | 8.0 | 8.0 | — | 4.17 | 3.87 | 11 | 1 | 13 | 14 | 18 | 44 | 44 | 24 | 32 | 22 | 5.6 | 0.37 | 32.4 | 8.2 | 4.3 |

_Tries 5.1 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/150 | 3.3% | 12.1 (5) | 7.7 (145) | 0/5 | 28/145 |
| baseline | 20m | 8/34 | 23.5% | 15.6 (8) | 11.8 (26) | 1/8 | 10/26 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1889 | 2 | 131 | 121/500 (24.2%) | 76 | 1 | 9 | 13 | 25 | 0 | 1 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Balanced, direct plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.4 ↓ | 7.7 ↓ | 2.1 | 13.5 | 0.0 | 2.6 ↓ | 4.3 ↓ | 4.9 ↓ | 4.4 ✓ | 0.3 | 23.0 | 6.3 | 0.4 | 0.7 | 51.4 | 4.4 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.2 | 0.6 | 56.7 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.6 | 0.4 | 0.1 | 73.6 ✓ | 1.154 | 0.236 ✓ | 0.052 ✓ | 0.282 ↑ | 0.584 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.8 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 49.9 | 414.9 | 47% (5% drawn) | 47.6% (4.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 45 | 13 | 1.8 | 8.0 | 8.0 | — | 3.92 | 3.82 | 14 | 1 | 5 | 14 | 17 | 49 | 55 | 23 | 22 | 31 | 5.2 | 0.73 | 32.5 | 6.2 | 2.3 |

_Tries 4.4 and last tackles 5.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/149 | 8.1% | 10.2 (12) | 8.8 (137) | 0/12 | 40/137 |
| baseline | 20m | 16/46 | 34.8% | 11.1 (16) | 13.3 (30) | 0/16 | 13/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2060 | 2 | 179 | 152/500 (30.4%) | 106 | 3 | 22 | 22 | 15 | 0 | 0 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Tight, direct plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 6.8 ↓ | 1.7 | 14.7 | 0.0 | 2.3 ↓ | 3.8 ↓ | 5.0 ↓ | 4.4 ✓ | 0.3 | 23.2 | 7.1 | 0.4 | 0.7 | 49.0 | 5.3 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.6 | 64.8 | 1.1 | 0.0 | 0.5 | 0.0 | 0.3 | 0.9 | 0.6 | 1.2 | 0.4 | 0.1 | 76.5 ✓ | 1.392 | 0.296 ✓ | 0.046 ↓ | 0.338 ↑ | 0.712 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.5 | 0.3 | 1.2 | 0.5 | 0.3 | 2.9 | 1.5 | 0.2 | 0.3 | 0.1 | 2.6 | 0.1 | 2.4 | 0.3 | 50.7 | 414.1 | 49% (7% drawn) | 47.4% (5.6% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 50 | 11 | 1.7 | 8.0 | 8.0 | — | 3.42 | 3.34 | 12 | 2 | 5 | 16 | 17 | 48 | 53 | 29 | 17 | 31 | 5.2 | 0.51 | 33.4 | 7.3 | 1.6 |

_Tries 4.4 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 18/177 | 10.2% | 12.9 (18) | 8.2 (159) | 3/18 | 43/159 |
| baseline | 20m | 14/43 | 32.6% | 12.6 (14) | 14.5 (29) | 0/14 | 15/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2010 | 2 | 133 | 116/500 (23.2%) | 74 | 5 | 14 | 17 | 12 | 0 | 2 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Expansive, width plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.8 ↓ | 6.9 ↓ | 2.2 | 12.5 | 0.0 | 2.9 ↓ | 4.0 ↓ | 4.3 ↓ | 4.0 ↓ | 0.2 | 20.3 | 7.1 | 0.5 | 0.7 | 51.2 | 5.0 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.0 | 0.1 | 0.2 | 0.1 | 0.5 | 51.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 0.8 | 0.4 | 0.1 | 74.3 ✓ | 0.824 | 0.196 ↓ | 0.036 ↓ | 0.210 ↑ | 0.382 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.2 | 0.7 | 0.7 | 0.4 | 1.0 | 0.4 | 0.6 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.2 | 406.2 | 48% (6% drawn) | 46.5% (5.5% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.44 | 53 | 13 | 1.6 | 7.9 | 7.9 | — | 3.64 | 3.25 | 13 | 1 | 5 | 15 | 17 | 49 | 47 | 27 | 26 | 33 | 5.7 | 0.42 | 33.2 | 8.6 | 2.5 |

_Tries 4.0 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/153 | 9.2% | 12.2 (14) | 8.1 (139) | 2/14 | 31/139 |
| baseline | 20m | 24/67 | 35.8% | 12.0 (24) | 17.0 (43) | 1/24 | 19/43 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1921 | 2 | 155 | 141/500 (28.2%) | 92 | 4 | 16 | 20 | 10 | 0 | 2 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-chase, kicking plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.1 ↓ | 6.6 ↓ | 1.9 | 12.5 | 0.0 | 1.5 ↓ | 4.3 ↓ | 6.9 ↓ | 4.5 ✓ | 0.3 | 23.1 | 5.9 | 0.4 | 0.9 | 55.6 | 4.8 | 2.0 | 0.5 | 0.3 | 0.0 | 0.1 | 2.4 | 0.0 | 0.0 | 0.0 | 0.6 | 63.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.1 | 0.3 | 0.1 | 77.9 ✓ | 0.908 | 0.064 ↓ | 0.016 ↓ | 0.330 ↑ | 0.498 | 0.6 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 0.4 | 0.4 | 0.6 | 0.4 | 1.8 | 2.8 | 1.8 | 0.1 | 0.3 | 0.2 | 2.8 | 0.2 | 2.7 | 0.4 | 50.7 | 417.3 | 54% (5% drawn) | 54.7% (5.1% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 46 | 15 | 2.1 | 8.2 | 8.2 | — | 3.50 | 3.09 | 16 | 0 | 3 | 12 | 24 | 45 | 62 | 23 | 15 | 25 | 5.5 | 3.29 | 30.1 | 6.0 | 1.8 |

_Tries 4.5 and last tackles 4.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/133 | 6.8% | 10.3 (9) | 8.5 (124) | 0/9 | 37/124 |
| baseline | 20m | 6/20 | 30.0% | 10.1 (6) | 14.9 (14) | 0/6 | 8/14 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2497 | 2 | 279 | 226/500 (45.2%) | 167 | 8 | 24 | 41 | 24 | 0 | 1 | 14 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## All-out, razzle plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 8.1 ↓ | 2.2 | 15.8 | 0.0 | 3.7 ↓ | 4.0 ↓ | 3.7 ↓ | 4.9 ✓ | 0.3 | 25.4 | 6.3 | 0.5 | 0.8 | 55.2 | 4.7 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 39.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.6 | 0.4 | 0.1 | 72.3 ✓ | 0.718 | 0.152 ↓ | 0.024 ↓ | 0.160 ↑ | 0.382 | 0.3 | 0.1 | 0.8 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.4 | 0.2 | 0.6 | 0.4 | 0.6 | 0.2 | 0.3 | 2.4 | 1.1 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.6 | 0.4 | 50.0 | 422.0 | 50% (6% drawn) | 47.3% (5.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 49 | 15 | 2.1 | 8.0 | 8.0 | — | 4.10 | 3.95 | 10 | 1 | 17 | 12 | 16 | 44 | 42 | 24 | 34 | 22 | 5.7 | 0.36 | 32.2 | 10.3 | 4.1 |

_Tries 4.9 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/180 | 2.8% | 12.6 (5) | 8.8 (175) | 0/5 | 47/175 |
| baseline | 20m | 8/39 | 20.5% | 10.5 (8) | 10.1 (31) | 0/8 | 8/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1880 | 2 | 138 | 122/500 (24.4%) | 79 | 4 | 13 | 21 | 8 | 0 | 2 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Block play alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.9 ↓ | 6.6 ↓ | 1.7 | 14.1 | 0.0 | 2.3 ↓ | 3.7 ↓ | 5.3 ↓ | 4.4 ✓ | 0.2 | 22.7 | 7.2 | 0.4 | 0.7 | 49.8 | 5.5 | 2.2 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.4 | 0.3 | 0.6 | 67.2 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.0 | 0.4 | 0.1 | 77.6 ✓ | 1.436 | 0.328 ↑ | 0.040 ↓ | 0.370 ↑ | 0.698 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.2 | 0.5 | 0.5 | 0.4 | 1.2 | 0.5 | 0.3 | 2.9 | 1.6 | 0.2 | 0.3 | 0.1 | 2.6 | 0.1 | 2.3 | 0.3 | 50.2 | 414.3 | 50% (5% drawn) | 48.6% (5.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 49 | 15 | 1.9 | 8.0 | 8.0 | — | 3.25 | 3.37 | 14 | 0 | 4 | 15 | 20 | 48 | 55 | 28 | 17 | 28 | 5.3 | 0.53 | 33.6 | 8.8 | 0.9 |

_Tries 4.4 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 21/146 | 14.4% | 11.3 (21) | 8.6 (125) | 2/21 | 43/125 |
| baseline | 20m | 12/32 | 37.5% | 14.8 (12) | 13.4 (20) | 2/12 | 7/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2105 | 2 | 162 | 137/500 (27.4%) | 97 | 5 | 17 | 20 | 16 | 0 | 2 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Inside ball alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.2 ↓ | 6.9 ↓ | 1.9 | 14.2 | 0.0 | 2.1 ↓ | 3.8 ↓ | 5.3 ↓ | 4.3 ✓ | 0.3 | 22.1 | 7.2 | 0.4 | 0.6 | 44.4 | 5.4 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.4 | 0.3 | 0.6 | 66.8 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.3 | 0.4 | 0.1 | 77.6 ✓ | 1.410 | 0.306 ↑ | 0.046 ↓ | 0.376 ↑ | 0.682 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 0.9 | 1.2 | 0.5 | 0.5 | 0.4 | 1.2 | 0.5 | 0.3 | 2.9 | 1.6 | 0.2 | 0.4 | 0.1 | 2.5 | 0.1 | 2.4 | 0.3 | 49.8 | 411.3 | 47% (5% drawn) | 47.3% (4.3% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 47 | 16 | 2.0 | 7.7 | 7.7 | — | 3.46 | 3.41 | 14 | 1 | 5 | 13 | 20 | 47 | 55 | 27 | 18 | 26 | 5.4 | 0.47 | 33.7 | 8.9 | 2.0 |

_Tries 4.3 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/151 | 10.6% | 12.2 (16) | 8.7 (135) | 2/16 | 35/135 |
| baseline | 20m | 11/30 | 36.7% | 12.5 (11) | 17.1 (19) | 0/11 | 11/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1958 | 2 | 163 | 147/500 (29.4%) | 100 | 4 | 15 | 18 | 14 | 0 | 1 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Short-side raid alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 7.9 ↓ | 2.1 | 15.2 | 0.0 | 3.5 ↓ | 4.1 ↓ | 3.9 ↓ | 4.9 ✓ | 0.4 | 25.7 | 6.3 | 0.5 | 0.8 | 51.8 | 4.8 | 2.0 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 42.0 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 72.3 ✓ | 0.712 | 0.156 ↓ | 0.038 ↓ | 0.144 ✓ | 0.374 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.7 | 0.4 | 0.6 | 0.3 | 0.4 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.3 | 422.4 | 51% (4% drawn) | 51.0% (5.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 45 | 13 | 2.0 | 8.2 | 8.2 | — | 4.02 | 3.84 | 10 | 1 | 16 | 11 | 16 | 45 | 44 | 24 | 32 | 23 | 5.6 | 0.35 | 32.7 | 9.0 | 2.9 |

_Tries 4.9 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/131 | 8.4% | 11.0 (11) | 8.7 (120) | 1/11 | 29/120 |
| baseline | 20m | 5/34 | 14.7% | 8.8 (5) | 15.5 (29) | 0/5 | 14/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1878 | 2 | 115 | 104/500 (20.8%) | 65 | 2 | 11 | 15 | 12 | 0 | 1 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Cut-out to the winger alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.8 ↓ | 7.0 ↓ | 2.3 | 12.7 | 0.0 | 2.8 ↓ | 4.1 ↓ | 4.5 ↓ | 4.3 ✓ | 0.2 | 21.7 | 7.0 | 0.5 | 0.7 | 48.4 | 5.1 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.2 | 0.1 | 0.3 | 0.2 | 0.5 | 53.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.4 | 0.4 | 0.1 | 74.4 ✓ | 0.844 | 0.202 ✓ | 0.024 ↓ | 0.204 ↑ | 0.414 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 1.0 | 0.3 | 0.7 | 0.4 | 0.6 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.0 | 412.1 | 46% (6% drawn) | 47.0% (6.7% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 50 | 16 | 1.9 | 7.8 | 7.8 | — | 3.57 | 3.39 | 12 | 1 | 5 | 15 | 19 | 48 | 48 | 27 | 25 | 28 | 5.9 | 0.39 | 33.2 | 7.9 | 2.1 |

_Tries 4.3 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 17/134 | 12.7% | 11.6 (17) | 8.3 (117) | 2/17 | 23/117 |
| baseline | 20m | 17/44 | 38.6% | 11.0 (17) | 18.6 (27) | 0/17 | 14/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2035 | 2 | 161 | 144/500 (28.8%) | 95 | 4 | 19 | 17 | 19 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Second-man play alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.1 ↓ | 6.9 ↓ | 2.1 | 12.7 | 0.0 | 3.1 ↓ | 4.1 ↓ | 4.5 ↓ | 4.0 ✓ | 0.3 | 21.0 | 7.0 | 0.4 | 0.7 | 49.8 | 5.0 | 2.2 | 0.6 | 0.3 | 0.0 | 0.1 | 2.2 | 0.1 | 0.3 | 0.2 | 0.5 | 51.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.3 | 0.4 | 0.1 | 75.1 ✓ | 0.774 | 0.198 ↓ | 0.026 ↓ | 0.194 ↑ | 0.356 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 1.0 | 0.3 | 0.6 | 0.3 | 0.6 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.2 | 407.9 | 49% (5% drawn) | 46.9% (5.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 51 | 14 | 1.9 | 8.1 | 8.1 | — | 3.60 | 3.31 | 14 | 1 | 6 | 14 | 17 | 48 | 47 | 27 | 27 | 26 | 5.8 | 0.40 | 33.1 | 8.9 | 3.1 |

_Tries 4.0 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/160 | 9.4% | 11.8 (15) | 9.1 (145) | 1/15 | 33/145 |
| baseline | 20m | 13/49 | 26.5% | 11.4 (13) | 15.1 (36) | 1/13 | 17/36 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2043 | 2 | 183 | 156/500 (31.2%) | 117 | 1 | 11 | 29 | 14 | 0 | 1 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Block shift alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.3 ↓ | 6.9 ↓ | 2.2 | 13.2 | 0.0 | 3.1 ↓ | 3.9 ↓ | 4.3 ↓ | 4.0 ✓ | 0.3 | 20.8 | 6.9 | 0.4 | 0.7 | 48.2 | 5.4 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.1 | 0.1 | 0.3 | 0.2 | 0.5 | 52.7 | 1.0 | 0.0 | 0.6 | 0.1 | 0.3 | 0.8 | 0.6 | 1.5 | 0.5 | 0.1 | 75.0 ✓ | 0.854 | 0.154 ↓ | 0.020 ↓ | 0.232 ↑ | 0.448 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.3 | 0.1 | 0.7 | 0.7 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.4 | 50.0 | 407.2 | 47% (6% drawn) | 46.2% (6.5% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.48 | 52 | 17 | 1.7 | 8.1 | 8.1 | — | 3.53 | 3.40 | 12 | 1 | 6 | 15 | 20 | 47 | 46 | 28 | 26 | 24 | 5.9 | 0.42 | 33.1 | 6.6 | 3.2 |

_Tries 4.0 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/181 | 7.7% | 10.8 (14) | 7.7 (167) | 1/14 | 38/167 |
| baseline | 20m | 20/46 | 43.5% | 12.9 (20) | 16.8 (26) | 0/20 | 12/26 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1975 | 2 | 173 | 156/500 (31.2%) | 94 | 8 | 15 | 25 | 20 | 0 | 2 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-pass to the corner alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 6.6 ↓ | 2.0 | 12.4 | 0.0 | 1.6 ↓ | 4.2 ↓ | 6.4 ↓ | 4.5 ✓ | 0.3 | 23.1 | 5.8 | 0.4 | 0.8 | 54.4 | 4.7 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.0 | 0.0 | 0.0 | 0.6 | 71.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.4 | 0.3 | 0.1 | 77.4 ✓ | 1.068 | 0.062 ↓ | 0.026 ↓ | 0.350 ↑ | 0.630 | 0.5 | 0.1 | 0.7 | 0.2 | 0.1 | 1.5 | 0.2 | 1.0 | 0.9 | 0.6 | 0.8 | 0.2 | 0.7 | 0.6 | 1.8 | 3.0 | 1.7 | 0.2 | 0.3 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 51.0 | 416.5 | 55% (5% drawn) | 54.6% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 45 | 11 | 1.8 | 8.2 | 8.2 | — | 3.47 | 3.15 | 15 | 0 | 3 | 12 | 25 | 45 | 66 | 21 | 13 | 23 | 5.5 | 2.05 | 30.5 | 6.3 | 2.7 |

_Tries 4.5 and last tackles 4.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/159 | 10.1% | 8.9 (16) | 8.8 (143) | 0/16 | 44/143 |
| baseline | 20m | 7/19 | 36.8% | 10.1 (7) | 14.9 (12) | 0/7 | 9/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2440 | 2 | 267 | 214/500 (42.8%) | 177 | 9 | 22 | 29 | 17 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Chip and chase alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 6.7 ↓ | 2.0 | 12.8 | 0.0 | 1.4 ↓ | 4.1 ↓ | 6.5 ↓ | 4.2 ✓ | 0.2 | 22.1 | 5.9 | 0.4 | 0.7 | 49.0 | 4.6 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.0 | 0.0 | 0.9 | 73.9 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.3 | 0.3 | 0.1 | 77.4 ✓ | 1.368 | 0.080 ↓ | 0.030 ↓ | 0.600 ↑ | 0.658 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 1.0 | 0.7 | 0.5 | 0.4 | 0.5 | 0.9 | 0.5 | 0.3 | 3.0 | 1.7 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.3 | 411.6 | 48% (7% drawn) | 50.1% (6.0% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 52 | 16 | 1.8 | 8.5 | 8.5 | — | 3.53 | 3.20 | 9 | 0 | 3 | 14 | 20 | 54 | 65 | 21 | 14 | 23 | 5.5 | 2.35 | 31.8 | 8.8 | 2.1 |

_Tries 4.2 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/170 | 8.2% | 9.1 (14) | 8.0 (156) | 1/14 | 40/156 |
| baseline | 20m | 9/28 | 32.1% | 12.3 (9) | 14.4 (19) | 1/9 | 6/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2023 | 2 | 173 | 143/500 (28.6%) | 107 | 4 | 19 | 18 | 14 | 0 | 2 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## The Rambo alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 8.1 ↓ | 2.3 | 15.3 | 0.0 | 3.7 ↓ | 4.2 ↓ | 3.9 ↓ | 4.9 ✓ | 0.3 | 25.2 | 6.5 | 0.5 | 0.8 | 57.8 | 4.8 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 41.6 | 1.0 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.6 | 0.3 | 0.1 | 73.5 ✓ | 0.710 | 0.150 ↓ | 0.026 ↓ | 0.192 ↑ | 0.342 | 0.3 | 0.1 | 0.8 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.3 | 2.5 | 1.2 | 0.1 | 0.5 | 0.3 | 2.8 | 0.2 | 2.7 | 0.3 | 49.8 | 423.3 | 45% (5% drawn) | 45.3% (5.8% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 45 | 15 | 2.2 | 7.9 | 7.9 | — | 4.13 | 3.93 | 10 | 2 | 16 | 13 | 16 | 43 | 44 | 24 | 32 | 21 | 5.8 | 0.33 | 32.3 | 8.4 | 4.1 |

_Tries 4.9 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/189 | 4.8% | 10.2 (9) | 9.1 (180) | 0/9 | 51/180 |
| baseline | 20m | 10/31 | 32.3% | 13.4 (10) | 17.7 (21) | 1/10 | 9/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1930 | 2 | 149 | 131/500 (26.2%) | 88 | 6 | 16 | 15 | 14 | 0 | 0 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## The long ball alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 7.9 ↓ | 2.2 | 15.5 | 0.0 | 3.5 ↓ | 4.0 ↓ | 3.8 ↓ | 4.9 ✓ | 0.3 | 25.5 | 6.4 | 0.5 | 0.8 | 54.0 | 4.7 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 40.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.7 | 0.4 | 0.1 | 72.4 ✓ | 0.680 | 0.152 ↓ | 0.022 ↓ | 0.164 ↑ | 0.342 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.3 | 2.4 | 1.2 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.6 | 0.3 | 50.1 | 421.7 | 51% (5% drawn) | 48.3% (5.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 45 | 15 | 2.1 | 7.8 | 7.8 | — | 4.03 | 3.83 | 11 | 1 | 15 | 12 | 16 | 45 | 42 | 25 | 33 | 22 | 5.7 | 0.38 | 32.2 | 8.1 | 4.6 |

_Tries 4.9 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/178 | 6.2% | 11.5 (11) | 8.0 (167) | 1/11 | 34/167 |
| baseline | 20m | 8/41 | 19.5% | 10.0 (8) | 9.5 (33) | 0/8 | 7/33 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1887 | 2 | 132 | 117/500 (23.4%) | 73 | 2 | 12 | 19 | 13 | 0 | 2 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Balanced, direct plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 8.2 ↓ | 2.0 | 15.4 | 0.2 | 2.6 ↓ | 4.2 ↓ | 5.0 ↓ | 4.8 ✓ | 0.3 | 25.1 | 5.8 | 0.5 | 0.7 | 51.0 | 4.3 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.3 | 0.2 | 0.6 | 54.0 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.6 | 0.5 | 1.7 | 0.3 | 0.1 | 75.0 ✓ | 1.144 | 0.272 ✓ | 0.038 ↓ | 0.288 ↑ | 0.546 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.8 | 1.5 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.6 | 0.4 | 49.6 | 420.2 | 3.3 | 1.3 | 0.5 | 0.3 | 46% (5% drawn) | 45.6% (5.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 44 | 15 | 2.0 | 8.2 | 8.2 | — | 4.23 | 3.93 | 15 | 1 | 6 | 15 | 15 | 48 | 54 | 25 | 21 | 31 | 5.2 | 0.72 | 32.4 | 9.5 | 3.4 |

_Tries 4.8 and last tackles 5.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/138 | 4.3% | 11.2 (6) | 7.7 (132) | 0/6 | 32/132 |
| baseline | 20m | 16/46 | 34.8% | 10.4 (16) | 12.8 (30) | 0/16 | 14/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2019 | 2 | 167 | 145/500 (29.0%) | 114 | 2 | 21 | 11 | 12 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Tight, direct plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 7.3 ↓ | 1.7 | 16.5 | 0.2 | 2.3 ↓ | 3.8 ↓ | 5.0 ↓ | 4.5 ✓ | 0.3 | 23.3 | 6.8 | 0.5 | 0.7 | 50.8 | 5.2 | 2.5 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.6 | 64.8 | 1.0 | 0.1 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 77.0 ✓ | 1.388 | 0.320 ↑ | 0.038 ↓ | 0.372 ↑ | 0.658 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.3 | 1.2 | 0.5 | 0.3 | 2.9 | 1.5 | 0.2 | 0.3 | 0.2 | 2.5 | 0.1 | 2.4 | 0.3 | 50.7 | 414.7 | 2.6 | 0.8 | 0.3 | 0.2 | 51% (4% drawn) | 45.8% (5.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 50 | 12 | 1.7 | 7.8 | 7.8 | — | 3.60 | 3.66 | 12 | 1 | 5 | 16 | 19 | 47 | 54 | 28 | 17 | 31 | 5.2 | 0.48 | 33.5 | 7.8 | 1.2 |

_Tries 4.5 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/153 | 2.6% | 13.3 (4) | 9.0 (149) | 0/4 | 48/149 |
| baseline | 20m | 10/34 | 29.4% | 15.6 (10) | 14.9 (24) | 1/10 | 15/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1969 | 2 | 155 | 137/500 (27.4%) | 102 | 5 | 17 | 16 | 12 | 0 | 0 | 3 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Expansive, width plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.3 ↓ | 7.3 ↓ | 2.1 | 15.3 | 0.2 | 2.9 ↓ | 3.9 ↓ | 4.2 ↓ | 4.6 ✓ | 0.3 | 24.2 | 6.5 | 0.5 | 0.8 | 53.4 | 4.8 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.5 | 46.1 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.5 | 0.4 | 0.1 | 75.7 ✓ | 0.794 | 0.170 ↓ | 0.038 ↓ | 0.208 ↑ | 0.378 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.3 | 0.9 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.3 | 50.0 | 417.6 | 3.0 | 1.1 | 0.3 | 0.2 | 46% (6% drawn) | 45.1% (6.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 48 | 16 | 1.9 | 8.1 | 8.1 | — | 3.89 | 3.40 | 12 | 1 | 6 | 15 | 18 | 48 | 45 | 29 | 26 | 33 | 5.5 | 0.44 | 32.9 | 8.1 | 3.6 |

_Tries 4.6 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/158 | 2.5% | 7.4 (4) | 8.9 (154) | 0/4 | 42/154 |
| baseline | 20m | 14/49 | 28.6% | 10.1 (14) | 16.0 (35) | 1/14 | 15/35 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1965 | 2 | 157 | 133/500 (26.6%) | 96 | 3 | 20 | 15 | 17 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-chase, kicking plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 7.0 ↓ | 2.0 | 14.9 | 0.2 | 1.5 ↓ | 4.3 ↓ | 6.3 ↓ | 4.8 ✓ | 0.3 | 24.7 | 5.5 | 0.5 | 0.8 | 53.4 | 4.5 | 2.0 | 0.5 | 0.3 | 0.0 | 0.0 | 2.5 | 0.0 | 0.1 | 0.1 | 0.5 | 58.7 | 0.9 | 0.0 | 0.5 | 0.1 | 0.2 | 0.7 | 0.6 | 1.8 | 0.4 | 0.1 | 77.7 ✓ | 0.878 | 0.062 ↓ | 0.022 ↓ | 0.330 ↑ | 0.464 | 0.5 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.4 | 0.4 | 0.6 | 0.4 | 1.5 | 2.8 | 1.7 | 0.1 | 0.3 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 50.0 | 421.0 | 3.5 | 1.4 | 0.4 | 0.3 | 52% (4% drawn) | 52.2% (3.8% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 48 | 14 | 2.1 | 7.9 | 7.9 | — | 3.69 | 3.33 | 14 | 0 | 2 | 15 | 24 | 45 | 58 | 26 | 16 | 25 | 5.4 | 2.77 | 30.7 | 10.2 | 2.4 |

_Tries 4.8 and last tackles 4.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/157 | 5.1% | 10.5 (8) | 9.1 (149) | 0/8 | 36/149 |
| baseline | 20m | 7/17 | 41.2% | 12.5 (7) | 12.4 (10) | 0/7 | 3/10 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2305 | 2 | 242 | 194/500 (38.8%) | 146 | 2 | 29 | 32 | 17 | 0 | 0 | 16 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## All-out, razzle plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.3 ↓ | 8.3 ↓ | 2.3 | 17.0 | 0.2 | 3.6 ↓ | 4.0 ↓ | 3.8 ↓ | 5.2 ✓ | 0.3 | 27.0 | 6.0 | 0.5 | 0.9 | 55.4 | 4.4 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.9 | 0.1 | 0.2 | 0.1 | 0.4 | 40.7 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.3 ✓ | 0.740 | 0.162 ↓ | 0.026 ↓ | 0.170 ↑ | 0.382 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.4 | 2.4 | 1.1 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.6 | 0.3 | 49.7 | 427.0 | 3.4 | 1.4 | 0.5 | 0.3 | 48% (6% drawn) | 47.1% (5.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 42 | 15 | 2.4 | 8.0 | 8.0 | — | 4.32 | 3.96 | 10 | 1 | 13 | 13 | 17 | 46 | 44 | 24 | 32 | 22 | 5.6 | 0.36 | 32.8 | 8.5 | 3.1 |

_Tries 5.2 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/148 | 2.0% | 15.2 (3) | 8.3 (145) | 0/3 | 39/145 |
| baseline | 20m | 5/37 | 13.5% | 12.3 (5) | 9.1 (32) | 0/5 | 7/32 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1885 | 2 | 129 | 118/500 (23.6%) | 76 | 2 | 14 | 13 | 18 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Balanced, no plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 8.0 ↓ | 2.3 | 15.4 | 0.2 | 2.4 ↓ | 4.2 ↓ | 4.8 ↓ | 4.9 ✓ | 0.3 | 25.2 | 5.7 | 0.5 | 0.9 | 58.0 | 4.7 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.3 | 0.2 | 0.5 | 51.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 75.2 ✓ | 1.102 | 0.266 ✓ | 0.044 ↓ | 0.296 ↑ | 0.496 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.5 | 0.7 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.9 | 0.2 | 2.7 | 0.4 | 49.9 | 423.9 | 3.6 | 1.4 | 0.5 | 0.4 | 48% (7% drawn) | 46.7% (6.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 46 | 15 | 1.9 | 7.9 | 7.9 | — | 4.05 | 3.91 | 14 | 0 | 5 | 16 | 18 | 47 | 54 | 26 | 21 | 22 | 5.6 | 0.70 | 32.4 | 7.9 | 2.2 |

_Tries 4.9 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/156 | 7.1% | 8.7 (11) | 8.8 (145) | 0/11 | 48/145 |
| baseline | 20m | 5/23 | 21.7% | 10.1 (5) | 14.3 (18) | 0/5 | 8/18 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1994 | 2 | 133 | 122/500 (24.4%) | 82 | 3 | 13 | 16 | 10 | 0 | 2 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Tight, no plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.2 ↓ | 6.9 ↓ | 2.0 | 15.8 | 0.2 | 2.0 ↓ | 3.5 ↓ | 5.4 ↓ | 4.5 ✓ | 0.3 | 23.2 | 6.8 | 0.5 | 0.7 | 47.2 | 5.7 | 2.7 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.5 | 0.3 | 0.7 | 68.1 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.7 | 0.4 | 0.1 | 79.5 ✓ | 1.506 | 0.316 ↑ | 0.046 ↓ | 0.422 ↑ | 0.722 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.2 | 0.6 | 0.6 | 0.4 | 1.3 | 0.5 | 0.3 | 3.0 | 1.6 | 0.2 | 0.4 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 49.6 | 414.4 | 3.0 | 0.8 | 0.3 | 0.2 | 46% (6% drawn) | 46.3% (4.9% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 48 | 12 | 1.8 | 8.3 | 8.3 | — | 3.43 | 3.43 | 13 | 0 | 4 | 17 | 19 | 47 | 56 | 27 | 17 | 24 | 5.6 | 0.47 | 33.8 | 8.1 | 2.0 |

_Tries 4.5 and last tackles 7.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/140 | 2.9% | 10.5 (4) | 8.8 (136) | 0/4 | 29/136 |
| baseline | 20m | 6/37 | 16.2% | 13.6 (6) | 16.0 (31) | 0/6 | 15/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1932 | 2 | 152 | 131/500 (26.2%) | 95 | 3 | 12 | 23 | 13 | 0 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Expansive, no plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.5 ↓ | 7.6 ↓ | 2.4 | 15.5 | 0.2 | 3.0 ↓ | 4.0 ↓ | 4.4 ↓ | 4.7 ✓ | 0.3 | 23.9 | 6.6 | 0.5 | 0.7 | 49.2 | 5.2 | 2.3 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.2 | 0.5 | 53.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.2 | 0.4 | 0.1 | 75.7 ✓ | 0.804 | 0.172 ↓ | 0.020 ↓ | 0.202 ↑ | 0.410 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.9 | 0.4 | 0.7 | 0.3 | 0.5 | 2.7 | 1.4 | 0.2 | 0.4 | 0.3 | 2.6 | 0.2 | 2.5 | 0.3 | 49.8 | 417.5 | 3.3 | 1.1 | 0.4 | 0.3 | 48% (6% drawn) | 47.1% (6.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 51 | 15 | 2.0 | 7.7 | 7.7 | — | 3.96 | 3.64 | 12 | 0 | 6 | 17 | 18 | 47 | 47 | 27 | 26 | 21 | 6.1 | 0.40 | 33.2 | 10.0 | 2.5 |

_Tries 4.7 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/149 | 5.4% | 10.5 (8) | 9.3 (141) | 0/8 | 46/141 |
| baseline | 20m | 14/42 | 33.3% | 11.5 (14) | 15.0 (28) | 0/14 | 14/28 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1893 | 2 | 138 | 121/500 (24.2%) | 88 | 1 | 10 | 17 | 12 | 1 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-chase, no plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 7.3 ↓ | 2.2 | 15.2 | 0.2 | 1.5 ↓ | 4.1 ↓ | 5.6 ↓ | 4.5 ✓ | 0.3 | 23.4 | 5.5 | 0.4 | 0.7 | 49.6 | 4.5 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.1 | 0.1 | 0.8 | 72.7 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.7 | 0.4 | 0.1 | 76.4 ✓ | 1.582 | 0.120 ↓ | 0.056 ✓ | 0.530 ↑ | 0.876 | 0.3 | 0.1 | 0.7 | 0.2 | 0.1 | 1.5 | 0.2 | 0.9 | 0.8 | 0.7 | 0.6 | 0.4 | 1.1 | 0.6 | 0.4 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.3 | 416.1 | 3.7 | 1.4 | 0.4 | 0.3 | 50% (5% drawn) | 49.7% (5.2% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 48 | 15 | 1.9 | 7.8 | 7.8 | — | 3.79 | 3.48 | 12 | 0 | 3 | 17 | 19 | 49 | 66 | 20 | 14 | 22 | 5.5 | 1.00 | 32.4 | 11.6 | 3.1 |

_Tries 4.5 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/140 | 2.9% | 12.5 (4) | 7.8 (136) | 0/4 | 34/136 |
| baseline | 20m | 13/28 | 46.4% | 13.1 (13) | 19.8 (15) | 1/13 | 8/15 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1887 | 2 | 140 | 126/500 (25.2%) | 94 | 3 | 13 | 10 | 13 | 0 | 1 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## All-out, no plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.3 ↓ | 8.5 ↓ | 2.4 | 17.0 | 0.1 | 3.7 ↓ | 4.2 ↓ | 3.8 ↓ | 5.3 ✓ | 0.3 | 27.1 | 6.1 | 0.5 | 0.8 | 51.8 | 4.7 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.0 | 0.2 | 0.1 | 0.4 | 39.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.4 | 0.8 | 0.3 | 0.1 | 73.7 ✓ | 0.750 | 0.160 ↓ | 0.020 ↓ | 0.164 ↑ | 0.406 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.4 | 2.4 | 1.2 | 0.1 | 0.5 | 0.3 | 2.8 | 0.2 | 2.7 | 0.4 | 50.0 | 428.8 | 3.6 | 1.4 | 0.5 | 0.3 | 49% (5% drawn) | 47.3% (4.8% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 43 | 15 | 2.4 | 7.9 | 7.9 | — | 4.34 | 4.14 | 10 | 0 | 14 | 14 | 16 | 47 | 43 | 25 | 32 | 22 | 5.7 | 0.35 | 32.5 | 9.6 | 5.9 |

_Tries 5.3 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/140 | 2.9% | 12.3 (4) | 9.0 (136) | 0/4 | 47/136 |
| baseline | 20m | 9/33 | 27.3% | 17.8 (9) | 18.6 (24) | 0/9 | 13/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1918 | 2 | 147 | 131/500 (26.2%) | 89 | 7 | 13 | 13 | 14 | 0 | 1 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

_55 cells in 15209 s._
