# Balance: plays

What is a playbook worth, and do its plays finish (#326, #1813)? The home side takes set plays into the match; the away side is the same nine on the same attack style without them. Each style with its own family (Balanced and Tight share the direct plays), then each play alone in the style it leans to, with every man on both sides at footy IQ 50, 60 and 70 and every other stat at 60. The 'ten short' rows (#1818) put each position of both sides about ten points under what the family's plays ask of it. The 'IQ 50 v 60' rows put the side with plays ten points short of the other; the 'no plays' rows beside them say what the ten points cost on their own. Every row plays each seed both ways round, so the points share is over twice the seeds. Read the Set plays table at the top of the report: how each launch ended, and its metres beside ordinary plays from the same spots. The targets are in docs/specs/326-set-plays-that-work.md.

**commit** 7dd9d46 · **branch** claude/project-thread-352gur · **started** 2026-12-24T23:35:32.535Z

500 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## Set plays

Points share is the tracked side's wins plus half its draws. The endings are shares of the launches. Metres run to the end of the play and set each launch beside ordinary plays off the same restart, tackle and 10 m of field, by the side itself and by the other side; ± is one standard error. Kick plays have no metres. The rules are in balance/README.md.

| Scenario | Variant | Side | Play | Points share | Launches a match | Came off | Broke down | Intercepted | Tackled first | Fell apart | Metres | Ordinary, same side | Ordinary, other side | Try | Ordinary try, same side | Ordinary try, other side |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Balanced, direct plays, IQ 50 | baseline | home | Block play | 54.6% ± 1.5% | 3.03 | 75.7% | 7.8% | 0.2% | 9.5% | 6.8% | 11.1 ± 0.2 | 9.1 ± 0.2 | 8.9 ± 0.1 | 6.8% | 3.3% | 2.9% |
| Balanced, direct plays, IQ 50 | baseline | home | Inside ball | 54.6% ± 1.5% | 2.18 | 75.0% | 8.7% | 0.3% | 8.0% | 8.0% | 8.6 ± 0.2 | 7.8 ± 0.2 | 7.5 ± 0.1 | 15.8% | 13.5% | 12.5% |
| Balanced, direct plays, IQ 50 | baseline | home | Short-side raid | 54.6% ± 1.5% | 0.81 | 58.0% | 21.7% | 2.4% | 6.8% | 11.1% | 8.9 ± 0.3 | 8.1 ± 0.1 | 8.0 ± 0.1 | 16.3% | 10.8% | 9.8% |
| Tight, direct plays, IQ 50 | baseline | home | Inside ball | 53.4% ± 1.5% | 2.19 | 79.0% | 3.9% | 0.4% | 9.0% | 7.8% | 9.0 ± 0.2 | 7.5 ± 0.2 | 7.3 ± 0.1 | 16.7% | 12.6% | 11.1% |
| Tight, direct plays, IQ 50 | baseline | home | Block play | 53.4% ± 1.5% | 3.24 | 80.5% | 3.5% | 0.1% | 9.7% | 6.1% | 10.7 ± 0.2 | 8.6 ± 0.2 | 8.3 ± 0.1 | 5.3% | 3.2% | 2.3% |
| Tight, direct plays, IQ 50 | baseline | home | Short-side raid | 53.4% ± 1.5% | 0.78 | 55.6% | 24.4% | 2.6% | 6.9% | 10.5% | 8.1 ± 0.3 | 7.8 ± 0.1 | 7.3 ± 0.1 | 15.0% | 11.1% | 10.0% |
| Expansive, width plays, IQ 50 | baseline | home | Cut-out to the winger | 51.4% ± 1.5% | 2.50 | 50.9% | 30.1% | 3.0% | 5.8% | 10.1% | 11.8 ± 0.2 | 8.6 ± 0.2 | 8.3 ± 0.1 | 8.1% | 6.8% | 6.8% |
| Expansive, width plays, IQ 50 | baseline | home | Second-man play | 51.4% ± 1.5% | 2.56 | 30.3% | 39.2% | 4.1% | 13.3% | 13.1% | 7.0 ± 0.2 | 8.4 ± 0.1 | 8.3 ± 0.1 | 4.9% | 6.0% | 6.2% |
| Expansive, width plays, IQ 50 | baseline | home | Block shift | 51.4% ± 1.5% | 0.59 | 30.4% | 37.8% | 5.3% | 14.5% | 12.1% | 6.9 ± 0.3 | 7.5 ± 0.1 | 7.4 ± 0.1 | 12.6% | 14.3% | 14.1% |
| Kick-chase, kicking plays, IQ 50 | baseline | home | Chip and chase | 51.0% ± 1.5% | 1.75 | 58.8% | 37.1% | 0.0% | 0.1% | 4.1% | — | — | — | 1.5% | 2.1% | 2.9% |
| Kick-chase, kicking plays, IQ 50 | baseline | home | Kick-pass to the corner | 51.0% ± 1.5% | 0.77 | 62.8% | 34.8% | 0.0% | 0.0% | 2.5% | — | — | — | 21.4% | 22.9% | 19.4% |
| All-out, razzle plays, IQ 50 | baseline | home | The long ball | 49.6% ± 1.6% | 3.50 | 49.1% | 38.2% | 3.0% | 4.3% | 5.5% | 9.3 ± 0.1 | 8.6 ± 0.2 | 8.7 ± 0.1 | 6.0% | 6.6% | 7.6% |
| All-out, razzle plays, IQ 50 | baseline | home | The Rambo | 49.6% ± 1.6% | 0.69 | 66.5% | 31.2% | 1.7% | 0.0% | 0.6% | 6.7 ± 0.2 | 7.2 ± 0.5 | 7.6 ± 0.2 | 17.6% | 20.8% | 21.5% |
| Block play alone, IQ 50 | baseline | home | Block play | 54.3% ± 1.5% | 3.87 | 80.0% | 3.5% | 0.2% | 9.2% | 7.2% | 10.6 ± 0.2 | 8.8 ± 0.2 | 8.5 ± 0.1 | 6.0% | 3.1% | 2.7% |
| Inside ball alone, IQ 50 | baseline | home | Inside ball | 54.2% ± 1.5% | 3.42 | 80.7% | 4.1% | 0.1% | 7.4% | 7.8% | 9.4 ± 0.1 | 7.8 ± 0.1 | 7.4 ± 0.1 | 13.9% | 10.3% | 9.7% |
| Short-side raid alone, IQ 50 | baseline | home | Short-side raid | 51.0% ± 1.6% | 1.71 | 63.1% | 19.4% | 2.3% | 5.5% | 9.7% | 9.2 ± 0.2 | 8.3 ± 0.1 | 8.2 ± 0.1 | 18.2% | 12.2% | 12.1% |
| Cut-out to the winger alone, IQ 50 | baseline | home | Cut-out to the winger | 51.3% ± 1.5% | 3.46 | 49.2% | 29.6% | 4.2% | 6.3% | 10.7% | 11.4 ± 0.2 | 8.2 ± 0.1 | 8.1 ± 0.1 | 9.3% | 7.5% | 7.1% |
| Second-man play alone, IQ 50 | baseline | home | Second-man play | 49.5% ± 1.6% | 3.86 | 31.6% | 37.8% | 4.3% | 14.7% | 11.6% | 7.6 ± 0.1 | 8.4 ± 0.1 | 8.2 ± 0.1 | 5.8% | 7.8% | 7.2% |
| Block shift alone, IQ 50 | baseline | home | Block shift | 51.4% ± 1.5% | 1.32 | 29.0% | 39.8% | 3.4% | 13.8% | 14.0% | 7.9 ± 0.2 | 7.4 ± 0.1 | 7.4 ± 0.1 | 12.3% | 13.2% | 12.5% |
| Kick-pass to the corner alone, IQ 50 | baseline | home | Kick-pass to the corner | 53.3% ± 1.5% | 1.00 | 61.8% | 35.1% | 0.0% | 0.0% | 3.1% | — | — | — | 21.7% | 16.4% | 20.3% |
| Chip and chase alone, IQ 50 | baseline | home | Chip and chase | 50.2% ± 1.5% | 1.75 | 58.4% | 37.3% | 0.0% | 0.0% | 4.3% | — | — | — | 1.3% | 2.5% | 3.1% |
| The Rambo alone, IQ 50 | baseline | home | The Rambo | 49.0% ± 1.5% | 1.26 | 64.5% | 34.2% | 0.7% | 0.0% | 0.6% | 5.9 ± 0.2 | 7.8 ± 0.5 | 7.3 ± 0.2 | 13.5% | 17.1% | 17.2% |
| The long ball alone, IQ 50 | baseline | home | The long ball | 48.9% ± 1.5% | 3.63 | 49.0% | 38.7% | 2.9% | 4.0% | 5.4% | 9.2 ± 0.1 | 8.8 ± 0.1 | 8.6 ± 0.1 | 6.1% | 7.5% | 7.7% |
| Balanced, direct plays, IQ 60 | baseline | home | Block play | 51.7% ± 1.5% | 3.03 | 76.7% | 8.0% | 0.3% | 8.4% | 6.5% | 10.3 ± 0.2 | 8.7 ± 0.2 | 8.8 ± 0.1 | 5.2% | 2.5% | 3.0% |
| Balanced, direct plays, IQ 60 | baseline | home | Inside ball | 51.7% ± 1.5% | 2.20 | 76.3% | 7.3% | 0.7% | 7.9% | 7.9% | 8.4 ± 0.2 | 7.2 ± 0.2 | 7.3 ± 0.1 | 15.5% | 12.5% | 12.6% |
| Balanced, direct plays, IQ 60 | baseline | home | Short-side raid | 51.7% ± 1.5% | 0.78 | 74.9% | 7.3% | 0.4% | 7.6% | 9.9% | 10.0 ± 0.4 | 7.6 ± 0.1 | 7.7 ± 0.1 | 18.5% | 10.2% | 10.5% |
| Tight, direct plays, IQ 60 | baseline | home | Block play | 52.7% ± 1.5% | 3.18 | 78.2% | 3.8% | 0.2% | 10.8% | 7.0% | 10.7 ± 0.2 | 8.0 ± 0.2 | 8.1 ± 0.1 | 5.3% | 2.0% | 2.6% |
| Tight, direct plays, IQ 60 | baseline | home | Inside ball | 52.7% ± 1.5% | 2.17 | 79.4% | 4.0% | 0.1% | 9.0% | 7.5% | 8.6 ± 0.2 | 7.1 ± 0.2 | 7.0 ± 0.1 | 14.8% | 9.8% | 10.4% |
| Tight, direct plays, IQ 60 | baseline | home | Short-side raid | 52.7% ± 1.5% | 0.81 | 69.6% | 9.1% | 0.4% | 9.3% | 11.6% | 8.9 ± 0.3 | 7.4 ± 0.1 | 7.3 ± 0.1 | 13.2% | 8.2% | 8.8% |
| Expansive, width plays, IQ 60 | baseline | home | Cut-out to the winger | 52.3% ± 1.5% | 2.23 | 65.2% | 13.9% | 1.3% | 6.8% | 12.8% | 12.5 ± 0.2 | 8.0 ± 0.1 | 7.8 ± 0.1 | 11.4% | 6.6% | 6.9% |
| Expansive, width plays, IQ 60 | baseline | home | Second-man play | 52.3% ± 1.5% | 2.81 | 47.1% | 10.2% | 0.5% | 23.9% | 18.4% | 8.3 ± 0.2 | 8.0 ± 0.1 | 7.9 ± 0.1 | 5.4% | 5.1% | 5.3% |
| Expansive, width plays, IQ 60 | baseline | home | Block shift | 52.3% ± 1.5% | 0.58 | 46.2% | 18.0% | 0.5% | 20.2% | 15.1% | 7.8 ± 0.3 | 6.9 ± 0.1 | 7.0 ± 0.1 | 16.3% | 13.0% | 13.4% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Chip and chase | 54.1% ± 1.5% | 1.80 | 81.1% | 14.1% | 0.0% | 0.0% | 4.8% | — | — | — | 1.3% | 1.9% | 2.7% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Kick-pass to the corner | 54.1% ± 1.5% | 0.75 | 84.6% | 11.5% | 0.0% | 0.0% | 3.9% | — | — | — | 21.6% | 14.4% | 16.6% |
| All-out, razzle plays, IQ 60 | baseline | home | The long ball | 52.4% ± 1.5% | 3.54 | 68.4% | 16.7% | 2.1% | 6.1% | 6.6% | 10.3 ± 0.2 | 8.4 ± 0.2 | 8.0 ± 0.1 | 7.0% | 6.7% | 6.2% |
| All-out, razzle plays, IQ 60 | baseline | home | The Rambo | 52.4% ± 1.5% | 0.69 | 87.6% | 10.7% | 0.3% | 0.0% | 1.4% | 7.1 ± 0.3 | 7.7 ± 0.6 | 7.6 ± 0.2 | 18.6% | 20.3% | 21.8% |
| Block play alone, IQ 60 | baseline | home | Block play | 51.3% ± 1.5% | 3.80 | 79.0% | 3.6% | 0.2% | 10.0% | 7.3% | 10.6 ± 0.2 | 8.2 ± 0.1 | 8.1 ± 0.1 | 5.4% | 2.6% | 2.8% |
| Inside ball alone, IQ 60 | baseline | home | Inside ball | 50.0% ± 1.5% | 3.38 | 80.3% | 3.5% | 0.1% | 8.1% | 7.9% | 9.0 ± 0.1 | 7.5 ± 0.1 | 7.2 ± 0.1 | 13.6% | 10.9% | 8.5% |
| Short-side raid alone, IQ 60 | baseline | home | Short-side raid | 54.3% ± 1.5% | 1.72 | 80.2% | 3.7% | 0.2% | 6.0% | 9.9% | 10.4 ± 0.2 | 8.0 ± 0.1 | 7.8 ± 0.1 | 18.0% | 11.2% | 10.5% |
| Cut-out to the winger alone, IQ 60 | baseline | home | Cut-out to the winger | 52.9% ± 1.5% | 3.46 | 64.4% | 12.5% | 1.4% | 8.2% | 13.5% | 12.5 ± 0.2 | 8.0 ± 0.1 | 7.9 ± 0.1 | 10.4% | 7.0% | 6.8% |
| Second-man play alone, IQ 60 | baseline | home | Second-man play | 53.8% ± 1.5% | 3.87 | 48.1% | 10.1% | 0.4% | 26.2% | 15.1% | 8.3 ± 0.1 | 7.9 ± 0.1 | 7.9 ± 0.1 | 7.1% | 6.5% | 6.5% |
| Block shift alone, IQ 60 | baseline | home | Block shift | 48.6% ± 1.5% | 1.30 | 43.4% | 16.0% | 1.5% | 22.1% | 16.9% | 8.6 ± 0.2 | 7.4 ± 0.1 | 7.1 ± 0.1 | 12.6% | 11.9% | 11.7% |
| Kick-pass to the corner alone, IQ 60 | baseline | home | Kick-pass to the corner | 51.8% ± 1.5% | 0.98 | 84.3% | 12.0% | 0.0% | 0.0% | 3.8% | — | — | — | 22.4% | 18.1% | 17.6% |
| Chip and chase alone, IQ 60 | baseline | home | Chip and chase | 49.4% ± 1.5% | 1.77 | 81.6% | 14.0% | 0.0% | 0.0% | 4.5% | — | — | — | 1.2% | 2.3% | 2.5% |
| The Rambo alone, IQ 60 | baseline | home | The Rambo | 50.7% ± 1.5% | 1.24 | 85.9% | 12.9% | 0.5% | 0.0% | 0.6% | 6.6 ± 0.2 | 7.7 ± 0.4 | 6.5 ± 0.2 | 15.4% | 17.5% | 13.0% |
| The long ball alone, IQ 60 | baseline | home | The long ball | 50.9% ± 1.5% | 3.60 | 67.5% | 17.2% | 1.8% | 6.3% | 7.2% | 9.9 ± 0.1 | 8.3 ± 0.1 | 8.1 ± 0.1 | 6.9% | 7.0% | 6.6% |
| Balanced, direct plays, IQ 70 | baseline | home | Block play | 53.1% ± 1.5% | 3.02 | 75.0% | 8.2% | 0.3% | 10.3% | 6.2% | 10.1 ± 0.2 | 8.4 ± 0.2 | 8.5 ± 0.1 | 5.5% | 2.2% | 2.5% |
| Balanced, direct plays, IQ 70 | baseline | home | Inside ball | 53.1% ± 1.5% | 2.14 | 76.8% | 7.4% | 0.3% | 7.6% | 7.9% | 8.2 ± 0.2 | 7.1 ± 0.2 | 7.1 ± 0.1 | 15.3% | 12.8% | 11.8% |
| Balanced, direct plays, IQ 70 | baseline | home | Short-side raid | 53.1% ± 1.5% | 0.84 | 70.8% | 9.1% | 0.6% | 9.3% | 10.2% | 8.9 ± 0.3 | 7.4 ± 0.1 | 7.5 ± 0.1 | 16.6% | 10.4% | 9.7% |
| Tight, direct plays, IQ 70 | baseline | home | Block play | 50.6% ± 1.5% | 3.18 | 79.1% | 3.5% | 0.1% | 10.4% | 6.8% | 10.4 ± 0.2 | 8.1 ± 0.2 | 8.1 ± 0.1 | 5.3% | 2.1% | 2.1% |
| Tight, direct plays, IQ 70 | baseline | home | Inside ball | 50.6% ± 1.5% | 2.11 | 78.7% | 3.7% | 0.1% | 9.7% | 7.7% | 8.4 ± 0.2 | 7.2 ± 0.2 | 6.9 ± 0.1 | 14.8% | 10.0% | 10.4% |
| Tight, direct plays, IQ 70 | baseline | home | Short-side raid | 50.6% ± 1.5% | 0.85 | 73.5% | 7.8% | 0.5% | 9.6% | 8.7% | 8.8 ± 0.3 | 7.4 ± 0.1 | 7.2 ± 0.1 | 13.8% | 8.2% | 8.8% |
| Expansive, width plays, IQ 70 | baseline | home | Cut-out to the winger | 52.9% ± 1.5% | 2.49 | 67.9% | 11.1% | 1.6% | 7.8% | 11.6% | 12.9 ± 0.2 | 7.8 ± 0.1 | 7.6 ± 0.1 | 9.7% | 5.7% | 5.8% |
| Expansive, width plays, IQ 70 | baseline | home | Second-man play | 52.9% ± 1.5% | 2.60 | 46.6% | 9.4% | 0.4% | 21.1% | 22.5% | 7.7 ± 0.2 | 7.7 ± 0.1 | 7.4 ± 0.1 | 5.1% | 5.2% | 5.2% |
| Expansive, width plays, IQ 70 | baseline | home | Block shift | 52.9% ± 1.5% | 0.58 | 44.8% | 10.0% | 0.9% | 26.1% | 18.2% | 7.3 ± 0.3 | 6.6 ± 0.1 | 6.8 ± 0.1 | 15.4% | 12.8% | 13.0% |
| Kick-chase, kicking plays, IQ 70 | baseline | home | Kick-pass to the corner | 53.8% ± 1.5% | 0.81 | 84.1% | 12.2% | 0.0% | 0.0% | 3.7% | — | — | — | 19.2% | 20.6% | 16.4% |
| Kick-chase, kicking plays, IQ 70 | baseline | home | Chip and chase | 53.8% ± 1.5% | 1.90 | 85.5% | 10.6% | 0.0% | 0.0% | 3.9% | — | — | — | 1.3% | 1.7% | 2.0% |
| All-out, razzle plays, IQ 70 | baseline | home | The long ball | 51.0% ± 1.5% | 3.47 | 81.5% | 3.3% | 0.8% | 6.9% | 7.5% | 11.2 ± 0.2 | 8.2 ± 0.2 | 7.9 ± 0.1 | 8.0% | 6.0% | 6.1% |
| All-out, razzle plays, IQ 70 | baseline | home | The Rambo | 51.0% ± 1.5% | 0.69 | 94.5% | 4.5% | 0.0% | 0.0% | 1.0% | 7.0 ± 0.2 | 7.7 ± 0.5 | 7.2 ± 0.2 | 19.3% | 21.3% | 18.9% |
| Block play alone, IQ 70 | baseline | home | Block play | 51.4% ± 1.5% | 3.84 | 79.4% | 3.3% | 0.2% | 10.0% | 7.1% | 10.3 ± 0.2 | 8.1 ± 0.2 | 7.9 ± 0.1 | 5.2% | 2.7% | 2.4% |
| Inside ball alone, IQ 70 | baseline | home | Inside ball | 51.6% ± 1.5% | 3.30 | 80.2% | 4.0% | 0.2% | 7.6% | 8.1% | 8.9 ± 0.1 | 7.6 ± 0.1 | 6.9 ± 0.1 | 12.6% | 9.7% | 8.0% |
| Short-side raid alone, IQ 70 | baseline | home | Short-side raid | 53.8% ± 1.5% | 1.76 | 78.9% | 3.9% | 0.2% | 7.3% | 9.6% | 10.5 ± 0.2 | 7.8 ± 0.1 | 7.7 ± 0.1 | 19.1% | 10.6% | 10.2% |
| Cut-out to the winger alone, IQ 70 | baseline | home | Cut-out to the winger | 56.5% ± 1.5% | 3.48 | 67.4% | 10.8% | 1.2% | 7.3% | 13.2% | 12.5 ± 0.2 | 7.5 ± 0.1 | 7.3 ± 0.1 | 10.1% | 6.3% | 6.1% |
| Second-man play alone, IQ 70 | baseline | home | Second-man play | 49.7% ± 1.5% | 3.92 | 47.5% | 10.3% | 0.4% | 25.7% | 16.1% | 7.9 ± 0.1 | 7.3 ± 0.1 | 7.4 ± 0.1 | 6.5% | 5.8% | 6.0% |
| Block shift alone, IQ 70 | baseline | home | Block shift | 53.3% ± 1.5% | 1.32 | 49.1% | 11.1% | 0.5% | 22.9% | 16.4% | 8.3 ± 0.2 | 7.0 ± 0.1 | 6.8 ± 0.1 | 14.0% | 11.0% | 11.3% |
| Kick-pass to the corner alone, IQ 70 | baseline | home | Kick-pass to the corner | 54.2% ± 1.5% | 0.97 | 85.2% | 11.4% | 0.0% | 0.0% | 3.4% | — | — | — | 20.7% | 13.7% | 13.6% |
| Chip and chase alone, IQ 70 | baseline | home | Chip and chase | 52.9% ± 1.5% | 1.84 | 86.3% | 10.0% | 0.0% | 0.0% | 3.6% | — | — | — | 1.2% | 1.7% | 1.7% |
| The Rambo alone, IQ 70 | baseline | home | The Rambo | 49.4% ± 1.5% | 1.29 | 96.0% | 3.6% | 0.0% | 0.0% | 0.5% | 6.9 ± 0.2 | 6.9 ± 0.4 | 6.7 ± 0.2 | 14.9% | 14.7% | 14.8% |
| The long ball alone, IQ 70 | baseline | home | The long ball | 54.1% ± 1.5% | 3.56 | 81.1% | 3.4% | 0.8% | 6.7% | 8.0% | 11.2 ± 0.2 | 8.3 ± 0.1 | 7.9 ± 0.1 | 8.7% | 6.8% | 6.4% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Block play | 53.2% ± 1.5% | 3.06 | 75.6% | 9.2% | 0.2% | 8.6% | 6.4% | 10.5 ± 0.2 | 9.1 ± 0.2 | 8.9 ± 0.1 | 5.7% | 3.3% | 2.6% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Inside ball | 53.2% ± 1.5% | 2.20 | 75.8% | 7.3% | 0.6% | 7.8% | 8.5% | 8.5 ± 0.2 | 7.9 ± 0.2 | 7.4 ± 0.1 | 16.0% | 13.5% | 12.7% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Short-side raid | 53.2% ± 1.5% | 0.80 | 62.6% | 15.6% | 0.9% | 9.8% | 11.1% | 9.1 ± 0.3 | 8.1 ± 0.1 | 7.8 ± 0.1 | 15.7% | 9.9% | 9.8% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Short-side raid | 51.7% ± 1.5% | 0.85 | 65.2% | 13.9% | 0.9% | 8.6% | 11.2% | 9.0 ± 0.3 | 7.7 ± 0.1 | 7.3 ± 0.1 | 14.8% | 9.9% | 9.1% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Block play | 51.7% ± 1.5% | 3.12 | 78.5% | 3.7% | 0.3% | 10.5% | 6.9% | 10.2 ± 0.2 | 8.3 ± 0.2 | 8.1 ± 0.1 | 5.1% | 2.4% | 2.6% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Inside ball | 51.7% ± 1.5% | 2.15 | 78.0% | 4.2% | 0.3% | 9.3% | 8.3% | 8.4 ± 0.2 | 7.3 ± 0.2 | 7.0 ± 0.1 | 14.8% | 12.0% | 10.6% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Second-man play | 50.8% ± 1.5% | 2.56 | 36.0% | 26.2% | 2.9% | 16.7% | 18.2% | 7.4 ± 0.2 | 8.3 ± 0.1 | 8.0 ± 0.1 | 5.3% | 6.6% | 6.2% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Cut-out to the winger | 50.8% ± 1.5% | 2.47 | 58.1% | 21.9% | 2.3% | 6.8% | 10.9% | 12.2 ± 0.2 | 8.5 ± 0.2 | 8.1 ± 0.1 | 11.2% | 7.1% | 6.8% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Block shift | 50.8% ± 1.5% | 0.63 | 34.8% | 28.1% | 2.9% | 16.9% | 17.3% | 7.2 ± 0.3 | 7.1 ± 0.1 | 7.1 ± 0.1 | 13.7% | 13.4% | 13.7% |
| Kick-chase, kicking plays, IQ 50 v 60 | baseline | home | Chip and chase | 51.1% ± 1.6% | 1.78 | 71.6% | 24.1% | 0.0% | 0.0% | 4.3% | — | — | — | 1.3% | 4.1% | 2.8% |
| Kick-chase, kicking plays, IQ 50 v 60 | baseline | home | Kick-pass to the corner | 51.1% ± 1.6% | 0.75 | 75.6% | 19.8% | 0.0% | 0.0% | 4.6% | — | — | — | 20.1% | 16.2% | 19.6% |
| All-out, razzle plays, IQ 50 v 60 | baseline | home | The long ball | 47.7% ± 1.5% | 3.49 | 58.8% | 27.6% | 2.9% | 4.4% | 6.3% | 9.6 ± 0.1 | 8.4 ± 0.2 | 8.2 ± 0.1 | 6.8% | 6.3% | 6.7% |
| All-out, razzle plays, IQ 50 v 60 | baseline | home | The Rambo | 47.7% ± 1.5% | 0.72 | 78.6% | 19.0% | 1.4% | 0.0% | 1.0% | 6.9 ± 0.2 | 6.9 ± 0.5 | 7.7 ± 0.2 | 18.1% | 16.8% | 20.8% |
| Balanced, direct plays, ten short | baseline | home | Block play | 49.3% ± 1.6% | 2.84 | 40.5% | 44.7% | 4.5% | 5.5% | 4.9% | 8.7 ± 0.2 | 10.1 ± 0.2 | 9.5 ± 0.1 | 3.9% | 3.6% | 3.0% |
| Balanced, direct plays, ten short | baseline | home | Inside ball | 49.3% ± 1.6% | 2.38 | 51.1% | 33.0% | 3.7% | 5.4% | 6.8% | 8.0 ± 0.2 | 8.6 ± 0.2 | 8.2 ± 0.1 | 12.4% | 14.2% | 13.1% |
| Balanced, direct plays, ten short | baseline | home | Short-side raid | 49.3% ± 1.6% | 0.74 | 35.4% | 47.0% | 4.0% | 4.3% | 9.3% | 7.3 ± 0.3 | 8.6 ± 0.1 | 8.3 ± 0.1 | 13.0% | 13.2% | 12.2% |
| Expansive, width plays, ten short | baseline | home | Cut-out to the winger | 48.8% ± 1.5% | 2.48 | 34.7% | 47.7% | 5.6% | 4.2% | 7.8% | 10.3 ± 0.2 | 8.8 ± 0.2 | 8.2 ± 0.1 | 6.7% | 7.3% | 6.8% |
| Expansive, width plays, ten short | baseline | home | Second-man play | 48.8% ± 1.5% | 2.52 | 24.0% | 46.8% | 4.7% | 11.6% | 12.8% | 6.6 ± 0.2 | 8.6 ± 0.1 | 8.2 ± 0.1 | 4.4% | 6.7% | 6.5% |
| Expansive, width plays, ten short | baseline | home | Block shift | 48.8% ± 1.5% | 0.60 | 19.3% | 57.2% | 5.3% | 8.4% | 9.8% | 6.8 ± 0.3 | 7.4 ± 0.1 | 7.2 ± 0.1 | 10.9% | 14.5% | 14.4% |
| Kick-chase, kicking plays, ten short | baseline | home | Chip and chase | 49.8% ± 1.5% | 1.75 | 54.4% | 41.0% | 0.0% | 0.0% | 4.6% | — | — | — | 1.1% | 2.8% | 2.5% |
| Kick-chase, kicking plays, ten short | baseline | home | Kick-pass to the corner | 49.8% ± 1.5% | 0.73 | 58.0% | 38.5% | 0.0% | 0.0% | 3.6% | — | — | — | 18.8% | 18.4% | 20.6% |
| All-out, razzle plays, ten short | baseline | home | The long ball | 46.1% ± 1.5% | 3.46 | 28.5% | 60.1% | 4.4% | 2.3% | 4.7% | 8.1 ± 0.1 | 8.7 ± 0.2 | 8.7 ± 0.1 | 5.9% | 7.1% | 7.3% |
| All-out, razzle plays, ten short | baseline | home | The Rambo | 46.1% ± 1.5% | 0.64 | 48.8% | 47.3% | 2.8% | 0.0% | 1.1% | 6.2 ± 0.2 | 7.3 ± 0.5 | 7.9 ± 0.2 | 14.5% | 22.9% | 23.3% |

## Balanced, direct plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 8.7 ↓ | 2.1 | 17.4 | 0.2 | 2.7 ↓ | 4.1 ↓ | 4.6 ↓ | 5.1 ✓ | 0.3 | 26.6 | 5.6 | 0.6 | 0.9 | 56.0 | 4.1 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.3 | 0.2 | 0.6 | 50.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.3 | 0.1 | 75.4 ✓ | 1.130 | 0.238 ✓ | 0.028 ↓ | 0.282 ↑ | 0.582 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.3 | 0.4 | 2.7 | 1.4 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.5 | 424.9 | 5.5 | 2.3 | 0.8 | 0.5 | 50% (5% drawn) | 52.5% (4.3% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 49 | 20 | 2.4 | 7.7 | 7.7 | — | 4.49 | 4.21 | 12 | 8 | 5 | 17 | 15 | 43 | 53 | 26 | 21 | 30 | 5.1 | 0.71 | 32.7 | 9.9 | 3.3 |

_Tries 5.1 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/163 | 3.1% | 8.2 (5) | 8.8 (158) | 0/5 | 45/158 |
| baseline | 20m | 13/38 | 34.2% | 10.6 (13) | 15.6 (25) | 1/13 | 12/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1932 | 2 | 143 | 128/500 (25.6%) | 95 | 3 | 15 | 16 | 5 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.0% | 27.236 | 5.218 | 0.368 | 0.110 | 0.830 | 0.260 | 0.480 | 0.754 | 0.184 | 0.334 | 0.410 | 0.638 | 0.388 | 0.670 | 0.790 | 0.398 | 52.5% | 26.0% | 21.4% |
| After | 500 | 50.4% | 26.590 | 5.114 | 0.386 | 0.118 | 0.860 | 0.286 | 0.470 | 0.752 | 0.170 | 0.320 | 0.448 | 0.664 | 0.360 | 0.680 | 0.758 | 0.408 | 53.0% | 26.0% | 21.0% |

**Changed since the previous run:** nothing beyond noise.

## Tight, direct plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.3 ↓ | 7.9 ↓ | 1.7 | 17.6 | 0.3 | 2.4 ↓ | 3.7 ↓ | 5.0 ↓ | 5.1 ✓ | 0.3 | 26.5 | 6.5 | 0.6 | 0.8 | 55.6 | 4.8 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.9 | 0.1 | 0.4 | 0.2 | 0.6 | 59.4 | 1.0 | 0.0 | 0.6 | 0.1 | 0.3 | 0.8 | 0.6 | 1.7 | 0.4 | 0.1 | 77.9 ✓ | 1.394 | 0.314 ↑ | 0.044 ↓ | 0.372 ↑ | 0.664 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.0 | 0.5 | 0.6 | 0.3 | 1.2 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.4 | 0.2 | 2.3 | 0.3 | 50.5 | 424.2 | 4.6 | 1.7 | 0.6 | 0.4 | 53% (4% drawn) | 50.7% (5.4% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 43 | 12 | 1.9 | 7.7 | 7.7 | — | 3.91 | 3.97 | 13 | 8 | 4 | 16 | 17 | 42 | 54 | 29 | 17 | 30 | 5.2 | 0.56 | 33.3 | 7.3 | 1.9 |

_Tries 5.1 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/142 | 4.9% | 12.2 (7) | 10.0 (135) | 1/7 | 50/135 |
| baseline | 20m | 4/26 | 15.4% | 21.0 (4) | 14.0 (22) | 0/4 | 10/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1967 | 2 | 129 | 116/500 (23.2%) | 81 | 0 | 6 | 22 | 9 | 0 | 0 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 54.0% | 26.174 | 5.000 | 0.278 | 0.074 | 0.772 | 0.248 | 0.520 | 0.748 | 0.244 | 0.472 | 0.370 | 0.982 | 0.534 | 0.586 | 1.176 | 0.344 | 54.4% | 28.9% | 16.7% |
| After | 500 | 52.8% | 26.486 | 5.052 | 0.338 | 0.088 | 0.812 | 0.258 | 0.512 | 0.800 | 0.248 | 0.444 | 0.368 | 0.974 | 0.496 | 0.570 | 1.156 | 0.318 | 54.0% | 28.9% | 17.1% |

**Changed since the previous run:** baseline: penaltyGoals 0.0 → 0.1 (+0.0*)

## Expansive, width plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.7 ↓ | 7.6 ↓ | 2.4 | 16.4 | 0.3 | 2.9 ↓ | 4.0 ↓ | 4.0 ↓ | 4.9 ✓ | 0.3 | 25.3 | 6.5 | 0.6 | 0.8 | 54.0 | 4.5 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 44.7 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.2 | 0.4 | 0.1 | 74.8 ✓ | 0.768 | 0.214 ✓ | 0.010 ↓ | 0.180 ↑ | 0.364 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.7 | 0.5 | 0.3 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.1 | 420.6 | 5.1 | 2.1 | 0.7 | 0.4 | 47% (5% drawn) | 49.0% (4.9% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 50 | 17 | 2.4 | 7.9 | 7.9 | — | 3.81 | 3.77 | 11 | 4 | 5 | 15 | 17 | 47 | 43 | 30 | 26 | 30 | 5.6 | 0.46 | 33.4 | 8.5 | 3.7 |

_Tries 4.9 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/162 | 1.9% | 15.4 (3) | 8.3 (159) | 0/3 | 43/159 |
| baseline | 20m | 11/38 | 28.9% | 16.4 (11) | 19.2 (27) | 1/11 | 14/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1936 | 2 | 167 | 148/500 (29.6%) | 108 | 3 | 18 | 17 | 14 | 0 | 1 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.8% | 25.150 | 4.852 | 0.400 | 0.114 | 0.808 | 0.356 | 0.340 | 0.798 | 0.142 | 0.288 | 0.476 | 0.492 | 0.334 | 0.854 | 0.622 | 0.328 | 43.0% | 30.0% | 27.0% |
| After | 500 | 47.4% | 25.312 | 4.866 | 0.422 | 0.120 | 0.806 | 0.334 | 0.332 | 0.782 | 0.140 | 0.282 | 0.486 | 0.530 | 0.322 | 0.846 | 0.602 | 0.324 | 43.3% | 30.3% | 26.4% |

**Changed since the previous run:** nothing beyond noise.

## Kick-chase, kicking plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 7.3 ↓ | 2.1 | 15.8 | 0.2 | 1.6 ↓ | 4.1 ↓ | 6.1 ↓ | 4.9 ✓ | 0.3 | 25.6 | 5.2 | 0.5 | 0.8 | 53.0 | 4.6 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.0 | 0.0 | 0.0 | 0.6 | 62.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.3 | 0.1 | 77.3 ✓ | 1.056 | 0.096 ↓ | 0.022 ↓ | 0.390 ↑ | 0.548 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.3 | 0.6 | 0.4 | 0.8 | 2.8 | 1.7 | 0.2 | 0.4 | 0.2 | 2.7 | 0.1 | 2.5 | 0.4 | 50.5 | 421.4 | 6.2 | 2.7 | 0.8 | 0.6 | 52% (5% drawn) | 49.0% (4.1% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 41 | 13 | 2.0 | 8.1 | 8.1 | — | 3.83 | 3.43 | 11 | 0 | 3 | 15 | 19 | 51 | 63 | 25 | 12 | 23 | 5.4 | 2.06 | 31.5 | 8.1 | 3.4 |

_Tries 4.9 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/149 | 0.7% | 10.8 (1) | 9.5 (148) | 0/1 | 51/148 |
| baseline | 20m | 3/13 | 23.1% | 21.9 (3) | 14.5 (10) | 0/3 | 6/10 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1997 | 2 | 178 | 154/500 (30.8%) | 112 | 4 | 21 | 21 | 14 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 54.4% | 25.470 | 4.894 | 0.390 | 0.108 | 0.766 | 0.356 | 0.522 | 0.714 | 0.024 | 0.382 | 0.728 | 0.598 | 0.430 | 0.864 | 0.590 | 0.320 | 59.0% | 28.1% | 12.9% |
| After | 500 | 52.0% | 25.554 | 4.916 | 0.368 | 0.102 | 0.760 | 0.356 | 0.576 | 0.714 | 0.028 | 0.374 | 0.790 | 0.596 | 0.422 | 0.920 | 0.592 | 0.342 | 63.1% | 24.7% | 12.2% |

**Changed since the previous run:** baseline: kicks 5.8 → 6.1 (+0.3*)

## All-out, razzle plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.5 ↓ | 2.4 | 17.8 | 0.2 | 3.7 ↓ | 4.1 ↓ | 3.5 ↓ | 5.4 ✓ | 0.3 | 28.0 | 5.9 | 0.6 | 0.8 | 52.8 | 4.2 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.9 | 0.1 | 0.2 | 0.1 | 0.4 | 36.6 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 0.9 | 0.4 | 0.1 | 72.9 ✓ | 0.782 | 0.184 ↓ | 0.018 ↓ | 0.164 ↑ | 0.416 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.0 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.3 | 0.6 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 49.8 | 429.2 | 5.8 | 2.6 | 0.9 | 0.6 | 49% (3% drawn) | 47.8% (3.7% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 46 | 18 | 2.5 | 7.9 | 7.9 | — | 4.28 | 4.18 | 10 | 4 | 12 | 14 | 16 | 44 | 42 | 26 | 32 | 23 | 5.6 | 0.40 | 32.8 | 13.5 | 4.9 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/145 | 2.1% | 8.4 (3) | 8.8 (142) | 0/3 | 46/142 |
| baseline | 20m | 10/34 | 29.4% | 10.1 (10) | 16.5 (24) | 0/10 | 10/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1875 | 2 | 124 | 109/500 (21.8%) | 85 | 4 | 12 | 9 | 10 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.8% | 28.214 | 5.446 | 0.494 | 0.142 | 0.772 | 0.234 | 0.302 | 0.692 | 0.104 | 0.290 | 0.330 | 0.402 | 0.338 | 0.554 | 0.610 | 0.336 | 41.9% | 26.1% | 32.0% |
| After | 500 | 49.4% | 28.002 | 5.426 | 0.498 | 0.138 | 0.786 | 0.248 | 0.298 | 0.684 | 0.102 | 0.290 | 0.338 | 0.388 | 0.334 | 0.564 | 0.622 | 0.342 | 42.0% | 26.4% | 31.6% |

**Changed since the previous run:** nothing beyond noise.

## Block play alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.9 ↓ | 7.6 ↓ | 1.9 | 16.8 | 0.3 | 2.1 ↓ | 3.7 ↓ | 5.1 ↓ | 4.8 ✓ | 0.3 | 25.0 | 6.4 | 0.6 | 0.8 | 56.2 | 5.1 | 2.5 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.3 | 0.2 | 0.7 | 61.5 | 1.0 | 0.1 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 78.6 ✓ | 1.364 | 0.300 ✓ | 0.050 ✓ | 0.362 ↑ | 0.652 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 0.9 | 0.5 | 0.6 | 0.4 | 1.1 | 0.4 | 0.4 | 2.9 | 1.5 | 0.2 | 0.4 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 50.6 | 419.9 | 4.8 | 1.8 | 0.6 | 0.4 | 54% (6% drawn) | 51.2% (6.2% drawn) | 0.67 | 97%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.47 | 42 | 11 | 1.8 | 7.9 | 7.9 | — | 3.85 | 3.74 | 13 | 1 | 4 | 16 | 19 | 47 | 54 | 30 | 17 | 28 | 5.3 | 0.56 | 33.6 | 9.4 | 1.9 |

_Tries 4.8 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/154 | 1.3% | 14.2 (2) | 8.6 (152) | 0/2 | 45/152 |
| baseline | 20m | 18/47 | 38.3% | 11.7 (18) | 13.5 (29) | 1/18 | 9/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1948 | 2 | 148 | 130/500 (26.0%) | 93 | 3 | 8 | 24 | 14 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.4% | 24.684 | 4.784 | 0.382 | 0.098 | 0.744 | 0.260 | 0.520 | 0.790 | 0.206 | 0.406 | 0.390 | 0.938 | 0.462 | 0.618 | 1.098 | 0.358 | 52.3% | 30.7% | 17.1% |
| After | 500 | 53.8% | 25.046 | 4.830 | 0.364 | 0.088 | 0.788 | 0.296 | 0.536 | 0.764 | 0.212 | 0.428 | 0.416 | 0.920 | 0.490 | 0.648 | 1.126 | 0.374 | 53.7% | 29.6% | 16.7% |

**Changed since the previous run:** nothing beyond noise.

## Inside ball alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.8 ↓ | 7.4 ↓ | 1.9 | 17.1 | 0.3 | 2.1 ↓ | 3.7 ↓ | 5.0 ↓ | 4.9 ✓ | 0.4 | 25.5 | 6.7 | 0.6 | 0.8 | 49.8 | 5.0 | 2.4 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.4 | 0.2 | 0.6 | 62.3 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.3 | 0.4 | 0.1 | 78.2 ✓ | 1.322 | 0.286 ✓ | 0.032 ↓ | 0.376 ↑ | 0.628 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.4 | 1.2 | 0.4 | 0.3 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.4 | 0.2 | 2.2 | 0.3 | 50.7 | 421.3 | 4.9 | 1.7 | 0.6 | 0.4 | 52% (5% drawn) | 52.0% (4.4% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.69 | 48 | 17 | 2.3 | 7.7 | 7.7 | — | 3.70 | 3.72 | 12 | 7 | 3 | 16 | 19 | 43 | 55 | 28 | 17 | 25 | 5.4 | 0.41 | 33.6 | 8.5 | 2.5 |

_Tries 4.9 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/134 | 5.2% | 9.0 (7) | 8.7 (127) | 0/7 | 33/127 |
| baseline | 20m | 10/45 | 22.2% | 11.5 (10) | 15.6 (35) | 0/10 | 20/35 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1880 | 2 | 130 | 114/500 (22.8%) | 83 | 0 | 11 | 11 | 17 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.6% | 25.872 | 4.960 | 0.374 | 0.116 | 0.792 | 0.242 | 0.554 | 0.764 | 0.236 | 0.442 | 0.362 | 1.040 | 0.494 | 0.566 | 1.162 | 0.400 | 55.6% | 27.9% | 16.5% |
| After | 500 | 51.6% | 25.482 | 4.900 | 0.388 | 0.112 | 0.786 | 0.260 | 0.540 | 0.762 | 0.236 | 0.424 | 0.346 | 1.054 | 0.474 | 0.552 | 1.186 | 0.390 | 55.5% | 28.0% | 16.6% |

**Changed since the previous run:** nothing beyond noise.

## Short-side raid alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.1 ↓ | 8.9 ↓ | 2.3 | 17.7 | 0.2 | 3.6 ↓ | 4.2 ↓ | 3.8 ↓ | 5.4 ✓ | 0.4 | 28.3 | 5.9 | 0.6 | 0.8 | 55.8 | 4.5 | 2.2 | 0.7 | 0.2 | 0.0 | 0.1 | 3.0 | 0.0 | 0.2 | 0.1 | 0.4 | 38.5 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.6 | 0.4 | 0.1 | 73.8 ✓ | 0.660 | 0.142 ↓ | 0.010 ↓ | 0.186 ↑ | 0.322 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.5 | 0.3 | 0.4 | 2.5 | 1.1 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.3 | 430.7 | 6.1 | 2.7 | 0.9 | 0.6 | 48% (4% drawn) | 49.1% (3.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 38 | 14 | 2.4 | 8.0 | 8.0 | — | 4.54 | 4.34 | 9 | 4 | 13 | 14 | 16 | 44 | 43 | 26 | 30 | 22 | 5.5 | 0.36 | 32.5 | 7.5 | 3.4 |

_Tries 5.4 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/148 | 2.7% | 11.2 (4) | 9.8 (144) | 0/4 | 44/144 |
| baseline | 20m | 6/27 | 22.2% | 9.9 (6) | 11.2 (21) | 0/6 | 12/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1896 | 2 | 143 | 131/500 (26.2%) | 84 | 1 | 20 | 10 | 17 | 0 | 0 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.8% | 28.276 | 5.418 | 0.422 | 0.142 | 0.840 | 0.284 | 0.340 | 0.706 | 0.134 | 0.268 | 0.378 | 0.456 | 0.312 | 0.632 | 0.538 | 0.380 | 43.5% | 26.1% | 30.4% |
| After | 500 | 48.2% | 28.294 | 5.424 | 0.428 | 0.146 | 0.836 | 0.286 | 0.334 | 0.708 | 0.134 | 0.270 | 0.378 | 0.450 | 0.314 | 0.624 | 0.528 | 0.384 | 43.3% | 26.3% | 30.5% |

**Changed since the previous run:** nothing beyond noise.

## Cut-out to the winger alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.4 ↓ | 7.7 ↓ | 2.3 | 16.5 | 0.3 | 2.9 ↓ | 3.9 ↓ | 4.2 ↓ | 5.0 ✓ | 0.3 | 25.7 | 6.3 | 0.6 | 0.9 | 55.6 | 4.6 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.5 | 46.5 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.5 | 0.4 | 0.1 | 75.4 ✓ | 0.902 | 0.206 ✓ | 0.020 ↓ | 0.230 ↑ | 0.446 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.7 | 0.5 | 0.4 | 0.9 | 0.3 | 0.7 | 0.4 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.3 | 422.4 | 5.3 | 2.1 | 0.7 | 0.5 | 47% (7% drawn) | 48.3% (6.1% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 46 | 12 | 2.2 | 8.0 | 8.0 | — | 4.01 | 3.74 | 12 | 4 | 5 | 16 | 17 | 46 | 46 | 28 | 26 | 26 | 5.7 | 0.45 | 33.3 | 8.0 | 3.3 |

_Tries 5.0 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/165 | 3.6% | 14.1 (6) | 8.4 (159) | 1/6 | 36/159 |
| baseline | 20m | 14/57 | 24.6% | 14.8 (14) | 17.0 (43) | 1/14 | 18/43 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1920 | 2 | 153 | 136/500 (27.2%) | 96 | 2 | 21 | 16 | 9 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.2% | 25.634 | 4.944 | 0.398 | 0.100 | 0.830 | 0.296 | 0.348 | 0.704 | 0.132 | 0.380 | 0.496 | 0.486 | 0.410 | 0.868 | 0.682 | 0.348 | 45.3% | 28.5% | 26.2% |
| After | 500 | 47.4% | 25.700 | 4.962 | 0.390 | 0.102 | 0.858 | 0.306 | 0.356 | 0.702 | 0.132 | 0.372 | 0.498 | 0.482 | 0.406 | 0.870 | 0.708 | 0.330 | 45.7% | 28.3% | 26.0% |

**Changed since the previous run:** nothing beyond noise.

## Second-man play alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.9 ↓ | 7.8 ↓ | 2.3 | 16.8 | 0.3 | 3.0 ↓ | 4.0 ↓ | 4.2 ↓ | 5.0 ✓ | 0.3 | 25.9 | 6.6 | 0.5 | 0.8 | 52.6 | 4.6 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 46.8 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 75.5 ✓ | 0.800 | 0.188 ↓ | 0.020 ↓ | 0.196 ↑ | 0.396 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.4 | 0.8 | 0.4 | 0.6 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.3 | 423.0 | 5.3 | 2.0 | 0.7 | 0.4 | 49% (4% drawn) | 47.9% (3.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 49 | 15 | 2.2 | 8.1 | 8.1 | — | 3.91 | 3.90 | 11 | 2 | 5 | 16 | 18 | 48 | 45 | 28 | 27 | 25 | 5.7 | 0.41 | 33.5 | 7.8 | 4.2 |

_Tries 5.0 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/189 | 2.6% | 11.9 (5) | 9.3 (184) | 0/5 | 54/184 |
| baseline | 20m | 9/42 | 21.4% | 10.4 (9) | 16.9 (33) | 0/9 | 16/33 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2003 | 2 | 168 | 149/500 (29.8%) | 111 | 1 | 15 | 16 | 14 | 0 | 0 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.6% | 25.798 | 4.942 | 0.382 | 0.108 | 0.780 | 0.306 | 0.366 | 0.794 | 0.146 | 0.338 | 0.482 | 0.604 | 0.362 | 0.830 | 0.656 | 0.356 | 45.5% | 28.7% | 25.8% |
| After | 500 | 49.0% | 25.896 | 4.964 | 0.368 | 0.108 | 0.760 | 0.336 | 0.342 | 0.824 | 0.142 | 0.338 | 0.496 | 0.578 | 0.366 | 0.850 | 0.638 | 0.352 | 45.3% | 28.2% | 26.5% |

**Changed since the previous run:** nothing beyond noise.

## Block shift alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.9 ↓ | 2.4 | 16.2 | 0.2 | 3.0 ↓ | 4.0 ↓ | 4.3 ↓ | 4.9 ✓ | 0.3 | 25.3 | 6.4 | 0.5 | 0.8 | 55.2 | 5.0 | 2.4 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.2 | 0.5 | 48.7 | 0.9 | 0.0 | 0.6 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.4 | 0.1 | 75.6 ✓ | 0.786 | 0.176 ↓ | 0.024 ↓ | 0.222 ↑ | 0.364 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.7 | 0.6 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.3 | 421.1 | 5.6 | 2.1 | 0.7 | 0.5 | 51% (3% drawn) | 49.4% (4.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 45 | 14 | 2.4 | 8.2 | 8.2 | — | 4.01 | 3.85 | 11 | 2 | 6 | 16 | 19 | 47 | 46 | 27 | 27 | 22 | 5.9 | 0.42 | 32.8 | 5.4 | 3.2 |

_Tries 4.9 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/147 | 5.4% | 10.4 (8) | 8.5 (139) | 1/8 | 46/139 |
| baseline | 20m | 12/41 | 29.3% | 13.3 (12) | 20.1 (29) | 2/12 | 19/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1901 | 2 | 153 | 136/500 (27.2%) | 97 | 2 | 12 | 21 | 13 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.4% | 25.342 | 4.894 | 0.468 | 0.120 | 0.814 | 0.306 | 0.356 | 0.720 | 0.160 | 0.348 | 0.498 | 0.602 | 0.380 | 0.894 | 0.650 | 0.342 | 45.8% | 26.8% | 27.4% |
| After | 500 | 51.4% | 25.264 | 4.880 | 0.478 | 0.122 | 0.820 | 0.306 | 0.364 | 0.714 | 0.162 | 0.348 | 0.500 | 0.616 | 0.380 | 0.898 | 0.656 | 0.344 | 46.3% | 26.6% | 27.1% |

**Changed since the previous run:** nothing beyond noise.

## Kick-pass to the corner alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.3 ↓ | 7.3 ↓ | 2.2 | 16.1 | 0.2 | 1.5 ↓ | 4.2 ↓ | 5.6 ↓ | 4.9 ✓ | 0.3 | 25.7 | 5.4 | 0.5 | 0.8 | 54.8 | 4.4 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.0 | 0.1 | 0.0 | 0.7 | 65.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.5 | 0.4 | 0.1 | 76.2 ✓ | 1.208 | 0.108 ↓ | 0.042 ↓ | 0.376 ↑ | 0.682 | 0.3 | 0.1 | 0.7 | 0.2 | 0.1 | 1.3 | 0.2 | 0.9 | 0.7 | 0.6 | 1.2 | 0.3 | 0.7 | 0.6 | 1.0 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.8 | 0.1 | 2.5 | 0.4 | 50.3 | 423.1 | 6.3 | 2.7 | 0.8 | 0.6 | 49% (5% drawn) | 51.3% (3.9% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 46 | 16 | 2.2 | 8.1 | 8.1 | — | 3.79 | 3.54 | 13 | 0 | 3 | 15 | 20 | 49 | 67 | 22 | 11 | 23 | 5.5 | 1.01 | 32.0 | 7.7 | 2.5 |

_Tries 4.9 and last tackles 5.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/152 | 2.0% | 14.5 (3) | 8.9 (149) | 0/3 | 41/149 |
| baseline | 20m | 4/16 | 25.0% | 8.7 (4) | 12.4 (12) | 0/4 | 6/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2052 | 2 | 158 | 143/500 (28.6%) | 101 | 4 | 9 | 15 | 19 | 0 | 1 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.2% | 25.822 | 4.970 | 0.418 | 0.112 | 0.770 | 0.310 | 0.560 | 0.762 | 0.044 | 0.556 | 0.828 | 0.754 | 0.626 | 1.030 | 0.686 | 0.268 | 65.2% | 23.9% | 10.9% |
| After | 500 | 49.2% | 25.712 | 4.942 | 0.416 | 0.126 | 0.768 | 0.316 | 0.620 | 0.766 | 0.046 | 0.570 | 0.952 | 0.748 | 0.638 | 1.156 | 0.674 | 0.270 | 67.5% | 21.9% | 10.6% |

**Changed since the previous run:** baseline: lastCross 1.0 → 1.2 (+0.1*); baseline: crossFieldDuels 0.8 → 1.0 (+0.1*)

## Chip and chase alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 7.5 ↓ | 2.2 | 15.8 | 0.2 | 1.5 ↓ | 4.1 ↓ | 5.9 ↓ | 4.9 ✓ | 0.3 | 25.4 | 5.2 | 0.5 | 0.8 | 53.2 | 4.6 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.1 | 0.0 | 0.8 | 63.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.3 | 0.1 | 77.0 ✓ | 1.384 | 0.172 ↓ | 0.028 ↓ | 0.516 ↑ | 0.668 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.1 | 0.9 | 0.6 | 0.4 | 0.4 | 0.4 | 0.9 | 0.4 | 0.3 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.3 | 422.1 | 6.3 | 2.7 | 0.8 | 0.6 | 50% (5% drawn) | 47.9% (4.6% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 42 | 12 | 1.9 | 8.2 | 8.2 | — | 3.86 | 3.63 | 11 | 0 | 3 | 16 | 18 | 53 | 61 | 24 | 15 | 23 | 5.4 | 2.00 | 32.0 | 6.3 | 3.3 |

_Tries 4.9 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 0/152 | 0.0% | — | 8.9 (152) | — | 48/152 |
| baseline | 20m | 3/12 | 25.0% | 12.5 (3) | 15.5 (9) | 0/3 | 7/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1893 | 2 | 162 | 136/500 (27.2%) | 98 | 4 | 22 | 16 | 16 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.4% | 25.140 | 4.840 | 0.394 | 0.108 | 0.768 | 0.316 | 0.722 | 0.770 | 0.034 | 0.370 | 0.308 | 0.550 | 0.424 | 0.438 | 0.928 | 0.414 | 58.3% | 26.4% | 15.3% |
| After | 500 | 49.6% | 25.362 | 4.886 | 0.378 | 0.096 | 0.756 | 0.324 | 0.696 | 0.760 | 0.040 | 0.368 | 0.300 | 0.560 | 0.426 | 0.430 | 0.916 | 0.432 | 60.7% | 24.1% | 15.2% |

**Changed since the previous run:** baseline: kicks 5.7 → 5.9 (+0.2*)

## The Rambo alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.7 ↓ | 2.3 | 18.1 | 0.2 | 3.7 ↓ | 4.0 ↓ | 3.7 ↓ | 5.4 ✓ | 0.3 | 28.3 | 5.8 | 0.6 | 0.9 | 60.2 | 4.6 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 3.0 | 0.1 | 0.1 | 0.1 | 0.4 | 36.9 | 0.8 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.7 | 0.4 | 0.1 | 74.7 ✓ | 0.674 | 0.158 ↓ | 0.014 ↓ | 0.152 ↑ | 0.350 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.5 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.5 | 0.4 | 50.0 | 430.1 | 6.2 | 2.7 | 0.9 | 0.6 | 47% (6% drawn) | 46.4% (5.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 41 | 12 | 2.3 | 7.9 | 7.9 | — | 4.58 | 4.10 | 9 | 3 | 13 | 15 | 16 | 45 | 40 | 27 | 33 | 22 | 5.7 | 0.37 | 32.8 | 8.5 | 2.1 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/145 | 2.1% | 8.5 (3) | 8.5 (142) | 0/3 | 36/142 |
| baseline | 20m | 8/29 | 27.6% | 13.5 (8) | 15.9 (21) | 0/8 | 13/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1806 | 2 | 122 | 109/500 (21.8%) | 71 | 3 | 17 | 10 | 14 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.4% | 28.312 | 5.448 | 0.470 | 0.136 | 0.918 | 0.248 | 0.316 | 0.706 | 0.104 | 0.250 | 0.338 | 0.374 | 0.276 | 0.584 | 0.532 | 0.382 | 40.0% | 27.1% | 32.9% |
| After | 500 | 47.2% | 28.262 | 5.440 | 0.476 | 0.138 | 0.910 | 0.244 | 0.314 | 0.706 | 0.104 | 0.252 | 0.338 | 0.376 | 0.278 | 0.586 | 0.536 | 0.380 | 40.1% | 27.1% | 32.8% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.2 ↓ | 8.4 ↓ | 2.4 | 18.0 | 0.2 | 3.7 ↓ | 4.1 ↓ | 3.7 ↓ | 5.5 ✓ | 0.3 | 28.2 | 5.8 | 0.6 | 0.9 | 57.2 | 4.2 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 3.0 | 0.0 | 0.1 | 0.1 | 0.4 | 38.6 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.7 ✓ | 0.774 | 0.170 ↓ | 0.014 ↓ | 0.170 ↑ | 0.420 | 0.2 | 0.1 | 0.8 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.4 | 2.4 | 1.1 | 0.1 | 0.5 | 0.3 | 2.6 | 0.2 | 2.5 | 0.3 | 49.9 | 429.5 | 5.8 | 2.6 | 0.9 | 0.6 | 49% (5% drawn) | 46.1% (5.7% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 46 | 15 | 2.5 | 8.1 | 8.1 | — | 4.20 | 4.19 | 10 | 2 | 12 | 14 | 16 | 45 | 43 | 26 | 31 | 24 | 5.6 | 0.37 | 32.7 | 12.7 | 5.2 |

_Tries 5.5 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/155 | 2.6% | 7.8 (4) | 8.7 (151) | 0/4 | 45/151 |
| baseline | 20m | 9/32 | 28.1% | 12.1 (9) | 16.7 (23) | 0/9 | 9/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1856 | 2 | 118 | 108/500 (21.6%) | 75 | 3 | 11 | 10 | 13 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.0% | 28.222 | 5.442 | 0.500 | 0.132 | 0.856 | 0.226 | 0.320 | 0.700 | 0.098 | 0.290 | 0.374 | 0.410 | 0.348 | 0.572 | 0.626 | 0.360 | 42.9% | 26.1% | 31.0% |
| After | 500 | 49.4% | 28.240 | 5.450 | 0.506 | 0.126 | 0.878 | 0.236 | 0.326 | 0.680 | 0.096 | 0.282 | 0.366 | 0.400 | 0.336 | 0.570 | 0.640 | 0.364 | 43.0% | 26.3% | 30.6% |

**Changed since the previous run:** nothing beyond noise.

## Balanced, direct plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.4 ↓ | 8.3 ↓ | 2.1 | 15.3 | 0.1 | 2.7 ↓ | 4.2 ↓ | 4.7 ↓ | 4.9 ✓ | 0.3 | 25.7 | 5.9 | 0.6 | 0.8 | 51.4 | 4.2 | 1.9 | 0.5 | 0.2 | 0.0 | 0.0 | 2.7 | 0.1 | 0.3 | 0.2 | 0.5 | 51.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.4 | 1.1 | 0.4 | 0.1 | 75.1 ✓ | 1.162 | 0.262 ✓ | 0.036 ↓ | 0.298 ↑ | 0.566 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.1 | 422.0 | 1.4 | 0.4 | 0.2 | 0.1 | 50% (5% drawn) | 49.1% (5.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 49 | 15 | 2.0 | 7.8 | 7.8 | — | 4.22 | 4.03 | 13 | 8 | 4 | 15 | 15 | 44 | 55 | 24 | 21 | 30 | 5.2 | 0.73 | 32.5 | 10.7 | 3.4 |

_Tries 4.9 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/157 | 7.0% | 12.1 (11) | 9.1 (146) | 0/11 | 46/146 |
| baseline | 20m | 11/36 | 30.6% | 12.7 (11) | 11.4 (25) | 0/11 | 10/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1976 | 2 | 159 | 141/500 (28.2%) | 110 | 5 | 15 | 8 | 13 | 0 | 2 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.6% | 25.524 | 4.912 | 0.406 | 0.146 | 0.788 | 0.320 | 0.460 | 0.766 | 0.186 | 0.358 | 0.438 | 0.668 | 0.396 | 0.686 | 0.808 | 0.420 | 54.9% | 24.4% | 20.7% |
| After | 500 | 49.8% | 25.668 | 4.936 | 0.402 | 0.144 | 0.802 | 0.318 | 0.460 | 0.774 | 0.184 | 0.362 | 0.436 | 0.662 | 0.400 | 0.682 | 0.796 | 0.426 | 54.7% | 24.5% | 20.8% |

**Changed since the previous run:** nothing beyond noise.

## Tight, direct plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.4 ↓ | 7.3 ↓ | 1.7 | 15.6 | 0.1 | 2.3 ↓ | 3.8 ↓ | 5.1 ↓ | 4.6 ✓ | 0.3 | 24.0 | 6.8 | 0.5 | 0.7 | 47.4 | 4.9 | 2.3 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 63.2 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 78.1 ✓ | 1.404 | 0.318 ↑ | 0.048 ↓ | 0.376 ↑ | 0.662 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.3 | 1.2 | 0.4 | 0.3 | 2.9 | 1.6 | 0.2 | 0.3 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 50.7 | 416.6 | 1.2 | 0.3 | 0.1 | 0.1 | 52% (5% drawn) | 50.3% (4.8% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 50 | 15 | 2.1 | 7.8 | 7.8 | — | 3.64 | 3.69 | 13 | 8 | 3 | 17 | 18 | 41 | 54 | 29 | 17 | 30 | 5.2 | 0.53 | 33.7 | 6.1 | 1.0 |

_Tries 4.6 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/139 | 3.6% | 14.0 (5) | 8.2 (134) | 1/5 | 35/134 |
| baseline | 20m | 16/57 | 28.1% | 11.1 (16) | 14.1 (41) | 0/16 | 18/41 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2007 | 2 | 155 | 134/500 (26.8%) | 97 | 2 | 14 | 19 | 10 | 0 | 2 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.6% | 24.018 | 4.630 | 0.332 | 0.082 | 0.684 | 0.310 | 0.538 | 0.762 | 0.274 | 0.434 | 0.346 | 1.072 | 0.482 | 0.572 | 1.198 | 0.328 | 54.0% | 29.4% | 16.6% |
| After | 500 | 52.0% | 24.026 | 4.630 | 0.336 | 0.086 | 0.684 | 0.310 | 0.538 | 0.762 | 0.274 | 0.440 | 0.348 | 1.064 | 0.488 | 0.576 | 1.194 | 0.326 | 53.9% | 29.5% | 16.6% |

**Changed since the previous run:** nothing beyond noise.

## Expansive, width plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.5 ↓ | 7.5 ↓ | 2.1 | 15.2 | 0.1 | 3.1 ↓ | 4.0 ↓ | 4.0 ↓ | 4.7 ✓ | 0.3 | 24.2 | 6.5 | 0.6 | 0.8 | 55.6 | 4.6 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.1 | 0.4 | 46.8 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 75.0 ✓ | 0.762 | 0.152 ↓ | 0.032 ↓ | 0.192 ↑ | 0.386 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.7 | 0.6 | 0.3 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.2 | 417.5 | 1.3 | 0.4 | 0.1 | 0.1 | 51% (5% drawn) | 50.1% (4.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 47 | 15 | 1.9 | 7.9 | 7.9 | — | 3.79 | 3.68 | 10 | 7 | 5 | 15 | 18 | 44 | 44 | 28 | 28 | 30 | 5.7 | 0.44 | 33.3 | 7.7 | 3.1 |

_Tries 4.7 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/149 | 6.7% | 11.4 (10) | 8.8 (139) | 0/10 | 49/139 |
| baseline | 20m | 8/44 | 18.2% | 10.2 (8) | 17.7 (36) | 0/8 | 14/36 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1919 | 2 | 141 | 124/500 (24.8%) | 91 | 3 | 10 | 10 | 14 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.8% | 24.192 | 4.702 | 0.408 | 0.124 | 0.790 | 0.280 | 0.338 | 0.776 | 0.128 | 0.284 | 0.530 | 0.566 | 0.332 | 0.872 | 0.594 | 0.338 | 44.4% | 27.6% | 28.0% |
| After | 500 | 51.0% | 24.222 | 4.710 | 0.404 | 0.126 | 0.798 | 0.282 | 0.334 | 0.794 | 0.128 | 0.290 | 0.516 | 0.568 | 0.340 | 0.846 | 0.594 | 0.338 | 44.4% | 27.7% | 27.9% |

**Changed since the previous run:** nothing beyond noise.

## Kick-chase, kicking plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 7.0 ↓ | 2.1 | 13.9 | 0.1 | 1.6 ↓ | 4.4 ↓ | 6.5 ↓ | 4.7 ✓ | 0.3 | 24.1 | 5.5 | 0.5 | 0.8 | 57.6 | 4.7 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.5 | 0.1 | 0.1 | 0.0 | 0.6 | 64.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.4 | 0.4 | 0.1 | 76.7 ✓ | 1.044 | 0.088 ↓ | 0.034 ↓ | 0.396 ↑ | 0.526 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 1.0 | 0.4 | 0.5 | 0.3 | 0.8 | 2.8 | 1.7 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.5 | 418.8 | 1.6 | 0.5 | 0.2 | 0.1 | 51% (6% drawn) | 50.9% (6.4% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 47 | 14 | 1.9 | 7.8 | 7.8 | — | 3.70 | 3.34 | 12 | 0 | 3 | 15 | 20 | 50 | 68 | 21 | 11 | 23 | 5.4 | 2.30 | 30.9 | 8.0 | 3.6 |

_Tries 4.7 and last tackles 4.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/156 | 9.0% | 9.7 (14) | 8.5 (142) | 1/14 | 40/142 |
| baseline | 20m | 11/22 | 50.0% | 16.5 (11) | 16.0 (11) | 2/11 | 7/11 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2191 | 2 | 197 | 165/500 (33.0%) | 123 | 2 | 24 | 23 | 12 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.2% | 24.146 | 4.716 | 0.376 | 0.082 | 0.816 | 0.404 | 0.544 | 0.724 | 0.044 | 0.352 | 0.776 | 0.604 | 0.420 | 0.908 | 0.526 | 0.402 | 65.8% | 22.4% | 11.7% |
| After | 500 | 51.4% | 24.060 | 4.692 | 0.376 | 0.092 | 0.830 | 0.394 | 0.586 | 0.716 | 0.048 | 0.336 | 0.842 | 0.586 | 0.404 | 0.980 | 0.542 | 0.420 | 68.5% | 20.8% | 10.7% |

**Changed since the previous run:** nothing beyond noise.

## All-out, razzle plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.0 ↓ | 2.2 | 16.7 | 0.0 | 4.0 ↓ | 4.1 ↓ | 3.7 ↓ | 5.0 ✓ | 0.3 | 25.6 | 6.2 | 0.5 | 0.8 | 54.6 | 4.3 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 39.1 | 0.9 | 0.0 | 0.5 | 0.1 | 0.2 | 0.7 | 0.4 | 1.3 | 0.4 | 0.1 | 72.8 ✓ | 0.702 | 0.136 ↓ | 0.022 ↓ | 0.148 ✓ | 0.396 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 50.7 | 423.0 | 1.5 | 0.5 | 0.2 | 0.1 | 51% (5% drawn) | 49.8% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 46 | 15 | 2.2 | 8.1 | 8.1 | — | 4.13 | 3.85 | 10 | 5 | 14 | 13 | 17 | 42 | 43 | 25 | 32 | 24 | 5.6 | 0.37 | 32.6 | 12.2 | 5.4 |

_Tries 5.0 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/134 | 0.7% | 9.3 (1) | 9.7 (133) | 0/1 | 39/133 |
| baseline | 20m | 9/37 | 24.3% | 13.7 (9) | 13.1 (28) | 1/9 | 8/28 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1850 | 2 | 121 | 106/500 (21.2%) | 71 | 4 | 9 | 11 | 21 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.2% | 25.526 | 4.966 | 0.506 | 0.140 | 0.830 | 0.250 | 0.286 | 0.686 | 0.110 | 0.252 | 0.348 | 0.412 | 0.302 | 0.594 | 0.558 | 0.434 | 42.7% | 25.1% | 32.2% |
| After | 500 | 50.8% | 25.572 | 4.976 | 0.512 | 0.144 | 0.826 | 0.242 | 0.280 | 0.664 | 0.112 | 0.254 | 0.342 | 0.422 | 0.304 | 0.592 | 0.560 | 0.436 | 42.8% | 25.3% | 31.9% |

**Changed since the previous run:** nothing beyond noise.

## Block play alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 7.2 ↓ | 1.8 | 15.8 | 0.1 | 2.1 ↓ | 3.7 ↓ | 5.0 ↓ | 4.6 ✓ | 0.3 | 23.8 | 6.7 | 0.6 | 0.7 | 51.4 | 5.2 | 2.4 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 61.9 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 78.5 ✓ | 1.348 | 0.304 ↑ | 0.044 ↓ | 0.342 ↑ | 0.658 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.8 | 1.0 | 0.5 | 0.6 | 0.4 | 1.1 | 0.4 | 0.3 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 50.0 | 415.1 | 1.2 | 0.3 | 0.1 | 0.1 | 50% (5% drawn) | 48.4% (5.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 49 | 13 | 2.0 | 8.1 | 8.1 | — | 3.51 | 3.69 | 14 | 1 | 4 | 16 | 20 | 46 | 53 | 30 | 17 | 28 | 5.3 | 0.52 | 33.5 | 8.3 | 2.2 |

_Tries 4.6 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/152 | 5.3% | 12.6 (8) | 8.6 (144) | 1/8 | 36/144 |
| baseline | 20m | 17/48 | 35.4% | 11.2 (17) | 14.9 (31) | 1/17 | 15/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1964 | 2 | 142 | 128/500 (25.6%) | 91 | 1 | 16 | 19 | 8 | 0 | 1 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.8% | 23.838 | 4.574 | 0.342 | 0.098 | 0.732 | 0.282 | 0.504 | 0.750 | 0.234 | 0.436 | 0.332 | 0.996 | 0.496 | 0.568 | 1.148 | 0.392 | 52.8% | 30.3% | 16.9% |
| After | 500 | 49.8% | 23.828 | 4.570 | 0.344 | 0.100 | 0.728 | 0.284 | 0.506 | 0.754 | 0.232 | 0.442 | 0.332 | 0.996 | 0.502 | 0.572 | 1.148 | 0.390 | 53.0% | 30.2% | 16.8% |

**Changed since the previous run:** nothing beyond noise.

## Inside ball alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 7.2 ↓ | 1.9 | 15.3 | 0.1 | 2.1 ↓ | 3.8 ↓ | 5.3 ↓ | 4.7 ✓ | 0.3 | 24.4 | 6.6 | 0.4 | 0.7 | 50.4 | 5.4 | 2.5 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.4 | 0.3 | 0.6 | 63.8 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 78.1 ✓ | 1.472 | 0.374 ↑ | 0.048 ↓ | 0.390 ↑ | 0.660 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.1 | 0.5 | 0.6 | 0.4 | 1.3 | 0.5 | 0.4 | 3.0 | 1.6 | 0.2 | 0.3 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 50.3 | 417.9 | 1.2 | 0.3 | 0.1 | 0.1 | 44% (5% drawn) | 47.1% (5.8% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 49 | 17 | 2.1 | 7.9 | 7.9 | — | 3.62 | 3.62 | 14 | 7 | 3 | 15 | 18 | 41 | 57 | 27 | 16 | 26 | 5.4 | 0.48 | 33.4 | 6.4 | 1.9 |

_Tries 4.7 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/137 | 7.3% | 9.8 (10) | 8.5 (127) | 0/10 | 32/127 |
| baseline | 20m | 8/35 | 22.9% | 9.5 (8) | 15.4 (27) | 0/8 | 13/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2010 | 2 | 126 | 108/500 (21.6%) | 81 | 2 | 10 | 13 | 17 | 0 | 0 | 3 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 44.0% | 24.436 | 4.678 | 0.342 | 0.092 | 0.730 | 0.252 | 0.534 | 0.764 | 0.278 | 0.490 | 0.370 | 1.064 | 0.544 | 0.594 | 1.290 | 0.396 | 56.8% | 27.6% | 15.6% |
| After | 500 | 44.2% | 24.450 | 4.680 | 0.348 | 0.092 | 0.730 | 0.252 | 0.538 | 0.764 | 0.278 | 0.486 | 0.370 | 1.068 | 0.540 | 0.592 | 1.294 | 0.398 | 56.8% | 27.4% | 15.7% |

**Changed since the previous run:** nothing beyond noise.

## Short-side raid alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 8.4 ↓ | 2.2 | 16.1 | 0.1 | 3.5 ↓ | 4.2 ↓ | 3.9 ↓ | 5.1 ✓ | 0.3 | 26.6 | 6.0 | 0.6 | 0.8 | 56.6 | 4.7 | 2.2 | 0.6 | 0.3 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 40.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.3 ✓ | 0.712 | 0.168 ↓ | 0.020 ↓ | 0.182 ↑ | 0.342 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.4 | 2.4 | 1.2 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.7 | 426.4 | 1.6 | 0.5 | 0.2 | 0.1 | 52% (5% drawn) | 51.7% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.68 | 47 | 16 | 2.5 | 8.0 | 8.0 | — | 4.36 | 4.05 | 10 | 5 | 12 | 14 | 16 | 43 | 44 | 25 | 31 | 22 | 5.5 | 0.36 | 32.7 | 10.9 | 5.9 |

_Tries 5.1 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/163 | 5.5% | 10.9 (9) | 9.6 (154) | 1/9 | 45/154 |
| baseline | 20m | 11/32 | 34.4% | 17.8 (11) | 12.7 (21) | 2/11 | 9/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1911 | 2 | 136 | 120/500 (24.0%) | 77 | 0 | 19 | 12 | 20 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.0% | 26.588 | 5.132 | 0.390 | 0.110 | 0.842 | 0.270 | 0.288 | 0.666 | 0.132 | 0.280 | 0.356 | 0.466 | 0.328 | 0.604 | 0.584 | 0.416 | 44.0% | 24.7% | 31.3% |
| After | 500 | 52.0% | 26.588 | 5.132 | 0.392 | 0.110 | 0.844 | 0.272 | 0.288 | 0.670 | 0.130 | 0.278 | 0.356 | 0.464 | 0.326 | 0.606 | 0.584 | 0.416 | 44.0% | 24.6% | 31.4% |

**Changed since the previous run:** nothing beyond noise.

## Cut-out to the winger alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.7 ↓ | 7.4 ↓ | 2.3 | 15.0 | 0.1 | 3.0 ↓ | 3.9 ↓ | 4.2 ↓ | 4.6 ✓ | 0.2 | 23.6 | 6.5 | 0.6 | 0.8 | 54.6 | 4.8 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.5 | 49.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.2 | 0.4 | 0.1 | 74.5 ✓ | 0.892 | 0.188 ↓ | 0.036 ↓ | 0.228 ↑ | 0.440 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.7 | 0.6 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.9 | 417.4 | 1.4 | 0.4 | 0.2 | 0.1 | 51% (7% drawn) | 50.0% (5.8% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 52 | 17 | 2.0 | 8.2 | 8.2 | — | 3.81 | 3.58 | 11 | 6 | 6 | 16 | 16 | 44 | 46 | 28 | 26 | 26 | 5.7 | 0.44 | 33.5 | 7.6 | 4.5 |

_Tries 4.6 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/135 | 8.9% | 14.6 (12) | 9.1 (123) | 3/12 | 34/123 |
| baseline | 20m | 19/63 | 30.2% | 12.4 (19) | 16.1 (44) | 0/19 | 19/44 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1850 | 2 | 129 | 118/500 (23.6%) | 77 | 4 | 12 | 20 | 4 | 0 | 0 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.0% | 23.410 | 4.570 | 0.474 | 0.144 | 0.760 | 0.266 | 0.420 | 0.730 | 0.142 | 0.346 | 0.506 | 0.600 | 0.406 | 0.888 | 0.714 | 0.258 | 45.9% | 27.8% | 26.3% |
| After | 500 | 51.2% | 23.586 | 4.602 | 0.472 | 0.144 | 0.764 | 0.258 | 0.416 | 0.736 | 0.140 | 0.340 | 0.510 | 0.604 | 0.394 | 0.892 | 0.708 | 0.256 | 46.0% | 27.7% | 26.3% |

**Changed since the previous run:** nothing beyond noise.

## Second-man play alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.3 ↓ | 7.5 ↓ | 2.2 | 15.4 | 0.1 | 3.2 ↓ | 3.9 ↓ | 4.1 ↓ | 4.5 ✓ | 0.3 | 23.4 | 6.5 | 0.5 | 0.7 | 53.2 | 4.9 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.5 | 48.4 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 75.7 ✓ | 0.784 | 0.154 ↓ | 0.018 ↓ | 0.216 ↑ | 0.396 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.3 | 0.9 | 0.4 | 0.6 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.0 | 414.0 | 1.3 | 0.4 | 0.1 | 0.1 | 52% (4% drawn) | 51.4% (4.7% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 48 | 14 | 1.9 | 8.1 | 8.1 | — | 3.90 | 3.58 | 11 | 4 | 6 | 16 | 17 | 47 | 45 | 29 | 27 | 25 | 5.8 | 0.39 | 33.1 | 9.8 | 3.0 |

_Tries 4.5 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/159 | 8.8% | 11.2 (14) | 9.1 (145) | 0/14 | 45/145 |
| baseline | 20m | 15/37 | 40.5% | 11.7 (15) | 16.1 (22) | 1/15 | 11/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1915 | 2 | 155 | 131/500 (26.2%) | 107 | 3 | 16 | 9 | 13 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.2% | 23.358 | 4.520 | 0.412 | 0.126 | 0.730 | 0.306 | 0.366 | 0.786 | 0.142 | 0.304 | 0.492 | 0.614 | 0.348 | 0.876 | 0.628 | 0.350 | 44.8% | 28.7% | 26.5% |
| After | 500 | 52.2% | 23.354 | 4.520 | 0.416 | 0.126 | 0.734 | 0.310 | 0.366 | 0.778 | 0.140 | 0.296 | 0.486 | 0.616 | 0.340 | 0.864 | 0.632 | 0.356 | 44.7% | 28.5% | 26.8% |

**Changed since the previous run:** nothing beyond noise.

## Block shift alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.4 ↓ | 7.6 ↓ | 2.4 | 14.7 | 0.1 | 2.9 ↓ | 3.8 ↓ | 4.4 ↓ | 4.6 ✓ | 0.3 | 23.5 | 6.7 | 0.4 | 0.7 | 52.6 | 5.1 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.2 | 0.5 | 52.3 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 76.2 ✓ | 0.824 | 0.198 ↓ | 0.026 ↓ | 0.224 ↑ | 0.376 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.7 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.3 | 416.3 | 1.4 | 0.4 | 0.2 | 0.1 | 45% (5% drawn) | 46.1% (5.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 50 | 14 | 1.9 | 7.9 | 7.9 | — | 3.94 | 3.66 | 12 | 3 | 5 | 15 | 18 | 47 | 47 | 27 | 26 | 22 | 5.9 | 0.41 | 33.3 | 8.1 | 3.5 |

_Tries 4.6 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/173 | 8.1% | 11.1 (14) | 8.6 (159) | 1/14 | 44/159 |
| baseline | 20m | 13/38 | 34.2% | 12.5 (13) | 15.9 (25) | 1/13 | 11/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1898 | 2 | 149 | 134/500 (26.8%) | 91 | 4 | 13 | 16 | 14 | 0 | 2 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.0% | 23.552 | 4.566 | 0.436 | 0.124 | 0.740 | 0.300 | 0.422 | 0.824 | 0.166 | 0.308 | 0.504 | 0.708 | 0.354 | 0.928 | 0.686 | 0.334 | 47.6% | 26.6% | 25.9% |
| After | 500 | 45.4% | 23.508 | 4.560 | 0.436 | 0.122 | 0.742 | 0.298 | 0.418 | 0.824 | 0.166 | 0.310 | 0.506 | 0.706 | 0.354 | 0.926 | 0.680 | 0.334 | 47.5% | 26.6% | 26.0% |

**Changed since the previous run:** nothing beyond noise.

## Kick-pass to the corner alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 7.0 ↓ | 2.1 | 14.1 | 0.1 | 1.6 ↓ | 4.2 ↓ | 6.0 ↓ | 4.6 ✓ | 0.3 | 23.8 | 5.4 | 0.4 | 0.8 | 55.0 | 4.6 | 2.0 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.0 | 0.1 | 0.1 | 0.7 | 68.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.4 | 0.4 | 0.1 | 76.8 ✓ | 1.248 | 0.128 ↓ | 0.038 ↓ | 0.404 ↑ | 0.678 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 0.8 | 0.6 | 1.3 | 0.3 | 0.7 | 0.6 | 1.1 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.2 | 418.9 | 1.6 | 0.5 | 0.2 | 0.1 | 47% (6% drawn) | 49.3% (5.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 47 | 12 | 2.0 | 7.9 | 7.9 | — | 3.72 | 3.26 | 15 | 0 | 3 | 15 | 20 | 47 | 70 | 20 | 11 | 23 | 5.5 | 1.07 | 31.4 | 5.7 | 2.3 |

_Tries 4.6 and last tackles 5.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/153 | 9.8% | 10.0 (15) | 9.1 (138) | 0/15 | 48/138 |
| baseline | 20m | 14/33 | 42.4% | 12.8 (14) | 16.0 (19) | 1/14 | 13/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2153 | 2 | 203 | 172/500 (34.4%) | 123 | 2 | 21 | 28 | 13 | 0 | 3 | 13 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.4% | 23.802 | 4.640 | 0.352 | 0.082 | 0.810 | 0.414 | 0.606 | 0.730 | 0.054 | 0.560 | 1.042 | 0.778 | 0.624 | 1.276 | 0.692 | 0.260 | 68.9% | 20.4% | 10.7% |
| After | 500 | 47.2% | 23.836 | 4.638 | 0.356 | 0.088 | 0.808 | 0.406 | 0.632 | 0.718 | 0.050 | 0.554 | 1.096 | 0.780 | 0.618 | 1.324 | 0.694 | 0.262 | 69.9% | 19.5% | 10.5% |

**Changed since the previous run:** nothing beyond noise.

## Chip and chase alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.1 ↓ | 7.0 ↓ | 2.1 | 14.1 | 0.1 | 1.5 ↓ | 4.2 ↓ | 6.3 ↓ | 4.5 ✓ | 0.3 | 23.4 | 5.6 | 0.4 | 0.8 | 54.6 | 4.7 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.5 | 0.1 | 0.1 | 0.1 | 0.8 | 69.4 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.6 | 0.4 | 0.1 | 77.0 ✓ | 1.328 | 0.110 ↓ | 0.024 ↓ | 0.562 ↑ | 0.632 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.2 | 0.9 | 0.6 | 0.4 | 0.5 | 0.5 | 0.8 | 0.4 | 0.3 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.3 | 415.5 | 1.6 | 0.5 | 0.2 | 0.1 | 47% (8% drawn) | 45.7% (7.3% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 47 | 14 | 1.9 | 7.8 | 7.8 | — | 3.62 | 3.38 | 11 | 0 | 3 | 16 | 19 | 52 | 64 | 23 | 14 | 23 | 5.4 | 2.31 | 31.6 | 7.1 | 3.7 |

_Tries 4.5 and last tackles 4.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/140 | 7.1% | 10.4 (10) | 8.6 (130) | 1/10 | 39/130 |
| baseline | 20m | 11/21 | 52.4% | 17.0 (11) | 18.7 (10) | 2/11 | 6/10 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1972 | 2 | 152 | 131/500 (26.2%) | 90 | 1 | 22 | 19 | 11 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.4% | 23.278 | 4.510 | 0.382 | 0.078 | 0.768 | 0.308 | 0.762 | 0.678 | 0.050 | 0.388 | 0.310 | 0.656 | 0.444 | 0.450 | 0.792 | 0.436 | 62.3% | 23.7% | 14.0% |
| After | 500 | 46.6% | 23.364 | 4.520 | 0.382 | 0.086 | 0.782 | 0.304 | 0.766 | 0.688 | 0.050 | 0.380 | 0.314 | 0.644 | 0.436 | 0.456 | 0.812 | 0.452 | 63.9% | 22.5% | 13.6% |

**Changed since the previous run:** nothing beyond noise.

## The Rambo alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 8.3 ↓ | 2.3 | 16.4 | 0.0 | 3.6 ↓ | 4.1 ↓ | 3.9 ↓ | 5.1 ✓ | 0.3 | 26.4 | 6.1 | 0.6 | 0.8 | 54.4 | 4.8 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 40.7 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.9 ✓ | 0.722 | 0.148 ↓ | 0.036 ↓ | 0.146 ✓ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.4 | 2.5 | 1.2 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.6 | 0.3 | 49.7 | 425.1 | 1.6 | 0.5 | 0.2 | 0.1 | 47% (6% drawn) | 47.9% (5.6% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 46 | 12 | 2.2 | 7.8 | 7.8 | — | 4.33 | 3.92 | 11 | 3 | 13 | 13 | 16 | 44 | 44 | 24 | 31 | 21 | 5.8 | 0.43 | 32.4 | 7.0 | 6.4 |

_Tries 5.1 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/151 | 10.6% | 11.7 (16) | 9.4 (135) | 1/16 | 39/135 |
| baseline | 20m | 11/29 | 37.9% | 12.8 (11) | 17.5 (18) | 0/11 | 11/18 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1911 | 2 | 126 | 114/500 (22.8%) | 79 | 3 | 11 | 14 | 12 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.8% | 26.382 | 5.108 | 0.494 | 0.142 | 0.786 | 0.254 | 0.298 | 0.704 | 0.146 | 0.228 | 0.372 | 0.528 | 0.264 | 0.646 | 0.560 | 0.410 | 44.2% | 24.4% | 31.4% |
| After | 500 | 46.8% | 26.386 | 5.108 | 0.494 | 0.142 | 0.786 | 0.252 | 0.298 | 0.704 | 0.146 | 0.228 | 0.370 | 0.528 | 0.264 | 0.644 | 0.560 | 0.410 | 44.2% | 24.4% | 31.4% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 7.9 ↓ | 2.3 | 16.3 | 0.0 | 3.8 ↓ | 4.1 ↓ | 3.7 ↓ | 5.0 ✓ | 0.3 | 25.7 | 6.2 | 0.5 | 0.8 | 56.0 | 4.3 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 39.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.4 | 1.0 | 0.4 | 0.1 | 73.0 ✓ | 0.704 | 0.140 ↓ | 0.024 ↓ | 0.148 ✓ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.5 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.6 | 0.3 | 50.2 | 423.0 | 1.5 | 0.5 | 0.2 | 0.1 | 48% (5% drawn) | 48.3% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 44 | 15 | 2.2 | 7.9 | 7.9 | — | 4.08 | 3.78 | 10 | 3 | 14 | 13 | 16 | 44 | 43 | 26 | 32 | 24 | 5.6 | 0.38 | 32.6 | 12.5 | 6.4 |

_Tries 5.0 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/142 | 4.9% | 9.5 (7) | 9.9 (135) | 0/7 | 44/135 |
| baseline | 20m | 10/34 | 29.4% | 12.9 (10) | 15.1 (24) | 1/10 | 7/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1866 | 2 | 128 | 111/500 (22.2%) | 75 | 5 | 9 | 17 | 14 | 0 | 1 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.8% | 25.548 | 4.964 | 0.466 | 0.132 | 0.828 | 0.264 | 0.292 | 0.672 | 0.118 | 0.248 | 0.338 | 0.428 | 0.296 | 0.582 | 0.534 | 0.436 | 42.3% | 25.5% | 32.2% |
| After | 500 | 47.8% | 25.694 | 5.000 | 0.476 | 0.130 | 0.830 | 0.256 | 0.284 | 0.660 | 0.118 | 0.252 | 0.338 | 0.434 | 0.302 | 0.578 | 0.542 | 0.430 | 42.6% | 25.6% | 31.8% |

**Changed since the previous run:** nothing beyond noise.

## Balanced, direct plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.8 ↓ | 2.0 | 14.2 | 0.0 | 2.7 ↓ | 4.1 ↓ | 4.8 ↓ | 4.7 ✓ | 0.3 | 24.4 | 6.2 | 0.5 | 0.7 | 51.0 | 4.2 | 1.8 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.3 | 0.2 | 0.6 | 54.2 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.1 | 0.4 | 0.1 | 75.2 ✓ | 1.166 | 0.242 ✓ | 0.058 ✓ | 0.306 ↑ | 0.560 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.7 | 1.5 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.5 | 419.1 | 52% (5% drawn) | 50.3% (5.6% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 52 | 17 | 2.1 | 8.1 | 8.1 | — | 3.97 | 3.87 | 13 | 9 | 4 | 16 | 16 | 42 | 55 | 25 | 20 | 30 | 5.2 | 0.80 | 32.2 | 5.8 | 1.5 |

_Tries 4.7 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 18/155 | 11.6% | 11.7 (18) | 8.0 (137) | 1/18 | 32/137 |
| baseline | 20m | 21/52 | 40.4% | 11.4 (21) | 14.6 (31) | 0/21 | 12/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2025 | 2 | 173 | 148/500 (29.6%) | 118 | 5 | 13 | 13 | 15 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.6% | 24.484 | 4.682 | 0.376 | 0.082 | 0.736 | 0.352 | 0.486 | 0.818 | 0.202 | 0.362 | 0.436 | 0.746 | 0.408 | 0.700 | 0.754 | 0.430 | 55.0% | 24.6% | 20.3% |
| After | 500 | 51.6% | 24.394 | 4.666 | 0.378 | 0.084 | 0.738 | 0.346 | 0.494 | 0.824 | 0.204 | 0.364 | 0.438 | 0.748 | 0.408 | 0.696 | 0.752 | 0.430 | 54.9% | 24.8% | 20.3% |

**Changed since the previous run:** nothing beyond noise.

## Tight, direct plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 7.0 ↓ | 1.7 | 14.9 | 0.0 | 2.2 ↓ | 3.6 ↓ | 5.0 ↓ | 4.5 ✓ | 0.3 | 23.6 | 7.0 | 0.5 | 0.7 | 51.4 | 5.1 | 2.3 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 62.6 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.9 | 0.6 | 1.4 | 0.3 | 0.1 | 77.9 ✓ | 1.362 | 0.298 ✓ | 0.032 ↓ | 0.384 ↑ | 0.648 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 1.1 | 0.5 | 0.5 | 0.4 | 1.1 | 0.5 | 0.3 | 2.8 | 1.5 | 0.2 | 0.3 | 0.1 | 2.4 | 0.1 | 2.3 | 0.3 | 50.2 | 415.5 | 49% (6% drawn) | 47.8% (5.7% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 50 | 14 | 2.1 | 7.8 | 7.8 | — | 3.51 | 3.49 | 12 | 8 | 3 | 15 | 18 | 44 | 54 | 29 | 17 | 29 | 5.3 | 0.54 | 33.6 | 6.9 | 1.1 |

_Tries 4.5 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/167 | 9.6% | 10.2 (16) | 8.5 (151) | 0/16 | 40/151 |
| baseline | 20m | 22/46 | 47.8% | 12.4 (22) | 13.6 (24) | 1/22 | 12/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1940 | 2 | 132 | 112/500 (22.4%) | 88 | 2 | 9 | 19 | 8 | 0 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.8% | 23.508 | 4.514 | 0.310 | 0.086 | 0.712 | 0.264 | 0.560 | 0.852 | 0.318 | 0.452 | 0.308 | 1.052 | 0.500 | 0.526 | 1.132 | 0.364 | 53.8% | 28.8% | 17.4% |
| After | 500 | 48.8% | 23.560 | 4.522 | 0.312 | 0.086 | 0.718 | 0.264 | 0.562 | 0.856 | 0.318 | 0.458 | 0.310 | 1.050 | 0.506 | 0.532 | 1.134 | 0.356 | 53.9% | 28.7% | 17.4% |

**Changed since the previous run:** nothing beyond noise.

## Expansive, width plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.6 ↓ | 6.8 ↓ | 2.1 | 13.1 | 0.0 | 3.1 ↓ | 4.0 ↓ | 4.1 ↓ | 4.2 ✓ | 0.2 | 21.7 | 6.9 | 0.6 | 0.7 | 49.8 | 4.8 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.2 | 0.1 | 0.2 | 0.2 | 0.5 | 49.3 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.2 | 0.4 | 0.1 | 74.6 ✓ | 0.792 | 0.168 ↓ | 0.030 ↓ | 0.238 ↑ | 0.356 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.7 | 0.4 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.2 | 410.2 | 51% (7% drawn) | 49.6% (6.7% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 51 | 16 | 1.7 | 8.1 | 8.1 | — | 3.50 | 3.30 | 12 | 7 | 5 | 14 | 17 | 45 | 44 | 29 | 27 | 30 | 5.6 | 0.47 | 33.4 | 7.9 | 2.3 |

_Tries 4.2 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 21/157 | 13.4% | 10.0 (21) | 8.2 (136) | 0/21 | 27/136 |
| baseline | 20m | 24/57 | 42.1% | 12.7 (24) | 17.6 (33) | 1/24 | 19/33 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1935 | 2 | 151 | 133/500 (26.6%) | 85 | 5 | 19 | 9 | 22 | 0 | 1 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.6% | 21.540 | 4.192 | 0.396 | 0.082 | 0.722 | 0.302 | 0.412 | 0.774 | 0.156 | 0.320 | 0.454 | 0.666 | 0.364 | 0.814 | 0.580 | 0.308 | 43.7% | 29.3% | 27.0% |
| After | 500 | 50.6% | 21.662 | 4.212 | 0.398 | 0.082 | 0.716 | 0.302 | 0.404 | 0.778 | 0.158 | 0.324 | 0.452 | 0.662 | 0.368 | 0.818 | 0.580 | 0.304 | 43.8% | 29.3% | 26.9% |

**Changed since the previous run:** nothing beyond noise.

## Kick-chase, kicking plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 6.8 ↓ | 2.0 | 12.7 | 0.0 | 1.4 ↓ | 4.1 ↓ | 6.8 ↓ | 4.4 ✓ | 0.2 | 22.9 | 5.9 | 0.4 | 0.7 | 50.8 | 4.7 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.0 | 0.0 | 0.0 | 0.7 | 68.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.3 | 0.1 | 77.8 ✓ | 1.036 | 0.056 ↓ | 0.028 ↓ | 0.392 ↑ | 0.560 | 0.5 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 1.1 | 0.4 | 0.6 | 0.4 | 0.9 | 2.8 | 1.8 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.6 | 415.0 | 49% (8% drawn) | 50.2% (7.1% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 47 | 18 | 1.9 | 8.1 | 8.1 | — | 3.62 | 3.14 | 11 | 0 | 3 | 13 | 22 | 51 | 70 | 19 | 11 | 23 | 5.5 | 2.44 | 30.8 | 8.2 | 1.2 |

_Tries 4.4 and last tackles 4.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/170 | 8.8% | 11.0 (15) | 8.4 (155) | 1/15 | 43/155 |
| baseline | 20m | 9/29 | 31.0% | 13.9 (9) | 14.2 (20) | 0/9 | 9/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2252 | 2 | 231 | 190/500 (38.0%) | 134 | 3 | 20 | 38 | 21 | 0 | 0 | 15 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.2% | 22.836 | 4.410 | 0.356 | 0.120 | 0.746 | 0.458 | 0.604 | 0.794 | 0.024 | 0.400 | 0.884 | 0.628 | 0.446 | 1.024 | 0.568 | 0.424 | 68.6% | 20.5% | 10.8% |
| After | 500 | 49.2% | 22.938 | 4.436 | 0.352 | 0.114 | 0.740 | 0.462 | 0.602 | 0.774 | 0.028 | 0.398 | 0.914 | 0.622 | 0.444 | 1.050 | 0.554 | 0.440 | 70.4% | 18.8% | 10.9% |

**Changed since the previous run:** nothing beyond noise.

## All-out, razzle plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 7.5 ↓ | 2.1 | 15.8 | 0.0 | 3.7 ↓ | 4.1 ↓ | 3.7 ↓ | 5.1 ✓ | 0.3 | 26.1 | 6.3 | 0.5 | 0.8 | 53.4 | 4.4 | 1.8 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.0 | 0.2 | 0.1 | 0.4 | 40.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.4 | 1.3 | 0.4 | 0.1 | 73.2 ✓ | 0.730 | 0.148 ↓ | 0.032 ↓ | 0.160 ↑ | 0.390 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.1 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.5 | 0.3 | 0.3 | 2.3 | 1.2 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 49.9 | 423.7 | 47% (7% drawn) | 47.9% (6.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 47 | 14 | 2.1 | 8.1 | 8.1 | — | 3.85 | 3.70 | 10 | 5 | 15 | 12 | 17 | 42 | 43 | 26 | 31 | 24 | 5.7 | 0.42 | 32.5 | 12.6 | 5.5 |

_Tries 5.1 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/147 | 8.2% | 11.6 (12) | 9.8 (135) | 2/12 | 40/135 |
| baseline | 20m | 8/32 | 25.0% | 10.1 (8) | 18.9 (24) | 0/8 | 12/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1883 | 2 | 134 | 122/500 (24.4%) | 79 | 1 | 11 | 17 | 16 | 0 | 0 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.6% | 25.994 | 5.042 | 0.460 | 0.128 | 0.804 | 0.266 | 0.298 | 0.748 | 0.142 | 0.286 | 0.308 | 0.470 | 0.344 | 0.552 | 0.546 | 0.366 | 43.0% | 25.8% | 31.3% |
| After | 500 | 47.4% | 26.084 | 5.058 | 0.460 | 0.128 | 0.816 | 0.268 | 0.302 | 0.748 | 0.140 | 0.288 | 0.308 | 0.468 | 0.346 | 0.552 | 0.542 | 0.364 | 42.9% | 25.7% | 31.4% |

**Changed since the previous run:** nothing beyond noise.

## Block play alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 7.0 ↓ | 1.8 | 14.6 | 0.0 | 2.2 ↓ | 3.8 ↓ | 5.1 ↓ | 4.5 ✓ | 0.3 | 23.4 | 7.0 | 0.5 | 0.8 | 54.4 | 5.4 | 2.3 | 0.5 | 0.3 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 63.3 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.1 | 0.4 | 0.1 | 77.3 ✓ | 1.440 | 0.332 ↑ | 0.038 ↓ | 0.390 ↑ | 0.680 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 1.1 | 0.5 | 0.5 | 0.4 | 1.2 | 0.4 | 0.3 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.6 | 0.1 | 2.3 | 0.3 | 50.5 | 415.7 | 49% (6% drawn) | 48.5% (5.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 54 | 17 | 2.3 | 7.8 | 7.8 | — | 3.50 | 3.51 | 13 | 0 | 4 | 15 | 20 | 47 | 54 | 29 | 17 | 28 | 5.3 | 0.50 | 33.6 | 6.4 | 2.2 |

_Tries 4.5 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 24/157 | 15.3% | 10.9 (24) | 7.7 (133) | 1/24 | 23/133 |
| baseline | 20m | 14/50 | 28.0% | 15.2 (14) | 12.2 (36) | 2/14 | 12/36 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2005 | 2 | 156 | 140/500 (28.0%) | 88 | 3 | 12 | 30 | 14 | 0 | 2 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.4% | 23.412 | 4.490 | 0.348 | 0.098 | 0.766 | 0.310 | 0.570 | 0.808 | 0.292 | 0.418 | 0.330 | 1.082 | 0.474 | 0.548 | 1.214 | 0.360 | 54.3% | 29.2% | 16.5% |
| After | 500 | 49.0% | 23.390 | 4.486 | 0.350 | 0.100 | 0.768 | 0.312 | 0.574 | 0.810 | 0.294 | 0.418 | 0.328 | 1.082 | 0.474 | 0.546 | 1.216 | 0.360 | 54.3% | 29.1% | 16.6% |

**Changed since the previous run:** nothing beyond noise.

## Inside ball alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 6.9 ↓ | 1.8 | 14.7 | 0.0 | 2.0 ↓ | 3.7 ↓ | 5.3 ↓ | 4.4 ✓ | 0.3 | 23.1 | 7.0 | 0.4 | 0.6 | 46.2 | 5.3 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.4 | 0.3 | 0.6 | 66.0 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 78.4 ✓ | 1.368 | 0.338 ↑ | 0.028 ↓ | 0.366 ↑ | 0.636 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.2 | 0.5 | 0.6 | 0.4 | 1.2 | 0.5 | 0.4 | 2.9 | 1.6 | 0.2 | 0.4 | 0.1 | 2.4 | 0.1 | 2.2 | 0.3 | 50.0 | 413.9 | 48% (4% drawn) | 49.7% (3.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 47 | 13 | 1.9 | 8.2 | 8.2 | — | 3.48 | 3.45 | 14 | 6 | 3 | 14 | 19 | 44 | 56 | 27 | 17 | 26 | 5.4 | 0.45 | 33.7 | 6.7 | 2.5 |

_Tries 4.4 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/135 | 7.4% | 11.0 (10) | 9.1 (125) | 0/10 | 39/125 |
| baseline | 20m | 12/37 | 32.4% | 13.0 (12) | 12.5 (25) | 1/12 | 16/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1956 | 2 | 141 | 123/500 (24.6%) | 92 | 3 | 13 | 11 | 13 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.6% | 23.138 | 4.446 | 0.356 | 0.100 | 0.640 | 0.286 | 0.520 | 0.802 | 0.312 | 0.474 | 0.388 | 1.188 | 0.532 | 0.600 | 1.194 | 0.396 | 56.0% | 26.9% | 17.1% |
| After | 500 | 47.6% | 23.140 | 4.446 | 0.364 | 0.100 | 0.636 | 0.282 | 0.524 | 0.806 | 0.314 | 0.468 | 0.386 | 1.198 | 0.526 | 0.598 | 1.198 | 0.392 | 56.1% | 26.8% | 17.1% |

**Changed since the previous run:** nothing beyond noise.

## Short-side raid alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 8.2 ↓ | 2.2 | 15.5 | 0.0 | 3.4 ↓ | 4.0 ↓ | 3.9 ↓ | 4.9 ✓ | 0.3 | 25.5 | 6.4 | 0.5 | 0.8 | 54.8 | 4.7 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 43.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.1 | 0.4 | 0.1 | 74.0 ✓ | 0.692 | 0.144 ↓ | 0.022 ↓ | 0.156 ↑ | 0.370 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.7 | 0.4 | 0.6 | 0.3 | 0.4 | 2.4 | 1.2 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.1 | 422.1 | 52% (5% drawn) | 51.1% (5.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 47 | 15 | 2.2 | 8.1 | 8.1 | — | 4.19 | 4.05 | 10 | 6 | 15 | 13 | 16 | 41 | 46 | 23 | 31 | 23 | 5.6 | 0.34 | 32.9 | 8.9 | 3.9 |

_Tries 4.9 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/150 | 10.7% | 11.8 (16) | 9.0 (134) | 2/16 | 45/134 |
| baseline | 20m | 9/40 | 22.5% | 12.2 (9) | 13.7 (31) | 1/9 | 13/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1890 | 2 | 128 | 115/500 (23.0%) | 67 | 3 | 19 | 18 | 12 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.4% | 25.482 | 4.914 | 0.436 | 0.116 | 0.764 | 0.254 | 0.304 | 0.756 | 0.140 | 0.298 | 0.414 | 0.540 | 0.342 | 0.702 | 0.556 | 0.428 | 46.1% | 23.3% | 30.6% |
| After | 500 | 52.4% | 25.514 | 4.920 | 0.436 | 0.116 | 0.764 | 0.256 | 0.304 | 0.756 | 0.142 | 0.296 | 0.414 | 0.542 | 0.340 | 0.702 | 0.556 | 0.424 | 46.1% | 23.2% | 30.7% |

**Changed since the previous run:** nothing beyond noise.

## Cut-out to the winger alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.7 ↓ | 6.8 ↓ | 2.2 | 12.9 | 0.0 | 2.9 ↓ | 3.9 ↓ | 4.3 ↓ | 4.3 ✓ | 0.3 | 22.0 | 6.9 | 0.5 | 0.7 | 49.0 | 5.1 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.2 | 0.1 | 0.2 | 0.2 | 0.5 | 48.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.4 | 0.1 | 74.7 ✓ | 0.824 | 0.188 ↓ | 0.030 ↓ | 0.216 ↑ | 0.390 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 51.1 | 412.5 | 56% (5% drawn) | 53.8% (5.4% drawn) | 0.66 | 97%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 53 | 16 | 2.1 | 8.1 | 8.1 | — | 3.47 | 3.30 | 13 | 6 | 5 | 13 | 17 | 45 | 45 | 29 | 26 | 26 | 5.8 | 0.43 | 33.1 | 8.2 | 2.9 |

_Tries 4.3 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 18/146 | 12.3% | 12.2 (18) | 7.8 (128) | 1/18 | 24/128 |
| baseline | 20m | 20/42 | 47.6% | 12.6 (20) | 17.8 (22) | 1/20 | 15/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1950 | 2 | 130 | 116/500 (23.2%) | 80 | 1 | 13 | 14 | 17 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 55.8% | 21.934 | 4.294 | 0.384 | 0.098 | 0.692 | 0.260 | 0.408 | 0.728 | 0.160 | 0.310 | 0.532 | 0.636 | 0.370 | 0.888 | 0.648 | 0.344 | 45.4% | 28.9% | 25.7% |
| After | 500 | 55.8% | 22.014 | 4.310 | 0.388 | 0.102 | 0.692 | 0.260 | 0.408 | 0.724 | 0.160 | 0.304 | 0.538 | 0.640 | 0.366 | 0.900 | 0.652 | 0.332 | 45.4% | 28.8% | 25.7% |

**Changed since the previous run:** nothing beyond noise.

## Second-man play alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.9 ↓ | 6.8 ↓ | 2.0 | 13.4 | 0.0 | 3.1 ↓ | 4.1 ↓ | 4.3 ↓ | 4.2 ✓ | 0.3 | 22.1 | 7.2 | 0.5 | 0.7 | 49.2 | 5.1 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.5 | 49.9 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 74.8 ✓ | 0.826 | 0.196 ↓ | 0.030 ↓ | 0.182 ↑ | 0.418 | 0.4 | 0.1 | 0.6 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 1.0 | 0.3 | 0.7 | 0.4 | 0.6 | 2.6 | 1.3 | 0.1 | 0.3 | 0.2 | 2.7 | 0.2 | 2.6 | 0.3 | 50.1 | 411.1 | 49% (6% drawn) | 46.6% (6.2% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 52 | 13 | 1.7 | 8.1 | 8.1 | — | 3.54 | 3.29 | 13 | 4 | 5 | 14 | 19 | 44 | 47 | 27 | 26 | 25 | 5.7 | 0.41 | 32.7 | 9.4 | 4.1 |

_Tries 4.2 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 18/165 | 10.9% | 11.1 (18) | 8.0 (147) | 0/18 | 27/147 |
| baseline | 20m | 23/56 | 41.1% | 11.6 (23) | 16.3 (33) | 0/23 | 13/33 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2080 | 2 | 176 | 149/500 (29.8%) | 110 | 4 | 14 | 19 | 21 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.0% | 22.022 | 4.204 | 0.334 | 0.118 | 0.708 | 0.352 | 0.394 | 0.758 | 0.140 | 0.356 | 0.572 | 0.648 | 0.416 | 0.962 | 0.652 | 0.284 | 46.9% | 26.7% | 26.4% |
| After | 500 | 48.6% | 22.080 | 4.214 | 0.330 | 0.116 | 0.710 | 0.352 | 0.394 | 0.758 | 0.140 | 0.356 | 0.576 | 0.646 | 0.416 | 0.970 | 0.652 | 0.282 | 47.0% | 26.7% | 26.3% |

**Changed since the previous run:** nothing beyond noise.

## Block shift alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.2 ↓ | 7.1 ↓ | 2.3 | 13.3 | 0.0 | 3.0 ↓ | 4.0 ↓ | 4.5 ↓ | 4.3 ✓ | 0.2 | 22.1 | 7.2 | 0.4 | 0.8 | 52.6 | 5.1 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.2 | 0.1 | 0.3 | 0.2 | 0.5 | 52.7 | 0.9 | 0.0 | 0.6 | 0.0 | 0.2 | 0.7 | 0.6 | 1.3 | 0.4 | 0.1 | 75.6 ✓ | 0.818 | 0.178 ↓ | 0.040 ↓ | 0.220 ↑ | 0.380 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 0.8 | 0.4 | 0.9 | 0.3 | 0.7 | 0.4 | 0.5 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.5 | 412.6 | 51% (6% drawn) | 50.3% (6.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 47 | 13 | 1.6 | 7.7 | 7.7 | — | 3.60 | 3.50 | 12 | 4 | 5 | 14 | 19 | 46 | 47 | 25 | 28 | 22 | 6.0 | 0.40 | 32.8 | 7.4 | 3.3 |

_Tries 4.3 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 19/156 | 12.2% | 10.9 (19) | 8.5 (137) | 1/19 | 42/137 |
| baseline | 20m | 10/31 | 32.3% | 13.1 (10) | 18.3 (21) | 1/10 | 14/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2036 | 2 | 178 | 155/500 (31.0%) | 103 | 4 | 20 | 28 | 18 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.0% | 22.140 | 4.326 | 0.400 | 0.106 | 0.750 | 0.360 | 0.392 | 0.744 | 0.182 | 0.368 | 0.552 | 0.762 | 0.430 | 0.910 | 0.658 | 0.320 | 47.1% | 25.1% | 27.9% |
| After | 500 | 50.6% | 22.116 | 4.322 | 0.402 | 0.106 | 0.750 | 0.356 | 0.396 | 0.742 | 0.182 | 0.368 | 0.548 | 0.758 | 0.430 | 0.906 | 0.658 | 0.322 | 47.0% | 25.2% | 27.8% |

**Changed since the previous run:** nothing beyond noise.

## Kick-pass to the corner alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 6.7 ↓ | 2.0 | 12.6 | 0.0 | 1.5 ↓ | 4.1 ↓ | 6.0 ↓ | 4.3 ✓ | 0.3 | 22.4 | 5.9 | 0.4 | 0.7 | 51.6 | 4.6 | 1.9 | 0.5 | 0.2 | 0.0 | 0.0 | 2.3 | 0.1 | 0.0 | 0.0 | 0.7 | 74.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.6 | 0.3 | 0.1 | 76.7 ✓ | 1.234 | 0.082 ↓ | 0.032 ↓ | 0.396 ↑ | 0.724 | 0.4 | 0.1 | 0.7 | 0.2 | 0.1 | 1.5 | 0.2 | 0.9 | 0.9 | 0.7 | 1.4 | 0.2 | 0.7 | 0.6 | 1.1 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.7 | 414.1 | 52% (6% drawn) | 51.3% (5.8% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 52 | 14 | 1.9 | 8.1 | 8.1 | — | 3.61 | 3.05 | 13 | 0 | 3 | 14 | 23 | 47 | 70 | 19 | 11 | 23 | 5.6 | 1.08 | 31.4 | 7.2 | 2.3 |

_Tries 4.3 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/153 | 10.5% | 10.7 (16) | 9.2 (137) | 0/16 | 48/137 |
| baseline | 20m | 11/24 | 45.8% | 11.0 (11) | 14.5 (13) | 0/11 | 8/13 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2133 | 2 | 177 | 155/500 (31.0%) | 101 | 4 | 15 | 23 | 21 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 53.0% | 22.414 | 4.340 | 0.370 | 0.104 | 0.728 | 0.352 | 0.614 | 0.742 | 0.036 | 0.582 | 1.070 | 0.884 | 0.666 | 1.320 | 0.688 | 0.180 | 69.1% | 20.3% | 10.6% |
| After | 500 | 52.4% | 22.410 | 4.346 | 0.366 | 0.102 | 0.722 | 0.354 | 0.634 | 0.746 | 0.034 | 0.574 | 1.138 | 0.870 | 0.658 | 1.394 | 0.680 | 0.184 | 70.2% | 19.2% | 10.7% |

**Changed since the previous run:** nothing beyond noise.

## Chip and chase alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 6.6 ↓ | 2.0 | 12.6 | 0.0 | 1.5 ↓ | 4.1 ↓ | 6.7 ↓ | 4.2 ✓ | 0.3 | 21.8 | 5.9 | 0.4 | 0.7 | 48.6 | 4.7 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.0 | 0.0 | 0.9 | 75.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.4 | 0.3 | 0.1 | 77.4 ✓ | 1.380 | 0.088 ↓ | 0.030 ↓ | 0.588 ↑ | 0.674 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 1.0 | 0.7 | 0.5 | 0.4 | 0.5 | 0.9 | 0.4 | 0.3 | 3.0 | 1.8 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.4 | 410.8 | 50% (6% drawn) | 49.9% (6.0% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 51 | 15 | 1.7 | 8.3 | 8.3 | — | 3.52 | 3.08 | 10 | 0 | 3 | 13 | 20 | 54 | 66 | 20 | 14 | 23 | 5.5 | 2.49 | 31.6 | 8.1 | 1.7 |

_Tries 4.2 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/153 | 9.8% | 9.7 (15) | 8.4 (138) | 1/15 | 35/138 |
| baseline | 20m | 13/33 | 39.4% | 11.7 (13) | 15.6 (20) | 0/13 | 6/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2053 | 2 | 173 | 146/500 (29.2%) | 104 | 3 | 19 | 21 | 18 | 0 | 1 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.8% | 21.824 | 4.180 | 0.358 | 0.108 | 0.674 | 0.356 | 0.798 | 0.760 | 0.026 | 0.424 | 0.318 | 0.688 | 0.472 | 0.448 | 0.864 | 0.454 | 64.8% | 21.3% | 14.0% |
| After | 500 | 49.8% | 21.790 | 4.170 | 0.352 | 0.106 | 0.682 | 0.346 | 0.798 | 0.752 | 0.028 | 0.428 | 0.310 | 0.692 | 0.476 | 0.440 | 0.856 | 0.468 | 66.1% | 20.3% | 13.6% |

**Changed since the previous run:** nothing beyond noise.

## The Rambo alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.1 ↓ | 8.0 ↓ | 2.3 | 15.3 | 0.0 | 3.7 ↓ | 4.2 ↓ | 4.0 ↓ | 4.9 ✓ | 0.3 | 25.3 | 6.5 | 0.5 | 0.8 | 57.4 | 4.8 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 42.5 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.6 | 0.3 | 0.1 | 73.9 ✓ | 0.708 | 0.148 ↓ | 0.026 ↓ | 0.188 ↑ | 0.346 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.5 | 1.2 | 0.1 | 0.5 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 49.7 | 423.2 | 45% (5% drawn) | 46.6% (5.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 45 | 13 | 2.2 | 8.2 | 8.2 | — | 4.04 | 3.92 | 10 | 3 | 15 | 13 | 16 | 42 | 45 | 24 | 32 | 21 | 5.8 | 0.33 | 32.3 | 8.2 | 4.2 |

_Tries 4.9 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/177 | 5.1% | 10.0 (9) | 9.6 (168) | 0/9 | 44/168 |
| baseline | 20m | 11/31 | 35.5% | 13.1 (11) | 18.6 (20) | 1/11 | 9/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1939 | 2 | 151 | 133/500 (26.6%) | 85 | 5 | 20 | 15 | 14 | 0 | 0 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 45.2% | 25.320 | 4.922 | 0.486 | 0.144 | 0.816 | 0.302 | 0.326 | 0.720 | 0.138 | 0.268 | 0.342 | 0.540 | 0.310 | 0.612 | 0.588 | 0.410 | 44.5% | 23.9% | 31.6% |
| After | 500 | 45.2% | 25.320 | 4.922 | 0.486 | 0.144 | 0.816 | 0.302 | 0.326 | 0.720 | 0.138 | 0.268 | 0.342 | 0.540 | 0.310 | 0.612 | 0.588 | 0.410 | 44.5% | 23.9% | 31.6% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 7.5 ↓ | 2.3 | 15.5 | 0.0 | 3.7 ↓ | 4.0 ↓ | 3.7 ↓ | 4.9 ✓ | 0.3 | 25.2 | 6.4 | 0.5 | 0.8 | 52.2 | 4.4 | 1.8 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.0 | 0.2 | 0.1 | 0.4 | 40.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.4 | 1.0 | 0.3 | 0.1 | 73.5 ✓ | 0.758 | 0.152 ↓ | 0.030 ↓ | 0.184 ↑ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.5 | 0.4 | 0.6 | 0.3 | 0.3 | 2.4 | 1.2 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.3 | 421.4 | 52% (5% drawn) | 51.3% (5.6% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 46 | 15 | 2.1 | 8.0 | 8.0 | — | 3.82 | 3.73 | 10 | 3 | 16 | 13 | 16 | 43 | 42 | 25 | 32 | 24 | 5.7 | 0.41 | 32.6 | 11.0 | 5.4 |

_Tries 4.9 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 18/159 | 11.3% | 13.2 (18) | 8.9 (141) | 3/18 | 38/141 |
| baseline | 20m | 14/39 | 35.9% | 11.5 (14) | 18.1 (25) | 0/14 | 12/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1836 | 2 | 128 | 113/500 (22.6%) | 85 | 1 | 10 | 12 | 11 | 0 | 2 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.4% | 25.202 | 4.894 | 0.438 | 0.136 | 0.770 | 0.258 | 0.344 | 0.748 | 0.146 | 0.268 | 0.308 | 0.500 | 0.330 | 0.530 | 0.570 | 0.364 | 42.5% | 25.1% | 32.3% |
| After | 500 | 51.6% | 25.208 | 4.898 | 0.440 | 0.136 | 0.778 | 0.256 | 0.346 | 0.744 | 0.146 | 0.268 | 0.308 | 0.500 | 0.330 | 0.528 | 0.572 | 0.364 | 42.5% | 25.1% | 32.4% |

**Changed since the previous run:** nothing beyond noise.

## Balanced, direct plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.3 ↓ | 8.4 ↓ | 2.1 | 16.3 | 0.2 | 2.6 ↓ | 4.2 ↓ | 4.7 ↓ | 5.0 ✓ | 0.3 | 26.3 | 6.1 | 0.6 | 0.8 | 51.0 | 4.2 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.9 | 0.1 | 0.3 | 0.1 | 0.5 | 51.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.0 | 0.4 | 0.1 | 75.1 ✓ | 1.134 | 0.250 ✓ | 0.026 ↓ | 0.302 ↑ | 0.556 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.3 | 0.4 | 2.7 | 1.4 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.6 | 0.4 | 50.3 | 423.2 | 3.2 | 1.2 | 0.4 | 0.2 | 50% (5% drawn) | 50.4% (5.6% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 46 | 18 | 2.3 | 8.0 | 8.0 | — | 4.30 | 4.06 | 13 | 8 | 4 | 16 | 15 | 42 | 54 | 25 | 21 | 30 | 5.1 | 0.78 | 32.5 | 9.0 | 4.2 |

_Tries 5.0 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/146 | 4.8% | 9.4 (7) | 8.6 (139) | 0/7 | 39/139 |
| baseline | 20m | 11/40 | 27.5% | 10.0 (11) | 13.1 (29) | 0/11 | 9/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1962 | 2 | 143 | 123/500 (24.6%) | 84 | 2 | 14 | 14 | 15 | 0 | 1 | 13 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.6% | 26.174 | 4.998 | 0.430 | 0.140 | 0.758 | 0.312 | 0.458 | 0.732 | 0.152 | 0.326 | 0.462 | 0.682 | 0.390 | 0.706 | 0.744 | 0.418 | 53.5% | 25.5% | 21.0% |
| After | 500 | 49.8% | 26.274 | 5.006 | 0.410 | 0.148 | 0.772 | 0.286 | 0.428 | 0.756 | 0.146 | 0.330 | 0.444 | 0.694 | 0.384 | 0.676 | 0.752 | 0.404 | 54.2% | 24.9% | 21.0% |

**Changed since the previous run:** nothing beyond noise.

## Tight, direct plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.9 ↓ | 7.5 ↓ | 1.8 | 16.8 | 0.2 | 2.3 ↓ | 3.8 ↓ | 4.9 ↓ | 4.8 ✓ | 0.3 | 24.8 | 6.6 | 0.6 | 0.7 | 51.4 | 5.1 | 2.4 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.4 | 0.2 | 0.7 | 61.4 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.2 | 0.4 | 0.1 | 77.5 ✓ | 1.410 | 0.284 ✓ | 0.048 ↓ | 0.402 ↑ | 0.676 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.0 | 0.5 | 0.6 | 0.3 | 1.2 | 0.4 | 0.4 | 2.9 | 1.5 | 0.2 | 0.3 | 0.2 | 2.6 | 0.1 | 2.4 | 0.4 | 50.0 | 419.4 | 2.6 | 0.8 | 0.3 | 0.2 | 51% (5% drawn) | 49.2% (5.1% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 49 | 18 | 2.2 | 7.9 | 7.9 | — | 3.77 | 3.74 | 12 | 7 | 4 | 18 | 17 | 43 | 55 | 28 | 17 | 29 | 5.2 | 0.47 | 33.5 | 7.7 | 2.1 |

_Tries 4.8 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/132 | 4.5% | 10.4 (6) | 8.2 (126) | 0/6 | 31/126 |
| baseline | 20m | 12/42 | 28.6% | 10.2 (12) | 16.4 (30) | 0/12 | 13/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1947 | 2 | 137 | 123/500 (24.6%) | 90 | 0 | 13 | 17 | 6 | 0 | 1 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 53.4% | 25.038 | 4.802 | 0.326 | 0.078 | 0.724 | 0.300 | 0.594 | 0.788 | 0.238 | 0.446 | 0.340 | 0.968 | 0.498 | 0.566 | 1.194 | 0.360 | 54.8% | 29.2% | 16.0% |
| After | 500 | 51.2% | 24.776 | 4.758 | 0.326 | 0.074 | 0.686 | 0.274 | 0.582 | 0.792 | 0.232 | 0.446 | 0.358 | 1.016 | 0.490 | 0.582 | 1.188 | 0.342 | 54.8% | 28.4% | 16.8% |

**Changed since the previous run:** nothing beyond noise.

## Expansive, width plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.4 ↓ | 2.2 | 15.7 | 0.2 | 3.0 ↓ | 4.0 ↓ | 4.0 ↓ | 4.7 ✓ | 0.3 | 24.2 | 6.5 | 0.6 | 0.7 | 51.0 | 4.6 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.1 | 0.5 | 45.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 74.7 ✓ | 0.812 | 0.172 ↓ | 0.038 ↓ | 0.208 ↑ | 0.394 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.2 | 0.7 | 0.6 | 0.3 | 0.9 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.4 | 418.0 | 2.9 | 0.9 | 0.3 | 0.2 | 50% (5% drawn) | 48.1% (5.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 49 | 14 | 2.3 | 8.1 | 8.1 | — | 3.83 | 3.58 | 11 | 7 | 6 | 16 | 15 | 45 | 44 | 28 | 27 | 30 | 5.6 | 0.45 | 33.3 | 6.5 | 4.1 |

_Tries 4.7 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/147 | 3.4% | 11.9 (5) | 9.1 (142) | 0/5 | 28/142 |
| baseline | 20m | 13/51 | 25.5% | 11.2 (13) | 21.8 (38) | 0/13 | 26/38 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1852 | 2 | 118 | 108/500 (21.6%) | 76 | 3 | 12 | 8 | 10 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.4% | 24.148 | 4.678 | 0.466 | 0.136 | 0.726 | 0.242 | 0.350 | 0.762 | 0.132 | 0.314 | 0.496 | 0.580 | 0.352 | 0.834 | 0.638 | 0.314 | 44.1% | 28.6% | 27.4% |
| After | 500 | 50.2% | 24.248 | 4.692 | 0.460 | 0.136 | 0.746 | 0.236 | 0.348 | 0.760 | 0.128 | 0.308 | 0.516 | 0.572 | 0.346 | 0.854 | 0.634 | 0.322 | 44.4% | 28.4% | 27.2% |

**Changed since the previous run:** nothing beyond noise.

## Kick-chase, kicking plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 7.2 ↓ | 2.0 | 14.8 | 0.2 | 1.6 ↓ | 4.2 ↓ | 6.4 ↓ | 4.7 ✓ | 0.3 | 24.7 | 5.4 | 0.4 | 0.8 | 55.2 | 4.5 | 2.0 | 0.5 | 0.2 | 0.0 | 0.0 | 2.6 | 0.1 | 0.1 | 0.1 | 0.7 | 63.2 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.3 | 0.0 | 77.3 ✓ | 1.140 | 0.112 ↓ | 0.030 ↓ | 0.394 ↑ | 0.604 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.4 | 0.6 | 0.4 | 0.8 | 2.8 | 1.7 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 50.3 | 419.1 | 3.6 | 1.4 | 0.4 | 0.3 | 49% (3% drawn) | 49.5% (3.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 49 | 16 | 2.4 | 7.9 | 7.9 | — | 3.72 | 3.45 | 12 | 0 | 2 | 15 | 20 | 50 | 66 | 22 | 12 | 24 | 5.4 | 2.27 | 31.4 | 4.8 | 2.9 |

_Tries 4.7 and last tackles 4.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/152 | 5.3% | 10.2 (8) | 8.6 (144) | 1/8 | 41/144 |
| baseline | 20m | 8/22 | 36.4% | 17.6 (8) | 14.5 (14) | 1/8 | 7/14 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2102 | 2 | 198 | 171/500 (34.2%) | 108 | 6 | 26 | 30 | 13 | 0 | 0 | 15 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.6% | 24.608 | 4.740 | 0.350 | 0.092 | 0.816 | 0.390 | 0.544 | 0.692 | 0.050 | 0.370 | 0.768 | 0.608 | 0.426 | 0.882 | 0.610 | 0.362 | 63.4% | 24.3% | 12.3% |
| After | 500 | 49.4% | 24.678 | 4.746 | 0.354 | 0.094 | 0.846 | 0.396 | 0.598 | 0.698 | 0.050 | 0.358 | 0.810 | 0.592 | 0.402 | 0.924 | 0.604 | 0.382 | 65.6% | 22.1% | 12.3% |

**Changed since the previous run:** baseline: kicks 6.1 → 6.4 (+0.3*)

## All-out, razzle plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 8.1 ↓ | 2.3 | 17.1 | 0.1 | 3.7 ↓ | 4.2 ↓ | 3.6 ↓ | 5.1 ✓ | 0.3 | 26.6 | 6.0 | 0.6 | 0.8 | 51.8 | 4.3 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 40.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.1 | 0.4 | 0.1 | 72.6 ✓ | 0.774 | 0.168 ↓ | 0.024 ↓ | 0.178 ↑ | 0.404 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.0 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.8 | 0.2 | 2.6 | 0.3 | 49.5 | 425.8 | 3.4 | 1.3 | 0.5 | 0.3 | 43% (7% drawn) | 44.8% (5.8% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 47 | 15 | 2.3 | 8.0 | 8.0 | — | 4.30 | 3.83 | 9 | 4 | 14 | 14 | 15 | 44 | 43 | 25 | 32 | 23 | 5.6 | 0.40 | 33.0 | 11.4 | 4.7 |

_Tries 5.1 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/135 | 3.7% | 14.9 (5) | 9.1 (130) | 1/5 | 38/130 |
| baseline | 20m | 10/33 | 30.3% | 15.0 (10) | 14.9 (23) | 0/10 | 11/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1799 | 2 | 112 | 107/500 (21.4%) | 73 | 1 | 13 | 7 | 11 | 0 | 1 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.0% | 26.380 | 5.098 | 0.460 | 0.134 | 0.762 | 0.232 | 0.312 | 0.726 | 0.118 | 0.264 | 0.310 | 0.458 | 0.298 | 0.552 | 0.632 | 0.384 | 43.2% | 25.1% | 31.7% |
| After | 500 | 43.4% | 26.582 | 5.144 | 0.468 | 0.136 | 0.768 | 0.224 | 0.298 | 0.728 | 0.120 | 0.262 | 0.304 | 0.454 | 0.296 | 0.566 | 0.614 | 0.370 | 43.2% | 25.1% | 31.7% |

**Changed since the previous run:** nothing beyond noise.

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

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.4% | 25.222 | 4.892 | 0.388 | 0.092 | 0.862 | 0.266 | 0.458 | 0.758 | 0.170 | 0.360 | 0.420 | 0.670 | 0.400 | 0.724 | 0.748 | 0.454 | 53.7% | 25.7% | 20.6% |
| After | 500 | 48.4% | 25.222 | 4.892 | 0.388 | 0.092 | 0.862 | 0.266 | 0.458 | 0.758 | 0.170 | 0.360 | 0.420 | 0.670 | 0.400 | 0.724 | 0.748 | 0.454 | 53.7% | 25.7% | 20.6% |

**Changed since the previous run:** nothing beyond noise.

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

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 45.6% | 23.188 | 4.476 | 0.358 | 0.104 | 0.660 | 0.304 | 0.602 | 0.790 | 0.320 | 0.502 | 0.330 | 1.180 | 0.556 | 0.584 | 1.292 | 0.356 | 56.1% | 27.4% | 16.6% |
| After | 500 | 45.6% | 23.188 | 4.476 | 0.358 | 0.104 | 0.660 | 0.304 | 0.602 | 0.790 | 0.320 | 0.502 | 0.330 | 1.180 | 0.556 | 0.584 | 1.292 | 0.356 | 56.1% | 27.4% | 16.6% |

**Changed since the previous run:** nothing beyond noise.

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

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.6% | 23.926 | 4.684 | 0.444 | 0.128 | 0.692 | 0.276 | 0.354 | 0.702 | 0.162 | 0.336 | 0.508 | 0.686 | 0.382 | 0.932 | 0.650 | 0.364 | 47.2% | 27.0% | 25.8% |
| After | 500 | 47.6% | 23.926 | 4.684 | 0.444 | 0.128 | 0.692 | 0.276 | 0.354 | 0.702 | 0.162 | 0.336 | 0.508 | 0.686 | 0.382 | 0.932 | 0.650 | 0.364 | 47.2% | 27.0% | 25.8% |

**Changed since the previous run:** nothing beyond noise.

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

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.4% | 23.366 | 4.484 | 0.388 | 0.112 | 0.698 | 0.280 | 0.760 | 0.694 | 0.056 | 0.608 | 0.394 | 0.790 | 0.686 | 0.588 | 1.066 | 0.364 | 66.0% | 19.9% | 14.1% |
| After | 500 | 50.4% | 23.366 | 4.484 | 0.388 | 0.112 | 0.698 | 0.280 | 0.760 | 0.694 | 0.056 | 0.608 | 0.394 | 0.790 | 0.686 | 0.588 | 1.066 | 0.364 | 66.0% | 19.9% | 14.1% |

**Changed since the previous run:** nothing beyond noise.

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

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.0% | 27.136 | 5.254 | 0.464 | 0.130 | 0.788 | 0.294 | 0.296 | 0.716 | 0.142 | 0.236 | 0.352 | 0.476 | 0.272 | 0.566 | 0.594 | 0.404 | 43.0% | 24.7% | 32.3% |
| After | 500 | 49.0% | 27.136 | 5.254 | 0.464 | 0.130 | 0.788 | 0.294 | 0.296 | 0.716 | 0.142 | 0.236 | 0.352 | 0.476 | 0.272 | 0.566 | 0.594 | 0.404 | 43.0% | 24.7% | 32.3% |

**Changed since the previous run:** nothing beyond noise.

## Balanced, direct plays, ten short

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.2 ↓ | 8.8 ↓ | 2.1 | 18.2 | 0.5 | 2.6 ↓ | 4.0 ↓ | 4.7 ↓ | 5.5 ✓ | 0.4 | 28.6 | 5.7 | 0.5 | 0.8 | 55.6 | 3.9 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 3.0 | 0.1 | 0.2 | 0.1 | 0.6 | 49.5 | 0.9 | 0.0 | 0.4 | 0.0 | 0.2 | 0.7 | 0.6 | 1.2 | 0.3 | 0.1 | 75.8 ✓ | 1.186 | 0.270 ✓ | 0.034 ↓ | 0.274 ↑ | 0.608 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 0.7 | 0.4 | 0.8 | 0.3 | 0.4 | 2.7 | 1.4 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.3 | 49.6 | 430.7 | 11.5 | 6.2 | 2.0 | 1.2 | 46% (6% drawn) | 47.4% (3.8% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 40 | 15 | 2.4 | 8.2 | 8.2 | — | 4.51 | 4.29 | 14 | 5 | 4 | 16 | 17 | 44 | 53 | 27 | 20 | 30 | 5.1 | 0.77 | 32.5 | 9.1 | 3.4 |

_Tries 5.5 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/162 | 3.7% | 10.8 (6) | 8.8 (156) | 1/6 | 47/156 |
| baseline | 20m | 12/44 | 27.3% | 13.8 (12) | 15.5 (32) | 3/12 | 14/32 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1908 | 2 | 122 | 106/500 (21.2%) | 91 | 2 | 12 | 4 | 5 | 0 | 2 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Expansive, width plays, ten short

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.7 ↓ | 7.7 ↓ | 2.2 | 16.9 | 0.3 | 3.0 ↓ | 3.9 ↓ | 4.0 ↓ | 5.0 ✓ | 0.3 | 25.8 | 6.5 | 0.6 | 0.9 | 57.0 | 4.5 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 44.4 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.1 | 0.4 | 0.1 | 74.8 ✓ | 0.814 | 0.200 ✓ | 0.022 ↓ | 0.188 ↑ | 0.404 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.4 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 49.9 | 422.2 | 5.9 | 2.5 | 0.8 | 0.6 | 48% (6% drawn) | 46.2% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 49 | 12 | 2.1 | 7.8 | 7.8 | — | 3.93 | 3.81 | 11 | 3 | 6 | 17 | 18 | 46 | 43 | 30 | 27 | 29 | 5.6 | 0.44 | 33.1 | 7.4 | 3.3 |

_Tries 5.0 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/166 | 3.6% | 13.3 (6) | 9.0 (160) | 0/6 | 44/160 |
| baseline | 20m | 8/32 | 25.0% | 14.1 (8) | 22.7 (24) | 0/8 | 15/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1853 | 2 | 143 | 126/500 (25.2%) | 86 | 1 | 19 | 16 | 15 | 0 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## Kick-chase, kicking plays, ten short

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 7.2 ↓ | 2.1 | 15.5 | 0.2 | 1.6 ↓ | 4.3 ↓ | 6.1 ↓ | 4.8 ✓ | 0.3 | 25.0 | 5.4 | 0.5 | 0.8 | 56.4 | 4.4 | 2.0 | 0.5 | 0.3 | 0.0 | 0.1 | 2.6 | 0.0 | 0.0 | 0.0 | 0.7 | 63.7 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.4 | 0.3 | 0.1 | 76.7 ✓ | 1.070 | 0.088 ↓ | 0.038 ↓ | 0.408 ↑ | 0.536 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.4 | 0.6 | 0.4 | 0.7 | 2.8 | 1.7 | 0.2 | 0.3 | 0.2 | 2.8 | 0.2 | 2.7 | 0.3 | 50.0 | 421.8 | 6.3 | 2.7 | 0.8 | 0.6 | 48% (4% drawn) | 46.9% (5.7% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 48 | 15 | 2.2 | 8.0 | 8.0 | — | 3.71 | 3.47 | 12 | 0 | 3 | 15 | 19 | 51 | 64 | 25 | 11 | 23 | 5.5 | 1.95 | 31.7 | 9.3 | 2.2 |

_Tries 4.8 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/144 | 4.2% | 10.1 (6) | 9.4 (138) | 0/6 | 47/138 |
| baseline | 20m | 9/20 | 45.0% | 18.3 (9) | 15.2 (11) | 2/9 | 7/11 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2048 | 2 | 170 | 140/500 (28.0%) | 105 | 2 | 23 | 19 | 13 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

## All-out, razzle plays, ten short

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 8.7 ↓ | 2.4 | 18.4 | 0.3 | 3.8 ↓ | 4.0 ↓ | 3.5 ↓ | 5.6 ✓ | 0.3 | 29.0 | 5.6 | 0.6 | 0.9 | 56.6 | 4.1 | 2.1 | 0.5 | 0.3 | 0.0 | 0.1 | 3.0 | 0.0 | 0.1 | 0.1 | 0.3 | 37.5 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.4 | 0.4 | 0.1 | 74.0 ✓ | 0.740 | 0.172 ↓ | 0.018 ↓ | 0.166 ↑ | 0.384 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.0 | 0.1 | 0.6 | 0.4 | 0.3 | 0.5 | 0.4 | 0.6 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.6 | 0.2 | 2.5 | 0.4 | 49.7 | 432.2 | 7.6 | 3.8 | 1.3 | 0.9 | 44% (5% drawn) | 43.5% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 41 | 13 | 2.2 | 7.9 | 7.9 | — | 4.42 | 4.25 | 9 | 2 | 13 | 15 | 16 | 45 | 41 | 28 | 31 | 23 | 5.6 | 0.46 | 32.9 | 10.3 | 4.6 |

_Tries 5.6 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/159 | 1.9% | 11.7 (3) | 9.1 (156) | 0/3 | 47/156 |
| baseline | 20m | 12/31 | 38.7% | 14.8 (12) | 14.2 (19) | 0/12 | 9/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1825 | 2 | 126 | 113/500 (22.6%) | 88 | 3 | 11 | 11 | 8 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

_59 cells in 15180 s._
