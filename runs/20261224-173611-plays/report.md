# Balance: plays

What is a playbook worth, and do its plays finish (#326, #1813)? The home side takes set plays into the match; the away side is the same nine on the same attack style without them. Each style with its own family (Balanced and Tight share the direct plays), then each play alone in the style it leans to, with every man on both sides at footy IQ 50, 60 and 70 and every other stat at 60. The 'IQ 50 v 60' rows put the side with plays ten points short of the other; the 'no plays' rows beside them say what the ten points cost on their own. Every row plays each seed both ways round, so the points share is over twice the seeds. Read the Set plays table at the top of the report: how each launch ended, and its metres beside ordinary plays from the same spots. The targets are in docs/specs/326-set-plays-that-work.md.

**commit** ae947c1 · **branch** claude/project-thread-352gur · **started** 2026-12-24T17:36:11.734Z

500 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## Set plays

Points share is the tracked side's wins plus half its draws. The endings are shares of the launches. Metres run to the end of the play and set each launch beside ordinary plays off the same restart, tackle and 10 m of field, by the side itself and by the other side; ± is one standard error. Kick plays have no metres. The rules are in balance/README.md.

| Scenario | Variant | Side | Play | Points share | Launches a match | Came off | Broke down | Intercepted | Tackled first | Fell apart | Metres | Ordinary, same side | Ordinary, other side | Try | Ordinary try, same side | Ordinary try, other side |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Balanced, direct plays, IQ 50 | baseline | home | Block play | 53.2% ± 1.5% | 2.83 | 63.7% | 21.9% | 0.1% | 8.1% | 6.3% | 10.2 ± 0.2 | 9.0 ± 0.2 | 9.1 ± 0.1 | 5.5% | 2.7% | 2.9% |
| Balanced, direct plays, IQ 50 | baseline | home | Inside ball | 53.2% ± 1.5% | 2.33 | 69.2% | 15.1% | 0.0% | 7.9% | 7.7% | 8.5 ± 0.2 | 8.0 ± 0.2 | 7.8 ± 0.1 | 14.4% | 12.3% | 12.5% |
| Balanced, direct plays, IQ 50 | baseline | home | Short-side raid | 53.2% ± 1.5% | 0.85 | 56.7% | 24.8% | 0.2% | 9.0% | 9.3% | 8.8 ± 0.3 | 7.8 ± 0.1 | 7.7 ± 0.1 | 17.9% | 12.2% | 12.2% |
| Tight, direct plays, IQ 50 | baseline | home | Inside ball | 53.3% ± 1.5% | 2.36 | 72.1% | 12.4% | 0.0% | 8.4% | 7.1% | 8.7 ± 0.2 | 7.7 ± 0.2 | 7.3 ± 0.1 | 15.0% | 12.5% | 11.3% |
| Tight, direct plays, IQ 50 | baseline | home | Block play | 53.3% ± 1.5% | 3.09 | 67.0% | 18.1% | 0.1% | 8.8% | 6.0% | 10.1 ± 0.2 | 8.7 ± 0.2 | 8.3 ± 0.1 | 4.9% | 2.7% | 2.5% |
| Tight, direct plays, IQ 50 | baseline | home | Short-side raid | 53.3% ± 1.5% | 0.77 | 57.5% | 25.8% | 0.1% | 7.0% | 9.5% | 8.4 ± 0.3 | 7.9 ± 0.1 | 7.3 ± 0.1 | 14.9% | 11.0% | 10.3% |
| Expansive, width plays, IQ 50 | baseline | home | Cut-out to the winger | 53.9% ± 1.5% | 2.49 | 50.7% | 32.1% | 0.8% | 5.9% | 10.5% | 11.8 ± 0.2 | 8.5 ± 0.2 | 8.3 ± 0.1 | 8.2% | 6.8% | 7.0% |
| Expansive, width plays, IQ 50 | baseline | home | Second-man play | 53.9% ± 1.5% | 2.57 | 30.3% | 42.8% | 0.3% | 13.2% | 13.4% | 7.1 ± 0.2 | 8.4 ± 0.1 | 8.2 ± 0.1 | 5.5% | 6.0% | 6.2% |
| Expansive, width plays, IQ 50 | baseline | home | Block shift | 53.9% ± 1.5% | 0.58 | 30.0% | 43.3% | 0.5% | 14.7% | 11.6% | 7.2 ± 0.3 | 7.5 ± 0.1 | 7.5 ± 0.1 | 12.2% | 13.7% | 14.0% |
| Kick-chase, kicking plays, IQ 50 | baseline | home | Chip and chase | 52.6% ± 1.6% | 1.75 | 59.5% | 36.2% | 0.0% | 0.1% | 4.3% | — | — | — | 1.7% | 2.8% | 2.7% |
| Kick-chase, kicking plays, IQ 50 | baseline | home | Kick-pass to the corner | 52.6% ± 1.6% | 0.79 | 63.6% | 33.8% | 0.0% | 0.0% | 2.7% | — | — | — | 24.2% | 20.0% | 19.2% |
| All-out, razzle plays, IQ 50 | baseline | home | The long ball | 50.4% ± 1.6% | 3.49 | 49.2% | 40.2% | 0.7% | 4.3% | 5.6% | 9.4 ± 0.1 | 8.6 ± 0.2 | 8.6 ± 0.1 | 5.8% | 7.1% | 7.5% |
| All-out, razzle plays, IQ 50 | baseline | home | The Rambo | 50.4% ± 1.6% | 0.69 | 67.3% | 31.8% | 0.3% | 0.0% | 0.6% | 6.9 ± 0.2 | 7.3 ± 0.5 | 7.5 ± 0.2 | 17.8% | 22.8% | 21.7% |
| Block play alone, IQ 50 | baseline | home | Block play | 53.4% ± 1.5% | 3.86 | 67.3% | 17.7% | 0.1% | 8.3% | 6.6% | 9.9 ± 0.2 | 8.8 ± 0.2 | 8.4 ± 0.1 | 5.1% | 3.3% | 2.8% |
| Inside ball alone, IQ 50 | baseline | home | Inside ball | 53.3% ± 1.5% | 3.46 | 73.6% | 11.4% | 0.0% | 7.3% | 7.7% | 8.9 ± 0.1 | 7.8 ± 0.1 | 7.4 ± 0.1 | 13.1% | 10.8% | 10.0% |
| Short-side raid alone, IQ 50 | baseline | home | Short-side raid | 51.0% ± 1.6% | 1.71 | 63.2% | 21.4% | 0.2% | 5.6% | 9.6% | 9.3 ± 0.2 | 8.3 ± 0.1 | 8.2 ± 0.1 | 18.2% | 12.3% | 12.2% |
| Cut-out to the winger alone, IQ 50 | baseline | home | Cut-out to the winger | 52.2% ± 1.5% | 3.45 | 48.9% | 33.0% | 0.9% | 6.3% | 10.9% | 11.4 ± 0.2 | 8.2 ± 0.1 | 8.1 ± 0.1 | 9.2% | 7.5% | 7.1% |
| Second-man play alone, IQ 50 | baseline | home | Second-man play | 49.5% ± 1.6% | 3.85 | 31.7% | 41.4% | 0.2% | 14.7% | 11.9% | 7.6 ± 0.1 | 8.3 ± 0.1 | 8.2 ± 0.1 | 6.0% | 7.6% | 7.4% |
| Block shift alone, IQ 50 | baseline | home | Block shift | 52.5% ± 1.5% | 1.33 | 29.0% | 42.7% | 0.2% | 14.0% | 14.1% | 7.9 ± 0.2 | 7.5 ± 0.1 | 7.4 ± 0.1 | 12.5% | 13.1% | 12.4% |
| Kick-pass to the corner alone, IQ 50 | baseline | home | Kick-pass to the corner | 52.9% ± 1.5% | 0.99 | 61.4% | 35.4% | 0.0% | 0.0% | 3.2% | — | — | — | 23.6% | 18.5% | 19.8% |
| Chip and chase alone, IQ 50 | baseline | home | Chip and chase | 50.4% ± 1.5% | 1.74 | 59.7% | 36.0% | 0.0% | 0.0% | 4.4% | — | — | — | 1.4% | 3.1% | 3.1% |
| The Rambo alone, IQ 50 | baseline | home | The Rambo | 49.1% ± 1.5% | 1.26 | 64.6% | 34.7% | 0.0% | 0.0% | 0.7% | 6.0 ± 0.2 | 7.8 ± 0.5 | 7.3 ± 0.2 | 13.8% | 17.3% | 17.2% |
| The long ball alone, IQ 50 | baseline | home | The long ball | 50.5% ± 1.5% | 3.62 | 49.3% | 40.8% | 0.6% | 4.0% | 5.3% | 9.2 ± 0.1 | 8.9 ± 0.1 | 8.6 ± 0.1 | 6.0% | 7.6% | 7.8% |
| Balanced, direct plays, IQ 60 | baseline | home | Block play | 51.8% ± 1.5% | 3.02 | 76.8% | 8.3% | 0.0% | 8.4% | 6.5% | 10.2 ± 0.2 | 8.8 ± 0.2 | 8.8 ± 0.1 | 5.1% | 2.5% | 3.0% |
| Balanced, direct plays, IQ 60 | baseline | home | Inside ball | 51.8% ± 1.5% | 2.20 | 76.4% | 7.9% | 0.0% | 7.8% | 7.9% | 8.4 ± 0.2 | 7.2 ± 0.2 | 7.3 ± 0.1 | 15.5% | 12.5% | 12.7% |
| Balanced, direct plays, IQ 60 | baseline | home | Short-side raid | 51.8% ± 1.5% | 0.78 | 75.2% | 7.4% | 0.0% | 7.7% | 9.7% | 10.1 ± 0.4 | 7.6 ± 0.1 | 7.7 ± 0.1 | 19.0% | 10.2% | 10.6% |
| Tight, direct plays, IQ 60 | baseline | home | Block play | 52.5% ± 1.5% | 3.18 | 78.1% | 4.0% | 0.0% | 10.9% | 7.0% | 10.7 ± 0.2 | 8.0 ± 0.2 | 8.1 ± 0.1 | 5.3% | 2.0% | 2.6% |
| Tight, direct plays, IQ 60 | baseline | home | Inside ball | 52.5% ± 1.5% | 2.17 | 79.4% | 4.0% | 0.0% | 9.1% | 7.5% | 8.6 ± 0.2 | 7.1 ± 0.2 | 7.0 ± 0.1 | 14.8% | 9.8% | 10.5% |
| Tight, direct plays, IQ 60 | baseline | home | Short-side raid | 52.5% ± 1.5% | 0.81 | 69.6% | 9.5% | 0.0% | 9.4% | 11.6% | 8.9 ± 0.3 | 7.4 ± 0.1 | 7.3 ± 0.1 | 13.2% | 8.2% | 8.8% |
| Expansive, width plays, IQ 60 | baseline | home | Cut-out to the winger | 52.6% ± 1.5% | 2.23 | 65.4% | 14.7% | 0.4% | 6.6% | 12.8% | 12.5 ± 0.2 | 8.0 ± 0.1 | 7.8 ± 0.1 | 11.4% | 6.6% | 6.9% |
| Expansive, width plays, IQ 60 | baseline | home | Second-man play | 52.6% ± 1.5% | 2.82 | 46.9% | 10.5% | 0.1% | 23.9% | 18.6% | 8.3 ± 0.2 | 8.0 ± 0.1 | 7.9 ± 0.1 | 5.4% | 5.2% | 5.3% |
| Expansive, width plays, IQ 60 | baseline | home | Block shift | 52.6% ± 1.5% | 0.58 | 46.4% | 17.7% | 0.0% | 20.4% | 15.5% | 7.8 ± 0.3 | 6.9 ± 0.1 | 6.9 ± 0.1 | 16.3% | 13.1% | 13.4% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Chip and chase | 52.9% ± 1.5% | 1.80 | 80.9% | 14.3% | 0.0% | 0.0% | 4.8% | — | — | — | 1.2% | 2.4% | 2.6% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Kick-pass to the corner | 52.9% ± 1.5% | 0.73 | 84.7% | 11.2% | 0.0% | 0.0% | 4.1% | — | — | — | 22.4% | 13.8% | 16.7% |
| All-out, razzle plays, IQ 60 | baseline | home | The long ball | 53.0% ± 1.5% | 3.54 | 68.3% | 17.9% | 0.9% | 6.2% | 6.7% | 10.3 ± 0.2 | 8.4 ± 0.2 | 8.0 ± 0.1 | 7.1% | 6.8% | 6.2% |
| All-out, razzle plays, IQ 60 | baseline | home | The Rambo | 53.0% ± 1.5% | 0.70 | 87.6% | 11.0% | 0.0% | 0.0% | 1.4% | 7.1 ± 0.2 | 7.6 ± 0.6 | 7.5 ± 0.2 | 18.4% | 21.5% | 22.0% |
| Block play alone, IQ 60 | baseline | home | Block play | 51.3% ± 1.5% | 3.80 | 78.9% | 3.8% | 0.0% | 10.0% | 7.2% | 10.6 ± 0.2 | 8.2 ± 0.1 | 8.1 ± 0.1 | 5.4% | 2.5% | 2.8% |
| Inside ball alone, IQ 60 | baseline | home | Inside ball | 50.0% ± 1.5% | 3.38 | 80.3% | 3.6% | 0.0% | 8.1% | 7.9% | 9.0 ± 0.1 | 7.5 ± 0.1 | 7.2 ± 0.1 | 13.6% | 10.9% | 8.5% |
| Short-side raid alone, IQ 60 | baseline | home | Short-side raid | 54.4% ± 1.5% | 1.71 | 80.3% | 3.9% | 0.0% | 6.0% | 9.9% | 10.4 ± 0.2 | 8.0 ± 0.1 | 7.8 ± 0.1 | 18.0% | 11.2% | 10.5% |
| Cut-out to the winger alone, IQ 60 | baseline | home | Cut-out to the winger | 53.5% ± 1.5% | 3.48 | 64.2% | 13.3% | 0.7% | 8.1% | 13.6% | 12.5 ± 0.2 | 7.9 ± 0.1 | 7.9 ± 0.1 | 10.4% | 7.0% | 6.7% |
| Second-man play alone, IQ 60 | baseline | home | Second-man play | 54.0% ± 1.5% | 3.87 | 48.1% | 10.6% | 0.1% | 26.1% | 15.2% | 8.3 ± 0.1 | 7.9 ± 0.1 | 7.9 ± 0.1 | 7.1% | 6.5% | 6.5% |
| Block shift alone, IQ 60 | baseline | home | Block shift | 48.8% ± 1.5% | 1.31 | 43.7% | 17.3% | 0.0% | 22.2% | 16.8% | 8.6 ± 0.2 | 7.4 ± 0.1 | 7.1 ± 0.1 | 12.9% | 11.9% | 11.7% |
| Kick-pass to the corner alone, IQ 60 | baseline | home | Kick-pass to the corner | 51.0% ± 1.5% | 0.97 | 84.4% | 11.9% | 0.0% | 0.0% | 3.7% | — | — | — | 22.8% | 21.3% | 17.2% |
| Chip and chase alone, IQ 60 | baseline | home | Chip and chase | 49.4% ± 1.5% | 1.77 | 81.3% | 14.4% | 0.0% | 0.0% | 4.4% | — | — | — | 1.2% | 2.0% | 2.4% |
| The Rambo alone, IQ 60 | baseline | home | The Rambo | 50.7% ± 1.5% | 1.24 | 85.9% | 13.5% | 0.0% | 0.0% | 0.6% | 6.6 ± 0.2 | 7.6 ± 0.4 | 6.5 ± 0.2 | 15.4% | 17.4% | 13.0% |
| The long ball alone, IQ 60 | baseline | home | The long ball | 51.6% ± 1.5% | 3.61 | 67.5% | 18.2% | 0.7% | 6.3% | 7.2% | 10.0 ± 0.1 | 8.2 ± 0.1 | 8.0 ± 0.1 | 7.1% | 7.0% | 6.6% |
| Balanced, direct plays, IQ 70 | baseline | home | Block play | 53.1% ± 1.5% | 3.03 | 75.0% | 8.5% | 0.0% | 10.3% | 6.2% | 10.0 ± 0.2 | 8.4 ± 0.2 | 8.5 ± 0.1 | 5.4% | 2.2% | 2.5% |
| Balanced, direct plays, IQ 70 | baseline | home | Inside ball | 53.1% ± 1.5% | 2.14 | 77.0% | 7.7% | 0.0% | 7.5% | 7.9% | 8.2 ± 0.2 | 7.1 ± 0.2 | 7.1 ± 0.1 | 15.5% | 12.7% | 11.8% |
| Balanced, direct plays, IQ 70 | baseline | home | Short-side raid | 53.1% ± 1.5% | 0.85 | 70.9% | 9.7% | 0.0% | 9.6% | 9.9% | 8.9 ± 0.3 | 7.4 ± 0.1 | 7.5 ± 0.1 | 16.9% | 10.4% | 9.8% |
| Tight, direct plays, IQ 70 | baseline | home | Block play | 50.6% ± 1.5% | 3.18 | 79.1% | 3.6% | 0.0% | 10.4% | 6.8% | 10.5 ± 0.2 | 8.1 ± 0.2 | 8.1 ± 0.1 | 5.4% | 2.1% | 2.1% |
| Tight, direct plays, IQ 70 | baseline | home | Inside ball | 50.6% ± 1.5% | 2.11 | 78.8% | 3.7% | 0.0% | 9.7% | 7.7% | 8.4 ± 0.2 | 7.2 ± 0.2 | 6.9 ± 0.1 | 14.6% | 9.9% | 10.4% |
| Tight, direct plays, IQ 70 | baseline | home | Short-side raid | 50.6% ± 1.5% | 0.85 | 73.5% | 8.2% | 0.0% | 9.6% | 8.8% | 8.8 ± 0.3 | 7.4 ± 0.1 | 7.2 ± 0.1 | 13.9% | 8.2% | 8.9% |
| Expansive, width plays, IQ 70 | baseline | home | Cut-out to the winger | 53.6% ± 1.5% | 2.48 | 68.2% | 11.3% | 1.2% | 7.8% | 11.5% | 13.0 ± 0.2 | 7.9 ± 0.1 | 7.6 ± 0.1 | 9.7% | 5.7% | 5.7% |
| Expansive, width plays, IQ 70 | baseline | home | Second-man play | 53.6% ± 1.5% | 2.60 | 46.9% | 9.6% | 0.0% | 21.3% | 22.3% | 7.7 ± 0.2 | 7.7 ± 0.1 | 7.4 ± 0.1 | 5.1% | 5.2% | 5.1% |
| Expansive, width plays, IQ 70 | baseline | home | Block shift | 53.6% ± 1.5% | 0.58 | 44.9% | 10.7% | 0.2% | 26.1% | 18.1% | 7.3 ± 0.3 | 6.6 ± 0.1 | 6.8 ± 0.1 | 16.1% | 12.8% | 12.9% |
| Kick-chase, kicking plays, IQ 70 | baseline | home | Kick-pass to the corner | 53.8% ± 1.5% | 0.82 | 83.6% | 12.6% | 0.0% | 0.0% | 3.8% | — | — | — | 20.6% | 20.1% | 16.2% |
| Kick-chase, kicking plays, IQ 70 | baseline | home | Chip and chase | 53.8% ± 1.5% | 1.89 | 85.5% | 10.5% | 0.0% | 0.0% | 4.0% | — | — | — | 1.4% | 1.7% | 1.9% |
| All-out, razzle plays, IQ 70 | baseline | home | The long ball | 51.0% ± 1.5% | 3.48 | 81.5% | 3.5% | 0.7% | 6.9% | 7.5% | 11.2 ± 0.2 | 8.2 ± 0.2 | 7.9 ± 0.1 | 7.9% | 6.0% | 6.1% |
| All-out, razzle plays, IQ 70 | baseline | home | The Rambo | 51.0% ± 1.5% | 0.69 | 94.5% | 4.5% | 0.0% | 0.0% | 1.0% | 7.0 ± 0.2 | 7.7 ± 0.5 | 7.2 ± 0.2 | 19.4% | 21.3% | 18.9% |
| Block play alone, IQ 70 | baseline | home | Block play | 51.4% ± 1.5% | 3.84 | 79.5% | 3.5% | 0.0% | 10.0% | 7.0% | 10.3 ± 0.2 | 8.1 ± 0.2 | 7.9 ± 0.1 | 5.2% | 2.6% | 2.4% |
| Inside ball alone, IQ 70 | baseline | home | Inside ball | 51.6% ± 1.5% | 3.30 | 80.2% | 4.2% | 0.0% | 7.6% | 8.1% | 8.9 ± 0.1 | 7.6 ± 0.1 | 6.9 ± 0.1 | 12.6% | 9.8% | 8.0% |
| Short-side raid alone, IQ 70 | baseline | home | Short-side raid | 53.8% ± 1.5% | 1.76 | 79.0% | 4.2% | 0.0% | 7.3% | 9.6% | 10.5 ± 0.2 | 7.8 ± 0.1 | 7.7 ± 0.1 | 19.1% | 10.6% | 10.2% |
| Cut-out to the winger alone, IQ 70 | baseline | home | Cut-out to the winger | 56.5% ± 1.5% | 3.48 | 67.4% | 11.1% | 0.8% | 7.3% | 13.4% | 12.5 ± 0.2 | 7.5 ± 0.1 | 7.3 ± 0.1 | 10.0% | 6.3% | 6.1% |
| Second-man play alone, IQ 70 | baseline | home | Second-man play | 50.1% ± 1.5% | 3.91 | 47.5% | 10.7% | 0.0% | 25.7% | 16.0% | 7.9 ± 0.1 | 7.3 ± 0.1 | 7.3 ± 0.1 | 6.5% | 5.9% | 6.0% |
| Block shift alone, IQ 70 | baseline | home | Block shift | 53.5% ± 1.5% | 1.32 | 49.1% | 11.5% | 0.2% | 22.7% | 16.5% | 8.4 ± 0.2 | 7.0 ± 0.1 | 6.8 ± 0.1 | 14.1% | 11.1% | 11.2% |
| Kick-pass to the corner alone, IQ 70 | baseline | home | Kick-pass to the corner | 54.8% ± 1.5% | 0.96 | 85.1% | 11.4% | 0.0% | 0.0% | 3.5% | — | — | — | 21.1% | 12.8% | 13.8% |
| Chip and chase alone, IQ 70 | baseline | home | Chip and chase | 53.3% ± 1.5% | 1.84 | 86.3% | 10.1% | 0.0% | 0.0% | 3.6% | — | — | — | 1.1% | 1.6% | 1.9% |
| The Rambo alone, IQ 70 | baseline | home | The Rambo | 49.4% ± 1.5% | 1.29 | 96.0% | 3.6% | 0.0% | 0.0% | 0.5% | 6.9 ± 0.2 | 6.9 ± 0.4 | 6.7 ± 0.2 | 14.9% | 14.7% | 14.8% |
| The long ball alone, IQ 70 | baseline | home | The long ball | 54.2% ± 1.5% | 3.56 | 81.1% | 3.6% | 0.7% | 6.7% | 7.9% | 11.2 ± 0.2 | 8.3 ± 0.1 | 7.9 ± 0.1 | 8.7% | 6.8% | 6.4% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Block play | 52.5% ± 1.5% | 2.87 | 71.1% | 15.1% | 0.0% | 8.1% | 5.7% | 10.4 ± 0.2 | 8.8 ± 0.2 | 9.0 ± 0.1 | 4.9% | 2.5% | 2.7% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Inside ball | 52.5% ± 1.5% | 2.35 | 75.0% | 9.5% | 0.0% | 7.9% | 7.6% | 8.7 ± 0.2 | 7.8 ± 0.2 | 7.8 ± 0.1 | 14.4% | 11.4% | 11.4% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Short-side raid | 52.5% ± 1.5% | 0.83 | 63.8% | 15.6% | 0.1% | 8.8% | 11.7% | 9.5 ± 0.3 | 7.7 ± 0.1 | 7.7 ± 0.1 | 18.8% | 11.2% | 11.2% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Short-side raid | 52.9% ± 1.5% | 0.86 | 65.5% | 14.6% | 0.0% | 9.4% | 10.5% | 9.1 ± 0.3 | 7.6 ± 0.1 | 7.3 ± 0.1 | 15.1% | 10.6% | 9.5% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Block play | 52.9% ± 1.5% | 3.03 | 75.0% | 9.3% | 0.0% | 9.9% | 5.8% | 10.3 ± 0.2 | 8.5 ± 0.2 | 8.3 ± 0.1 | 5.4% | 2.3% | 2.6% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Inside ball | 52.9% ± 1.5% | 2.26 | 77.4% | 5.7% | 0.0% | 8.5% | 8.4% | 8.4 ± 0.2 | 7.5 ± 0.2 | 7.2 ± 0.1 | 13.6% | 11.2% | 9.8% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Second-man play | 52.1% ± 1.5% | 2.55 | 35.8% | 28.8% | 0.0% | 17.0% | 18.3% | 7.5 ± 0.2 | 8.3 ± 0.1 | 8.0 ± 0.1 | 5.4% | 6.6% | 6.3% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Cut-out to the winger | 52.1% ± 1.5% | 2.48 | 57.8% | 23.6% | 1.1% | 6.6% | 10.9% | 12.2 ± 0.2 | 8.5 ± 0.2 | 8.1 ± 0.1 | 10.7% | 7.0% | 6.6% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Block shift | 52.1% ± 1.5% | 0.63 | 35.2% | 31.8% | 0.2% | 15.6% | 17.2% | 7.3 ± 0.3 | 7.2 ± 0.1 | 7.1 ± 0.1 | 13.7% | 13.2% | 13.3% |
| Kick-chase, kicking plays, IQ 50 v 60 | baseline | home | Chip and chase | 51.7% ± 1.6% | 1.77 | 72.2% | 23.5% | 0.0% | 0.0% | 4.3% | — | — | — | 1.4% | 4.3% | 2.7% |
| Kick-chase, kicking plays, IQ 50 v 60 | baseline | home | Kick-pass to the corner | 51.7% ± 1.6% | 0.74 | 76.1% | 19.9% | 0.0% | 0.0% | 4.1% | — | — | — | 22.8% | 13.3% | 19.0% |
| All-out, razzle plays, IQ 50 v 60 | baseline | home | The long ball | 49.3% ± 1.5% | 3.50 | 58.7% | 29.6% | 0.9% | 4.5% | 6.3% | 9.7 ± 0.1 | 8.4 ± 0.2 | 8.2 ± 0.1 | 7.0% | 6.3% | 6.6% |
| All-out, razzle plays, IQ 50 v 60 | baseline | home | The Rambo | 49.3% ± 1.5% | 0.71 | 78.5% | 20.7% | 0.0% | 0.0% | 0.8% | 7.2 ± 0.2 | 6.8 ± 0.5 | 7.8 ± 0.2 | 18.5% | 17.4% | 21.7% |

## Balanced, direct plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.2 ↓ | 8.6 ↓ | 2.1 | 17.2 | 0.2 | 2.5 ↓ | 4.0 ↓ | 4.7 ↓ | 5.2 ✓ | 0.4 | 27.2 | 5.8 | 0.6 | 0.8 | 56.2 | 4.1 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.9 | 0.1 | 0.3 | 0.2 | 0.6 | 50.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.2 | 0.3 | 0.1 | 76.2 ✓ | 1.198 | 0.270 ✓ | 0.040 ↓ | 0.282 ↑ | 0.606 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.8 | 0.6 | 0.4 | 0.7 | 0.4 | 0.8 | 0.3 | 0.4 | 2.6 | 1.4 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.7 | 426.1 | 5.4 | 2.3 | 0.8 | 0.5 | 52% (4% drawn) | 51.2% (4.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 42 | 15 | 2.2 | 7.8 | 7.8 | — | 4.39 | 4.21 | 13 | 7 | 4 | 17 | 17 | 42 | 53 | 26 | 21 | 30 | 5.2 | 0.75 | 32.6 | 6.7 | 3.4 |

_Tries 5.2 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/177 | 3.4% | 11.3 (6) | 9.3 (171) | 0/6 | 46/171 |
| baseline | 20m | 9/31 | 29.0% | 9.5 (9) | 12.4 (22) | 0/9 | 6/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1912 | 2 | 130 | 120/500 (24.0%) | 100 | 3 | 10 | 10 | 5 | 0 | 0 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.8% | 26.640 | 5.126 | 0.372 | 0.110 | 0.752 | 0.338 | 0.498 | 0.798 | 0.146 | 0.360 | 0.416 | 0.634 | 0.406 | 0.676 | 0.762 | 0.440 | 54.4% | 24.3% | 21.3% |
| After | 500 | 52.0% | 27.236 | 5.218 | 0.368 | 0.110 | 0.830 | 0.260 | 0.480 | 0.754 | 0.184 | 0.334 | 0.410 | 0.638 | 0.388 | 0.670 | 0.790 | 0.398 | 52.5% | 26.0% | 21.4% |

**Changed since the previous run:** baseline: stands 0.3 → 0.3 (-0.1*); baseline: bombRight 0.0 → 0.1 (+0.0*); baseline: multiKickerSides 0.8 → 0.8 (-0.1*)

## Tight, direct plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.7 ↓ | 7.7 ↓ | 1.8 | 17.2 | 0.3 | 2.3 ↓ | 3.7 ↓ | 5.1 ↓ | 5.0 ✓ | 0.3 | 26.2 | 6.6 | 0.6 | 0.8 | 53.0 | 4.8 | 2.3 | 0.5 | 0.2 | 0.0 | 0.1 | 2.9 | 0.1 | 0.4 | 0.2 | 0.6 | 61.7 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.7 | 0.6 | 1.8 | 0.4 | 0.1 | 78.2 ✓ | 1.386 | 0.306 ↑ | 0.048 ↓ | 0.366 ↑ | 0.666 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.0 | 0.5 | 0.6 | 0.3 | 1.2 | 0.5 | 0.4 | 2.9 | 1.5 | 0.2 | 0.3 | 0.2 | 2.4 | 0.2 | 2.2 | 0.4 | 50.4 | 422.7 | 4.6 | 1.7 | 0.5 | 0.4 | 54% (5% drawn) | 50.6% (5.3% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 45 | 12 | 2.1 | 7.8 | 7.8 | — | 3.93 | 3.76 | 12 | 7 | 4 | 17 | 17 | 43 | 54 | 29 | 17 | 30 | 5.2 | 0.53 | 33.4 | 8.1 | 2.3 |

_Tries 5.0 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/129 | 3.9% | 10.8 (5) | 9.9 (124) | 0/5 | 47/124 |
| baseline | 20m | 9/28 | 32.1% | 12.2 (9) | 13.7 (19) | 0/9 | 8/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1976 | 2 | 124 | 112/500 (22.4%) | 72 | 0 | 8 | 22 | 12 | 0 | 0 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.6% | 25.774 | 4.914 | 0.366 | 0.082 | 0.752 | 0.266 | 0.478 | 0.846 | 0.238 | 0.438 | 0.346 | 1.002 | 0.492 | 0.562 | 1.156 | 0.358 | 53.6% | 30.6% | 15.9% |
| After | 500 | 54.0% | 26.174 | 5.000 | 0.278 | 0.074 | 0.772 | 0.248 | 0.520 | 0.748 | 0.244 | 0.472 | 0.370 | 0.982 | 0.534 | 0.586 | 1.176 | 0.344 | 54.4% | 28.9% | 16.7% |

**Changed since the previous run:** baseline: trySavers 0.4 → 0.3 (-0.1*); baseline: scrumsForwardPass 0.1 → 0.2 (+0.1*)

## Expansive, width plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.7 ↓ | 7.6 ↓ | 2.3 | 16.4 | 0.3 | 2.9 ↓ | 4.0 ↓ | 4.1 ↓ | 4.9 ✓ | 0.3 | 25.1 | 6.5 | 0.6 | 0.8 | 53.6 | 4.5 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 44.5 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 75.8 ✓ | 0.782 | 0.228 ✓ | 0.010 ↓ | 0.178 ↑ | 0.366 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.9 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.4 | 420.4 | 5.1 | 2.1 | 0.7 | 0.4 | 51% (4% drawn) | 51.5% (4.9% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 50 | 17 | 2.4 | 7.8 | 7.8 | — | 3.82 | 3.74 | 11 | 4 | 5 | 15 | 17 | 47 | 43 | 30 | 27 | 30 | 5.6 | 0.46 | 33.5 | 9.0 | 3.4 |

_Tries 4.9 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/167 | 1.8% | 15.4 (3) | 8.2 (164) | 0/3 | 43/164 |
| baseline | 20m | 10/37 | 27.0% | 18.0 (10) | 17.6 (27) | 2/10 | 11/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1939 | 2 | 178 | 156/500 (31.2%) | 112 | 3 | 23 | 18 | 13 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.0% | 25.078 | 4.860 | 0.404 | 0.116 | 0.748 | 0.330 | 0.318 | 0.758 | 0.122 | 0.332 | 0.478 | 0.514 | 0.382 | 0.844 | 0.610 | 0.294 | 43.4% | 30.9% | 25.8% |
| After | 500 | 50.8% | 25.150 | 4.852 | 0.400 | 0.114 | 0.808 | 0.356 | 0.340 | 0.798 | 0.142 | 0.288 | 0.476 | 0.492 | 0.334 | 0.854 | 0.622 | 0.328 | 43.0% | 30.0% | 27.0% |

**Changed since the previous run:** nothing beyond noise.

## Kick-chase, kicking plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 7.2 ↓ | 2.1 | 15.7 | 0.2 | 1.5 ↓ | 4.2 ↓ | 5.8 ↓ | 4.9 ✓ | 0.3 | 25.5 | 5.4 | 0.5 | 0.8 | 52.6 | 4.6 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.0 | 0.0 | 0.0 | 0.6 | 60.7 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.6 | 0.4 | 0.1 | 77.2 ✓ | 1.104 | 0.110 ↓ | 0.026 ↓ | 0.390 ↑ | 0.578 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.3 | 0.6 | 0.4 | 0.7 | 2.8 | 1.7 | 0.2 | 0.4 | 0.2 | 2.7 | 0.1 | 2.5 | 0.4 | 50.8 | 420.7 | 6.2 | 2.7 | 0.8 | 0.6 | 54% (4% drawn) | 51.0% (3.3% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 42 | 13 | 2.1 | 7.9 | 7.9 | — | 3.82 | 3.38 | 12 | 0 | 2 | 15 | 20 | 50 | 59 | 28 | 13 | 23 | 5.4 | 1.87 | 31.8 | 7.9 | 3.1 |

_Tries 4.9 and last tackles 4.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/150 | 1.3% | 10.2 (2) | 8.9 (148) | 0/2 | 49/148 |
| baseline | 20m | 3/15 | 20.0% | 21.9 (3) | 13.3 (12) | 0/3 | 6/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1999 | 2 | 178 | 159/500 (31.8%) | 112 | 3 | 21 | 24 | 12 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 53.4% | 26.182 | 5.090 | 0.322 | 0.078 | 0.814 | 0.422 | 0.438 | 0.692 | 0.030 | 0.404 | 1.204 | 0.574 | 0.454 | 0.392 | 0.614 | 0.356 | 54.6% | 28.6% | 16.8% |
| After | 500 | 54.4% | 25.470 | 4.894 | 0.390 | 0.108 | 0.766 | 0.356 | 0.522 | 0.714 | 0.024 | 0.382 | 0.728 | 0.598 | 0.430 | 0.864 | 0.590 | 0.320 | 59.0% | 28.1% | 12.9% |

**Changed since the previous run:** baseline: deadBalls 0.5 → 0.6 (+0.1*); baseline: grubbers 0.9 → 1.1 (+0.2*); baseline: grubberDropouts 0.3 → 0.4 (+0.1*); baseline: lastCross 0.4 → 0.9 (+0.5*); baseline: crossFieldDuels 1.2 → 0.7 (-0.5*); baseline: elapsedSeconds 424.9 → 420.7 (-4.2*)

## All-out, razzle plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.4 ↓ | 2.4 | 17.8 | 0.2 | 3.7 ↓ | 4.1 ↓ | 3.5 ↓ | 5.4 ✓ | 0.3 | 28.2 | 6.0 | 0.6 | 0.8 | 52.0 | 4.2 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 3.0 | 0.1 | 0.2 | 0.1 | 0.4 | 37.1 | 0.8 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.1 | 0.4 | 0.1 | 73.4 ✓ | 0.770 | 0.178 ↓ | 0.018 ↓ | 0.168 ↑ | 0.406 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.3 | 0.6 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.5 | 0.4 | 50.1 | 429.7 | 5.8 | 2.6 | 0.9 | 0.6 | 51% (3% drawn) | 48.7% (3.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 45 | 18 | 2.6 | 7.8 | 7.8 | — | 4.29 | 4.15 | 10 | 4 | 12 | 15 | 16 | 44 | 42 | 26 | 32 | 23 | 5.6 | 0.40 | 32.9 | 13.9 | 4.7 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/139 | 1.4% | 7.9 (2) | 8.8 (137) | 0/2 | 44/137 |
| baseline | 20m | 10/32 | 31.3% | 10.1 (10) | 15.7 (22) | 0/10 | 9/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1863 | 2 | 117 | 103/500 (20.6%) | 79 | 3 | 11 | 8 | 12 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.4% | 28.188 | 5.416 | 0.472 | 0.106 | 0.932 | 0.266 | 0.314 | 0.702 | 0.098 | 0.248 | 0.334 | 0.414 | 0.290 | 0.570 | 0.586 | 0.366 | 41.3% | 26.2% | 32.5% |
| After | 500 | 50.8% | 28.214 | 5.446 | 0.494 | 0.142 | 0.772 | 0.234 | 0.302 | 0.692 | 0.104 | 0.290 | 0.330 | 0.402 | 0.338 | 0.554 | 0.610 | 0.336 | 41.9% | 26.1% | 32.0% |

**Changed since the previous run:** baseline: heldUp 0.9 → 0.8 (-0.2*); baseline: fiveEighthKicks 1.2 → 1.1 (-0.1*); baseline: multiKickerSides 0.6 → 0.6 (-0.1*)

## Block play alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.2 ↓ | 7.5 ↓ | 1.9 | 16.6 | 0.3 | 2.0 ↓ | 3.7 ↓ | 5.0 ↓ | 4.8 ✓ | 0.3 | 24.7 | 6.5 | 0.5 | 0.7 | 53.6 | 5.2 | 2.5 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.0 | 0.3 | 0.2 | 0.6 | 61.3 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 78.3 ✓ | 1.340 | 0.278 ✓ | 0.054 ✓ | 0.360 ↑ | 0.648 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 0.9 | 0.5 | 0.6 | 0.4 | 1.1 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.4 | 0.1 | 2.2 | 0.4 | 50.5 | 418.8 | 4.9 | 1.8 | 0.6 | 0.4 | 50% (6% drawn) | 50.1% (6.7% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 45 | 11 | 1.9 | 7.7 | 7.7 | — | 3.76 | 3.76 | 12 | 1 | 4 | 16 | 19 | 47 | 52 | 31 | 17 | 27 | 5.3 | 0.53 | 33.9 | 9.5 | 2.4 |

_Tries 4.8 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/153 | 1.3% | 11.7 (2) | 8.8 (151) | 0/2 | 50/151 |
| baseline | 20m | 14/47 | 29.8% | 11.5 (14) | 14.2 (33) | 0/14 | 10/33 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1862 | 2 | 130 | 114/500 (22.8%) | 85 | 2 | 5 | 22 | 12 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 42.8% | 25.152 | 4.838 | 0.360 | 0.084 | 0.752 | 0.278 | 0.526 | 0.812 | 0.228 | 0.486 | 0.348 | 1.060 | 0.538 | 0.558 | 1.150 | 0.304 | 54.4% | 29.1% | 16.5% |
| After | 500 | 50.4% | 24.684 | 4.784 | 0.382 | 0.098 | 0.744 | 0.260 | 0.520 | 0.790 | 0.206 | 0.406 | 0.390 | 0.938 | 0.462 | 0.618 | 1.098 | 0.358 | 52.3% | 30.7% | 17.1% |

**Changed since the previous run:** baseline: bombLeft 0.1 → 0.1 (+0.0*); baseline: lastLong 1.1 → 0.9 (-0.1*)

## Inside ball alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.8 ↓ | 7.5 ↓ | 2.0 | 17.0 | 0.3 | 2.1 ↓ | 3.7 ↓ | 5.0 ↓ | 5.0 ✓ | 0.4 | 25.9 | 6.6 | 0.6 | 0.8 | 50.4 | 5.1 | 2.4 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.4 | 0.2 | 0.6 | 62.3 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.5 | 0.1 | 78.3 ✓ | 1.306 | 0.282 ✓ | 0.032 ↓ | 0.382 ↑ | 0.610 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.0 | 0.5 | 0.6 | 0.4 | 1.2 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 50.8 | 422.3 | 4.9 | 1.7 | 0.6 | 0.4 | 52% (5% drawn) | 51.1% (4.5% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 47 | 16 | 2.3 | 7.8 | 7.8 | — | 3.72 | 3.76 | 12 | 7 | 3 | 16 | 19 | 43 | 56 | 28 | 17 | 25 | 5.4 | 0.42 | 33.4 | 8.1 | 2.2 |

_Tries 5.0 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/142 | 4.2% | 9.0 (6) | 8.4 (136) | 0/6 | 33/136 |
| baseline | 20m | 8/37 | 21.6% | 12.0 (8) | 15.9 (29) | 0/8 | 16/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1901 | 2 | 121 | 106/500 (21.2%) | 80 | 0 | 8 | 13 | 14 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.0% | 25.160 | 4.836 | 0.314 | 0.090 | 0.694 | 0.264 | 0.538 | 0.818 | 0.248 | 0.444 | 0.320 | 1.056 | 0.498 | 0.590 | 1.256 | 0.340 | 55.0% | 28.9% | 16.1% |
| After | 500 | 51.6% | 25.872 | 4.960 | 0.374 | 0.116 | 0.792 | 0.242 | 0.554 | 0.764 | 0.236 | 0.442 | 0.362 | 1.040 | 0.494 | 0.566 | 1.162 | 0.400 | 55.6% | 27.9% | 16.5% |

**Changed since the previous run:** baseline: binSwing 2.0 → 1.2 (-0.8*); baseline: grubbers 1.4 → 1.3 (-0.1*); baseline: grubberTurnovers 0.7 → 0.6 (-0.1*); baseline: possession 49.9 → 50.8 (+0.9*)

## Short-side raid alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.1 ↓ | 8.9 ↓ | 2.3 | 17.7 | 0.2 | 3.6 ↓ | 4.2 ↓ | 3.8 ↓ | 5.4 ✓ | 0.4 | 28.3 | 5.9 | 0.6 | 0.8 | 56.0 | 4.5 | 2.2 | 0.7 | 0.2 | 0.0 | 0.1 | 3.0 | 0.0 | 0.2 | 0.1 | 0.4 | 39.3 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.6 | 0.4 | 0.1 | 74.0 ✓ | 0.674 | 0.142 ↓ | 0.010 ↓ | 0.192 ↑ | 0.330 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.5 | 0.3 | 0.4 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.9 | 0.2 | 2.6 | 0.4 | 50.4 | 430.6 | 6.1 | 2.8 | 0.9 | 0.6 | 49% (4% drawn) | 49.2% (3.7% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 38 | 14 | 2.4 | 8.0 | 8.0 | — | 4.54 | 4.33 | 9 | 4 | 13 | 14 | 16 | 44 | 43 | 26 | 30 | 22 | 5.6 | 0.37 | 32.5 | 7.3 | 3.6 |

_Tries 5.4 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/147 | 2.0% | 11.3 (3) | 9.8 (144) | 0/3 | 45/144 |
| baseline | 20m | 6/29 | 20.7% | 9.9 (6) | 12.3 (23) | 0/6 | 13/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1888 | 2 | 142 | 130/500 (26.0%) | 86 | 1 | 20 | 10 | 15 | 0 | 0 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 53.0% | 29.270 | 5.610 | 0.444 | 0.130 | 0.834 | 0.268 | 0.310 | 0.772 | 0.102 | 0.266 | 0.344 | 0.396 | 0.314 | 0.580 | 0.546 | 0.394 | 42.6% | 27.1% | 30.3% |
| After | 500 | 48.8% | 28.276 | 5.418 | 0.422 | 0.142 | 0.840 | 0.284 | 0.340 | 0.706 | 0.134 | 0.268 | 0.378 | 0.456 | 0.312 | 0.632 | 0.538 | 0.380 | 43.5% | 26.1% | 30.4% |

**Changed since the previous run:** nothing beyond noise.

## Cut-out to the winger alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.6 ↓ | 7.7 ↓ | 2.3 | 16.5 | 0.2 | 2.9 ↓ | 3.9 ↓ | 4.2 ↓ | 4.9 ✓ | 0.3 | 25.6 | 6.3 | 0.6 | 0.8 | 55.2 | 4.6 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.5 | 46.7 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.4 | 0.1 | 75.9 ✓ | 0.870 | 0.196 ↓ | 0.018 ↓ | 0.214 ↑ | 0.442 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.7 | 0.5 | 0.4 | 0.9 | 0.3 | 0.7 | 0.4 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.3 | 2.6 | 0.2 | 2.5 | 0.3 | 50.4 | 422.3 | 5.3 | 2.1 | 0.7 | 0.5 | 48% (7% drawn) | 49.1% (6.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 46 | 12 | 2.3 | 8.0 | 8.0 | — | 4.01 | 3.73 | 11 | 4 | 5 | 17 | 17 | 46 | 45 | 28 | 26 | 26 | 5.7 | 0.45 | 33.4 | 7.9 | 3.2 |

_Tries 4.9 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/164 | 3.7% | 14.1 (6) | 8.4 (158) | 1/6 | 37/158 |
| baseline | 20m | 12/57 | 21.1% | 13.1 (12) | 17.2 (45) | 1/12 | 19/45 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1884 | 2 | 148 | 132/500 (26.4%) | 91 | 2 | 22 | 15 | 9 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.2% | 25.514 | 4.952 | 0.452 | 0.122 | 0.780 | 0.280 | 0.340 | 0.760 | 0.128 | 0.324 | 0.508 | 0.544 | 0.364 | 0.870 | 0.666 | 0.326 | 45.3% | 28.9% | 25.8% |
| After | 500 | 48.2% | 25.634 | 4.944 | 0.398 | 0.100 | 0.830 | 0.296 | 0.348 | 0.704 | 0.132 | 0.380 | 0.496 | 0.486 | 0.410 | 0.868 | 0.682 | 0.348 | 45.3% | 28.5% | 26.2% |

**Changed since the previous run:** baseline: completion 74.5 → 75.9 (+1.4*)

## Second-man play alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.7 ↓ | 2.3 | 16.8 | 0.3 | 2.9 ↓ | 4.0 ↓ | 4.2 ↓ | 4.9 ✓ | 0.3 | 25.8 | 6.6 | 0.5 | 0.8 | 54.4 | 4.6 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.5 | 47.2 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 76.0 ✓ | 0.800 | 0.182 ↓ | 0.014 ↓ | 0.212 ↑ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.4 | 0.8 | 0.4 | 0.7 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.4 | 422.7 | 5.3 | 2.0 | 0.6 | 0.4 | 49% (4% drawn) | 47.6% (3.7% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 49 | 17 | 2.2 | 8.1 | 8.1 | — | 3.89 | 3.86 | 11 | 3 | 5 | 16 | 18 | 48 | 45 | 29 | 26 | 25 | 5.7 | 0.42 | 33.4 | 7.5 | 3.9 |

_Tries 4.9 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/179 | 2.8% | 11.9 (5) | 9.1 (174) | 0/5 | 46/174 |
| baseline | 20m | 12/43 | 27.9% | 10.2 (12) | 17.7 (31) | 0/12 | 14/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1974 | 2 | 153 | 138/500 (27.6%) | 105 | 1 | 13 | 15 | 12 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.6% | 25.942 | 4.970 | 0.382 | 0.102 | 0.786 | 0.282 | 0.352 | 0.778 | 0.146 | 0.328 | 0.498 | 0.612 | 0.362 | 0.848 | 0.658 | 0.342 | 45.9% | 28.0% | 26.0% |
| After | 500 | 48.6% | 25.798 | 4.942 | 0.382 | 0.108 | 0.780 | 0.306 | 0.366 | 0.794 | 0.146 | 0.338 | 0.482 | 0.604 | 0.362 | 0.830 | 0.656 | 0.356 | 45.5% | 28.7% | 25.8% |

**Changed since the previous run:** nothing beyond noise.

## Block shift alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.1 ↓ | 7.8 ↓ | 2.4 | 16.1 | 0.2 | 3.0 ↓ | 4.0 ↓ | 4.2 ↓ | 4.9 ✓ | 0.3 | 25.3 | 6.4 | 0.5 | 0.8 | 54.8 | 4.9 | 2.4 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.2 | 0.5 | 48.2 | 0.9 | 0.0 | 0.6 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.4 | 0.1 | 75.8 ✓ | 0.780 | 0.172 ↓ | 0.024 ↓ | 0.218 ↑ | 0.366 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.2 | 0.7 | 0.6 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.5 | 421.4 | 5.6 | 2.1 | 0.7 | 0.5 | 52% (3% drawn) | 50.6% (3.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 46 | 15 | 2.4 | 8.2 | 8.2 | — | 4.02 | 3.82 | 11 | 2 | 5 | 16 | 18 | 47 | 46 | 27 | 27 | 22 | 5.9 | 0.41 | 32.8 | 5.1 | 3.2 |

_Tries 4.9 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/147 | 5.4% | 10.4 (8) | 8.6 (139) | 1/8 | 47/139 |
| baseline | 20m | 11/40 | 27.5% | 13.8 (11) | 20.1 (29) | 2/11 | 19/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1908 | 2 | 153 | 136/500 (27.2%) | 98 | 3 | 12 | 21 | 11 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.0% | 25.434 | 4.908 | 0.460 | 0.120 | 0.826 | 0.294 | 0.366 | 0.724 | 0.174 | 0.342 | 0.516 | 0.604 | 0.376 | 0.908 | 0.680 | 0.342 | 46.5% | 26.4% | 27.1% |
| After | 500 | 52.4% | 25.342 | 4.894 | 0.468 | 0.120 | 0.814 | 0.306 | 0.356 | 0.720 | 0.160 | 0.348 | 0.498 | 0.602 | 0.380 | 0.894 | 0.650 | 0.342 | 45.8% | 26.8% | 27.4% |

**Changed since the previous run:** nothing beyond noise.

## Kick-pass to the corner alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 7.4 ↓ | 2.2 | 16.2 | 0.2 | 1.5 ↓ | 4.2 ↓ | 5.5 ↓ | 5.0 ✓ | 0.3 | 25.8 | 5.4 | 0.5 | 0.8 | 55.0 | 4.5 | 2.1 | 0.6 | 0.2 | 0.0 | 0.0 | 2.7 | 0.0 | 0.1 | 0.0 | 0.6 | 64.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 76.2 ✓ | 1.218 | 0.114 ↓ | 0.052 ✓ | 0.382 ↑ | 0.670 | 0.3 | 0.1 | 0.7 | 0.2 | 0.1 | 1.3 | 0.2 | 0.9 | 0.8 | 0.6 | 1.0 | 0.3 | 0.7 | 0.6 | 0.8 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.5 | 0.4 | 50.4 | 423.1 | 6.3 | 2.7 | 0.8 | 0.6 | 49% (5% drawn) | 50.9% (4.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 45 | 15 | 2.1 | 8.0 | 8.0 | — | 3.84 | 3.55 | 13 | 0 | 3 | 15 | 20 | 49 | 65 | 24 | 11 | 23 | 5.5 | 0.99 | 32.0 | 7.9 | 2.6 |

_Tries 5.0 and last tackles 5.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/148 | 2.0% | 14.5 (3) | 9.2 (145) | 0/3 | 42/145 |
| baseline | 20m | 6/19 | 31.6% | 13.3 (6) | 12.9 (13) | 1/6 | 7/13 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2047 | 2 | 155 | 140/500 (28.0%) | 99 | 4 | 9 | 14 | 19 | 0 | 1 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 56.2% | 25.888 | 5.030 | 0.376 | 0.106 | 0.736 | 0.420 | 0.482 | 0.772 | 0.044 | 0.500 | 1.432 | 0.728 | 0.562 | 0.688 | 0.670 | 0.268 | 60.8% | 25.9% | 13.4% |
| After | 500 | 49.2% | 25.822 | 4.970 | 0.418 | 0.112 | 0.770 | 0.310 | 0.560 | 0.762 | 0.044 | 0.556 | 0.828 | 0.754 | 0.626 | 1.030 | 0.686 | 0.268 | 65.2% | 23.9% | 10.9% |

**Changed since the previous run:** baseline: kicks 5.7 → 5.5 (-0.3*); baseline: grubbers 1.0 → 1.2 (+0.2*); baseline: stands 0.4 → 0.3 (-0.1*); baseline: lastCross 0.7 → 1.0 (+0.3*); baseline: crossFieldDuels 1.4 → 0.8 (-0.6*)

## Chip and chase alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 7.4 ↓ | 2.1 | 15.8 | 0.2 | 1.5 ↓ | 4.1 ↓ | 5.7 ↓ | 4.8 ✓ | 0.3 | 25.1 | 5.4 | 0.5 | 0.8 | 53.6 | 4.6 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.1 | 0.0 | 0.0 | 0.8 | 62.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.3 | 0.1 | 77.0 ✓ | 1.430 | 0.182 ↓ | 0.024 ↓ | 0.526 ↑ | 0.698 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.6 | 0.4 | 0.4 | 0.4 | 0.9 | 0.4 | 0.3 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.7 | 0.1 | 2.5 | 0.3 | 50.3 | 421.2 | 6.3 | 2.7 | 0.8 | 0.6 | 49% (5% drawn) | 48.0% (4.8% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 44 | 15 | 2.0 | 8.2 | 8.2 | — | 3.85 | 3.52 | 12 | 0 | 3 | 15 | 19 | 52 | 58 | 26 | 15 | 23 | 5.4 | 1.80 | 32.1 | 6.4 | 2.8 |

_Tries 4.8 and last tackles 4.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 2/156 | 1.3% | 10.4 (2) | 8.5 (154) | 0/2 | 45/154 |
| baseline | 20m | 3/14 | 21.4% | 12.6 (3) | 12.2 (11) | 0/3 | 7/11 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1906 | 2 | 158 | 136/500 (27.2%) | 98 | 3 | 21 | 16 | 14 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.4% | 25.468 | 4.906 | 0.374 | 0.088 | 0.822 | 0.300 | 0.722 | 0.770 | 0.028 | 0.382 | 0.316 | 0.540 | 0.438 | 0.452 | 0.904 | 0.414 | 58.1% | 26.6% | 15.3% |
| After | 500 | 49.4% | 25.140 | 4.840 | 0.394 | 0.108 | 0.768 | 0.316 | 0.722 | 0.770 | 0.034 | 0.370 | 0.308 | 0.550 | 0.424 | 0.438 | 0.928 | 0.414 | 58.3% | 26.4% | 15.3% |

**Changed since the previous run:** nothing beyond noise.

## The Rambo alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.7 ↓ | 2.3 | 18.2 | 0.2 | 3.7 ↓ | 4.0 ↓ | 3.7 ↓ | 5.4 ✓ | 0.3 | 28.3 | 5.8 | 0.6 | 0.9 | 60.2 | 4.6 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 3.0 | 0.1 | 0.1 | 0.1 | 0.4 | 36.7 | 0.8 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.7 | 0.3 | 0.1 | 74.8 ✓ | 0.670 | 0.156 ↓ | 0.014 ↓ | 0.152 ↑ | 0.348 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.5 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.5 | 0.4 | 50.0 | 430.3 | 6.2 | 2.7 | 0.9 | 0.6 | 47% (5% drawn) | 46.5% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.66 | 40 | 12 | 2.3 | 7.9 | 7.9 | — | 4.58 | 4.10 | 9 | 3 | 13 | 15 | 16 | 45 | 40 | 27 | 33 | 22 | 5.7 | 0.37 | 32.8 | 8.6 | 2.1 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/146 | 2.1% | 8.5 (3) | 8.7 (143) | 0/3 | 38/143 |
| baseline | 20m | 8/29 | 27.6% | 13.5 (8) | 15.9 (21) | 0/8 | 13/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1808 | 2 | 124 | 111/500 (22.2%) | 72 | 3 | 17 | 10 | 15 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.4% | 27.922 | 5.390 | 0.476 | 0.130 | 0.918 | 0.262 | 0.314 | 0.690 | 0.106 | 0.242 | 0.356 | 0.392 | 0.266 | 0.592 | 0.552 | 0.374 | 40.6% | 26.4% | 33.1% |
| After | 500 | 47.4% | 28.312 | 5.448 | 0.470 | 0.136 | 0.918 | 0.248 | 0.316 | 0.706 | 0.104 | 0.250 | 0.338 | 0.374 | 0.276 | 0.584 | 0.532 | 0.382 | 40.0% | 27.1% | 32.9% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.2 ↓ | 8.3 ↓ | 2.3 | 17.9 | 0.2 | 3.8 ↓ | 4.1 ↓ | 3.7 ↓ | 5.4 ✓ | 0.3 | 28.2 | 5.8 | 0.6 | 0.9 | 55.8 | 4.2 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 3.0 | 0.0 | 0.1 | 0.1 | 0.4 | 38.8 | 0.8 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.5 | 0.4 | 0.1 | 74.2 ✓ | 0.768 | 0.172 ↓ | 0.014 ↓ | 0.168 ↑ | 0.414 | 0.2 | 0.1 | 0.8 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.4 | 2.4 | 1.1 | 0.1 | 0.5 | 0.3 | 2.6 | 0.2 | 2.5 | 0.3 | 50.2 | 429.4 | 5.8 | 2.6 | 0.9 | 0.6 | 51% (5% drawn) | 47.7% (5.7% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 44 | 15 | 2.5 | 8.0 | 8.0 | — | 4.19 | 4.14 | 10 | 2 | 12 | 14 | 16 | 45 | 43 | 26 | 31 | 24 | 5.6 | 0.37 | 32.9 | 14.8 | 5.0 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/152 | 2.6% | 7.8 (4) | 8.6 (148) | 0/4 | 45/148 |
| baseline | 20m | 10/32 | 31.3% | 13.1 (10) | 15.3 (22) | 0/10 | 8/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1847 | 2 | 113 | 103/500 (20.6%) | 69 | 2 | 11 | 11 | 14 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.0% | 28.098 | 5.414 | 0.434 | 0.106 | 0.920 | 0.248 | 0.318 | 0.710 | 0.092 | 0.262 | 0.304 | 0.424 | 0.306 | 0.536 | 0.546 | 0.392 | 41.3% | 26.3% | 32.4% |
| After | 500 | 51.0% | 28.222 | 5.442 | 0.500 | 0.132 | 0.856 | 0.226 | 0.320 | 0.700 | 0.098 | 0.290 | 0.374 | 0.410 | 0.348 | 0.572 | 0.626 | 0.360 | 42.9% | 26.1% | 31.0% |

**Changed since the previous run:** baseline: dummyBreaks 0.6 → 0.5 (-0.1*)

## Balanced, direct plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.4 ↓ | 8.2 ↓ | 2.1 | 15.3 | 0.1 | 2.7 ↓ | 4.2 ↓ | 4.7 ↓ | 4.9 ✓ | 0.3 | 25.5 | 5.9 | 0.6 | 0.8 | 50.8 | 4.2 | 1.9 | 0.5 | 0.2 | 0.0 | 0.0 | 2.7 | 0.1 | 0.3 | 0.2 | 0.5 | 51.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.4 | 1.0 | 0.4 | 0.1 | 75.2 ✓ | 1.174 | 0.258 ✓ | 0.042 ↓ | 0.298 ↑ | 0.576 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.2 | 421.6 | 1.4 | 0.4 | 0.2 | 0.1 | 50% (5% drawn) | 49.2% (5.3% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 48 | 15 | 1.9 | 7.8 | 7.8 | — | 4.20 | 4.03 | 13 | 8 | 4 | 15 | 15 | 44 | 55 | 24 | 21 | 30 | 5.2 | 0.73 | 32.5 | 10.5 | 3.3 |

_Tries 4.9 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/156 | 7.7% | 11.9 (12) | 9.1 (144) | 0/12 | 45/144 |
| baseline | 20m | 11/39 | 28.2% | 12.7 (11) | 12.3 (28) | 0/11 | 11/28 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1976 | 2 | 160 | 142/500 (28.4%) | 110 | 6 | 15 | 8 | 13 | 0 | 2 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 45.2% | 23.890 | 4.632 | 0.422 | 0.132 | 0.782 | 0.306 | 0.466 | 0.778 | 0.190 | 0.374 | 0.444 | 0.700 | 0.410 | 0.710 | 0.786 | 0.388 | 53.5% | 24.9% | 21.6% |
| After | 500 | 49.6% | 25.524 | 4.912 | 0.406 | 0.146 | 0.788 | 0.320 | 0.460 | 0.766 | 0.186 | 0.358 | 0.438 | 0.668 | 0.396 | 0.686 | 0.808 | 0.420 | 54.9% | 24.4% | 20.7% |

**Changed since the previous run:** baseline: tackles 43.9 → 43.4 (-0.5*); baseline: tries 4.6 → 4.9 (+0.3*); baseline: points 23.9 → 25.5 (+1.6*); baseline: goals 2.5 → 2.7 (+0.3*); baseline: binSwing 1.8 → 1.0 (-0.8*)

## Tight, direct plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.4 ↓ | 7.3 ↓ | 1.7 | 15.6 | 0.1 | 2.3 ↓ | 3.8 ↓ | 5.1 ↓ | 4.6 ✓ | 0.3 | 24.0 | 6.8 | 0.5 | 0.7 | 47.2 | 4.9 | 2.3 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 63.4 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.4 | 0.4 | 0.1 | 78.1 ✓ | 1.410 | 0.318 ↑ | 0.048 ↓ | 0.376 ↑ | 0.668 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.3 | 1.2 | 0.4 | 0.3 | 2.8 | 1.6 | 0.2 | 0.3 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 50.7 | 416.6 | 1.2 | 0.3 | 0.1 | 0.1 | 52% (5% drawn) | 50.1% (4.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 50 | 16 | 2.1 | 7.8 | 7.8 | — | 3.64 | 3.68 | 13 | 8 | 3 | 17 | 18 | 41 | 54 | 29 | 17 | 30 | 5.2 | 0.54 | 33.8 | 6.1 | 1.1 |

_Tries 4.6 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/139 | 3.6% | 14.0 (5) | 8.2 (134) | 1/5 | 35/134 |
| baseline | 20m | 17/58 | 29.3% | 11.1 (17) | 14.1 (41) | 0/17 | 18/41 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2005 | 2 | 155 | 134/500 (26.8%) | 97 | 2 | 14 | 19 | 10 | 0 | 2 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 42.4% | 23.528 | 4.528 | 0.340 | 0.102 | 0.728 | 0.282 | 0.546 | 0.776 | 0.270 | 0.502 | 0.292 | 1.124 | 0.558 | 0.510 | 1.120 | 0.372 | 54.1% | 28.4% | 17.4% |
| After | 500 | 51.6% | 24.018 | 4.630 | 0.332 | 0.082 | 0.684 | 0.310 | 0.538 | 0.762 | 0.274 | 0.434 | 0.346 | 1.072 | 0.482 | 0.572 | 1.198 | 0.328 | 54.0% | 29.4% | 16.6% |

**Changed since the previous run:** baseline: sidesWithTwoKicks 1.5 → 1.6 (+0.1*)

## Expansive, width plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.5 ↓ | 7.5 ↓ | 2.1 | 15.1 | 0.1 | 3.1 ↓ | 4.0 ↓ | 4.1 ↓ | 4.7 ✓ | 0.3 | 24.2 | 6.5 | 0.6 | 0.8 | 55.6 | 4.6 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.1 | 0.4 | 46.7 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 75.2 ✓ | 0.758 | 0.154 ↓ | 0.032 ↓ | 0.192 ↑ | 0.380 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.7 | 0.6 | 0.3 | 0.9 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.3 | 417.2 | 1.3 | 0.4 | 0.1 | 0.1 | 51% (5% drawn) | 50.5% (4.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 46 | 15 | 1.9 | 7.9 | 7.9 | — | 3.78 | 3.68 | 10 | 7 | 5 | 15 | 18 | 45 | 44 | 28 | 28 | 30 | 5.7 | 0.43 | 33.3 | 7.7 | 3.0 |

_Tries 4.7 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/148 | 6.8% | 11.4 (10) | 9.0 (138) | 0/10 | 50/138 |
| baseline | 20m | 8/43 | 18.6% | 10.2 (8) | 17.9 (35) | 0/8 | 14/35 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1905 | 2 | 140 | 123/500 (24.6%) | 92 | 3 | 9 | 11 | 13 | 0 | 1 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.0% | 24.140 | 4.690 | 0.364 | 0.112 | 0.758 | 0.282 | 0.338 | 0.740 | 0.160 | 0.260 | 0.504 | 0.608 | 0.308 | 0.800 | 0.650 | 0.364 | 44.7% | 28.1% | 27.2% |
| After | 500 | 50.8% | 24.192 | 4.702 | 0.408 | 0.124 | 0.790 | 0.280 | 0.338 | 0.776 | 0.128 | 0.284 | 0.530 | 0.566 | 0.332 | 0.872 | 0.594 | 0.338 | 44.4% | 27.6% | 28.0% |

**Changed since the previous run:** nothing beyond noise.

## Kick-chase, kicking plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 7.0 ↓ | 2.1 | 14.1 | 0.1 | 1.6 ↓ | 4.4 ↓ | 6.4 ↓ | 4.7 ✓ | 0.3 | 24.1 | 5.5 | 0.5 | 0.8 | 57.2 | 4.7 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.1 | 0.0 | 0.6 | 63.3 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.6 | 0.4 | 0.1 | 76.7 ✓ | 1.032 | 0.088 ↓ | 0.032 ↓ | 0.376 ↑ | 0.536 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.4 | 0.5 | 0.4 | 0.8 | 2.8 | 1.7 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.4 | 418.9 | 1.6 | 0.5 | 0.2 | 0.1 | 50% (5% drawn) | 49.9% (6.1% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 47 | 16 | 2.0 | 7.8 | 7.8 | — | 3.66 | 3.37 | 12 | 0 | 3 | 15 | 19 | 50 | 66 | 22 | 12 | 23 | 5.5 | 2.23 | 31.0 | 7.7 | 3.8 |

_Tries 4.7 and last tackles 4.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/160 | 9.4% | 9.9 (15) | 8.5 (145) | 1/15 | 41/145 |
| baseline | 20m | 12/22 | 54.5% | 15.9 (12) | 15.7 (10) | 2/12 | 7/10 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2201 | 2 | 202 | 167/500 (33.4%) | 127 | 3 | 24 | 18 | 13 | 0 | 1 | 16 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.4% | 23.954 | 4.742 | 0.372 | 0.090 | 0.790 | 0.526 | 0.444 | 0.652 | 0.050 | 0.368 | 1.636 | 0.616 | 0.424 | 0.386 | 0.574 | 0.438 | 61.7% | 24.5% | 13.8% |
| After | 500 | 50.2% | 24.146 | 4.716 | 0.376 | 0.082 | 0.816 | 0.404 | 0.544 | 0.724 | 0.044 | 0.352 | 0.776 | 0.604 | 0.420 | 0.908 | 0.526 | 0.402 | 65.8% | 22.4% | 11.7% |

**Changed since the previous run:** baseline: kicks 6.8 → 6.4 (-0.5*); baseline: deadBalls 0.5 → 0.6 (+0.1*); baseline: completion 78.2 → 76.7 (-1.4*); baseline: grubbers 0.9 → 1.0 (+0.1*); baseline: stands 0.5 → 0.4 (-0.1*); baseline: lastCross 0.4 → 0.9 (+0.5*); baseline: crossFieldDuels 1.6 → 0.8 (-0.9*); baseline: sidesWithTwoKicks 1.8 → 1.7 (-0.1*)

## All-out, razzle plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 7.9 ↓ | 2.2 | 16.7 | 0.0 | 4.0 ↓ | 4.2 ↓ | 3.7 ↓ | 5.0 ✓ | 0.3 | 25.5 | 6.2 | 0.5 | 0.8 | 55.2 | 4.3 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 38.3 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.7 | 0.4 | 1.4 | 0.4 | 0.1 | 72.6 ✓ | 0.696 | 0.138 ↓ | 0.024 ↓ | 0.146 ✓ | 0.388 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 51.0 | 423.3 | 1.5 | 0.5 | 0.2 | 0.1 | 51% (5% drawn) | 50.4% (5.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 46 | 14 | 2.1 | 8.2 | 8.2 | — | 4.09 | 3.85 | 10 | 5 | 14 | 13 | 17 | 41 | 43 | 25 | 32 | 23 | 5.6 | 0.37 | 32.6 | 12.8 | 5.2 |

_Tries 5.0 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 1/137 | 0.7% | 9.3 (1) | 9.3 (136) | 0/1 | 36/136 |
| baseline | 20m | 9/33 | 27.3% | 13.9 (9) | 13.2 (24) | 1/9 | 8/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1876 | 2 | 125 | 110/500 (22.0%) | 73 | 4 | 10 | 11 | 21 | 0 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.8% | 26.094 | 5.028 | 0.502 | 0.140 | 0.816 | 0.262 | 0.336 | 0.706 | 0.130 | 0.232 | 0.324 | 0.496 | 0.282 | 0.614 | 0.584 | 0.428 | 44.2% | 25.2% | 30.6% |
| After | 500 | 51.2% | 25.526 | 4.966 | 0.506 | 0.140 | 0.830 | 0.250 | 0.286 | 0.686 | 0.110 | 0.252 | 0.348 | 0.412 | 0.302 | 0.594 | 0.558 | 0.434 | 42.7% | 25.1% | 32.2% |

**Changed since the previous run:** baseline: dummyPasses 4.7 → 4.3 (-0.4*); baseline: deadBalls 0.4 → 0.4 (-0.1*); baseline: grubberDropouts 0.2 → 0.1 (-0.1*)

## Block play alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 7.2 ↓ | 1.8 | 15.8 | 0.1 | 2.1 ↓ | 3.7 ↓ | 5.0 ↓ | 4.6 ✓ | 0.3 | 23.8 | 6.7 | 0.6 | 0.7 | 51.2 | 5.2 | 2.4 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 61.7 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 78.5 ✓ | 1.346 | 0.302 ↑ | 0.044 ↓ | 0.342 ↑ | 0.658 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.8 | 1.0 | 0.5 | 0.6 | 0.4 | 1.1 | 0.4 | 0.3 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 50.0 | 415.1 | 1.2 | 0.3 | 0.1 | 0.1 | 50% (5% drawn) | 48.4% (5.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 48 | 13 | 2.0 | 8.2 | 8.2 | — | 3.51 | 3.68 | 14 | 1 | 4 | 16 | 20 | 46 | 53 | 30 | 17 | 28 | 5.3 | 0.52 | 33.6 | 8.4 | 2.2 |

_Tries 4.6 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/152 | 5.3% | 12.6 (8) | 8.6 (144) | 1/8 | 36/144 |
| baseline | 20m | 17/48 | 35.4% | 11.2 (17) | 14.9 (31) | 1/17 | 15/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1963 | 2 | 141 | 127/500 (25.4%) | 90 | 1 | 16 | 19 | 8 | 0 | 1 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.4% | 23.664 | 4.548 | 0.394 | 0.106 | 0.736 | 0.296 | 0.550 | 0.772 | 0.304 | 0.416 | 0.416 | 1.146 | 0.472 | 0.648 | 1.200 | 0.340 | 55.1% | 27.9% | 17.0% |
| After | 500 | 49.8% | 23.838 | 4.574 | 0.342 | 0.098 | 0.732 | 0.282 | 0.504 | 0.750 | 0.234 | 0.436 | 0.332 | 0.996 | 0.496 | 0.568 | 1.148 | 0.392 | 52.8% | 30.3% | 16.9% |

**Changed since the previous run:** baseline: kicks 5.3 → 5.0 (-0.3*); baseline: runDowns 0.4 → 0.6 (+0.1*); baseline: dummyTries 0.3 → 0.2 (-0.1*); baseline: touchFinds 0.5 → 0.3 (-0.1*); baseline: fortyTwenties 0.3 → 0.2 (-0.1*); baseline: bombLeft 0.1 → 0.1 (+0.0*); baseline: multiKickerSides 0.9 → 0.8 (-0.1*); baseline: lastLong 1.1 → 1.0 (-0.1*); baseline: crossFieldDuels 0.4 → 0.3 (-0.1*); baseline: sidesWithTwoKicks 1.6 → 1.5 (-0.1*)

## Inside ball alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 7.2 ↓ | 1.9 | 15.3 | 0.1 | 2.1 ↓ | 3.8 ↓ | 5.3 ↓ | 4.7 ✓ | 0.3 | 24.4 | 6.6 | 0.5 | 0.7 | 50.4 | 5.4 | 2.5 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.4 | 0.3 | 0.6 | 63.7 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 78.1 ✓ | 1.466 | 0.372 ↑ | 0.048 ↓ | 0.386 ↑ | 0.660 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.1 | 0.5 | 0.6 | 0.4 | 1.3 | 0.5 | 0.4 | 3.0 | 1.6 | 0.2 | 0.3 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 50.3 | 417.9 | 1.2 | 0.3 | 0.1 | 0.1 | 44% (6% drawn) | 47.1% (5.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 49 | 17 | 2.1 | 7.9 | 7.9 | — | 3.62 | 3.62 | 14 | 7 | 3 | 15 | 19 | 41 | 57 | 28 | 16 | 26 | 5.4 | 0.48 | 33.4 | 6.4 | 1.8 |

_Tries 4.7 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/137 | 7.3% | 9.8 (10) | 8.5 (127) | 0/10 | 32/127 |
| baseline | 20m | 9/36 | 25.0% | 11.2 (9) | 15.4 (27) | 0/9 | 13/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2012 | 2 | 126 | 108/500 (21.6%) | 80 | 2 | 10 | 13 | 17 | 0 | 1 | 3 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.6% | 23.564 | 4.512 | 0.386 | 0.114 | 0.686 | 0.304 | 0.540 | 0.784 | 0.256 | 0.476 | 0.372 | 1.094 | 0.536 | 0.642 | 1.188 | 0.382 | 55.4% | 28.2% | 16.3% |
| After | 500 | 44.0% | 24.436 | 4.678 | 0.342 | 0.092 | 0.730 | 0.252 | 0.534 | 0.764 | 0.278 | 0.490 | 0.370 | 1.064 | 0.544 | 0.594 | 1.290 | 0.396 | 56.8% | 27.6% | 15.6% |

**Changed since the previous run:** baseline: grubberTries 0.3 → 0.4 (+0.1*)

## Short-side raid alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 8.4 ↓ | 2.2 | 16.1 | 0.1 | 3.5 ↓ | 4.2 ↓ | 3.9 ↓ | 5.1 ✓ | 0.3 | 26.6 | 6.0 | 0.6 | 0.8 | 56.4 | 4.7 | 2.2 | 0.6 | 0.3 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 40.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.3 ✓ | 0.712 | 0.168 ↓ | 0.020 ↓ | 0.182 ↑ | 0.342 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.4 | 2.4 | 1.2 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.7 | 426.3 | 1.6 | 0.5 | 0.2 | 0.1 | 52% (5% drawn) | 51.8% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.68 | 47 | 16 | 2.5 | 8.0 | 8.0 | — | 4.36 | 4.05 | 10 | 5 | 12 | 14 | 16 | 43 | 44 | 25 | 31 | 22 | 5.5 | 0.36 | 32.7 | 10.9 | 5.9 |

_Tries 5.1 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/162 | 5.6% | 10.9 (9) | 9.6 (153) | 1/9 | 45/153 |
| baseline | 20m | 11/32 | 34.4% | 17.8 (11) | 12.7 (21) | 2/11 | 9/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1909 | 2 | 135 | 119/500 (23.8%) | 77 | 0 | 19 | 11 | 20 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.8% | 26.556 | 5.082 | 0.458 | 0.130 | 0.820 | 0.260 | 0.322 | 0.690 | 0.132 | 0.258 | 0.348 | 0.482 | 0.308 | 0.616 | 0.572 | 0.386 | 43.5% | 25.5% | 31.1% |
| After | 500 | 52.0% | 26.588 | 5.132 | 0.390 | 0.110 | 0.842 | 0.270 | 0.288 | 0.666 | 0.132 | 0.280 | 0.356 | 0.466 | 0.328 | 0.604 | 0.584 | 0.416 | 44.0% | 24.7% | 31.3% |

**Changed since the previous run:** nothing beyond noise.

## Cut-out to the winger alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.8 ↓ | 7.4 ↓ | 2.3 | 15.0 | 0.1 | 3.0 ↓ | 3.9 ↓ | 4.2 ↓ | 4.6 ✓ | 0.2 | 23.4 | 6.6 | 0.6 | 0.8 | 54.2 | 4.8 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.5 | 49.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.2 | 0.4 | 0.1 | 74.6 ✓ | 0.902 | 0.190 ↓ | 0.036 ↓ | 0.230 ↑ | 0.446 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 51.1 | 416.9 | 1.4 | 0.4 | 0.2 | 0.1 | 52% (7% drawn) | 50.8% (5.4% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 52 | 18 | 2.0 | 8.2 | 8.2 | — | 3.80 | 3.56 | 11 | 6 | 6 | 16 | 16 | 45 | 46 | 28 | 26 | 26 | 5.7 | 0.45 | 33.5 | 7.7 | 4.4 |

_Tries 4.6 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/135 | 8.9% | 14.6 (12) | 9.1 (123) | 3/12 | 33/123 |
| baseline | 20m | 19/62 | 30.6% | 12.4 (19) | 16.1 (43) | 0/19 | 19/43 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1861 | 2 | 133 | 121/500 (24.2%) | 79 | 4 | 12 | 19 | 6 | 0 | 0 | 13 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.0% | 23.680 | 4.642 | 0.440 | 0.118 | 0.766 | 0.248 | 0.428 | 0.730 | 0.132 | 0.320 | 0.506 | 0.598 | 0.376 | 0.908 | 0.742 | 0.266 | 46.8% | 26.4% | 26.8% |
| After | 500 | 52.0% | 23.410 | 4.570 | 0.474 | 0.144 | 0.760 | 0.266 | 0.420 | 0.730 | 0.142 | 0.346 | 0.506 | 0.600 | 0.406 | 0.888 | 0.714 | 0.258 | 45.9% | 27.8% | 26.3% |

**Changed since the previous run:** nothing beyond noise.

## Second-man play alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.3 ↓ | 7.5 ↓ | 2.2 | 15.3 | 0.1 | 3.2 ↓ | 3.9 ↓ | 4.1 ↓ | 4.5 ✓ | 0.3 | 23.4 | 6.5 | 0.5 | 0.7 | 53.0 | 4.9 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.5 | 48.3 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.4 | 0.4 | 0.1 | 75.8 ✓ | 0.780 | 0.154 ↓ | 0.018 ↓ | 0.216 ↑ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.3 | 0.9 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.0 | 414.0 | 1.3 | 0.4 | 0.1 | 0.1 | 52% (4% drawn) | 51.7% (4.6% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 48 | 14 | 1.9 | 8.1 | 8.1 | — | 3.89 | 3.58 | 11 | 4 | 6 | 15 | 17 | 47 | 45 | 29 | 27 | 25 | 5.8 | 0.40 | 33.1 | 9.8 | 2.9 |

_Tries 4.5 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/159 | 8.8% | 11.2 (14) | 9.3 (145) | 0/14 | 45/145 |
| baseline | 20m | 16/38 | 42.1% | 11.4 (16) | 16.1 (22) | 1/16 | 11/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1912 | 2 | 153 | 130/500 (26.0%) | 106 | 2 | 16 | 9 | 13 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.2% | 23.208 | 4.500 | 0.390 | 0.114 | 0.710 | 0.314 | 0.386 | 0.780 | 0.136 | 0.286 | 0.508 | 0.592 | 0.334 | 0.874 | 0.692 | 0.370 | 45.0% | 28.6% | 26.4% |
| After | 500 | 52.2% | 23.358 | 4.520 | 0.412 | 0.126 | 0.730 | 0.306 | 0.366 | 0.786 | 0.142 | 0.304 | 0.492 | 0.614 | 0.348 | 0.876 | 0.628 | 0.350 | 44.8% | 28.7% | 26.5% |

**Changed since the previous run:** nothing beyond noise.

## Block shift alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.4 ↓ | 7.6 ↓ | 2.4 | 14.8 | 0.1 | 2.9 ↓ | 3.8 ↓ | 4.4 ↓ | 4.6 ✓ | 0.3 | 23.6 | 6.7 | 0.4 | 0.7 | 52.6 | 5.1 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.2 | 0.5 | 52.7 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 76.3 ✓ | 0.830 | 0.198 ↓ | 0.026 ↓ | 0.228 ↑ | 0.378 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.7 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.4 | 416.4 | 1.4 | 0.4 | 0.2 | 0.1 | 46% (5% drawn) | 46.2% (5.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 50 | 14 | 1.9 | 7.9 | 7.9 | — | 3.95 | 3.66 | 12 | 3 | 5 | 15 | 18 | 47 | 48 | 27 | 26 | 22 | 5.9 | 0.41 | 33.3 | 8.1 | 3.5 |

_Tries 4.6 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/172 | 8.1% | 11.1 (14) | 8.7 (158) | 1/14 | 44/158 |
| baseline | 20m | 13/38 | 34.2% | 12.5 (13) | 15.9 (25) | 1/13 | 11/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1900 | 2 | 150 | 135/500 (27.0%) | 91 | 4 | 13 | 17 | 14 | 0 | 2 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.6% | 23.710 | 4.608 | 0.426 | 0.124 | 0.736 | 0.328 | 0.392 | 0.822 | 0.172 | 0.318 | 0.502 | 0.704 | 0.370 | 0.902 | 0.670 | 0.318 | 46.9% | 26.9% | 26.2% |
| After | 500 | 46.0% | 23.552 | 4.566 | 0.436 | 0.124 | 0.740 | 0.300 | 0.422 | 0.824 | 0.166 | 0.308 | 0.504 | 0.708 | 0.354 | 0.928 | 0.686 | 0.334 | 47.6% | 26.6% | 25.9% |

**Changed since the previous run:** nothing beyond noise.

## Kick-pass to the corner alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 7.0 ↓ | 2.1 | 14.2 | 0.1 | 1.6 ↓ | 4.1 ↓ | 6.0 ↓ | 4.6 ✓ | 0.3 | 23.8 | 5.4 | 0.4 | 0.8 | 55.0 | 4.7 | 2.0 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.0 | 0.1 | 0.1 | 0.7 | 68.6 | 0.9 | 0.0 | 0.4 | 0.0 | 0.3 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 76.8 ✓ | 1.250 | 0.124 ↓ | 0.036 ↓ | 0.408 ↑ | 0.682 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 0.8 | 0.6 | 1.3 | 0.3 | 0.7 | 0.6 | 1.0 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.1 | 418.7 | 1.6 | 0.5 | 0.2 | 0.1 | 46% (6% drawn) | 48.6% (4.8% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 48 | 13 | 2.0 | 7.9 | 7.9 | — | 3.71 | 3.25 | 15 | 0 | 3 | 15 | 20 | 48 | 69 | 20 | 11 | 23 | 5.5 | 1.08 | 31.4 | 5.7 | 2.2 |

_Tries 4.6 and last tackles 5.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/156 | 9.6% | 10.0 (15) | 8.9 (141) | 0/15 | 48/141 |
| baseline | 20m | 11/30 | 36.7% | 14.1 (11) | 16.0 (19) | 1/11 | 13/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2167 | 2 | 207 | 174/500 (34.8%) | 127 | 2 | 20 | 28 | 14 | 0 | 3 | 13 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 53.0% | 25.060 | 4.944 | 0.358 | 0.100 | 0.794 | 0.510 | 0.518 | 0.678 | 0.050 | 0.508 | 1.816 | 0.872 | 0.592 | 0.692 | 0.720 | 0.214 | 67.5% | 20.8% | 11.7% |
| After | 500 | 46.4% | 23.802 | 4.640 | 0.352 | 0.082 | 0.810 | 0.414 | 0.606 | 0.730 | 0.054 | 0.560 | 1.042 | 0.778 | 0.624 | 1.276 | 0.692 | 0.260 | 68.9% | 20.4% | 10.7% |

**Changed since the previous run:** baseline: kicks 6.4 → 6.0 (-0.4*); baseline: tries 4.9 → 4.6 (-0.3*); baseline: points 25.1 → 23.8 (-1.3*); baseline: deadBalls 0.6 → 0.7 (+0.1*); baseline: grubbers 1.1 → 1.3 (+0.1*); baseline: stands 0.5 → 0.4 (-0.1*); baseline: lastCross 0.7 → 1.3 (+0.6*); baseline: crossFieldDuels 1.8 → 1.0 (-0.8*); baseline: elapsedSeconds 422.8 → 418.7 (-4.1*)

## Chip and chase alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.2 ↓ | 7.0 ↓ | 2.0 | 14.0 | 0.1 | 1.5 ↓ | 4.2 ↓ | 6.3 ↓ | 4.5 ✓ | 0.3 | 23.3 | 5.7 | 0.4 | 0.8 | 54.0 | 4.7 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.1 | 0.1 | 0.8 | 69.3 | 0.8 | 0.0 | 0.6 | 0.0 | 0.2 | 0.7 | 0.6 | 1.8 | 0.3 | 0.1 | 76.9 ✓ | 1.320 | 0.114 ↓ | 0.024 ↓ | 0.548 ↑ | 0.634 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.7 | 0.4 | 0.5 | 0.4 | 0.8 | 0.4 | 0.3 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.5 | 0.4 | 50.3 | 415.2 | 1.6 | 0.5 | 0.2 | 0.1 | 47% (7% drawn) | 45.8% (7.1% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 47 | 14 | 1.9 | 7.8 | 7.8 | — | 3.58 | 3.39 | 11 | 0 | 3 | 16 | 19 | 52 | 62 | 24 | 14 | 23 | 5.5 | 2.26 | 31.7 | 7.3 | 3.8 |

_Tries 4.5 and last tackles 4.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/137 | 7.3% | 10.4 (10) | 8.7 (127) | 1/10 | 38/127 |
| baseline | 20m | 12/21 | 57.1% | 16.4 (12) | 18.7 (9) | 2/12 | 6/9 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1979 | 2 | 154 | 131/500 (26.2%) | 91 | 1 | 20 | 18 | 11 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.0% | 22.722 | 4.400 | 0.346 | 0.066 | 0.760 | 0.296 | 0.760 | 0.698 | 0.052 | 0.390 | 0.308 | 0.652 | 0.450 | 0.454 | 0.808 | 0.432 | 61.9% | 24.2% | 13.9% |
| After | 500 | 47.4% | 23.278 | 4.510 | 0.382 | 0.078 | 0.768 | 0.308 | 0.762 | 0.678 | 0.050 | 0.388 | 0.310 | 0.656 | 0.444 | 0.450 | 0.792 | 0.436 | 62.3% | 23.7% | 14.0% |

**Changed since the previous run:** nothing beyond noise.

## The Rambo alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 8.3 ↓ | 2.3 | 16.4 | 0.0 | 3.6 ↓ | 4.1 ↓ | 3.9 ↓ | 5.1 ✓ | 0.3 | 26.4 | 6.1 | 0.6 | 0.8 | 54.4 | 4.8 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 40.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.9 ✓ | 0.722 | 0.148 ↓ | 0.036 ↓ | 0.146 ✓ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.4 | 2.5 | 1.2 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.6 | 0.3 | 49.7 | 425.1 | 1.6 | 0.5 | 0.2 | 0.1 | 47% (6% drawn) | 47.9% (5.6% drawn) | 0.66 | 97%/97% |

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
| baseline | 1912 | 2 | 127 | 115/500 (23.0%) | 80 | 3 | 11 | 14 | 12 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.2% | 26.498 | 5.132 | 0.478 | 0.136 | 0.800 | 0.260 | 0.312 | 0.702 | 0.132 | 0.240 | 0.382 | 0.506 | 0.278 | 0.660 | 0.578 | 0.408 | 44.2% | 24.4% | 31.4% |
| After | 500 | 46.8% | 26.382 | 5.108 | 0.494 | 0.142 | 0.786 | 0.254 | 0.298 | 0.704 | 0.146 | 0.228 | 0.372 | 0.528 | 0.264 | 0.646 | 0.560 | 0.410 | 44.2% | 24.4% | 31.4% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 7.8 ↓ | 2.3 | 16.3 | 0.0 | 3.8 ↓ | 4.1 ↓ | 3.7 ↓ | 5.0 ✓ | 0.3 | 25.5 | 6.2 | 0.5 | 0.8 | 56.4 | 4.3 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 38.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.4 | 1.0 | 0.4 | 0.1 | 73.1 ✓ | 0.694 | 0.134 ↓ | 0.024 ↓ | 0.148 ✓ | 0.388 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.5 | 0.2 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 50.2 | 422.7 | 1.5 | 0.5 | 0.2 | 0.1 | 48% (5% drawn) | 49.0% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 44 | 15 | 2.2 | 8.0 | 8.0 | — | 4.06 | 3.74 | 10 | 3 | 14 | 13 | 17 | 44 | 42 | 25 | 32 | 24 | 5.6 | 0.38 | 32.6 | 12.5 | 6.0 |

_Tries 5.0 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/142 | 4.2% | 9.4 (6) | 9.7 (136) | 0/6 | 43/136 |
| baseline | 20m | 9/32 | 28.1% | 13.3 (9) | 16.1 (23) | 1/9 | 8/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1878 | 2 | 132 | 115/500 (23.0%) | 77 | 5 | 10 | 19 | 13 | 0 | 1 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.8% | 26.210 | 5.044 | 0.472 | 0.138 | 0.820 | 0.256 | 0.334 | 0.702 | 0.136 | 0.250 | 0.336 | 0.474 | 0.304 | 0.614 | 0.600 | 0.422 | 44.0% | 25.0% | 31.0% |
| After | 500 | 47.8% | 25.548 | 4.964 | 0.466 | 0.132 | 0.828 | 0.264 | 0.292 | 0.672 | 0.118 | 0.248 | 0.338 | 0.428 | 0.296 | 0.582 | 0.534 | 0.436 | 42.3% | 25.5% | 32.2% |

**Changed since the previous run:** baseline: dummyPasses 4.8 → 4.3 (-0.5*); baseline: dummyBites 2.1 → 1.9 (-0.2*); baseline: grubberDropouts 0.2 → 0.1 (-0.1*)

## Balanced, direct plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 7.9 ↓ | 2.0 | 14.2 | 0.0 | 2.7 ↓ | 4.1 ↓ | 4.9 ↓ | 4.7 ✓ | 0.3 | 24.5 | 6.2 | 0.5 | 0.7 | 50.8 | 4.2 | 1.8 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.3 | 0.2 | 0.6 | 54.4 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.2 | 0.4 | 0.1 | 75.3 ✓ | 1.170 | 0.248 ✓ | 0.060 ✓ | 0.300 ↑ | 0.562 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.7 | 1.5 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 50.6 | 419.2 | 52% (5% drawn) | 50.3% (5.6% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 51 | 18 | 2.2 | 8.1 | 8.1 | — | 3.97 | 3.89 | 13 | 10 | 4 | 16 | 16 | 42 | 55 | 25 | 20 | 30 | 5.2 | 0.79 | 32.2 | 5.8 | 1.5 |

_Tries 4.7 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 18/155 | 11.6% | 11.7 (18) | 8.0 (137) | 1/18 | 33/137 |
| baseline | 20m | 21/53 | 39.6% | 11.4 (21) | 14.2 (32) | 0/21 | 12/32 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2033 | 2 | 176 | 151/500 (30.2%) | 121 | 5 | 13 | 13 | 15 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.4% | 22.392 | 4.350 | 0.430 | 0.132 | 0.760 | 0.346 | 0.496 | 0.766 | 0.224 | 0.364 | 0.448 | 0.846 | 0.420 | 0.728 | 0.798 | 0.384 | 55.2% | 23.5% | 21.4% |
| After | 500 | 51.6% | 24.484 | 4.682 | 0.376 | 0.082 | 0.736 | 0.352 | 0.486 | 0.818 | 0.202 | 0.362 | 0.436 | 0.746 | 0.408 | 0.700 | 0.754 | 0.430 | 55.0% | 24.6% | 20.3% |

**Changed since the previous run:** baseline: cleanBreaks 2.2 → 2.0 (-0.2*); baseline: tries 4.3 → 4.7 (+0.3*); baseline: bonusTries 0.2 → 0.3 (+0.1*); baseline: points 22.4 → 24.5 (+2.1*); baseline: goals 2.3 → 2.6 (+0.4*); baseline: completion 74.0 → 75.3 (+1.3*); baseline: ankleTaps 0.1 → 0.1 (-0.1*); baseline: elapsedSeconds 414.8 → 419.2 (+4.4*)

## Tight, direct plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 7.0 ↓ | 1.7 | 14.9 | 0.0 | 2.2 ↓ | 3.6 ↓ | 5.0 ↓ | 4.5 ✓ | 0.3 | 23.5 | 7.0 | 0.5 | 0.7 | 51.6 | 5.1 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 62.5 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.9 | 0.6 | 1.4 | 0.3 | 0.1 | 78.0 ✓ | 1.360 | 0.298 ✓ | 0.032 ↓ | 0.382 ↑ | 0.648 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 1.1 | 0.5 | 0.5 | 0.4 | 1.1 | 0.5 | 0.3 | 2.8 | 1.5 | 0.2 | 0.3 | 0.1 | 2.5 | 0.1 | 2.3 | 0.3 | 50.2 | 415.4 | 49% (6% drawn) | 47.8% (5.6% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 51 | 13 | 2.1 | 7.8 | 7.8 | — | 3.51 | 3.48 | 12 | 8 | 3 | 15 | 18 | 44 | 54 | 29 | 17 | 29 | 5.3 | 0.54 | 33.6 | 6.9 | 1.2 |

_Tries 4.5 and last tackles 6.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/166 | 9.6% | 10.2 (16) | 8.5 (150) | 0/16 | 40/150 |
| baseline | 20m | 21/45 | 46.7% | 12.5 (21) | 13.6 (24) | 1/21 | 12/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1941 | 2 | 132 | 112/500 (22.4%) | 88 | 2 | 9 | 19 | 8 | 0 | 1 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.8% | 21.838 | 4.184 | 0.354 | 0.090 | 0.704 | 0.284 | 0.550 | 0.802 | 0.318 | 0.464 | 0.288 | 1.146 | 0.516 | 0.534 | 1.156 | 0.354 | 53.9% | 28.5% | 17.7% |
| After | 500 | 48.8% | 23.508 | 4.514 | 0.310 | 0.086 | 0.712 | 0.264 | 0.560 | 0.852 | 0.318 | 0.452 | 0.308 | 1.052 | 0.500 | 0.526 | 1.132 | 0.364 | 53.8% | 28.8% | 17.4% |

**Changed since the previous run:** baseline: tries 4.2 → 4.5 (+0.3*); baseline: points 21.8 → 23.5 (+1.7*); baseline: completion 76.8 → 78.0 (+1.2*); baseline: bothSidesShared 0.2 → 0.2 (-0.0*); baseline: elapsedSeconds 410.0 → 415.4 (+5.4*)

## Expansive, width plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.7 ↓ | 6.8 ↓ | 2.1 | 13.1 | 0.0 | 3.1 ↓ | 4.0 ↓ | 4.1 ↓ | 4.2 ✓ | 0.2 | 21.5 | 7.0 | 0.6 | 0.7 | 50.0 | 4.8 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.2 | 0.1 | 0.2 | 0.2 | 0.5 | 49.3 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.2 | 0.4 | 0.1 | 74.8 ✓ | 0.796 | 0.166 ↓ | 0.030 ↓ | 0.244 ↑ | 0.356 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.7 | 0.4 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.4 | 409.8 | 52% (7% drawn) | 50.4% (6.4% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 51 | 15 | 1.7 | 8.1 | 8.1 | — | 3.49 | 3.30 | 11 | 7 | 5 | 14 | 17 | 45 | 44 | 29 | 27 | 30 | 5.6 | 0.48 | 33.4 | 8.0 | 2.3 |

_Tries 4.2 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 21/159 | 13.2% | 9.6 (21) | 8.2 (138) | 0/21 | 27/138 |
| baseline | 20m | 24/56 | 42.9% | 12.7 (24) | 18.0 (32) | 1/24 | 19/32 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1919 | 2 | 151 | 134/500 (26.8%) | 85 | 5 | 19 | 9 | 22 | 0 | 1 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.2% | 22.090 | 4.286 | 0.424 | 0.092 | 0.734 | 0.302 | 0.398 | 0.794 | 0.150 | 0.312 | 0.478 | 0.638 | 0.364 | 0.832 | 0.606 | 0.314 | 44.4% | 28.8% | 26.8% |
| After | 500 | 51.6% | 21.540 | 4.192 | 0.396 | 0.082 | 0.722 | 0.302 | 0.412 | 0.774 | 0.156 | 0.320 | 0.454 | 0.666 | 0.364 | 0.814 | 0.580 | 0.308 | 43.7% | 29.3% | 27.0% |

**Changed since the previous run:** baseline: completion 73.5 → 74.8 (+1.3*)

## Kick-chase, kicking plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 6.8 ↓ | 2.1 | 12.9 | 0.0 | 1.4 ↓ | 4.1 ↓ | 6.6 ↓ | 4.4 ✓ | 0.2 | 22.8 | 5.9 | 0.4 | 0.7 | 50.6 | 4.6 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.0 | 0.0 | 0.7 | 67.4 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.5 | 0.3 | 0.1 | 77.9 ✓ | 1.058 | 0.058 ↓ | 0.026 ↓ | 0.408 ↑ | 0.566 | 0.5 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 1.0 | 0.4 | 0.6 | 0.4 | 0.9 | 2.8 | 1.8 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.4 | 50.6 | 414.3 | 48% (8% drawn) | 50.2% (7.1% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 48 | 18 | 1.9 | 8.1 | 8.1 | — | 3.63 | 3.16 | 11 | 0 | 3 | 14 | 21 | 50 | 69 | 21 | 11 | 23 | 5.5 | 2.32 | 31.0 | 9.8 | 1.2 |

_Tries 4.4 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/169 | 9.5% | 11.0 (16) | 8.5 (153) | 1/16 | 42/153 |
| baseline | 20m | 7/27 | 25.9% | 11.9 (7) | 14.0 (20) | 1/7 | 8/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2234 | 2 | 229 | 192/500 (38.4%) | 127 | 3 | 25 | 39 | 22 | 0 | 0 | 13 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 54.0% | 22.880 | 4.436 | 0.352 | 0.104 | 0.844 | 0.554 | 0.528 | 0.702 | 0.016 | 0.408 | 1.666 | 0.600 | 0.444 | 0.392 | 0.566 | 0.418 | 60.9% | 24.0% | 15.1% |
| After | 500 | 48.2% | 22.836 | 4.410 | 0.356 | 0.120 | 0.746 | 0.458 | 0.604 | 0.794 | 0.024 | 0.400 | 0.884 | 0.628 | 0.446 | 1.024 | 0.568 | 0.424 | 68.6% | 20.5% | 10.8% |

**Changed since the previous run:** baseline: errors 4.3 → 4.1 (-0.3*); baseline: kicks 6.9 → 6.6 (-0.3*); baseline: grubbers 0.9 → 1.1 (+0.2*); baseline: stands 0.6 → 0.5 (-0.1*); baseline: lastCross 0.4 → 1.0 (+0.6*); baseline: crossFieldDuels 1.7 → 0.9 (-0.8*)

## All-out, razzle plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 7.6 ↓ | 2.1 | 15.8 | 0.0 | 3.7 ↓ | 4.1 ↓ | 3.7 ↓ | 5.0 ✓ | 0.3 | 26.0 | 6.4 | 0.5 | 0.8 | 52.8 | 4.3 | 1.8 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.0 | 0.2 | 0.1 | 0.4 | 40.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.4 | 1.3 | 0.4 | 0.1 | 73.2 ✓ | 0.734 | 0.150 ↓ | 0.032 ↓ | 0.160 ↑ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.1 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.5 | 0.3 | 0.3 | 2.3 | 1.2 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 49.9 | 423.5 | 48% (6% drawn) | 48.0% (6.1% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 46 | 13 | 2.1 | 8.1 | 8.1 | — | 3.85 | 3.71 | 10 | 5 | 15 | 12 | 17 | 42 | 43 | 26 | 31 | 24 | 5.7 | 0.42 | 32.6 | 13.9 | 5.5 |

_Tries 5.0 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/147 | 8.2% | 11.6 (12) | 9.8 (135) | 2/12 | 40/135 |
| baseline | 20m | 8/32 | 25.0% | 10.1 (8) | 18.9 (24) | 0/8 | 12/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1882 | 2 | 133 | 121/500 (24.2%) | 78 | 1 | 11 | 17 | 16 | 0 | 0 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.0% | 25.086 | 4.866 | 0.478 | 0.142 | 0.900 | 0.296 | 0.306 | 0.750 | 0.110 | 0.270 | 0.340 | 0.464 | 0.322 | 0.598 | 0.600 | 0.444 | 44.0% | 24.3% | 31.7% |
| After | 500 | 47.6% | 25.994 | 5.042 | 0.460 | 0.128 | 0.804 | 0.266 | 0.298 | 0.748 | 0.142 | 0.286 | 0.308 | 0.470 | 0.344 | 0.552 | 0.546 | 0.366 | 43.0% | 25.8% | 31.3% |

**Changed since the previous run:** baseline: heldUpMatches 59.6 → 52.8 (-6.8*); baseline: injuries 0.1 → 0.1 (+0.0*); baseline: fiveEighthKicks 1.3 → 1.1 (-0.2*); baseline: fullbackKicks 0.1 → 0.1 (-0.1*); baseline: multiKickerSides 0.7 → 0.6 (-0.1*); baseline: bothSidesShared 0.1 → 0.1 (-0.0*)

## Block play alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 7.0 ↓ | 1.8 | 14.6 | 0.0 | 2.2 ↓ | 3.8 ↓ | 5.1 ↓ | 4.5 ✓ | 0.3 | 23.4 | 7.0 | 0.5 | 0.8 | 54.4 | 5.4 | 2.3 | 0.5 | 0.3 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.7 | 63.5 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.1 | 0.4 | 0.1 | 77.3 ✓ | 1.436 | 0.332 ↑ | 0.038 ↓ | 0.386 ↑ | 0.680 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.2 | 0.8 | 1.1 | 0.5 | 0.5 | 0.4 | 1.2 | 0.4 | 0.3 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 50.5 | 415.7 | 49% (6% drawn) | 48.5% (5.9% drawn) | 0.66 | 97%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 54 | 17 | 2.3 | 7.7 | 7.7 | — | 3.50 | 3.51 | 13 | 0 | 4 | 15 | 20 | 47 | 54 | 29 | 17 | 28 | 5.4 | 0.50 | 33.6 | 6.4 | 2.2 |

_Tries 4.5 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 24/157 | 15.3% | 10.9 (24) | 7.7 (133) | 1/24 | 23/133 |
| baseline | 20m | 14/50 | 28.0% | 15.2 (14) | 12.2 (36) | 2/14 | 12/36 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1997 | 2 | 155 | 139/500 (27.8%) | 88 | 3 | 12 | 30 | 14 | 0 | 2 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 45.8% | 22.222 | 4.274 | 0.346 | 0.100 | 0.674 | 0.294 | 0.528 | 0.756 | 0.320 | 0.440 | 0.302 | 1.224 | 0.492 | 0.524 | 1.196 | 0.350 | 54.8% | 28.3% | 16.9% |
| After | 500 | 49.4% | 23.412 | 4.490 | 0.348 | 0.098 | 0.766 | 0.310 | 0.570 | 0.808 | 0.292 | 0.418 | 0.330 | 1.082 | 0.474 | 0.548 | 1.214 | 0.360 | 54.3% | 29.2% | 16.5% |

**Changed since the previous run:** baseline: heldUpMatches 47.8 → 54.4 (+6.6*); baseline: multiKickerSides 1.0 → 0.8 (-0.1*); baseline: lastLong 1.2 → 1.1 (-0.1*); baseline: kickingPlayers 2.9 → 2.8 (-0.2*); baseline: sidesWithTwoKicks 1.6 → 1.5 (-0.1*); baseline: bothSidesShared 0.2 → 0.2 (-0.1*); baseline: coverMisses 0.1 → 0.2 (+0.1*); baseline: possession 49.7 → 50.5 (+0.9*)

## Inside ball alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 6.9 ↓ | 1.8 | 14.7 | 0.0 | 2.0 ↓ | 3.7 ↓ | 5.3 ↓ | 4.4 ✓ | 0.3 | 23.1 | 6.9 | 0.4 | 0.6 | 46.4 | 5.3 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.4 | 0.3 | 0.6 | 65.9 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 78.4 ✓ | 1.366 | 0.336 ↑ | 0.028 ↓ | 0.362 ↑ | 0.640 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.2 | 0.5 | 0.6 | 0.4 | 1.2 | 0.5 | 0.4 | 2.9 | 1.6 | 0.2 | 0.4 | 0.1 | 2.4 | 0.1 | 2.2 | 0.3 | 50.0 | 413.9 | 48% (4% drawn) | 49.7% (3.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 47 | 13 | 2.0 | 8.2 | 8.2 | — | 3.48 | 3.47 | 14 | 6 | 3 | 14 | 19 | 44 | 56 | 27 | 17 | 26 | 5.4 | 0.45 | 33.7 | 6.7 | 2.5 |

_Tries 4.4 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/135 | 7.4% | 11.0 (10) | 9.1 (125) | 0/10 | 39/125 |
| baseline | 20m | 13/38 | 34.2% | 12.9 (13) | 12.5 (25) | 1/13 | 16/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1965 | 2 | 143 | 125/500 (25.0%) | 92 | 3 | 13 | 12 | 13 | 0 | 1 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 44.2% | 21.976 | 4.244 | 0.362 | 0.086 | 0.598 | 0.320 | 0.514 | 0.750 | 0.272 | 0.452 | 0.322 | 1.210 | 0.516 | 0.592 | 1.230 | 0.374 | 56.5% | 26.8% | 16.7% |
| After | 500 | 47.6% | 23.138 | 4.446 | 0.356 | 0.100 | 0.640 | 0.286 | 0.520 | 0.802 | 0.312 | 0.474 | 0.388 | 1.188 | 0.532 | 0.600 | 1.194 | 0.396 | 56.0% | 26.9% | 17.1% |

**Changed since the previous run:** baseline: offloads 2.1 → 2.0 (-0.2*)

## Short-side raid alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 8.3 ↓ | 2.2 | 15.5 | 0.0 | 3.5 ↓ | 4.0 ↓ | 3.9 ↓ | 4.9 ✓ | 0.3 | 25.5 | 6.4 | 0.5 | 0.8 | 54.8 | 4.7 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 43.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.1 | 0.4 | 0.1 | 74.1 ✓ | 0.692 | 0.144 ↓ | 0.022 ↓ | 0.156 ↑ | 0.370 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.7 | 0.4 | 0.6 | 0.3 | 0.4 | 2.4 | 1.2 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.2 | 422.0 | 52% (5% drawn) | 51.1% (5.5% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 48 | 15 | 2.2 | 8.1 | 8.1 | — | 4.19 | 4.06 | 10 | 6 | 15 | 13 | 16 | 41 | 46 | 23 | 31 | 23 | 5.6 | 0.34 | 32.9 | 8.9 | 3.9 |

_Tries 4.9 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/150 | 10.7% | 11.8 (16) | 9.0 (134) | 2/16 | 45/134 |
| baseline | 20m | 9/40 | 22.5% | 12.2 (9) | 13.7 (31) | 1/9 | 13/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1888 | 2 | 127 | 114/500 (22.8%) | 66 | 3 | 19 | 18 | 12 | 0 | 0 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.4% | 25.938 | 5.008 | 0.414 | 0.106 | 0.820 | 0.272 | 0.316 | 0.794 | 0.118 | 0.280 | 0.376 | 0.478 | 0.314 | 0.678 | 0.580 | 0.416 | 44.6% | 24.3% | 31.0% |
| After | 500 | 52.4% | 25.482 | 4.914 | 0.436 | 0.116 | 0.764 | 0.254 | 0.304 | 0.756 | 0.140 | 0.298 | 0.414 | 0.540 | 0.342 | 0.702 | 0.556 | 0.428 | 46.1% | 23.3% | 30.6% |

**Changed since the previous run:** nothing beyond noise.

## Cut-out to the winger alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.7 ↓ | 6.8 ↓ | 2.2 | 12.9 | 0.0 | 2.9 ↓ | 3.9 ↓ | 4.3 ↓ | 4.3 ✓ | 0.3 | 21.9 | 6.9 | 0.5 | 0.7 | 48.8 | 5.1 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.2 | 0.1 | 0.2 | 0.2 | 0.5 | 48.9 | 0.9 | 0.0 | 0.5 | 0.1 | 0.2 | 0.7 | 0.6 | 1.5 | 0.4 | 0.1 | 74.7 ✓ | 0.822 | 0.186 ↓ | 0.028 ↓ | 0.218 ↑ | 0.390 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.6 | 0.4 | 0.9 | 0.3 | 0.6 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.3 | 51.1 | 412.3 | 56% (5% drawn) | 53.7% (5.5% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 52 | 16 | 2.1 | 8.1 | 8.1 | — | 3.47 | 3.30 | 13 | 6 | 5 | 13 | 17 | 45 | 45 | 29 | 26 | 26 | 5.8 | 0.44 | 33.1 | 8.2 | 2.8 |

_Tries 4.3 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 18/147 | 12.2% | 12.2 (18) | 7.8 (129) | 1/18 | 25/129 |
| baseline | 20m | 20/43 | 46.5% | 12.6 (20) | 17.6 (23) | 1/20 | 15/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1948 | 2 | 130 | 116/500 (23.2%) | 81 | 1 | 13 | 14 | 16 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 53.0% | 22.362 | 4.360 | 0.396 | 0.100 | 0.736 | 0.276 | 0.414 | 0.736 | 0.170 | 0.308 | 0.530 | 0.622 | 0.368 | 0.866 | 0.634 | 0.360 | 45.3% | 27.9% | 26.8% |
| After | 500 | 55.8% | 21.934 | 4.294 | 0.384 | 0.098 | 0.692 | 0.260 | 0.408 | 0.728 | 0.160 | 0.310 | 0.532 | 0.636 | 0.370 | 0.888 | 0.648 | 0.344 | 45.4% | 28.9% | 25.7% |

**Changed since the previous run:** nothing beyond noise.

## Second-man play alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.9 ↓ | 6.8 ↓ | 2.0 | 13.3 | 0.0 | 3.1 ↓ | 4.1 ↓ | 4.3 ↓ | 4.2 ✓ | 0.3 | 22.0 | 7.2 | 0.5 | 0.7 | 49.0 | 5.1 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.5 | 49.8 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 74.9 ✓ | 0.826 | 0.196 ↓ | 0.030 ↓ | 0.182 ↑ | 0.418 | 0.4 | 0.1 | 0.6 | 0.1 | 0.1 | 1.3 | 0.2 | 0.8 | 0.6 | 0.4 | 1.0 | 0.3 | 0.7 | 0.4 | 0.6 | 2.6 | 1.3 | 0.1 | 0.3 | 0.2 | 2.7 | 0.2 | 2.6 | 0.3 | 50.1 | 410.9 | 49% (6% drawn) | 47.0% (6.2% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 52 | 13 | 1.7 | 8.1 | 8.1 | — | 3.54 | 3.28 | 13 | 4 | 5 | 14 | 19 | 44 | 47 | 27 | 26 | 25 | 5.7 | 0.41 | 32.7 | 9.4 | 4.1 |

_Tries 4.2 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 17/164 | 10.4% | 11.2 (17) | 8.0 (147) | 0/17 | 27/147 |
| baseline | 20m | 23/55 | 41.8% | 11.6 (23) | 16.7 (32) | 0/23 | 13/32 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2075 | 2 | 176 | 149/500 (29.8%) | 110 | 4 | 14 | 19 | 21 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.8% | 21.696 | 4.136 | 0.318 | 0.100 | 0.732 | 0.364 | 0.372 | 0.764 | 0.144 | 0.352 | 0.548 | 0.608 | 0.410 | 0.930 | 0.634 | 0.304 | 45.8% | 27.3% | 26.9% |
| After | 500 | 49.0% | 22.022 | 4.204 | 0.334 | 0.118 | 0.708 | 0.352 | 0.394 | 0.758 | 0.140 | 0.356 | 0.572 | 0.648 | 0.416 | 0.962 | 0.652 | 0.284 | 46.9% | 26.7% | 26.4% |

**Changed since the previous run:** nothing beyond noise.

## Block shift alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.1 ↓ | 7.1 ↓ | 2.3 | 13.3 | 0.0 | 3.0 ↓ | 4.0 ↓ | 4.5 ↓ | 4.3 ✓ | 0.2 | 22.1 | 7.1 | 0.4 | 0.8 | 52.6 | 5.1 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.2 | 0.1 | 0.3 | 0.2 | 0.5 | 52.8 | 0.9 | 0.0 | 0.6 | 0.0 | 0.2 | 0.7 | 0.6 | 1.3 | 0.4 | 0.1 | 75.6 ✓ | 0.818 | 0.178 ↓ | 0.040 ↓ | 0.220 ↑ | 0.380 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 0.8 | 0.4 | 0.9 | 0.3 | 0.7 | 0.4 | 0.6 | 2.8 | 1.4 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.5 | 412.8 | 51% (6% drawn) | 50.5% (6.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 48 | 13 | 1.7 | 7.7 | 7.7 | — | 3.60 | 3.50 | 13 | 4 | 5 | 14 | 19 | 46 | 47 | 25 | 28 | 22 | 6.0 | 0.41 | 32.8 | 7.2 | 3.3 |

_Tries 4.3 and last tackles 6.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 19/156 | 12.2% | 10.9 (19) | 8.5 (137) | 1/19 | 42/137 |
| baseline | 20m | 10/31 | 32.3% | 13.1 (10) | 18.3 (21) | 1/10 | 14/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2045 | 2 | 180 | 157/500 (31.4%) | 104 | 4 | 20 | 28 | 19 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.2% | 22.188 | 4.324 | 0.386 | 0.104 | 0.712 | 0.346 | 0.406 | 0.790 | 0.170 | 0.378 | 0.546 | 0.776 | 0.434 | 0.898 | 0.664 | 0.298 | 46.8% | 25.7% | 27.5% |
| After | 500 | 51.0% | 22.140 | 4.326 | 0.400 | 0.106 | 0.750 | 0.360 | 0.392 | 0.744 | 0.182 | 0.368 | 0.552 | 0.762 | 0.430 | 0.910 | 0.658 | 0.320 | 47.1% | 25.1% | 27.9% |

**Changed since the previous run:** nothing beyond noise.

## Kick-pass to the corner alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 6.6 ↓ | 2.0 | 12.6 | 0.0 | 1.5 ↓ | 4.1 ↓ | 6.0 ↓ | 4.3 ✓ | 0.3 | 22.4 | 5.9 | 0.4 | 0.7 | 51.4 | 4.6 | 1.9 | 0.5 | 0.2 | 0.0 | 0.0 | 2.3 | 0.1 | 0.0 | 0.0 | 0.7 | 73.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.6 | 0.3 | 0.1 | 76.6 ✓ | 1.240 | 0.084 ↓ | 0.034 ↓ | 0.392 ↑ | 0.730 | 0.4 | 0.1 | 0.7 | 0.2 | 0.1 | 1.5 | 0.2 | 0.9 | 0.9 | 0.7 | 1.3 | 0.2 | 0.7 | 0.6 | 1.1 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.7 | 413.7 | 53% (6% drawn) | 51.8% (5.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 53 | 14 | 1.9 | 8.2 | 8.2 | — | 3.60 | 3.04 | 13 | 0 | 3 | 14 | 23 | 48 | 69 | 20 | 11 | 23 | 5.6 | 1.08 | 31.4 | 7.1 | 2.1 |

_Tries 4.3 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/153 | 10.5% | 10.7 (16) | 9.3 (137) | 0/16 | 48/137 |
| baseline | 20m | 11/24 | 45.8% | 11.0 (11) | 14.5 (13) | 0/11 | 8/13 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2140 | 2 | 176 | 155/500 (31.0%) | 102 | 4 | 14 | 23 | 20 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 55.4% | 23.144 | 4.502 | 0.328 | 0.090 | 0.792 | 0.534 | 0.528 | 0.716 | 0.030 | 0.552 | 1.818 | 0.856 | 0.630 | 0.768 | 0.704 | 0.222 | 66.1% | 20.6% | 13.3% |
| After | 500 | 53.0% | 22.414 | 4.340 | 0.370 | 0.104 | 0.728 | 0.352 | 0.614 | 0.742 | 0.036 | 0.582 | 1.070 | 0.884 | 0.666 | 1.320 | 0.688 | 0.180 | 69.1% | 20.3% | 10.6% |

**Changed since the previous run:** baseline: kicks 6.4 → 6.0 (-0.4*); baseline: grubbers 1.1 → 1.2 (+0.2*); baseline: stands 0.5 → 0.4 (-0.2*); baseline: lastCross 0.8 → 1.3 (+0.6*); baseline: crossFieldDuels 1.8 → 1.1 (-0.7*)

## Chip and chase alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 6.7 ↓ | 2.0 | 12.7 | 0.0 | 1.5 ↓ | 4.0 ↓ | 6.6 ↓ | 4.2 ✓ | 0.3 | 21.8 | 5.9 | 0.4 | 0.7 | 49.0 | 4.7 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.0 | 0.0 | 0.9 | 73.9 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.3 | 0.1 | 77.6 ✓ | 1.374 | 0.086 ↓ | 0.030 ↓ | 0.590 ↑ | 0.668 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 1.0 | 0.7 | 0.5 | 0.4 | 0.5 | 0.9 | 0.4 | 0.3 | 3.0 | 1.7 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.4 | 410.9 | 50% (7% drawn) | 50.0% (6.5% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 51 | 14 | 1.7 | 8.3 | 8.3 | — | 3.55 | 3.13 | 10 | 0 | 3 | 14 | 20 | 53 | 65 | 21 | 14 | 23 | 5.5 | 2.38 | 31.7 | 9.2 | 1.6 |

_Tries 4.2 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/151 | 9.3% | 10.2 (14) | 8.3 (137) | 1/14 | 34/137 |
| baseline | 20m | 12/32 | 37.5% | 11.7 (12) | 15.6 (20) | 1/12 | 6/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2044 | 2 | 178 | 151/500 (30.2%) | 107 | 3 | 21 | 22 | 18 | 0 | 2 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.6% | 22.030 | 4.216 | 0.378 | 0.112 | 0.656 | 0.346 | 0.812 | 0.786 | 0.024 | 0.466 | 0.310 | 0.680 | 0.518 | 0.428 | 0.860 | 0.454 | 65.0% | 20.9% | 14.1% |
| After | 500 | 49.8% | 21.824 | 4.180 | 0.358 | 0.108 | 0.674 | 0.356 | 0.798 | 0.760 | 0.026 | 0.424 | 0.318 | 0.688 | 0.472 | 0.448 | 0.864 | 0.454 | 64.8% | 21.3% | 14.0% |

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
| Before | 500 | 44.8% | 25.166 | 4.898 | 0.470 | 0.134 | 0.830 | 0.304 | 0.332 | 0.724 | 0.126 | 0.244 | 0.342 | 0.526 | 0.292 | 0.602 | 0.600 | 0.400 | 44.1% | 23.4% | 32.5% |
| After | 500 | 45.2% | 25.320 | 4.922 | 0.486 | 0.144 | 0.816 | 0.302 | 0.326 | 0.720 | 0.138 | 0.268 | 0.342 | 0.540 | 0.310 | 0.612 | 0.588 | 0.410 | 44.5% | 23.9% | 31.6% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 7.5 ↓ | 2.3 | 15.5 | 0.0 | 3.7 ↓ | 4.0 ↓ | 3.7 ↓ | 4.9 ✓ | 0.3 | 25.2 | 6.4 | 0.5 | 0.8 | 52.0 | 4.4 | 1.8 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.0 | 0.2 | 0.1 | 0.4 | 40.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.4 | 1.0 | 0.3 | 0.1 | 73.5 ✓ | 0.752 | 0.152 ↓ | 0.030 ↓ | 0.180 ↑ | 0.390 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.5 | 0.4 | 0.6 | 0.3 | 0.3 | 2.4 | 1.1 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.3 | 421.4 | 51% (5% drawn) | 51.3% (5.8% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 46 | 15 | 2.1 | 8.0 | 8.0 | — | 3.82 | 3.72 | 10 | 3 | 16 | 13 | 16 | 43 | 43 | 25 | 32 | 24 | 5.7 | 0.41 | 32.7 | 11.0 | 5.4 |

_Tries 4.9 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 19/160 | 11.9% | 13.0 (19) | 8.9 (141) | 3/19 | 38/141 |
| baseline | 20m | 14/40 | 35.0% | 11.5 (14) | 18.0 (26) | 0/14 | 12/26 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1836 | 2 | 129 | 114/500 (22.8%) | 86 | 1 | 10 | 12 | 11 | 0 | 2 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.2% | 24.750 | 4.812 | 0.498 | 0.148 | 0.834 | 0.294 | 0.330 | 0.756 | 0.122 | 0.274 | 0.370 | 0.482 | 0.330 | 0.624 | 0.596 | 0.410 | 44.4% | 24.9% | 30.7% |
| After | 500 | 51.4% | 25.202 | 4.894 | 0.438 | 0.136 | 0.770 | 0.258 | 0.344 | 0.748 | 0.146 | 0.268 | 0.308 | 0.500 | 0.330 | 0.530 | 0.570 | 0.364 | 42.5% | 25.1% | 32.3% |

**Changed since the previous run:** baseline: lateBusts 0.0 → 0.0 (-0.0*); baseline: completion 71.9 → 73.5 (+1.6*); baseline: fullbackKicks 0.1 → 0.1 (-0.1*); baseline: lastCross 0.6 → 0.5 (-0.1*)

## Balanced, direct plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.5 ↓ | 8.3 ↓ | 2.0 | 16.3 | 0.2 | 2.6 ↓ | 4.1 ↓ | 4.8 ↓ | 5.0 ✓ | 0.3 | 26.2 | 6.0 | 0.6 | 0.8 | 52.0 | 4.1 | 1.9 | 0.5 | 0.2 | 0.0 | 0.1 | 2.9 | 0.1 | 0.3 | 0.2 | 0.6 | 52.3 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.5 | 0.4 | 0.1 | 75.5 ✓ | 1.120 | 0.254 ✓ | 0.034 ↓ | 0.286 ↑ | 0.546 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.7 | 0.3 | 0.5 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.1 | 422.2 | 3.2 | 1.1 | 0.4 | 0.2 | 52% (4% drawn) | 50.2% (4.7% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 42 | 15 | 2.1 | 8.4 | 8.4 | — | 4.31 | 3.96 | 13 | 8 | 4 | 16 | 16 | 42 | 53 | 25 | 21 | 30 | 5.2 | 0.79 | 32.5 | 7.6 | 3.3 |

_Tries 5.0 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/164 | 7.3% | 11.1 (12) | 7.7 (152) | 0/12 | 45/152 |
| baseline | 20m | 13/43 | 30.2% | 12.3 (13) | 15.3 (30) | 0/13 | 11/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2005 | 2 | 156 | 134/500 (26.8%) | 90 | 5 | 15 | 14 | 19 | 0 | 2 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 44.8% | 25.394 | 4.872 | 0.398 | 0.108 | 0.742 | 0.306 | 0.448 | 0.734 | 0.174 | 0.360 | 0.428 | 0.696 | 0.410 | 0.698 | 0.816 | 0.408 | 54.5% | 23.7% | 21.7% |
| After | 500 | 51.6% | 26.174 | 4.998 | 0.430 | 0.140 | 0.758 | 0.312 | 0.458 | 0.732 | 0.152 | 0.326 | 0.462 | 0.682 | 0.390 | 0.706 | 0.744 | 0.418 | 53.5% | 25.5% | 21.0% |

**Changed since the previous run:** baseline: lapseTries 0.3 → 0.2 (-0.1*)

## Tight, direct plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.8 ↓ | 7.5 ↓ | 1.8 | 16.7 | 0.2 | 2.4 ↓ | 3.8 ↓ | 5.0 ↓ | 4.8 ✓ | 0.3 | 25.0 | 6.7 | 0.5 | 0.7 | 51.6 | 5.0 | 2.3 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.4 | 0.2 | 0.7 | 61.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.3 | 0.4 | 0.1 | 77.9 ✓ | 1.426 | 0.286 ✓ | 0.044 ↓ | 0.424 ↑ | 0.672 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.0 | 0.5 | 0.6 | 0.4 | 1.2 | 0.4 | 0.3 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.6 | 0.1 | 2.4 | 0.3 | 50.3 | 420.4 | 2.6 | 0.8 | 0.3 | 0.2 | 53% (5% drawn) | 50.5% (4.8% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 48 | 18 | 2.2 | 7.9 | 7.9 | — | 3.80 | 3.70 | 12 | 7 | 4 | 18 | 17 | 42 | 55 | 29 | 16 | 30 | 5.2 | 0.52 | 33.4 | 8.6 | 2.4 |

_Tries 4.8 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/147 | 6.1% | 9.7 (9) | 8.2 (138) | 0/9 | 35/138 |
| baseline | 20m | 13/43 | 30.2% | 10.4 (13) | 15.7 (30) | 0/13 | 12/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1970 | 2 | 150 | 129/500 (25.8%) | 94 | 0 | 20 | 20 | 6 | 0 | 2 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.2% | 24.426 | 4.644 | 0.382 | 0.124 | 0.686 | 0.336 | 0.514 | 0.764 | 0.304 | 0.462 | 0.350 | 1.140 | 0.512 | 0.566 | 1.172 | 0.352 | 54.7% | 29.2% | 16.1% |
| After | 500 | 53.4% | 25.038 | 4.802 | 0.326 | 0.078 | 0.724 | 0.300 | 0.594 | 0.788 | 0.238 | 0.446 | 0.340 | 0.968 | 0.498 | 0.566 | 1.194 | 0.360 | 54.8% | 29.2% | 16.0% |

**Changed since the previous run:** baseline: tackles 48.3 → 47.8 (-0.5*); baseline: fortyTwenties 0.3 → 0.2 (-0.1*); baseline: sixAgains 0.6 → 0.5 (-0.1*); baseline: grubberDropouts 0.3 → 0.4 (+0.1*); baseline: ankleTaps 0.1 → 0.1 (-0.0*); baseline: lastLong 1.1 → 1.0 (-0.2*)

## Expansive, width plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.1 ↓ | 7.4 ↓ | 2.2 | 15.7 | 0.2 | 3.0 ↓ | 4.0 ↓ | 4.0 ↓ | 4.7 ✓ | 0.3 | 24.1 | 6.6 | 0.6 | 0.7 | 50.0 | 4.5 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.1 | 0.5 | 45.9 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.4 | 0.4 | 0.1 | 75.1 ✓ | 0.818 | 0.178 ↓ | 0.040 ↓ | 0.210 ↑ | 0.390 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.2 | 0.7 | 0.6 | 0.4 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.5 | 417.5 | 2.9 | 0.9 | 0.3 | 0.2 | 51% (5% drawn) | 49.5% (5.3% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 49 | 15 | 2.3 | 8.2 | 8.2 | — | 3.82 | 3.57 | 11 | 6 | 5 | 17 | 15 | 45 | 44 | 29 | 27 | 29 | 5.7 | 0.45 | 33.3 | 6.2 | 4.0 |

_Tries 4.7 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/152 | 2.6% | 12.6 (4) | 9.0 (148) | 0/4 | 29/148 |
| baseline | 20m | 12/50 | 24.0% | 11.6 (12) | 22.3 (38) | 0/12 | 27/38 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1845 | 2 | 121 | 112/500 (22.4%) | 82 | 3 | 11 | 7 | 13 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.6% | 24.262 | 4.716 | 0.436 | 0.120 | 0.718 | 0.258 | 0.348 | 0.778 | 0.150 | 0.324 | 0.500 | 0.634 | 0.362 | 0.816 | 0.604 | 0.278 | 43.7% | 28.5% | 27.8% |
| After | 500 | 51.4% | 24.148 | 4.678 | 0.466 | 0.136 | 0.726 | 0.242 | 0.350 | 0.762 | 0.132 | 0.314 | 0.496 | 0.580 | 0.352 | 0.834 | 0.638 | 0.314 | 44.1% | 28.6% | 27.4% |

**Changed since the previous run:** nothing beyond noise.

## Kick-chase, kicking plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 7.2 ↓ | 2.0 | 14.9 | 0.2 | 1.6 ↓ | 4.1 ↓ | 6.1 ↓ | 4.7 ✓ | 0.3 | 24.6 | 5.4 | 0.4 | 0.8 | 53.4 | 4.4 | 2.0 | 0.5 | 0.2 | 0.0 | 0.0 | 2.6 | 0.1 | 0.1 | 0.1 | 0.6 | 61.7 | 0.8 | 0.0 | 0.6 | 0.0 | 0.2 | 0.7 | 0.6 | 1.4 | 0.3 | 0.0 | 77.2 ✓ | 1.108 | 0.108 ↓ | 0.024 ↓ | 0.390 ↑ | 0.586 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.4 | 0.6 | 0.4 | 0.8 | 2.8 | 1.7 | 0.2 | 0.3 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 50.3 | 418.7 | 3.6 | 1.4 | 0.4 | 0.3 | 51% (3% drawn) | 49.9% (3.6% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 48 | 15 | 2.4 | 7.8 | 7.8 | — | 3.72 | 3.46 | 12 | 0 | 3 | 16 | 20 | 49 | 63 | 24 | 12 | 23 | 5.4 | 2.06 | 31.7 | 5.9 | 2.6 |

_Tries 4.7 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/154 | 3.9% | 11.0 (6) | 8.1 (148) | 1/6 | 39/148 |
| baseline | 20m | 8/20 | 40.0% | 17.3 (8) | 13.9 (12) | 1/8 | 6/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2064 | 2 | 195 | 166/500 (33.2%) | 105 | 6 | 26 | 30 | 14 | 0 | 0 | 14 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.6% | 24.624 | 4.782 | 0.374 | 0.106 | 0.778 | 0.486 | 0.454 | 0.686 | 0.062 | 0.362 | 1.392 | 0.602 | 0.424 | 0.384 | 0.608 | 0.400 | 58.5% | 26.2% | 15.3% |
| After | 500 | 50.6% | 24.608 | 4.740 | 0.350 | 0.092 | 0.816 | 0.390 | 0.544 | 0.692 | 0.050 | 0.370 | 0.768 | 0.608 | 0.426 | 0.882 | 0.610 | 0.362 | 63.4% | 24.3% | 12.3% |

**Changed since the previous run:** baseline: deadBalls 0.5 → 0.6 (+0.1*); baseline: grubbers 0.9 → 1.1 (+0.2*); baseline: grubberTries 0.1 → 0.1 (+0.0*); baseline: grubberTurnovers 0.5 → 0.6 (+0.1*); baseline: stands 0.5 → 0.4 (-0.1*); baseline: lastCross 0.4 → 0.9 (+0.5*); baseline: crossFieldDuels 1.4 → 0.8 (-0.6*)

## All-out, razzle plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.1 ↓ | 2.3 | 17.2 | 0.1 | 3.7 ↓ | 4.2 ↓ | 3.6 ↓ | 5.1 ✓ | 0.3 | 26.4 | 6.0 | 0.6 | 0.8 | 50.8 | 4.3 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 40.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.1 | 0.4 | 0.1 | 73.0 ✓ | 0.790 | 0.170 ↓ | 0.028 ↓ | 0.184 ↑ | 0.408 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.0 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.8 | 0.2 | 2.6 | 0.3 | 49.8 | 425.0 | 3.4 | 1.3 | 0.5 | 0.3 | 46% (6% drawn) | 46.6% (5.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 47 | 15 | 2.3 | 8.0 | 8.0 | — | 4.28 | 3.79 | 9 | 4 | 14 | 14 | 15 | 44 | 43 | 25 | 32 | 23 | 5.6 | 0.39 | 33.0 | 11.2 | 4.8 |

_Tries 5.1 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/133 | 2.3% | 18.7 (3) | 9.3 (130) | 0/3 | 39/130 |
| baseline | 20m | 9/32 | 28.1% | 15.8 (9) | 14.7 (23) | 0/9 | 10/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1783 | 2 | 116 | 111/500 (22.2%) | 78 | 1 | 14 | 7 | 10 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 44.8% | 25.796 | 4.988 | 0.490 | 0.124 | 0.834 | 0.240 | 0.324 | 0.738 | 0.108 | 0.268 | 0.322 | 0.426 | 0.322 | 0.572 | 0.654 | 0.384 | 43.3% | 24.2% | 32.5% |
| After | 500 | 46.0% | 26.380 | 5.098 | 0.460 | 0.134 | 0.762 | 0.232 | 0.312 | 0.726 | 0.118 | 0.264 | 0.310 | 0.458 | 0.298 | 0.552 | 0.632 | 0.384 | 43.2% | 25.1% | 31.7% |

**Changed since the previous run:** baseline: bombRight 0.1 → 0.0 (-0.0*); baseline: fiveEighthKicks 1.3 → 1.0 (-0.2*); baseline: fullbackKicks 0.1 → 0.1 (-0.1*); baseline: multiKickerSides 0.7 → 0.6 (-0.1*); baseline: kickingPlayers 2.4 → 2.3 (-0.2*)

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

_55 cells in 14813 s._
