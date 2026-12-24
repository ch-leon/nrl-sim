# Balance: plays

What is a playbook worth, and do its plays finish (#326, #1813)? The home side takes set plays into the match; the away side is the same nine on the same attack style without them. Each style with its own family (Balanced and Tight share the direct plays), then each play alone in the style it leans to, with every man on both sides at footy IQ 50, 60 and 70 and every other stat at 60. The 'IQ 50 v 60' rows put the side with plays ten points short of the other; the 'no plays' rows beside them say what the ten points cost on their own. Every row plays each seed both ways round, so the points share is over twice the seeds. Read the Set plays table at the top of the report: how each launch ended, and its metres beside ordinary plays from the same spots. The targets are in docs/specs/326-set-plays-that-work.md.

**commit** 729bf35 · **branch** claude/project-thread-352gur · **started** 2026-12-24T10:36:57.081Z

500 matches per row, whole matches (two 2.5-minute halves); counts are both sides. Wins are on points. ✓ inside the §7 target, ↑ above, ↓ below. A change marked * is bigger than luck explains (over 2 standard errors, flagged only with 8+ matches a row); unmarked ones may be noise.

Penalties count whistles, including recalls. penaltiesWaived counts offsides where the referee called advantage over.

## Set plays

Points share is the tracked side's wins plus half its draws. The endings are shares of the launches. Metres run to the end of the play and set each launch beside ordinary plays off the same restart, tackle and 10 m of field, by the side itself and by the other side; ± is one standard error. Kick plays have no metres. The rules are in balance/README.md.

| Scenario | Variant | Side | Play | Points share | Launches a match | Came off | Broke down | Intercepted | Tackled first | Fell apart | Metres | Ordinary, same side | Ordinary, other side | Try | Ordinary try, same side | Ordinary try, other side |
|---|---|---|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Balanced, direct plays, IQ 50 | baseline | home | Block play | 48.9% ± 1.6% | 2.80 | 63.2% | 22.3% | 0.1% | 6.9% | 7.5% | 7.7 ± 0.2 | 9.6 ± 0.2 | 9.2 ± 0.1 | 3.4% | 3.0% | 3.0% |
| Balanced, direct plays, IQ 50 | baseline | home | Inside ball | 48.9% ± 1.6% | 2.36 | 69.3% | 14.8% | 0.0% | 7.7% | 8.2% | 6.6 ± 0.2 | 8.0 ± 0.2 | 7.8 ± 0.1 | 8.8% | 12.3% | 11.9% |
| Balanced, direct plays, IQ 50 | baseline | home | Short-side raid | 48.9% ± 1.6% | 0.79 | 53.4% | 26.1% | 0.1% | 8.6% | 11.8% | 7.2 ± 0.3 | 8.1 ± 0.1 | 7.8 ± 0.1 | 13.8% | 13.1% | 12.5% |
| Tight, direct plays, IQ 50 | baseline | home | Inside ball | 49.4% ± 1.5% | 2.30 | 71.7% | 12.0% | 0.0% | 7.8% | 8.4% | 6.6 ± 0.2 | 7.9 ± 0.2 | 7.3 ± 0.1 | 9.5% | 11.8% | 10.6% |
| Tight, direct plays, IQ 50 | baseline | home | Block play | 49.4% ± 1.5% | 3.03 | 67.1% | 17.8% | 0.1% | 8.5% | 6.5% | 7.8 ± 0.2 | 8.9 ± 0.2 | 8.5 ± 0.1 | 2.9% | 2.8% | 2.7% |
| Tight, direct plays, IQ 50 | baseline | home | Short-side raid | 49.4% ± 1.5% | 0.83 | 55.4% | 26.9% | 0.2% | 8.5% | 8.9% | 7.0 ± 0.3 | 7.9 ± 0.1 | 7.4 ± 0.1 | 11.1% | 11.4% | 10.5% |
| Expansive, width plays, IQ 50 | baseline | home | Cut-out to the winger | 53.4% ± 1.5% | 2.47 | 44.0% | 31.7% | 0.8% | 5.4% | 18.1% | 11.0 ± 0.2 | 8.6 ± 0.2 | 8.2 ± 0.1 | 8.1% | 7.3% | 7.0% |
| Expansive, width plays, IQ 50 | baseline | home | Second-man play | 53.4% ± 1.5% | 2.59 | 29.8% | 42.2% | 0.3% | 12.9% | 14.8% | 7.1 ± 0.2 | 8.5 ± 0.1 | 8.2 ± 0.1 | 5.3% | 6.4% | 6.3% |
| Expansive, width plays, IQ 50 | baseline | home | Block shift | 53.4% ± 1.5% | 0.58 | 29.9% | 40.2% | 1.0% | 13.6% | 15.3% | 7.1 ± 0.3 | 7.5 ± 0.1 | 7.5 ± 0.1 | 13.9% | 15.1% | 13.8% |
| Kick-chase, kicking plays, IQ 50 | baseline | home | Kick-pass to the corner | 53.4% ± 1.5% | 1.60 | 61.4% | 32.1% | 0.0% | 0.3% | 6.2% | — | — | — | 22.5% | 22.1% | 20.2% |
| Kick-chase, kicking plays, IQ 50 | baseline | home | Chip and chase | 53.4% ± 1.5% | 1.58 | 57.5% | 36.5% | 0.0% | 0.0% | 6.0% | — | — | — | 1.6% | 1.4% | 2.7% |
| All-out, razzle plays, IQ 50 | baseline | home | The long ball | 49.0% ± 1.5% | 1.69 | 43.2% | 39.5% | 1.1% | 1.6% | 14.6% | 7.0 ± 0.2 | 6.7 ± 0.4 | 7.5 ± 0.2 | 3.7% | 7.3% | 6.1% |
| All-out, razzle plays, IQ 50 | baseline | home | The Rambo | 49.0% ± 1.5% | 0.50 | 64.4% | 30.0% | 0.0% | 0.0% | 5.6% | 7.2 ± 0.3 | 8.6 ± 0.7 | 8.2 ± 0.2 | 19.3% | 28.8% | 28.4% |
| Block play alone, IQ 50 | baseline | home | Block play | 48.1% ± 1.5% | 3.79 | 67.4% | 17.2% | 0.1% | 7.9% | 7.5% | 7.5 ± 0.2 | 8.9 ± 0.2 | 8.3 ± 0.1 | 3.1% | 3.3% | 2.8% |
| Inside ball alone, IQ 50 | baseline | home | Inside ball | 51.8% ± 1.5% | 3.38 | 74.7% | 10.5% | 0.0% | 6.5% | 8.3% | 7.2 ± 0.1 | 7.8 ± 0.1 | 7.5 ± 0.1 | 9.1% | 9.8% | 9.7% |
| Short-side raid alone, IQ 50 | baseline | home | Short-side raid | 53.0% ± 1.5% | 1.65 | 60.7% | 20.3% | 0.1% | 5.6% | 13.3% | 7.8 ± 0.2 | 8.4 ± 0.1 | 8.3 ± 0.1 | 14.3% | 12.7% | 12.3% |
| Cut-out to the winger alone, IQ 50 | baseline | home | Cut-out to the winger | 53.0% ± 1.5% | 3.46 | 42.7% | 32.5% | 1.0% | 5.9% | 17.9% | 10.9 ± 0.2 | 8.1 ± 0.1 | 8.1 ± 0.1 | 8.9% | 7.8% | 7.4% |
| Second-man play alone, IQ 50 | baseline | home | Second-man play | 50.2% ± 1.5% | 3.87 | 32.5% | 40.5% | 0.3% | 13.6% | 13.1% | 7.6 ± 0.1 | 8.4 ± 0.1 | 8.2 ± 0.1 | 6.2% | 7.4% | 7.2% |
| Block shift alone, IQ 50 | baseline | home | Block shift | 52.8% ± 1.5% | 1.36 | 28.0% | 41.5% | 0.1% | 12.0% | 18.4% | 7.4 ± 0.2 | 7.5 ± 0.1 | 7.3 ± 0.1 | 11.9% | 12.8% | 12.0% |
| Kick-pass to the corner alone, IQ 50 | baseline | home | Kick-pass to the corner | 55.2% ± 1.5% | 1.91 | 61.2% | 32.9% | 0.0% | 0.2% | 5.8% | — | — | — | 22.0% | 17.1% | 18.7% |
| Chip and chase alone, IQ 50 | baseline | home | Chip and chase | 50.0% ± 1.5% | 1.70 | 59.4% | 35.7% | 0.0% | 0.0% | 4.9% | — | — | — | 1.5% | 2.3% | 2.9% |
| The Rambo alone, IQ 50 | baseline | home | The Rambo | 48.7% ± 1.5% | 1.26 | 64.0% | 33.0% | 0.0% | 0.0% | 3.0% | 5.8 ± 0.2 | 7.0 ± 0.5 | 7.2 ± 0.2 | 12.6% | 14.6% | 17.2% |
| The long ball alone, IQ 50 | baseline | home | The long ball | 49.1% ± 1.5% | 1.74 | 41.4% | 39.7% | 0.9% | 1.4% | 16.6% | 6.8 ± 0.2 | 7.1 ± 0.3 | 7.8 ± 0.2 | 3.9% | 7.7% | 7.6% |
| Balanced, direct plays, IQ 60 | baseline | home | Block play | 47.2% ± 1.5% | 2.95 | 75.7% | 8.2% | 0.0% | 8.3% | 7.8% | 7.3 ± 0.2 | 8.9 ± 0.2 | 8.8 ± 0.1 | 3.1% | 2.4% | 2.8% |
| Balanced, direct plays, IQ 60 | baseline | home | Inside ball | 47.2% ± 1.5% | 2.14 | 74.1% | 7.5% | 0.0% | 7.5% | 10.9% | 6.1 ± 0.2 | 7.5 ± 0.2 | 7.5 ± 0.1 | 9.6% | 12.8% | 13.2% |
| Balanced, direct plays, IQ 60 | baseline | home | Short-side raid | 47.2% ± 1.5% | 0.86 | 69.6% | 7.7% | 0.1% | 9.9% | 12.8% | 8.2 ± 0.3 | 8.0 ± 0.1 | 7.8 ± 0.1 | 13.1% | 10.5% | 10.3% |
| Tight, direct plays, IQ 60 | baseline | home | Block play | 46.4% ± 1.5% | 3.21 | 79.3% | 3.4% | 0.0% | 10.0% | 7.3% | 7.4 ± 0.2 | 8.3 ± 0.2 | 8.0 ± 0.1 | 2.7% | 2.4% | 2.3% |
| Tight, direct plays, IQ 60 | baseline | home | Inside ball | 46.4% ± 1.5% | 2.17 | 78.5% | 3.6% | 0.0% | 8.9% | 9.0% | 6.3 ± 0.2 | 7.3 ± 0.2 | 7.0 ± 0.1 | 9.9% | 12.0% | 11.4% |
| Tight, direct plays, IQ 60 | baseline | home | Short-side raid | 46.4% ± 1.5% | 0.84 | 70.8% | 8.8% | 0.0% | 9.8% | 10.6% | 7.5 ± 0.3 | 7.5 ± 0.1 | 7.2 ± 0.1 | 13.5% | 10.5% | 9.3% |
| Expansive, width plays, IQ 60 | baseline | home | Cut-out to the winger | 53.1% ± 1.5% | 2.21 | 57.6% | 13.3% | 0.7% | 6.5% | 21.9% | 12.0 ± 0.2 | 8.0 ± 0.1 | 7.8 ± 0.1 | 9.8% | 7.1% | 6.6% |
| Expansive, width plays, IQ 60 | baseline | home | Second-man play | 53.1% ± 1.5% | 2.82 | 46.1% | 12.0% | 0.1% | 22.2% | 19.6% | 8.0 ± 0.2 | 8.0 ± 0.1 | 7.8 ± 0.1 | 5.2% | 5.6% | 5.1% |
| Expansive, width plays, IQ 60 | baseline | home | Block shift | 53.1% ± 1.5% | 0.54 | 48.3% | 16.4% | 0.0% | 18.6% | 16.6% | 7.6 ± 0.4 | 7.3 ± 0.1 | 7.1 ± 0.1 | 13.7% | 13.5% | 12.6% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Kick-pass to the corner | 55.3% ± 1.5% | 1.69 | 82.9% | 11.8% | 0.0% | 0.1% | 5.3% | — | — | — | 23.2% | 19.3% | 19.5% |
| Kick-chase, kicking plays, IQ 60 | baseline | home | Chip and chase | 55.3% ± 1.5% | 1.66 | 80.1% | 15.4% | 0.0% | 0.0% | 4.5% | — | — | — | 1.0% | 0.8% | 1.8% |
| All-out, razzle plays, IQ 60 | baseline | home | The long ball | 50.0% ± 1.5% | 1.67 | 60.7% | 19.4% | 0.7% | 2.0% | 17.2% | 7.7 ± 0.2 | 5.6 ± 0.4 | 7.1 ± 0.2 | 5.9% | 5.0% | 5.8% |
| All-out, razzle plays, IQ 60 | baseline | home | The Rambo | 50.0% ± 1.5% | 0.53 | 81.2% | 11.1% | 0.0% | 0.0% | 7.7% | 7.2 ± 0.3 | 8.3 ± 0.5 | 7.5 ± 0.2 | 21.8% | 23.5% | 19.7% |
| Block play alone, IQ 60 | baseline | home | Block play | 50.3% ± 1.5% | 3.86 | 79.9% | 3.7% | 0.0% | 9.0% | 7.4% | 7.4 ± 0.1 | 8.5 ± 0.2 | 7.8 ± 0.1 | 2.6% | 2.6% | 2.6% |
| Inside ball alone, IQ 60 | baseline | home | Inside ball | 49.6% ± 1.5% | 3.35 | 80.3% | 4.0% | 0.0% | 7.7% | 8.0% | 7.1 ± 0.1 | 7.5 ± 0.1 | 7.2 ± 0.1 | 8.9% | 9.8% | 8.9% |
| Short-side raid alone, IQ 60 | baseline | home | Short-side raid | 51.6% ± 1.5% | 1.71 | 75.2% | 3.5% | 0.0% | 6.4% | 14.9% | 8.9 ± 0.2 | 7.9 ± 0.1 | 7.9 ± 0.1 | 15.7% | 10.7% | 11.1% |
| Cut-out to the winger alone, IQ 60 | baseline | home | Cut-out to the winger | 52.3% ± 1.5% | 3.48 | 55.8% | 12.4% | 0.9% | 8.5% | 22.4% | 11.7 ± 0.2 | 7.8 ± 0.1 | 7.8 ± 0.1 | 9.8% | 7.3% | 7.1% |
| Second-man play alone, IQ 60 | baseline | home | Second-man play | 52.6% ± 1.6% | 3.85 | 47.7% | 10.5% | 0.1% | 24.3% | 17.4% | 8.1 ± 0.1 | 8.0 ± 0.1 | 7.8 ± 0.1 | 7.1% | 6.6% | 6.5% |
| Block shift alone, IQ 60 | baseline | home | Block shift | 49.1% ± 1.5% | 1.31 | 43.2% | 17.4% | 0.0% | 19.9% | 19.5% | 8.2 ± 0.2 | 7.3 ± 0.1 | 7.1 ± 0.1 | 12.9% | 12.0% | 11.9% |
| Kick-pass to the corner alone, IQ 60 | baseline | home | Kick-pass to the corner | 57.1% ± 1.5% | 1.92 | 84.7% | 10.5% | 0.0% | 0.2% | 4.6% | — | — | — | 21.8% | 16.2% | 16.9% |
| Chip and chase alone, IQ 60 | baseline | home | Chip and chase | 49.0% ± 1.5% | 1.80 | 80.2% | 14.5% | 0.0% | 0.0% | 5.2% | — | — | — | 1.4% | 1.8% | 2.1% |
| The Rambo alone, IQ 60 | baseline | home | The Rambo | 49.9% ± 1.5% | 1.24 | 83.9% | 13.2% | 0.0% | 0.0% | 2.9% | 6.4 ± 0.2 | 7.3 ± 0.4 | 6.5 ± 0.2 | 14.1% | 16.3% | 13.4% |
| The long ball alone, IQ 60 | baseline | home | The long ball | 48.6% ± 1.5% | 1.75 | 59.3% | 17.9% | 0.7% | 1.6% | 20.4% | 7.5 ± 0.2 | 6.6 ± 0.3 | 7.1 ± 0.2 | 5.3% | 6.6% | 6.6% |
| Balanced, direct plays, IQ 70 | baseline | home | Block play | 51.1% ± 1.5% | 3.01 | 75.3% | 8.7% | 0.0% | 9.3% | 6.7% | 7.2 ± 0.2 | 8.3 ± 0.2 | 8.4 ± 0.1 | 2.7% | 2.0% | 2.5% |
| Balanced, direct plays, IQ 70 | baseline | home | Inside ball | 51.1% ± 1.5% | 2.16 | 74.3% | 7.3% | 0.0% | 8.7% | 9.7% | 6.0 ± 0.2 | 7.2 ± 0.2 | 7.1 ± 0.1 | 10.1% | 11.0% | 11.4% |
| Balanced, direct plays, IQ 70 | baseline | home | Short-side raid | 51.1% ± 1.5% | 0.87 | 69.6% | 7.0% | 0.1% | 10.2% | 13.0% | 7.7 ± 0.3 | 7.2 ± 0.1 | 7.2 ± 0.1 | 13.5% | 10.1% | 10.4% |
| Tight, direct plays, IQ 70 | baseline | home | Block play | 50.8% ± 1.5% | 3.14 | 77.7% | 4.0% | 0.0% | 11.0% | 7.2% | 7.0 ± 0.2 | 8.2 ± 0.2 | 7.9 ± 0.1 | 2.4% | 2.2% | 2.1% |
| Tight, direct plays, IQ 70 | baseline | home | Inside ball | 50.8% ± 1.5% | 2.15 | 78.0% | 3.4% | 0.0% | 9.6% | 9.1% | 6.5 ± 0.2 | 7.1 ± 0.2 | 6.8 ± 0.1 | 10.1% | 10.7% | 9.7% |
| Tight, direct plays, IQ 70 | baseline | home | Short-side raid | 50.8% ± 1.5% | 0.92 | 70.9% | 8.8% | 0.0% | 10.9% | 9.4% | 7.4 ± 0.3 | 7.3 ± 0.1 | 7.0 ± 0.1 | 12.6% | 9.7% | 8.9% |
| Expansive, width plays, IQ 70 | baseline | home | Cut-out to the winger | 52.0% ± 1.5% | 2.49 | 58.1% | 11.6% | 1.0% | 7.4% | 21.9% | 12.1 ± 0.2 | 8.2 ± 0.2 | 7.6 ± 0.1 | 8.6% | 6.1% | 5.8% |
| Expansive, width plays, IQ 70 | baseline | home | Second-man play | 52.0% ± 1.5% | 2.58 | 46.4% | 10.0% | 0.0% | 21.2% | 22.4% | 7.7 ± 0.2 | 7.9 ± 0.1 | 7.4 ± 0.1 | 5.3% | 5.4% | 5.2% |
| Expansive, width plays, IQ 70 | baseline | home | Block shift | 52.0% ± 1.5% | 0.59 | 45.8% | 11.6% | 0.0% | 24.1% | 18.5% | 7.6 ± 0.4 | 7.0 ± 0.1 | 7.0 ± 0.1 | 14.1% | 12.3% | 12.1% |
| Kick-chase, kicking plays, IQ 70 | baseline | home | Kick-pass to the corner | 57.4% ± 1.5% | 1.73 | 84.0% | 10.5% | 0.0% | 0.3% | 5.2% | — | — | — | 20.0% | 18.8% | 18.7% |
| Kick-chase, kicking plays, IQ 70 | baseline | home | Chip and chase | 57.4% ± 1.5% | 1.69 | 83.4% | 11.9% | 0.0% | 0.0% | 4.7% | — | — | — | 1.0% | 1.7% | 2.1% |
| All-out, razzle plays, IQ 70 | baseline | home | The long ball | 51.7% ± 1.5% | 1.66 | 72.8% | 3.6% | 0.7% | 2.8% | 20.2% | 8.5 ± 0.2 | 6.3 ± 0.4 | 7.1 ± 0.2 | 6.4% | 5.3% | 5.4% |
| All-out, razzle plays, IQ 70 | baseline | home | The Rambo | 51.7% ± 1.5% | 0.56 | 88.4% | 3.2% | 0.0% | 0.0% | 8.4% | 7.4 ± 0.3 | 8.3 ± 0.5 | 7.5 ± 0.2 | 20.7% | 27.6% | 21.1% |
| Block play alone, IQ 70 | baseline | home | Block play | 48.6% ± 1.5% | 3.87 | 79.0% | 3.4% | 0.0% | 9.9% | 7.7% | 7.3 ± 0.1 | 8.1 ± 0.1 | 7.8 ± 0.1 | 2.8% | 2.2% | 2.3% |
| Inside ball alone, IQ 70 | baseline | home | Inside ball | 47.8% ± 1.5% | 3.29 | 79.1% | 3.9% | 0.0% | 7.7% | 9.2% | 6.9 ± 0.1 | 7.4 ± 0.1 | 7.1 ± 0.1 | 8.8% | 8.9% | 8.3% |
| Short-side raid alone, IQ 70 | baseline | home | Short-side raid | 51.8% ± 1.5% | 1.76 | 75.7% | 3.5% | 0.0% | 7.9% | 12.9% | 8.6 ± 0.2 | 7.8 ± 0.1 | 7.6 ± 0.1 | 14.9% | 11.5% | 10.8% |
| Cut-out to the winger alone, IQ 70 | baseline | home | Cut-out to the winger | 55.5% ± 1.5% | 3.48 | 58.6% | 10.8% | 1.0% | 7.7% | 22.0% | 11.8 ± 0.2 | 7.5 ± 0.1 | 7.3 ± 0.1 | 9.6% | 6.6% | 6.4% |
| Second-man play alone, IQ 70 | baseline | home | Second-man play | 50.0% ± 1.5% | 3.93 | 47.6% | 10.9% | 0.0% | 24.2% | 17.4% | 7.7 ± 0.1 | 7.4 ± 0.1 | 7.3 ± 0.1 | 6.5% | 5.9% | 6.0% |
| Block shift alone, IQ 70 | baseline | home | Block shift | 52.9% ± 1.5% | 1.32 | 48.2% | 11.0% | 0.2% | 21.1% | 19.5% | 8.1 ± 0.2 | 7.0 ± 0.1 | 6.8 ± 0.1 | 13.5% | 10.8% | 11.0% |
| Kick-pass to the corner alone, IQ 70 | baseline | home | Kick-pass to the corner | 57.2% ± 1.5% | 1.90 | 84.1% | 10.7% | 0.0% | 0.2% | 4.9% | — | — | — | 20.4% | 17.2% | 16.0% |
| Chip and chase alone, IQ 70 | baseline | home | Chip and chase | 53.2% ± 1.5% | 1.83 | 85.4% | 10.1% | 0.0% | 0.0% | 4.4% | — | — | — | 1.0% | 1.4% | 2.0% |
| The Rambo alone, IQ 70 | baseline | home | The Rambo | 48.1% ± 1.5% | 1.30 | 93.3% | 3.4% | 0.0% | 0.0% | 3.3% | 6.7 ± 0.2 | 6.9 ± 0.4 | 6.6 ± 0.2 | 14.8% | 16.1% | 14.7% |
| The long ball alone, IQ 70 | baseline | home | The long ball | 50.3% ± 1.5% | 1.75 | 70.0% | 3.7% | 0.6% | 2.7% | 23.0% | 8.1 ± 0.2 | 6.9 ± 0.3 | 7.0 ± 0.2 | 6.1% | 7.3% | 6.3% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Block play | 46.9% ± 1.5% | 2.82 | 71.0% | 13.5% | 0.1% | 8.4% | 7.0% | 7.6 ± 0.2 | 8.9 ± 0.2 | 8.9 ± 0.1 | 3.0% | 2.8% | 2.6% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Short-side raid | 46.9% ± 1.5% | 0.84 | 63.6% | 16.1% | 0.0% | 8.3% | 12.0% | 7.6 ± 0.3 | 7.6 ± 0.1 | 7.6 ± 0.1 | 14.5% | 12.3% | 11.8% |
| Balanced, direct plays, IQ 50 v 60 | baseline | home | Inside ball | 46.9% ± 1.5% | 2.31 | 73.8% | 9.6% | 0.0% | 7.5% | 9.1% | 6.6 ± 0.2 | 7.8 ± 0.2 | 7.8 ± 0.1 | 9.6% | 11.7% | 11.4% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Short-side raid | 47.6% ± 1.5% | 0.89 | 64.1% | 15.9% | 0.0% | 8.6% | 11.3% | 7.4 ± 0.3 | 7.5 ± 0.1 | 7.3 ± 0.1 | 12.6% | 11.5% | 11.1% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Block play | 47.6% ± 1.5% | 3.04 | 74.2% | 9.0% | 0.0% | 9.9% | 6.9% | 7.5 ± 0.2 | 8.8 ± 0.2 | 8.4 ± 0.1 | 3.0% | 2.7% | 2.5% |
| Tight, direct plays, IQ 50 v 60 | baseline | home | Inside ball | 47.6% ± 1.5% | 2.25 | 78.6% | 4.8% | 0.0% | 8.0% | 8.6% | 6.6 ± 0.2 | 7.6 ± 0.2 | 7.1 ± 0.1 | 9.7% | 11.2% | 10.7% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Second-man play | 51.3% ± 1.5% | 2.52 | 37.0% | 28.8% | 0.1% | 15.8% | 18.3% | 7.5 ± 0.2 | 8.2 ± 0.1 | 7.9 ± 0.1 | 5.4% | 6.7% | 6.3% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Cut-out to the winger | 51.3% ± 1.5% | 2.47 | 49.9% | 22.2% | 0.9% | 6.8% | 20.3% | 11.4 ± 0.2 | 8.5 ± 0.2 | 8.0 ± 0.1 | 8.9% | 7.1% | 6.4% |
| Expansive, width plays, IQ 50 v 60 | baseline | home | Block shift | 51.3% ± 1.5% | 0.59 | 33.3% | 32.0% | 0.0% | 15.6% | 19.0% | 6.9 ± 0.3 | 7.3 ± 0.1 | 7.2 ± 0.1 | 13.9% | 14.3% | 13.2% |
| Kick-chase, kicking plays, IQ 50 v 60 | baseline | home | Chip and chase | 53.2% ± 1.5% | 1.62 | 71.3% | 23.6% | 0.0% | 0.0% | 5.1% | — | — | — | 1.1% | 1.0% | 2.3% |
| Kick-chase, kicking plays, IQ 50 v 60 | baseline | home | Kick-pass to the corner | 53.2% ± 1.5% | 1.62 | 73.9% | 21.2% | 0.0% | 0.0% | 4.9% | — | — | — | 22.2% | 16.5% | 19.5% |
| All-out, razzle plays, IQ 50 v 60 | baseline | home | The long ball | 45.9% ± 1.5% | 1.65 | 54.3% | 28.9% | 0.5% | 1.0% | 15.4% | 7.6 ± 0.2 | 7.3 ± 0.5 | 7.4 ± 0.2 | 4.9% | 9.2% | 6.3% |
| All-out, razzle plays, IQ 50 v 60 | baseline | home | The Rambo | 45.9% ± 1.5% | 0.52 | 72.6% | 20.3% | 0.2% | 0.0% | 6.9% | 6.9 ± 0.3 | 8.1 ± 0.5 | 7.9 ± 0.2 | 17.5% | 27.4% | 25.0% |

## Balanced, direct plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.2 ↓ | 8.6 ↓ | 2.1 | 17.1 | 0.3 | 2.7 ↓ | 4.0 ↓ | 4.8 ↓ | 5.1 ✓ | 0.3 | 26.6 | 5.8 | 0.6 | 0.8 | 53.6 | 4.1 | 1.9 | 0.5 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.6 | 51.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.5 | 0.4 | 0.1 | 75.9 ✓ | 1.170 | 0.260 ✓ | 0.050 ✓ | 0.316 ↑ | 0.544 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.5 | 0.1 | 0.8 | 0.6 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.7 | 1.5 | 0.2 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.0 | 424.9 | 5.5 | 2.3 | 0.8 | 0.5 | 50% (3% drawn) | 47.0% (3.8% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 43 | 15 | 2.3 | 7.8 | 7.8 | — | 4.39 | 4.19 | 13 | 5 | 4 | 16 | 17 | 44 | 54 | 24 | 21 | 30 | 5.2 | 0.81 | 32.3 | 8.5 | 5.6 |

_Tries 5.1 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/171 | 5.3% | 12.9 (9) | 9.5 (162) | 0/9 | 50/162 |
| baseline | 20m | 10/32 | 31.3% | 17.6 (10) | 16.0 (22) | 1/10 | 10/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1982 | 2 | 169 | 145/500 (29.0%) | 120 | 2 | 12 | 11 | 16 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.2% | 25.298 | 4.866 | 0.408 | 0.134 | 0.848 | 0.248 | 0.444 | 0.714 | 0.160 | 0.362 | 0.488 | 0.686 | 0.410 | 0.756 | 0.726 | 0.478 | 54.6% | 24.5% | 20.9% |
| After | 500 | 49.8% | 26.640 | 5.126 | 0.372 | 0.110 | 0.752 | 0.338 | 0.498 | 0.798 | 0.146 | 0.360 | 0.416 | 0.634 | 0.406 | 0.676 | 0.762 | 0.440 | 54.4% | 24.3% | 21.3% |

**Changed since the previous run:** baseline: lineBreaks 8.2 → 8.6 (+0.4*); baseline: breaks 16.4 → 17.1 (+0.7*); baseline: tries 4.9 → 5.1 (+0.3*); baseline: points 25.3 → 26.6 (+1.3*); baseline: stands 0.2 → 0.3 (+0.1*); baseline: elapsedSeconds 420.8 → 424.9 (+4.1*)

## Tight, direct plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.0 ↓ | 7.6 ↓ | 1.8 | 17.3 | 0.3 | 2.3 ↓ | 3.7 ↓ | 4.9 ↓ | 4.9 ✓ | 0.3 | 25.8 | 6.7 | 0.6 | 0.8 | 53.6 | 4.8 | 2.3 | 0.5 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.4 | 0.2 | 0.6 | 62.2 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.5 | 0.4 | 0.1 | 78.1 ✓ | 1.362 | 0.282 ✓ | 0.036 ↓ | 0.336 ↑ | 0.708 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 1.0 | 0.5 | 0.6 | 0.4 | 1.2 | 0.4 | 0.3 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 50.3 | 420.9 | 4.6 | 1.7 | 0.5 | 0.4 | 50% (4% drawn) | 47.2% (4.3% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 48 | 17 | 2.4 | 7.9 | 7.9 | — | 3.79 | 3.84 | 11 | 5 | 4 | 17 | 18 | 44 | 54 | 31 | 16 | 29 | 5.3 | 0.48 | 33.6 | 8.6 | 2.1 |

_Tries 4.9 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/143 | 2.8% | 9.1 (4) | 8.6 (139) | 0/4 | 41/139 |
| baseline | 20m | 11/42 | 26.2% | 10.8 (11) | 12.2 (31) | 0/11 | 11/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1957 | 2 | 133 | 119/500 (23.8%) | 80 | 4 | 5 | 19 | 17 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 45.8% | 25.312 | 4.830 | 0.378 | 0.084 | 0.806 | 0.298 | 0.466 | 0.828 | 0.262 | 0.438 | 0.360 | 1.076 | 0.478 | 0.578 | 1.128 | 0.304 | 53.7% | 30.8% | 15.5% |
| After | 500 | 49.6% | 25.774 | 4.914 | 0.366 | 0.082 | 0.752 | 0.266 | 0.478 | 0.846 | 0.238 | 0.438 | 0.346 | 1.002 | 0.492 | 0.562 | 1.156 | 0.358 | 53.6% | 30.6% | 15.9% |

**Changed since the previous run:** nothing beyond noise.

## Expansive, width plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.8 ↓ | 7.5 ↓ | 2.3 | 16.4 | 0.3 | 3.0 ↓ | 4.0 ↓ | 4.0 ↓ | 4.9 ✓ | 0.3 | 25.1 | 6.5 | 0.6 | 0.7 | 51.4 | 4.5 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 44.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.3 | 0.4 | 0.1 | 74.6 ✓ | 0.772 | 0.200 ✓ | 0.024 ↓ | 0.154 ↑ | 0.394 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.4 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.3 | 50.6 | 419.4 | 5.1 | 2.1 | 0.7 | 0.4 | 50% (5% drawn) | 51.0% (4.9% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 51 | 15 | 2.3 | 7.9 | 7.9 | — | 3.81 | 3.70 | 11 | 5 | 6 | 16 | 16 | 45 | 43 | 31 | 26 | 29 | 5.6 | 0.41 | 33.4 | 9.7 | 3.2 |

_Tries 4.9 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/167 | 3.0% | 12.6 (5) | 8.0 (162) | 1/5 | 39/162 |
| baseline | 20m | 12/39 | 30.8% | 10.5 (12) | 17.2 (27) | 0/12 | 12/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1926 | 2 | 165 | 148/500 (29.6%) | 103 | 3 | 20 | 15 | 12 | 0 | 1 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.0% | 25.166 | 4.856 | 0.410 | 0.114 | 0.792 | 0.272 | 0.376 | 0.806 | 0.166 | 0.282 | 0.490 | 0.616 | 0.308 | 0.848 | 0.642 | 0.316 | 44.8% | 28.3% | 26.9% |
| After | 500 | 50.0% | 25.078 | 4.860 | 0.404 | 0.116 | 0.748 | 0.330 | 0.318 | 0.758 | 0.122 | 0.332 | 0.478 | 0.514 | 0.382 | 0.844 | 0.610 | 0.294 | 43.4% | 30.9% | 25.8% |

**Changed since the previous run:** baseline: runDowns 0.5 → 0.6 (+0.1*); baseline: touchFinds 0.2 → 0.2 (-0.1*); baseline: grubberDropouts 0.2 → 0.2 (-0.1*); baseline: bombLeft 0.1 → 0.1 (+0.0*); baseline: lastLong 0.6 → 0.5 (-0.1*)

## Kick-chase, kicking plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 7.4 ↓ | 2.1 | 16.0 | 0.2 | 1.5 ↓ | 4.2 ↓ | 5.9 ↓ | 5.1 ✓ | 0.3 | 26.2 | 5.5 | 0.4 | 0.8 | 56.0 | 4.5 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.0 | 0.0 | 0.0 | 0.5 | 58.4 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.6 | 0.4 | 0.1 | 77.1 ✓ | 0.916 | 0.088 ↓ | 0.032 ↓ | 0.298 ↑ | 0.498 | 0.4 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.8 | 0.6 | 0.5 | 0.4 | 0.4 | 0.6 | 0.4 | 1.2 | 2.8 | 1.7 | 0.1 | 0.3 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.3 | 424.9 | 6.1 | 2.7 | 0.8 | 0.6 | 53% (4% drawn) | 50.9% (5.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 40 | 13 | 2.0 | 8.0 | 8.0 | — | 3.86 | 3.50 | 14 | 0 | 3 | 14 | 20 | 49 | 55 | 29 | 17 | 25 | 5.4 | 2.34 | 31.4 | 6.6 | 2.5 |

_Tries 5.1 and last tackles 4.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/151 | 3.3% | 8.0 (5) | 9.0 (146) | 0/5 | 46/146 |
| baseline | 20m | 1/7 | 14.3% | 8.6 (1) | 12.4 (6) | 0/1 | 3/6 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2258 | 2 | 211 | 179/500 (35.8%) | 140 | 4 | 17 | 23 | 16 | 0 | 0 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 54.0% | 26.182 | 5.100 | 0.320 | 0.080 | 0.812 | 0.418 | 0.440 | 0.666 | 0.036 | 0.422 | 1.266 | 0.578 | 0.472 | 0.394 | 0.612 | 0.340 | 54.3% | 28.9% | 16.8% |
| After | 500 | 53.4% | 26.182 | 5.090 | 0.322 | 0.078 | 0.814 | 0.422 | 0.438 | 0.692 | 0.030 | 0.404 | 1.204 | 0.574 | 0.454 | 0.392 | 0.614 | 0.356 | 54.6% | 28.6% | 16.8% |

**Changed since the previous run:** nothing beyond noise.

## All-out, razzle plays, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.2 ↓ | 8.5 ↓ | 2.2 | 17.9 | 0.2 | 3.7 ↓ | 4.0 ↓ | 3.6 ↓ | 5.4 ✓ | 0.3 | 28.2 | 5.9 | 0.5 | 0.9 | 57.2 | 4.4 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 3.1 | 0.0 | 0.2 | 0.1 | 0.4 | 37.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.7 ✓ | 0.716 | 0.166 ↓ | 0.026 ↓ | 0.162 ↑ | 0.362 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.3 | 2.4 | 1.1 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.6 | 0.3 | 50.0 | 429.9 | 6.1 | 2.7 | 0.9 | 0.6 | 48% (5% drawn) | 46.9% (4.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 44 | 16 | 2.4 | 7.9 | 7.9 | — | 4.43 | 4.08 | 11 | 2 | 13 | 14 | 16 | 45 | 41 | 26 | 33 | 22 | 5.6 | 0.35 | 32.9 | 11.0 | 3.3 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/143 | 2.8% | 8.9 (4) | 8.3 (139) | 0/4 | 37/139 |
| baseline | 20m | 11/35 | 31.4% | 14.5 (11) | 10.5 (24) | 2/11 | 5/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1836 | 2 | 133 | 117/500 (23.4%) | 84 | 1 | 20 | 10 | 12 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.2% | 28.006 | 5.396 | 0.468 | 0.128 | 0.902 | 0.256 | 0.320 | 0.748 | 0.090 | 0.240 | 0.352 | 0.382 | 0.280 | 0.584 | 0.574 | 0.372 | 41.0% | 26.2% | 32.9% |
| After | 500 | 48.4% | 28.188 | 5.416 | 0.472 | 0.106 | 0.932 | 0.266 | 0.314 | 0.702 | 0.098 | 0.248 | 0.334 | 0.414 | 0.290 | 0.570 | 0.586 | 0.366 | 41.3% | 26.2% | 32.5% |

**Changed since the previous run:** nothing beyond noise.

## Block play alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.0 ↓ | 7.3 ↓ | 1.8 | 16.7 | 0.3 | 2.2 ↓ | 3.8 ↓ | 5.1 ↓ | 4.8 ✓ | 0.3 | 25.2 | 6.4 | 0.5 | 0.8 | 53.6 | 5.1 | 2.5 | 0.6 | 0.3 | 0.0 | 0.0 | 2.7 | 0.1 | 0.4 | 0.2 | 0.6 | 63.8 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.9 | 0.4 | 0.0 | 77.6 ✓ | 1.348 | 0.278 ✓ | 0.042 ↓ | 0.374 ↑ | 0.654 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.3 | 1.1 | 0.5 | 0.3 | 2.8 | 1.6 | 0.2 | 0.4 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 49.8 | 419.9 | 4.9 | 1.7 | 0.5 | 0.4 | 43% (7% drawn) | 45.4% (5.4% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.48 | 46 | 12 | 1.9 | 7.8 | 7.8 | — | 3.63 | 3.63 | 12 | 0 | 4 | 17 | 19 | 48 | 54 | 29 | 17 | 27 | 5.3 | 0.51 | 33.6 | 8.5 | 1.8 |

_Tries 4.8 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/152 | 2.0% | 9.3 (3) | 9.3 (149) | 0/3 | 43/149 |
| baseline | 20m | 15/48 | 31.3% | 9.6 (15) | 16.3 (33) | 0/15 | 15/33 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1969 | 2 | 139 | 126/500 (25.2%) | 78 | 5 | 5 | 30 | 12 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 45.6% | 24.526 | 4.716 | 0.366 | 0.068 | 0.758 | 0.254 | 0.562 | 0.782 | 0.248 | 0.488 | 0.320 | 1.056 | 0.530 | 0.560 | 1.228 | 0.334 | 54.4% | 30.2% | 15.4% |
| After | 500 | 42.8% | 25.152 | 4.838 | 0.360 | 0.084 | 0.752 | 0.278 | 0.526 | 0.812 | 0.228 | 0.486 | 0.348 | 1.060 | 0.538 | 0.558 | 1.150 | 0.304 | 54.4% | 29.1% | 16.5% |

**Changed since the previous run:** nothing beyond noise.

## Inside ball alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.2 ↓ | 7.5 ↓ | 1.9 | 16.8 | 0.3 | 2.1 ↓ | 3.6 ↓ | 5.1 ↓ | 4.8 ✓ | 0.3 | 25.2 | 6.6 | 0.5 | 0.7 | 49.6 | 5.1 | 2.4 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.4 | 0.2 | 0.6 | 64.6 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 2.0 | 0.4 | 0.1 | 78.8 ✓ | 1.450 | 0.316 ↑ | 0.046 ↓ | 0.376 ↑ | 0.712 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.3 | 1.3 | 0.4 | 0.3 | 2.9 | 1.6 | 0.2 | 0.3 | 0.2 | 2.4 | 0.1 | 2.2 | 0.3 | 49.9 | 419.7 | 4.9 | 1.7 | 0.6 | 0.4 | 52% (3% drawn) | 49.4% (4.9% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 48 | 15 | 2.3 | 8.0 | 8.0 | — | 3.77 | 3.76 | 12 | 4 | 5 | 17 | 18 | 44 | 55 | 29 | 16 | 26 | 5.4 | 0.50 | 33.7 | 8.4 | 1.5 |

_Tries 4.8 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/168 | 1.8% | 13.1 (3) | 9.7 (165) | 1/3 | 63/165 |
| baseline | 20m | 9/36 | 25.0% | 16.6 (9) | 14.9 (27) | 2/9 | 8/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1897 | 2 | 132 | 123/500 (24.6%) | 89 | 4 | 9 | 14 | 13 | 0 | 0 | 3 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.6% | 24.832 | 4.782 | 0.310 | 0.082 | 0.740 | 0.288 | 0.582 | 0.782 | 0.212 | 0.488 | 0.340 | 1.062 | 0.544 | 0.576 | 1.246 | 0.342 | 56.1% | 27.6% | 16.3% |
| After | 500 | 52.0% | 25.160 | 4.836 | 0.314 | 0.090 | 0.694 | 0.264 | 0.538 | 0.818 | 0.248 | 0.444 | 0.320 | 1.056 | 0.498 | 0.590 | 1.256 | 0.340 | 55.0% | 28.9% | 16.1% |

**Changed since the previous run:** nothing beyond noise.

## Short-side raid alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 41.7 ↓ | 9.0 ↓ | 2.5 | 18.2 | 0.2 | 3.6 ↓ | 4.2 ↓ | 3.7 ↓ | 5.6 ✓ | 0.4 | 29.3 | 5.9 | 0.6 | 0.8 | 56.2 | 4.4 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 3.2 | 0.1 | 0.2 | 0.1 | 0.4 | 39.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 73.6 ✓ | 0.680 | 0.134 ↓ | 0.014 ↓ | 0.180 ↑ | 0.352 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.4 | 0.3 | 0.6 | 0.4 | 0.5 | 0.3 | 0.3 | 2.4 | 1.1 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.6 | 0.4 | 50.3 | 433.8 | 6.1 | 2.7 | 0.9 | 0.6 | 53% (5% drawn) | 50.6% (4.8% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 40 | 13 | 2.3 | 8.1 | 8.1 | — | 4.67 | 4.36 | 9 | 3 | 13 | 14 | 14 | 46 | 43 | 27 | 30 | 22 | 5.6 | 0.36 | 32.6 | 13.2 | 6.3 |

_Tries 5.6 and last tackles 5.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/152 | 3.3% | 9.2 (5) | 9.7 (147) | 0/5 | 50/147 |
| baseline | 20m | 6/30 | 20.0% | 15.5 (6) | 12.6 (24) | 1/6 | 13/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1864 | 2 | 134 | 125/500 (25.0%) | 79 | 1 | 15 | 14 | 15 | 0 | 0 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.6% | 27.882 | 5.356 | 0.458 | 0.130 | 0.864 | 0.252 | 0.332 | 0.758 | 0.090 | 0.264 | 0.348 | 0.368 | 0.300 | 0.570 | 0.556 | 0.400 | 41.8% | 26.7% | 31.5% |
| After | 500 | 53.0% | 29.270 | 5.610 | 0.444 | 0.130 | 0.834 | 0.268 | 0.310 | 0.772 | 0.102 | 0.266 | 0.344 | 0.396 | 0.314 | 0.580 | 0.546 | 0.394 | 42.6% | 27.1% | 30.3% |

**Changed since the previous run:** baseline: tries 5.4 → 5.6 (+0.3*); baseline: points 27.9 → 29.3 (+1.4*)

## Cut-out to the winger alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.6 ↓ | 7.7 ↓ | 2.3 | 16.4 | 0.3 | 2.9 ↓ | 4.0 ↓ | 4.2 ↓ | 5.0 ✓ | 0.3 | 25.5 | 6.5 | 0.6 | 0.8 | 54.4 | 4.7 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 46.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.3 | 0.4 | 0.1 | 74.5 ✓ | 0.838 | 0.210 ✓ | 0.028 ↓ | 0.200 ↑ | 0.400 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.5 | 0.3 | 2.6 | 0.2 | 2.5 | 0.3 | 50.6 | 422.1 | 5.4 | 2.1 | 0.7 | 0.5 | 51% (6% drawn) | 50.5% (5.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 47 | 12 | 2.1 | 8.1 | 8.1 | — | 3.97 | 3.69 | 11 | 4 | 5 | 15 | 17 | 46 | 45 | 29 | 26 | 25 | 5.7 | 0.44 | 33.4 | 7.6 | 3.5 |

_Tries 5.0 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/146 | 2.1% | 12.0 (3) | 8.5 (143) | 0/3 | 35/143 |
| baseline | 20m | 7/49 | 14.3% | 9.8 (7) | 19.8 (42) | 0/7 | 21/42 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1921 | 2 | 140 | 129/500 (25.8%) | 88 | 2 | 19 | 15 | 10 | 0 | 0 | 6 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.8% | 25.776 | 5.034 | 0.428 | 0.122 | 0.784 | 0.294 | 0.372 | 0.804 | 0.134 | 0.298 | 0.494 | 0.552 | 0.334 | 0.838 | 0.676 | 0.342 | 44.6% | 30.5% | 24.9% |
| After | 500 | 51.2% | 25.514 | 4.952 | 0.452 | 0.122 | 0.780 | 0.280 | 0.340 | 0.760 | 0.128 | 0.324 | 0.508 | 0.544 | 0.364 | 0.870 | 0.666 | 0.326 | 45.3% | 28.9% | 25.8% |

**Changed since the previous run:** baseline: runDowns 0.5 → 0.6 (+0.1*); baseline: sixAgains 0.6 → 0.5 (-0.1*); baseline: completion 75.8 → 74.5 (-1.4*)

## Second-man play alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.7 ↓ | 2.2 | 16.9 | 0.3 | 2.9 ↓ | 3.9 ↓ | 4.2 ↓ | 5.0 ✓ | 0.3 | 25.9 | 6.6 | 0.5 | 0.8 | 52.6 | 4.6 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 47.6 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.4 | 0.4 | 0.1 | 76.0 ✓ | 0.818 | 0.192 ↓ | 0.018 ↓ | 0.192 ↑ | 0.416 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.4 | 0.8 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.4 | 50.6 | 422.4 | 5.2 | 2.0 | 0.6 | 0.4 | 49% (5% drawn) | 48.0% (4.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 48 | 15 | 2.1 | 8.0 | 8.0 | — | 3.87 | 3.82 | 11 | 2 | 5 | 15 | 19 | 47 | 46 | 28 | 26 | 26 | 5.7 | 0.46 | 33.4 | 6.3 | 3.5 |

_Tries 5.0 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/176 | 1.7% | 12.0 (3) | 8.6 (173) | 0/3 | 38/173 |
| baseline | 20m | 10/41 | 24.4% | 10.0 (10) | 17.2 (31) | 0/10 | 13/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1957 | 2 | 141 | 127/500 (25.4%) | 95 | 1 | 16 | 16 | 9 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.4% | 25.218 | 4.818 | 0.438 | 0.110 | 0.832 | 0.298 | 0.354 | 0.842 | 0.142 | 0.332 | 0.488 | 0.586 | 0.362 | 0.846 | 0.664 | 0.350 | 45.4% | 29.1% | 25.5% |
| After | 500 | 48.6% | 25.942 | 4.970 | 0.382 | 0.102 | 0.786 | 0.282 | 0.352 | 0.778 | 0.146 | 0.328 | 0.498 | 0.612 | 0.362 | 0.848 | 0.658 | 0.342 | 45.9% | 28.0% | 26.0% |

**Changed since the previous run:** baseline: dummyPasses 4.9 → 4.6 (-0.3*); baseline: sixAgains 0.6 → 0.5 (-0.1*)

## Block shift alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.1 ↓ | 7.8 ↓ | 2.4 | 16.2 | 0.2 | 3.0 ↓ | 4.0 ↓ | 4.3 ↓ | 4.9 ✓ | 0.3 | 25.4 | 6.4 | 0.5 | 0.8 | 54.6 | 4.9 | 2.4 | 0.6 | 0.3 | 0.0 | 0.1 | 2.7 | 0.0 | 0.2 | 0.2 | 0.5 | 48.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 1.5 | 0.4 | 0.1 | 75.3 ✓ | 0.808 | 0.184 ↓ | 0.028 ↓ | 0.220 ↑ | 0.376 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.7 | 0.6 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.4 | 50.5 | 421.6 | 5.6 | 2.1 | 0.7 | 0.5 | 52% (4% drawn) | 50.9% (3.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 45 | 15 | 2.3 | 8.1 | 8.1 | — | 4.01 | 3.76 | 11 | 2 | 5 | 16 | 19 | 47 | 46 | 26 | 27 | 22 | 5.9 | 0.41 | 32.7 | 5.6 | 3.0 |

_Tries 4.9 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 7/152 | 4.6% | 10.5 (7) | 8.6 (145) | 1/7 | 47/145 |
| baseline | 20m | 11/41 | 26.8% | 11.2 (11) | 22.0 (30) | 0/11 | 20/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1936 | 2 | 147 | 133/500 (26.6%) | 96 | 2 | 11 | 21 | 12 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.0% | 25.444 | 4.874 | 0.426 | 0.118 | 0.794 | 0.254 | 0.350 | 0.756 | 0.164 | 0.342 | 0.538 | 0.662 | 0.402 | 0.940 | 0.612 | 0.336 | 46.1% | 27.7% | 26.3% |
| After | 500 | 52.0% | 25.434 | 4.908 | 0.460 | 0.120 | 0.826 | 0.294 | 0.366 | 0.724 | 0.174 | 0.342 | 0.516 | 0.604 | 0.376 | 0.908 | 0.680 | 0.342 | 46.5% | 26.4% | 27.1% |

**Changed since the previous run:** nothing beyond noise.

## Kick-pass to the corner alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.4 ↓ | 7.3 ↓ | 2.1 | 15.8 | 0.2 | 1.5 ↓ | 4.2 ↓ | 5.7 ↓ | 5.0 ✓ | 0.3 | 25.9 | 5.4 | 0.5 | 0.7 | 53.2 | 4.5 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.0 | 0.1 | 0.0 | 0.5 | 62.7 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.3 | 0.4 | 0.1 | 76.8 ✓ | 1.046 | 0.090 ↓ | 0.030 ↓ | 0.336 ↑ | 0.590 | 0.4 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.2 | 0.9 | 0.7 | 0.6 | 0.7 | 0.3 | 0.7 | 0.5 | 1.4 | 2.9 | 1.7 | 0.2 | 0.4 | 0.2 | 2.7 | 0.2 | 2.5 | 0.4 | 50.9 | 424.0 | 6.2 | 2.6 | 0.8 | 0.5 | 56% (5% drawn) | 53.2% (4.0% drawn) | 0.67 | 97%/97% |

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
| baseline | 2285 | 2 | 210 | 179/500 (35.8%) | 139 | 4 | 18 | 16 | 16 | 0 | 1 | 16 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 56.2% | 25.864 | 5.026 | 0.376 | 0.106 | 0.736 | 0.420 | 0.482 | 0.772 | 0.044 | 0.500 | 1.432 | 0.728 | 0.562 | 0.690 | 0.670 | 0.268 | 60.8% | 25.9% | 13.4% |
| After | 500 | 56.2% | 25.888 | 5.030 | 0.376 | 0.106 | 0.736 | 0.420 | 0.482 | 0.772 | 0.044 | 0.500 | 1.432 | 0.728 | 0.562 | 0.688 | 0.670 | 0.268 | 60.8% | 25.9% | 13.4% |

**Changed since the previous run:** nothing beyond noise.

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

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.4% | 25.468 | 4.906 | 0.374 | 0.088 | 0.822 | 0.300 | 0.722 | 0.770 | 0.028 | 0.382 | 0.316 | 0.540 | 0.438 | 0.452 | 0.904 | 0.414 | 58.1% | 26.6% | 15.3% |
| After | 500 | 48.4% | 25.468 | 4.906 | 0.374 | 0.088 | 0.822 | 0.300 | 0.722 | 0.770 | 0.028 | 0.382 | 0.316 | 0.540 | 0.438 | 0.452 | 0.904 | 0.414 | 58.1% | 26.6% | 15.3% |

**Changed since the previous run:** nothing beyond noise.

## The Rambo alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 8.6 ↓ | 2.3 | 18.0 | 0.2 | 3.7 ↓ | 4.1 ↓ | 3.7 ↓ | 5.4 ✓ | 0.3 | 27.9 | 5.8 | 0.6 | 0.9 | 60.2 | 4.6 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 3.0 | 0.0 | 0.1 | 0.1 | 0.4 | 36.8 | 0.8 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.6 | 0.4 | 0.1 | 74.2 ✓ | 0.690 | 0.162 ↓ | 0.016 ↓ | 0.162 ↑ | 0.350 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.1 | 0.6 | 0.4 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.4 | 2.3 | 1.1 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.6 | 0.4 | 50.0 | 429.4 | 6.2 | 2.7 | 0.9 | 0.6 | 47% (5% drawn) | 46.3% (4.8% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.66 | 42 | 14 | 2.3 | 8.0 | 8.0 | — | 4.57 | 4.06 | 10 | 2 | 13 | 14 | 17 | 44 | 41 | 26 | 33 | 22 | 5.7 | 0.38 | 32.8 | 8.3 | 2.4 |

_Tries 5.4 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/146 | 2.1% | 8.5 (3) | 8.1 (143) | 0/3 | 35/143 |
| baseline | 20m | 7/30 | 23.3% | 14.4 (7) | 14.5 (23) | 0/7 | 14/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1807 | 2 | 131 | 117/500 (23.4%) | 74 | 4 | 18 | 10 | 18 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.4% | 27.744 | 5.354 | 0.494 | 0.144 | 0.918 | 0.258 | 0.310 | 0.696 | 0.106 | 0.244 | 0.356 | 0.392 | 0.270 | 0.594 | 0.546 | 0.374 | 40.4% | 26.4% | 33.2% |
| After | 500 | 47.4% | 27.922 | 5.390 | 0.476 | 0.130 | 0.918 | 0.262 | 0.314 | 0.690 | 0.106 | 0.242 | 0.356 | 0.392 | 0.266 | 0.592 | 0.552 | 0.374 | 40.6% | 26.4% | 33.1% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 50

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.0 ↓ | 8.5 ↓ | 2.3 | 18.0 | 0.2 | 3.8 ↓ | 4.1 ↓ | 3.6 ↓ | 5.4 ✓ | 0.3 | 28.1 | 5.9 | 0.6 | 0.9 | 58.0 | 4.4 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 3.0 | 0.0 | 0.1 | 0.1 | 0.4 | 38.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.4 | 1.0 | 0.4 | 0.1 | 73.2 ✓ | 0.682 | 0.140 ↓ | 0.028 ↓ | 0.172 ↑ | 0.342 | 0.2 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.4 | 0.3 | 0.5 | 0.4 | 0.5 | 0.3 | 0.3 | 2.4 | 1.1 | 0.1 | 0.4 | 0.3 | 2.7 | 0.2 | 2.6 | 0.4 | 50.2 | 429.5 | 6.1 | 2.7 | 0.9 | 0.6 | 49% (6% drawn) | 46.4% (5.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 44 | 14 | 2.3 | 8.0 | 8.0 | — | 4.37 | 4.13 | 10 | 1 | 13 | 14 | 16 | 46 | 41 | 26 | 32 | 22 | 5.6 | 0.35 | 32.9 | 10.2 | 4.0 |

_Tries 5.4 and last tackles 5.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/141 | 2.1% | 7.5 (3) | 8.8 (138) | 0/3 | 42/138 |
| baseline | 20m | 13/40 | 32.5% | 13.7 (13) | 10.9 (27) | 1/13 | 7/27 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1808 | 2 | 124 | 106/500 (21.2%) | 82 | 0 | 14 | 11 | 12 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.4% | 27.866 | 5.392 | 0.444 | 0.114 | 0.870 | 0.244 | 0.318 | 0.760 | 0.078 | 0.242 | 0.358 | 0.378 | 0.280 | 0.590 | 0.576 | 0.400 | 41.4% | 26.4% | 32.2% |
| After | 500 | 49.0% | 28.098 | 5.414 | 0.434 | 0.106 | 0.920 | 0.248 | 0.318 | 0.710 | 0.092 | 0.262 | 0.304 | 0.424 | 0.306 | 0.536 | 0.546 | 0.392 | 41.3% | 26.3% | 32.4% |

**Changed since the previous run:** baseline: fieldGoals 0.1 → 0.0 (-0.0*)

## Balanced, direct plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.9 ↓ | 8.1 ↓ | 2.1 | 15.2 | 0.1 | 2.8 ↓ | 4.2 ↓ | 4.7 ↓ | 4.6 ✓ | 0.3 | 23.9 | 6.1 | 0.5 | 0.8 | 52.8 | 4.2 | 1.9 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.3 | 0.2 | 0.6 | 52.8 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.8 | 0.4 | 0.1 | 74.3 ✓ | 1.130 | 0.276 ✓ | 0.038 ↓ | 0.268 ↑ | 0.548 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.7 | 1.4 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.6 | 0.3 | 49.4 | 417.9 | 1.4 | 0.5 | 0.2 | 0.1 | 45% (5% drawn) | 44.2% (6.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 44 | 13 | 1.9 | 7.9 | 7.9 | — | 4.17 | 3.89 | 13 | 5 | 5 | 16 | 15 | 46 | 54 | 25 | 22 | 29 | 5.3 | 0.70 | 32.5 | 9.0 | 2.6 |

_Tries 4.6 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/146 | 4.1% | 11.6 (6) | 8.9 (140) | 0/6 | 43/140 |
| baseline | 20m | 12/35 | 34.3% | 14.7 (12) | 15.8 (23) | 1/12 | 11/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2020 | 2 | 153 | 140/500 (28.0%) | 95 | 1 | 17 | 13 | 13 | 0 | 1 | 13 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 44.2% | 23.840 | 4.580 | 0.344 | 0.104 | 0.800 | 0.304 | 0.452 | 0.712 | 0.208 | 0.384 | 0.432 | 0.712 | 0.436 | 0.728 | 0.822 | 0.388 | 55.0% | 24.3% | 20.8% |
| After | 500 | 45.2% | 23.890 | 4.632 | 0.422 | 0.132 | 0.782 | 0.306 | 0.466 | 0.778 | 0.190 | 0.374 | 0.444 | 0.700 | 0.410 | 0.710 | 0.786 | 0.388 | 53.5% | 24.9% | 21.6% |

**Changed since the previous run:** baseline: sidesWithTwoKicks 1.5 → 1.4 (-0.1*); baseline: trySavers 0.3 → 0.4 (+0.1*)

## Tight, direct plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.5 ↓ | 7.1 ↓ | 1.8 | 15.9 | 0.1 | 2.3 ↓ | 3.7 ↓ | 5.0 ↓ | 4.5 ✓ | 0.3 | 23.5 | 6.8 | 0.5 | 0.7 | 49.8 | 4.9 | 2.2 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.6 | 65.2 | 1.0 | 0.1 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.4 | 0.4 | 0.1 | 77.5 ✓ | 1.336 | 0.290 ✓ | 0.032 ↓ | 0.370 ↑ | 0.644 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.4 | 0.2 | 0.9 | 1.1 | 0.6 | 0.5 | 0.4 | 1.1 | 0.5 | 0.3 | 2.8 | 1.5 | 0.2 | 0.3 | 0.2 | 2.4 | 0.1 | 2.3 | 0.3 | 49.9 | 415.4 | 1.2 | 0.3 | 0.1 | 0.1 | 42% (6% drawn) | 43.6% (5.5% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 51 | 13 | 2.0 | 8.2 | 8.2 | — | 3.53 | 3.54 | 13 | 6 | 4 | 16 | 17 | 45 | 54 | 28 | 17 | 30 | 5.3 | 0.53 | 33.7 | 7.1 | 2.1 |

_Tries 4.5 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/164 | 5.5% | 10.8 (9) | 8.2 (155) | 0/9 | 35/155 |
| baseline | 20m | 16/41 | 39.0% | 11.8 (16) | 12.9 (25) | 0/16 | 12/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1955 | 2 | 141 | 124/500 (24.8%) | 90 | 7 | 12 | 15 | 10 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.8% | 23.286 | 4.448 | 0.372 | 0.102 | 0.734 | 0.280 | 0.564 | 0.792 | 0.264 | 0.454 | 0.286 | 1.088 | 0.500 | 0.514 | 1.240 | 0.384 | 54.4% | 28.3% | 17.3% |
| After | 500 | 42.4% | 23.528 | 4.528 | 0.340 | 0.102 | 0.728 | 0.282 | 0.546 | 0.776 | 0.270 | 0.502 | 0.292 | 1.124 | 0.558 | 0.510 | 1.120 | 0.372 | 54.1% | 28.4% | 17.4% |

**Changed since the previous run:** baseline: runDowns 0.4 → 0.5 (+0.1*); baseline: dummyPasses 5.2 → 4.9 (-0.3*); baseline: dummyBreaks 0.6 → 0.5 (-0.1*)

## Expansive, width plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.7 ↓ | 7.4 ↓ | 2.1 | 14.9 | 0.1 | 3.0 ↓ | 3.9 ↓ | 4.0 ↓ | 4.7 ✓ | 0.3 | 24.1 | 6.5 | 0.6 | 0.8 | 53.4 | 4.6 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.2 | 0.4 | 45.1 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.7 | 0.6 | 1.6 | 0.4 | 0.1 | 74.3 ✓ | 0.804 | 0.150 ↓ | 0.040 ↓ | 0.198 ↑ | 0.416 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.1 | 0.1 | 0.7 | 0.6 | 0.3 | 0.8 | 0.4 | 0.7 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.6 | 416.5 | 1.3 | 0.4 | 0.1 | 0.1 | 51% (4% drawn) | 51.1% (4.1% drawn) | 0.66 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 47 | 15 | 2.0 | 7.9 | 7.9 | — | 3.86 | 3.53 | 10 | 6 | 5 | 14 | 19 | 45 | 45 | 28 | 27 | 30 | 5.6 | 0.44 | 33.3 | 8.4 | 1.9 |

_Tries 4.7 and last tackles 6.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/148 | 6.8% | 10.2 (10) | 8.4 (138) | 0/10 | 42/138 |
| baseline | 20m | 11/33 | 33.3% | 14.0 (11) | 18.1 (22) | 2/11 | 10/22 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1957 | 2 | 141 | 127/500 (25.4%) | 92 | 1 | 6 | 18 | 11 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.8% | 23.646 | 4.548 | 0.386 | 0.086 | 0.758 | 0.262 | 0.364 | 0.786 | 0.142 | 0.322 | 0.460 | 0.610 | 0.362 | 0.780 | 0.690 | 0.302 | 44.4% | 28.1% | 27.5% |
| After | 500 | 51.0% | 24.140 | 4.690 | 0.364 | 0.112 | 0.758 | 0.282 | 0.338 | 0.740 | 0.160 | 0.260 | 0.504 | 0.608 | 0.308 | 0.800 | 0.650 | 0.364 | 44.7% | 28.1% | 27.2% |

**Changed since the previous run:** baseline: dummyPasses 4.9 → 4.6 (-0.4*); baseline: fiveEighthKicks 1.3 → 1.1 (-0.2*); baseline: sidesWithTwoKicks 1.3 → 1.2 (-0.1*); baseline: coverMisses 0.2 → 0.2 (+0.1*); baseline: scrumsKnockOn 2.8 → 2.5 (-0.2*)

## Kick-chase, kicking plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.9 ↓ | 7.0 ↓ | 2.1 | 13.6 | 0.1 | 1.6 ↓ | 4.3 ↓ | 6.8 ↓ | 4.7 ✓ | 0.2 | 24.0 | 5.6 | 0.5 | 0.8 | 57.0 | 4.8 | 2.1 | 0.6 | 0.3 | 0.0 | 0.1 | 2.3 | 0.0 | 0.1 | 0.1 | 0.5 | 62.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.5 | 0.3 | 0.1 | 78.2 ✓ | 0.912 | 0.074 ↓ | 0.020 ↓ | 0.314 ↑ | 0.504 | 0.5 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.4 | 0.4 | 0.6 | 0.4 | 1.6 | 2.8 | 1.8 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 50.1 | 419.6 | 1.5 | 0.5 | 0.2 | 0.1 | 50% (6% drawn) | 52.8% (4.9% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 47 | 15 | 2.2 | 7.8 | 7.8 | — | 3.74 | 3.29 | 15 | 0 | 3 | 13 | 24 | 45 | 62 | 24 | 14 | 25 | 5.4 | 3.16 | 30.5 | 7.7 | 3.6 |

_Tries 4.7 and last tackles 4.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/152 | 5.9% | 10.7 (9) | 8.5 (143) | 0/9 | 39/143 |
| baseline | 20m | 5/18 | 27.8% | 14.8 (5) | 15.6 (13) | 0/5 | 10/13 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2453 | 2 | 263 | 211/500 (42.2%) | 174 | 3 | 24 | 26 | 15 | 0 | 1 | 20 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.4% | 24.098 | 4.774 | 0.360 | 0.086 | 0.810 | 0.516 | 0.464 | 0.652 | 0.050 | 0.362 | 1.702 | 0.626 | 0.420 | 0.392 | 0.594 | 0.420 | 62.4% | 24.1% | 13.5% |
| After | 500 | 50.4% | 23.954 | 4.742 | 0.372 | 0.090 | 0.790 | 0.526 | 0.444 | 0.652 | 0.050 | 0.368 | 1.636 | 0.616 | 0.424 | 0.386 | 0.574 | 0.438 | 61.7% | 24.5% | 13.8% |

**Changed since the previous run:** nothing beyond noise.

## All-out, razzle plays, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 8.2 ↓ | 2.3 | 16.3 | 0.1 | 3.8 ↓ | 4.0 ↓ | 3.8 ↓ | 5.0 ✓ | 0.3 | 26.1 | 6.1 | 0.5 | 0.8 | 54.0 | 4.7 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 40.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 72.9 ✓ | 0.728 | 0.146 ↓ | 0.030 ↓ | 0.202 ↑ | 0.350 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.3 | 2.4 | 1.2 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.4 | 50.0 | 424.1 | 1.5 | 0.5 | 0.2 | 0.1 | 49% (5% drawn) | 47.5% (5.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 47 | 14 | 2.4 | 7.9 | 7.9 | — | 4.25 | 3.91 | 10 | 3 | 13 | 14 | 17 | 43 | 44 | 25 | 31 | 22 | 5.7 | 0.37 | 32.6 | 7.0 | 4.7 |

_Tries 5.0 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 5/152 | 3.3% | 9.2 (5) | 8.3 (147) | 0/5 | 46/147 |
| baseline | 20m | 12/50 | 24.0% | 12.3 (12) | 14.7 (38) | 0/12 | 14/38 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1871 | 2 | 131 | 119/500 (23.8%) | 73 | 1 | 12 | 21 | 15 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 51.8% | 26.576 | 5.140 | 0.486 | 0.134 | 0.844 | 0.252 | 0.330 | 0.706 | 0.110 | 0.236 | 0.330 | 0.450 | 0.284 | 0.606 | 0.596 | 0.432 | 43.4% | 24.9% | 31.7% |
| After | 500 | 48.8% | 26.094 | 5.028 | 0.502 | 0.140 | 0.816 | 0.262 | 0.336 | 0.706 | 0.130 | 0.232 | 0.324 | 0.496 | 0.282 | 0.614 | 0.584 | 0.428 | 44.2% | 25.2% | 30.6% |

**Changed since the previous run:** baseline: fieldGoals 0.0 → 0.1 (+0.0*)

## Block play alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.6 ↓ | 7.0 ↓ | 1.8 | 15.5 | 0.1 | 2.2 ↓ | 3.7 ↓ | 5.3 ↓ | 4.5 ✓ | 0.2 | 23.7 | 6.7 | 0.4 | 0.7 | 51.8 | 5.3 | 2.3 | 0.6 | 0.3 | 0.0 | 0.1 | 2.5 | 0.1 | 0.5 | 0.3 | 0.6 | 64.4 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.1 | 0.4 | 0.1 | 77.9 ✓ | 1.396 | 0.318 ↑ | 0.040 ↓ | 0.404 ↑ | 0.634 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.3 | 1.2 | 0.4 | 0.4 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.5 | 0.1 | 2.4 | 0.3 | 50.2 | 416.9 | 1.2 | 0.3 | 0.1 | 0.1 | 47% (5% drawn) | 47.7% (5.3% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 49 | 14 | 2.0 | 8.1 | 8.1 | — | 3.50 | 3.50 | 14 | 0 | 3 | 15 | 21 | 46 | 55 | 28 | 17 | 28 | 5.3 | 0.53 | 33.2 | 9.7 | 2.8 |

_Tries 4.5 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/136 | 8.1% | 12.2 (11) | 9.2 (125) | 1/11 | 41/125 |
| baseline | 20m | 10/28 | 35.7% | 13.3 (10) | 15.2 (18) | 0/10 | 8/18 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2086 | 2 | 148 | 126/500 (25.2%) | 101 | 3 | 13 | 20 | 7 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 43.6% | 23.784 | 4.562 | 0.334 | 0.094 | 0.752 | 0.286 | 0.582 | 0.804 | 0.278 | 0.490 | 0.348 | 1.048 | 0.534 | 0.576 | 1.290 | 0.386 | 55.6% | 28.2% | 16.1% |
| After | 500 | 47.4% | 23.664 | 4.548 | 0.394 | 0.106 | 0.736 | 0.296 | 0.550 | 0.772 | 0.304 | 0.416 | 0.416 | 1.146 | 0.472 | 0.648 | 1.200 | 0.340 | 55.1% | 27.9% | 17.0% |

**Changed since the previous run:** baseline: runDowns 0.5 → 0.4 (-0.1*)

## Inside ball alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.7 ↓ | 7.1 ↓ | 1.9 | 15.4 | 0.1 | 2.1 ↓ | 3.7 ↓ | 5.2 ↓ | 4.5 ✓ | 0.3 | 23.6 | 6.8 | 0.5 | 0.7 | 49.4 | 5.4 | 2.4 | 0.6 | 0.3 | 0.0 | 0.1 | 2.5 | 0.1 | 0.4 | 0.3 | 0.6 | 65.9 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 78.2 ✓ | 1.364 | 0.282 ✓ | 0.044 ↓ | 0.374 ↑ | 0.664 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.6 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.4 | 1.2 | 0.5 | 0.4 | 2.9 | 1.6 | 0.2 | 0.4 | 0.2 | 2.4 | 0.2 | 2.3 | 0.3 | 50.2 | 415.1 | 1.2 | 0.3 | 0.1 | 0.1 | 48% (5% drawn) | 47.3% (4.6% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 49 | 15 | 2.0 | 7.6 | 7.6 | — | 3.58 | 3.56 | 13 | 5 | 4 | 15 | 18 | 45 | 55 | 28 | 16 | 26 | 5.4 | 0.47 | 33.6 | 6.7 | 2.3 |

_Tries 4.5 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/148 | 10.1% | 10.5 (15) | 9.0 (133) | 0/15 | 39/133 |
| baseline | 20m | 10/39 | 25.6% | 10.6 (10) | 14.8 (29) | 0/10 | 11/29 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1992 | 2 | 152 | 135/500 (27.0%) | 87 | 0 | 14 | 23 | 19 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 45.6% | 23.796 | 4.586 | 0.384 | 0.094 | 0.692 | 0.350 | 0.552 | 0.766 | 0.266 | 0.474 | 0.360 | 1.108 | 0.518 | 0.610 | 1.218 | 0.366 | 55.4% | 27.7% | 17.0% |
| After | 500 | 47.6% | 23.564 | 4.512 | 0.386 | 0.114 | 0.686 | 0.304 | 0.540 | 0.784 | 0.256 | 0.476 | 0.372 | 1.094 | 0.536 | 0.642 | 1.188 | 0.382 | 55.4% | 28.2% | 16.3% |

**Changed since the previous run:** nothing beyond noise.

## Short-side raid alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.5 ↓ | 8.4 ↓ | 2.3 | 16.3 | 0.1 | 3.6 ↓ | 4.0 ↓ | 3.9 ↓ | 5.1 ✓ | 0.3 | 26.6 | 5.9 | 0.6 | 0.8 | 55.0 | 4.7 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.9 | 0.1 | 0.2 | 0.1 | 0.4 | 41.4 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 73.9 ✓ | 0.714 | 0.126 ↓ | 0.028 ↓ | 0.166 ↑ | 0.394 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.4 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.5 | 1.2 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.0 | 424.4 | 1.5 | 0.5 | 0.2 | 0.1 | 50% (4% drawn) | 49.5% (4.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.58 | 43 | 14 | 2.1 | 8.4 | 8.4 | — | 4.36 | 4.02 | 9 | 4 | 13 | 15 | 16 | 43 | 43 | 25 | 31 | 22 | 5.6 | 0.35 | 32.7 | 5.3 | 5.3 |

_Tries 5.1 and last tackles 5.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 11/166 | 6.6% | 10.0 (11) | 9.9 (155) | 1/11 | 62/155 |
| baseline | 20m | 12/37 | 32.4% | 15.3 (12) | 14.0 (25) | 0/12 | 13/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1876 | 2 | 130 | 111/500 (22.2%) | 71 | 2 | 24 | 12 | 13 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.8% | 25.976 | 4.994 | 0.440 | 0.116 | 0.794 | 0.278 | 0.326 | 0.698 | 0.100 | 0.262 | 0.400 | 0.476 | 0.298 | 0.634 | 0.590 | 0.416 | 44.1% | 25.3% | 30.6% |
| After | 500 | 49.8% | 26.556 | 5.082 | 0.458 | 0.130 | 0.820 | 0.260 | 0.322 | 0.690 | 0.132 | 0.258 | 0.348 | 0.482 | 0.308 | 0.616 | 0.572 | 0.386 | 43.5% | 25.5% | 31.1% |

**Changed since the previous run:** nothing beyond noise.

## Cut-out to the winger alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 45.9 ↓ | 7.4 ↓ | 2.3 | 14.8 | 0.1 | 3.0 ↓ | 3.8 ↓ | 4.2 ↓ | 4.6 ✓ | 0.3 | 23.7 | 6.7 | 0.6 | 0.8 | 52.2 | 4.8 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.5 | 51.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.1 | 0.4 | 0.1 | 74.0 ✓ | 0.930 | 0.178 ↓ | 0.034 ↓ | 0.260 ↑ | 0.458 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.3 | 0.3 | 51.0 | 417.2 | 1.4 | 0.4 | 0.2 | 0.1 | 51% (6% drawn) | 49.2% (6.2% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 50 | 16 | 2.0 | 8.0 | 8.0 | — | 3.80 | 3.60 | 11 | 6 | 6 | 16 | 16 | 45 | 47 | 26 | 27 | 26 | 5.8 | 0.46 | 33.2 | 7.1 | 3.9 |

_Tries 4.6 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 13/143 | 9.1% | 13.3 (13) | 8.9 (130) | 3/13 | 35/130 |
| baseline | 20m | 9/39 | 23.1% | 14.8 (9) | 17.2 (30) | 0/9 | 16/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1866 | 2 | 124 | 113/500 (22.6%) | 80 | 5 | 10 | 15 | 6 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.6% | 23.642 | 4.632 | 0.452 | 0.130 | 0.724 | 0.300 | 0.362 | 0.736 | 0.154 | 0.308 | 0.474 | 0.612 | 0.352 | 0.882 | 0.648 | 0.346 | 45.2% | 28.7% | 26.1% |
| After | 500 | 51.0% | 23.680 | 4.642 | 0.440 | 0.118 | 0.766 | 0.248 | 0.428 | 0.730 | 0.132 | 0.320 | 0.506 | 0.598 | 0.376 | 0.908 | 0.742 | 0.266 | 46.8% | 26.4% | 26.8% |

**Changed since the previous run:** baseline: tackles 46.4 → 45.9 (-0.5*); baseline: runDowns 0.5 → 0.6 (+0.1*); baseline: fieldGoals 0.0 → 0.1 (+0.0*); baseline: binSwing 1.8 → 1.1 (-0.7*); baseline: grubbers 0.8 → 0.9 (+0.1*); baseline: grubberDropouts 0.2 → 0.3 (+0.1*); baseline: grubberTurnovers 0.4 → 0.5 (+0.1*); baseline: multiKickerSides 0.7 → 0.8 (+0.1*); baseline: lastChip 0.3 → 0.3 (-0.1*); baseline: lapseBreaks 0.1 → 0.2 (+0.1*)

## Second-man play alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.2 ↓ | 7.4 ↓ | 2.2 | 15.2 | 0.1 | 3.2 ↓ | 4.0 ↓ | 4.2 ↓ | 4.5 ✓ | 0.3 | 23.2 | 6.6 | 0.5 | 0.7 | 50.0 | 4.9 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.2 | 0.1 | 0.5 | 48.4 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.1 | 0.4 | 0.1 | 75.5 ✓ | 0.862 | 0.158 ↓ | 0.022 ↓ | 0.246 ↑ | 0.436 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.2 | 0.7 | 0.6 | 0.3 | 0.9 | 0.4 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.4 | 49.8 | 414.0 | 1.3 | 0.3 | 0.1 | 0.1 | 51% (2% drawn) | 50.8% (3.7% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 52 | 18 | 2.0 | 8.2 | 8.2 | — | 3.89 | 3.53 | 11 | 4 | 5 | 17 | 18 | 45 | 45 | 29 | 26 | 25 | 5.7 | 0.39 | 33.3 | 8.3 | 3.1 |

_Tries 4.5 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/161 | 9.3% | 10.4 (15) | 9.2 (146) | 0/15 | 49/146 |
| baseline | 20m | 12/35 | 34.3% | 11.4 (12) | 11.4 (23) | 1/12 | 8/23 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1905 | 2 | 157 | 143/500 (28.6%) | 112 | 2 | 15 | 11 | 12 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 45.4% | 23.610 | 4.512 | 0.364 | 0.100 | 0.826 | 0.284 | 0.396 | 0.754 | 0.152 | 0.316 | 0.502 | 0.662 | 0.378 | 0.860 | 0.656 | 0.308 | 45.4% | 27.2% | 27.4% |
| After | 500 | 51.2% | 23.208 | 4.500 | 0.390 | 0.114 | 0.710 | 0.314 | 0.386 | 0.780 | 0.136 | 0.286 | 0.508 | 0.592 | 0.334 | 0.874 | 0.692 | 0.370 | 45.0% | 28.6% | 26.4% |

**Changed since the previous run:** baseline: lateBusts 0.1 → 0.1 (-0.1*); baseline: heldUp 0.8 → 0.7 (-0.1*); baseline: fieldGoals 0.0 → 0.1 (+0.0*); baseline: lapsesCaught 0.4 → 0.3 (-0.1*)

## Block shift alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.4 ↓ | 7.7 ↓ | 2.5 | 14.9 | 0.1 | 2.9 ↓ | 3.8 ↓ | 4.3 ↓ | 4.6 ✓ | 0.3 | 23.7 | 6.6 | 0.4 | 0.7 | 52.4 | 5.1 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.3 | 0.2 | 0.5 | 51.4 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.2 | 0.4 | 0.1 | 76.1 ✓ | 0.820 | 0.182 ↓ | 0.034 ↓ | 0.218 ↑ | 0.386 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.7 | 0.4 | 0.9 | 0.3 | 0.7 | 0.3 | 0.5 | 2.6 | 1.3 | 0.1 | 0.4 | 0.2 | 2.5 | 0.2 | 2.4 | 0.3 | 50.4 | 417.3 | 1.4 | 0.5 | 0.2 | 0.1 | 47% (4% drawn) | 46.7% (4.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 49 | 15 | 2.0 | 8.0 | 8.0 | — | 3.96 | 3.71 | 12 | 3 | 5 | 15 | 17 | 47 | 47 | 27 | 26 | 22 | 5.9 | 0.41 | 33.2 | 8.0 | 3.5 |

_Tries 4.6 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/173 | 9.2% | 10.9 (16) | 8.7 (157) | 1/16 | 45/157 |
| baseline | 20m | 13/34 | 38.2% | 12.5 (13) | 17.3 (21) | 1/13 | 10/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1920 | 2 | 164 | 146/500 (29.2%) | 103 | 4 | 13 | 17 | 15 | 0 | 2 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.4% | 24.056 | 4.628 | 0.438 | 0.134 | 0.700 | 0.330 | 0.380 | 0.786 | 0.170 | 0.282 | 0.514 | 0.644 | 0.324 | 0.934 | 0.688 | 0.356 | 46.6% | 26.8% | 26.5% |
| After | 500 | 46.6% | 23.710 | 4.608 | 0.426 | 0.124 | 0.736 | 0.328 | 0.392 | 0.822 | 0.172 | 0.318 | 0.502 | 0.704 | 0.370 | 0.902 | 0.670 | 0.318 | 46.9% | 26.9% | 26.2% |

**Changed since the previous run:** baseline: offloads 3.2 → 2.9 (-0.2*)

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

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 53.0% | 25.060 | 4.944 | 0.358 | 0.100 | 0.794 | 0.510 | 0.518 | 0.678 | 0.050 | 0.508 | 1.816 | 0.872 | 0.592 | 0.692 | 0.720 | 0.214 | 67.5% | 20.8% | 11.7% |
| After | 500 | 53.0% | 25.060 | 4.944 | 0.358 | 0.100 | 0.794 | 0.510 | 0.518 | 0.678 | 0.050 | 0.508 | 1.816 | 0.872 | 0.592 | 0.692 | 0.720 | 0.214 | 67.5% | 20.8% | 11.7% |

**Changed since the previous run:** nothing beyond noise.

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

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.0% | 22.722 | 4.400 | 0.346 | 0.066 | 0.760 | 0.296 | 0.760 | 0.698 | 0.052 | 0.390 | 0.308 | 0.652 | 0.450 | 0.454 | 0.808 | 0.432 | 61.9% | 24.2% | 13.9% |
| After | 500 | 48.0% | 22.722 | 4.400 | 0.346 | 0.066 | 0.760 | 0.296 | 0.760 | 0.698 | 0.052 | 0.390 | 0.308 | 0.652 | 0.450 | 0.454 | 0.808 | 0.432 | 61.9% | 24.2% | 13.9% |

**Changed since the previous run:** nothing beyond noise.

## The Rambo alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.8 ↓ | 8.3 ↓ | 2.4 | 16.5 | 0.0 | 3.6 ↓ | 4.0 ↓ | 3.8 ↓ | 5.1 ✓ | 0.3 | 26.5 | 6.1 | 0.6 | 0.8 | 53.8 | 4.8 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 40.6 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.5 | 0.3 | 0.1 | 73.8 ✓ | 0.730 | 0.134 ↓ | 0.034 ↓ | 0.160 ↑ | 0.402 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.7 | 0.4 | 0.6 | 0.2 | 0.4 | 2.4 | 1.2 | 0.1 | 0.5 | 0.3 | 2.7 | 0.2 | 2.6 | 0.3 | 49.7 | 425.5 | 1.6 | 0.5 | 0.2 | 0.1 | 46% (6% drawn) | 47.2% (5.4% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 47 | 12 | 2.2 | 7.8 | 7.8 | — | 4.35 | 3.96 | 10 | 3 | 13 | 14 | 16 | 44 | 44 | 24 | 31 | 21 | 5.8 | 0.40 | 32.4 | 7.2 | 6.4 |

_Tries 5.1 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 12/144 | 8.3% | 12.3 (12) | 8.8 (132) | 1/12 | 41/132 |
| baseline | 20m | 12/32 | 37.5% | 13.7 (12) | 17.2 (20) | 0/12 | 10/20 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1887 | 2 | 130 | 118/500 (23.6%) | 79 | 5 | 10 | 17 | 11 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.0% | 26.628 | 5.146 | 0.496 | 0.146 | 0.802 | 0.258 | 0.314 | 0.710 | 0.136 | 0.242 | 0.382 | 0.512 | 0.280 | 0.652 | 0.582 | 0.412 | 44.5% | 24.4% | 31.0% |
| After | 500 | 46.2% | 26.498 | 5.132 | 0.478 | 0.136 | 0.800 | 0.260 | 0.312 | 0.702 | 0.132 | 0.240 | 0.382 | 0.506 | 0.278 | 0.660 | 0.578 | 0.408 | 44.2% | 24.4% | 31.4% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 8.0 ↓ | 2.3 | 16.1 | 0.0 | 3.7 ↓ | 4.0 ↓ | 3.9 ↓ | 5.0 ✓ | 0.3 | 26.2 | 6.0 | 0.5 | 0.8 | 53.6 | 4.8 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.8 | 0.1 | 0.2 | 0.1 | 0.4 | 40.0 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.3 | 0.4 | 0.1 | 72.9 ✓ | 0.738 | 0.166 ↓ | 0.034 ↓ | 0.202 ↑ | 0.336 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.6 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.4 | 1.2 | 0.1 | 0.5 | 0.2 | 2.6 | 0.2 | 2.5 | 0.4 | 50.1 | 424.2 | 1.6 | 0.5 | 0.2 | 0.1 | 47% (4% drawn) | 46.5% (4.2% drawn) | 0.65 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.65 | 47 | 14 | 2.3 | 7.9 | 7.9 | — | 4.15 | 3.85 | 11 | 1 | 13 | 14 | 16 | 44 | 44 | 25 | 31 | 22 | 5.7 | 0.39 | 32.5 | 9.6 | 5.3 |

_Tries 5.0 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/151 | 5.3% | 10.4 (8) | 8.1 (143) | 0/8 | 40/143 |
| baseline | 20m | 10/41 | 24.4% | 11.4 (10) | 12.2 (31) | 0/10 | 11/31 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1891 | 2 | 128 | 118/500 (23.6%) | 77 | 1 | 13 | 15 | 13 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.4% | 26.424 | 5.132 | 0.504 | 0.140 | 0.800 | 0.262 | 0.330 | 0.692 | 0.122 | 0.248 | 0.362 | 0.424 | 0.300 | 0.646 | 0.626 | 0.406 | 43.5% | 24.2% | 32.3% |
| After | 500 | 46.8% | 26.210 | 5.044 | 0.472 | 0.138 | 0.820 | 0.256 | 0.334 | 0.702 | 0.136 | 0.250 | 0.336 | 0.474 | 0.304 | 0.614 | 0.600 | 0.422 | 44.0% | 25.0% | 31.0% |

**Changed since the previous run:** nothing beyond noise.

## Balanced, direct plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.4 ↓ | 7.8 ↓ | 2.2 | 14.0 | 0.0 | 2.7 ↓ | 4.2 ↓ | 4.9 ↓ | 4.3 ✓ | 0.2 | 22.4 | 6.3 | 0.5 | 0.8 | 52.6 | 4.5 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.3 | 0.2 | 0.6 | 57.4 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.5 | 1.2 | 0.4 | 0.1 | 74.0 ✓ | 1.142 | 0.216 ✓ | 0.052 ✓ | 0.304 ↑ | 0.570 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.4 | 0.2 | 0.9 | 0.8 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.8 | 1.5 | 0.2 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.1 | 414.8 | 52% (4% drawn) | 48.8% (4.7% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.55 | 50 | 14 | 2.1 | 8.1 | 8.1 | — | 4.03 | 3.79 | 13 | 6 | 5 | 14 | 17 | 45 | 55 | 23 | 21 | 30 | 5.2 | 0.68 | 32.4 | 7.5 | 3.0 |

_Tries 4.3 and last tackles 5.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/141 | 9.9% | 13.4 (14) | 8.9 (127) | 0/14 | 38/127 |
| baseline | 20m | 12/42 | 28.6% | 18.3 (12) | 16.3 (30) | 2/12 | 16/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2043 | 2 | 173 | 150/500 (30.0%) | 96 | 4 | 23 | 21 | 17 | 0 | 0 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.0% | 22.958 | 4.428 | 0.400 | 0.116 | 0.738 | 0.358 | 0.496 | 0.742 | 0.208 | 0.362 | 0.424 | 0.758 | 0.424 | 0.748 | 0.804 | 0.420 | 54.7% | 22.9% | 22.4% |
| After | 500 | 52.4% | 22.392 | 4.350 | 0.430 | 0.132 | 0.760 | 0.346 | 0.496 | 0.766 | 0.224 | 0.364 | 0.448 | 0.846 | 0.420 | 0.728 | 0.798 | 0.384 | 55.2% | 23.5% | 21.4% |

**Changed since the previous run:** nothing beyond noise.

## Tight, direct plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.0 ↓ | 6.7 ↓ | 1.7 | 14.7 | 0.0 | 2.4 ↓ | 3.9 ↓ | 5.1 ↓ | 4.2 ✓ | 0.3 | 21.8 | 7.0 | 0.5 | 0.7 | 49.2 | 5.1 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.5 | 0.3 | 0.7 | 65.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.1 | 0.4 | 0.1 | 76.8 ✓ | 1.324 | 0.290 ✓ | 0.034 ↓ | 0.378 ↑ | 0.622 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.5 | 0.4 | 1.2 | 0.5 | 0.3 | 2.9 | 1.5 | 0.2 | 0.4 | 0.1 | 2.6 | 0.1 | 2.4 | 0.3 | 50.2 | 410.0 | 49% (5% drawn) | 48.4% (4.9% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.53 | 51 | 16 | 1.8 | 7.9 | 7.9 | — | 3.39 | 3.34 | 13 | 7 | 4 | 15 | 18 | 44 | 54 | 28 | 18 | 30 | 5.2 | 0.56 | 33.7 | 8.1 | 2.3 |

_Tries 4.2 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 15/158 | 9.5% | 11.1 (15) | 8.3 (143) | 0/15 | 40/143 |
| baseline | 20m | 18/43 | 41.9% | 11.7 (18) | 15.3 (25) | 1/18 | 11/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1959 | 2 | 142 | 120/500 (24.0%) | 83 | 4 | 13 | 21 | 18 | 0 | 1 | 2 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.8% | 23.180 | 4.422 | 0.342 | 0.094 | 0.706 | 0.266 | 0.522 | 0.868 | 0.290 | 0.484 | 0.268 | 1.094 | 0.544 | 0.500 | 1.196 | 0.330 | 53.2% | 29.5% | 17.4% |
| After | 500 | 48.8% | 21.838 | 4.184 | 0.354 | 0.090 | 0.704 | 0.284 | 0.550 | 0.802 | 0.318 | 0.464 | 0.288 | 1.146 | 0.516 | 0.534 | 1.156 | 0.354 | 53.9% | 28.5% | 17.7% |

**Changed since the previous run:** baseline: tries 4.4 → 4.2 (-0.2*); baseline: points 23.2 → 21.8 (-1.3*); baseline: goals 2.5 → 2.3 (-0.2*); baseline: penalties 1.1 → 0.9 (-0.1*); baseline: elapsedSeconds 414.1 → 410.0 (-4.1*)

## Expansive, width plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.3 ↓ | 6.8 ↓ | 2.1 | 13.5 | 0.0 | 3.1 ↓ | 3.9 ↓ | 4.1 ↓ | 4.3 ✓ | 0.2 | 22.1 | 7.0 | 0.6 | 0.7 | 51.8 | 4.9 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.2 | 0.1 | 0.5 | 48.5 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 73.5 ✓ | 0.796 | 0.192 ↓ | 0.022 ↓ | 0.238 ↑ | 0.344 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.7 | 0.6 | 0.4 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.3 | 0.1 | 0.4 | 0.2 | 2.7 | 0.1 | 2.5 | 0.4 | 50.7 | 411.5 | 51% (6% drawn) | 48.9% (6.3% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.52 | 51 | 15 | 1.6 | 8.1 | 8.1 | — | 3.39 | 3.40 | 12 | 7 | 5 | 14 | 16 | 46 | 44 | 29 | 27 | 30 | 5.6 | 0.45 | 33.4 | 7.9 | 2.0 |

_Tries 4.3 and last tackles 6.4 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 18/149 | 12.1% | 11.3 (18) | 7.9 (131) | 0/18 | 30/131 |
| baseline | 20m | 25/60 | 41.7% | 11.7 (25) | 15.0 (35) | 0/25 | 17/35 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1905 | 2 | 151 | 126/500 (25.2%) | 91 | 2 | 14 | 14 | 15 | 0 | 1 | 14 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.0% | 20.314 | 3.972 | 0.434 | 0.090 | 0.742 | 0.310 | 0.374 | 0.744 | 0.142 | 0.340 | 0.548 | 0.680 | 0.410 | 0.960 | 0.632 | 0.378 | 46.8% | 27.3% | 25.9% |
| After | 500 | 51.2% | 22.090 | 4.286 | 0.424 | 0.092 | 0.734 | 0.302 | 0.398 | 0.794 | 0.150 | 0.312 | 0.478 | 0.638 | 0.364 | 0.832 | 0.606 | 0.314 | 44.4% | 28.8% | 26.8% |

**Changed since the previous run:** baseline: breaks 12.5 → 13.5 (+1.0*); baseline: tries 4.0 → 4.3 (+0.3*); baseline: points 20.3 → 22.1 (+1.8*); baseline: goals 2.0 → 2.3 (+0.3*); baseline: binSwing 0.8 → 1.4 (+0.6*); baseline: lastCross 1.0 → 0.8 (-0.1*); baseline: elapsedSeconds 406.2 → 411.5 (+5.3*)

## Kick-chase, kicking plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.3 ↓ | 6.6 ↓ | 1.9 | 12.5 | 0.0 | 1.5 ↓ | 4.3 ↓ | 6.9 ↓ | 4.4 ✓ | 0.2 | 22.9 | 5.9 | 0.4 | 0.8 | 54.6 | 4.7 | 2.0 | 0.5 | 0.3 | 0.0 | 0.1 | 2.4 | 0.0 | 0.0 | 0.0 | 0.6 | 64.2 | 0.9 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.5 | 1.1 | 0.3 | 0.1 | 78.0 ✓ | 0.906 | 0.064 ↓ | 0.016 ↓ | 0.338 ↑ | 0.488 | 0.6 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 0.4 | 0.4 | 0.6 | 0.4 | 1.7 | 2.8 | 1.8 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.6 | 416.2 | 54% (5% drawn) | 55.3% (4.1% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 47 | 16 | 2.1 | 8.2 | 8.2 | — | 3.50 | 3.07 | 15 | 0 | 3 | 12 | 24 | 46 | 61 | 24 | 15 | 25 | 5.5 | 3.27 | 30.2 | 6.1 | 1.6 |

_Tries 4.4 and last tackles 4.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 10/135 | 7.4% | 10.5 (10) | 8.6 (125) | 0/10 | 39/125 |
| baseline | 20m | 6/22 | 27.3% | 10.1 (6) | 15.8 (16) | 0/6 | 9/16 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2458 | 2 | 277 | 223/500 (44.6%) | 169 | 7 | 23 | 39 | 22 | 0 | 1 | 16 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 54.4% | 23.148 | 4.496 | 0.342 | 0.106 | 0.872 | 0.558 | 0.518 | 0.692 | 0.018 | 0.394 | 1.770 | 0.610 | 0.436 | 0.392 | 0.564 | 0.422 | 61.5% | 23.5% | 15.0% |
| After | 500 | 54.0% | 22.880 | 4.436 | 0.352 | 0.104 | 0.844 | 0.554 | 0.528 | 0.702 | 0.016 | 0.408 | 1.666 | 0.600 | 0.444 | 0.392 | 0.566 | 0.418 | 60.9% | 24.0% | 15.1% |

**Changed since the previous run:** nothing beyond noise.

## All-out, razzle plays, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 7.8 ↓ | 2.1 | 15.7 | 0.0 | 3.7 ↓ | 4.0 ↓ | 3.8 ↓ | 4.9 ✓ | 0.3 | 25.1 | 6.1 | 0.5 | 0.9 | 59.6 | 4.5 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 40.5 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.5 | 1.5 | 0.3 | 0.1 | 72.3 ✓ | 0.726 | 0.166 ↓ | 0.024 ↓ | 0.158 ↑ | 0.378 | 0.3 | 0.1 | 0.8 | 0.1 | 0.1 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.3 | 2.4 | 1.2 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.6 | 0.4 | 50.3 | 421.6 | 51% (6% drawn) | 48.6% (6.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.60 | 50 | 14 | 2.1 | 8.1 | 8.1 | — | 4.02 | 3.82 | 11 | 3 | 15 | 12 | 16 | 43 | 44 | 24 | 32 | 22 | 5.7 | 0.35 | 32.4 | 7.4 | 5.2 |

_Tries 4.9 and last tackles 5.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 6/175 | 3.4% | 10.7 (6) | 8.7 (169) | 0/6 | 45/169 |
| baseline | 20m | 7/40 | 17.5% | 10.1 (7) | 14.3 (33) | 0/7 | 14/33 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1958 | 2 | 148 | 130/500 (26.0%) | 86 | 3 | 17 | 19 | 13 | 0 | 0 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.2% | 25.376 | 4.908 | 0.492 | 0.142 | 0.848 | 0.276 | 0.298 | 0.726 | 0.116 | 0.206 | 0.316 | 0.440 | 0.248 | 0.584 | 0.590 | 0.446 | 42.1% | 24.3% | 33.6% |
| After | 500 | 51.0% | 25.086 | 4.866 | 0.478 | 0.142 | 0.900 | 0.296 | 0.306 | 0.750 | 0.110 | 0.270 | 0.340 | 0.464 | 0.322 | 0.598 | 0.600 | 0.444 | 44.0% | 24.3% | 31.7% |

**Changed since the previous run:** baseline: lastBomb 0.2 → 0.3 (+0.1*); baseline: bombDuels 0.2 → 0.3 (+0.1*)

## Block play alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.1 ↓ | 6.7 ↓ | 1.7 | 14.4 | 0.0 | 2.2 ↓ | 3.9 ↓ | 5.2 ↓ | 4.3 ✓ | 0.3 | 22.2 | 6.9 | 0.4 | 0.7 | 47.8 | 5.5 | 2.3 | 0.6 | 0.3 | 0.0 | 0.1 | 2.3 | 0.1 | 0.5 | 0.3 | 0.6 | 67.1 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.0 | 0.4 | 0.1 | 77.0 ✓ | 1.382 | 0.296 ✓ | 0.034 ↓ | 0.366 ↑ | 0.686 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 1.0 | 1.2 | 0.5 | 0.5 | 0.3 | 1.2 | 0.4 | 0.3 | 2.9 | 1.6 | 0.2 | 0.3 | 0.1 | 2.6 | 0.1 | 2.4 | 0.3 | 49.7 | 412.2 | 46% (5% drawn) | 46.4% (4.4% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 49 | 15 | 1.9 | 7.8 | 7.8 | — | 3.38 | 3.35 | 13 | 0 | 3 | 15 | 21 | 47 | 55 | 28 | 17 | 28 | 5.3 | 0.55 | 33.8 | 7.9 | 1.1 |

_Tries 4.3 and last tackles 7.0 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 17/143 | 11.9% | 11.5 (17) | 9.3 (126) | 3/17 | 36/126 |
| baseline | 20m | 15/39 | 38.5% | 10.5 (15) | 14.9 (24) | 0/15 | 10/24 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2008 | 2 | 147 | 124/500 (24.8%) | 91 | 3 | 13 | 14 | 18 | 0 | 0 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 49.6% | 22.686 | 4.374 | 0.320 | 0.094 | 0.718 | 0.324 | 0.568 | 0.824 | 0.300 | 0.474 | 0.302 | 1.170 | 0.522 | 0.502 | 1.234 | 0.378 | 55.2% | 27.9% | 16.9% |
| After | 500 | 45.8% | 22.222 | 4.274 | 0.346 | 0.100 | 0.674 | 0.294 | 0.528 | 0.756 | 0.320 | 0.440 | 0.302 | 1.224 | 0.492 | 0.524 | 1.196 | 0.350 | 54.8% | 28.3% | 16.9% |

**Changed since the previous run:** nothing beyond noise.

## Inside ball alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 49.3 ↓ | 6.8 ↓ | 1.8 | 14.3 | 0.0 | 2.1 ↓ | 3.7 ↓ | 5.4 ↓ | 4.2 ✓ | 0.3 | 22.0 | 7.2 | 0.4 | 0.6 | 46.0 | 5.4 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.4 | 0.3 | 0.6 | 69.3 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.6 | 0.4 | 0.1 | 78.4 ✓ | 1.414 | 0.292 ✓ | 0.052 ✓ | 0.366 ↑ | 0.704 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.6 | 0.2 | 1.0 | 1.2 | 0.5 | 0.6 | 0.4 | 1.2 | 0.5 | 0.3 | 3.0 | 1.6 | 0.2 | 0.4 | 0.1 | 2.5 | 0.1 | 2.3 | 0.3 | 49.8 | 410.3 | 44% (5% drawn) | 45.2% (5.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.50 | 48 | 17 | 1.9 | 7.8 | 7.8 | — | 3.40 | 3.39 | 14 | 5 | 4 | 16 | 19 | 44 | 56 | 27 | 17 | 25 | 5.5 | 0.50 | 33.8 | 7.3 | 2.3 |

_Tries 4.2 and last tackles 7.1 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 21/149 | 14.1% | 11.2 (21) | 8.4 (128) | 0/21 | 37/128 |
| baseline | 20m | 8/33 | 24.2% | 10.9 (8) | 17.7 (25) | 0/8 | 8/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1965 | 2 | 160 | 140/500 (28.0%) | 94 | 5 | 14 | 20 | 20 | 0 | 2 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.8% | 22.116 | 4.264 | 0.372 | 0.102 | 0.622 | 0.326 | 0.554 | 0.778 | 0.272 | 0.464 | 0.308 | 1.186 | 0.518 | 0.542 | 1.244 | 0.368 | 55.2% | 27.1% | 17.7% |
| After | 500 | 44.2% | 21.976 | 4.244 | 0.362 | 0.086 | 0.598 | 0.320 | 0.514 | 0.750 | 0.272 | 0.452 | 0.322 | 1.210 | 0.516 | 0.592 | 1.230 | 0.374 | 56.5% | 26.8% | 16.7% |

**Changed since the previous run:** baseline: fieldGoals 0.1 → 0.1 (+0.0*)

## Short-side raid alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 8.1 ↓ | 2.3 | 15.4 | 0.0 | 3.6 ↓ | 4.2 ↓ | 4.0 ↓ | 5.0 ✓ | 0.3 | 25.9 | 6.3 | 0.5 | 0.8 | 55.0 | 4.7 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 42.2 | 0.9 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.5 | 1.4 | 0.4 | 0.1 | 73.3 ✓ | 0.704 | 0.132 ↓ | 0.030 ↓ | 0.150 ✓ | 0.392 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.7 | 0.4 | 0.6 | 0.3 | 0.4 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.7 | 0.2 | 2.6 | 0.4 | 50.2 | 424.3 | 48% (5% drawn) | 48.7% (6.3% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.63 | 44 | 14 | 2.3 | 7.9 | 7.9 | — | 4.18 | 3.96 | 10 | 4 | 15 | 13 | 15 | 43 | 45 | 24 | 31 | 23 | 5.6 | 0.35 | 32.6 | 5.9 | 3.3 |

_Tries 5.0 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/157 | 10.2% | 10.3 (16) | 9.0 (141) | 1/16 | 47/141 |
| baseline | 20m | 11/39 | 28.2% | 13.3 (11) | 15.7 (28) | 0/11 | 7/28 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1926 | 2 | 136 | 122/500 (24.4%) | 80 | 5 | 16 | 19 | 9 | 0 | 2 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.6% | 25.734 | 4.934 | 0.422 | 0.124 | 0.774 | 0.230 | 0.304 | 0.770 | 0.118 | 0.256 | 0.388 | 0.470 | 0.302 | 0.692 | 0.574 | 0.408 | 43.9% | 23.7% | 32.4% |
| After | 500 | 48.4% | 25.938 | 5.008 | 0.414 | 0.106 | 0.820 | 0.272 | 0.316 | 0.794 | 0.118 | 0.280 | 0.376 | 0.478 | 0.314 | 0.678 | 0.580 | 0.416 | 44.6% | 24.3% | 31.0% |

**Changed since the previous run:** nothing beyond noise.

## Cut-out to the winger alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.6 ↓ | 6.7 ↓ | 2.1 | 12.9 | 0.0 | 2.9 ↓ | 3.9 ↓ | 4.3 ↓ | 4.4 ✓ | 0.2 | 22.4 | 7.0 | 0.5 | 0.7 | 53.0 | 5.0 | 2.2 | 0.6 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.2 | 0.2 | 0.5 | 47.3 | 0.9 | 0.0 | 0.5 | 0.1 | 0.2 | 0.7 | 0.6 | 1.2 | 0.4 | 0.1 | 73.5 ✓ | 0.832 | 0.188 ↓ | 0.034 ↓ | 0.238 ↑ | 0.372 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.8 | 0.6 | 0.4 | 0.9 | 0.4 | 0.6 | 0.3 | 0.5 | 2.7 | 1.3 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.3 | 50.7 | 413.5 | 53% (5% drawn) | 52.5% (6.1% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.59 | 50 | 16 | 2.0 | 8.3 | 8.3 | — | 3.40 | 3.34 | 13 | 6 | 5 | 14 | 17 | 45 | 45 | 28 | 27 | 26 | 5.8 | 0.48 | 32.9 | 9.0 | 2.6 |

_Tries 4.4 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 20/140 | 14.3% | 12.1 (20) | 7.4 (120) | 1/20 | 25/120 |
| baseline | 20m | 27/52 | 51.9% | 13.0 (27) | 19.2 (25) | 3/27 | 14/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1976 | 2 | 138 | 122/500 (24.4%) | 88 | 2 | 13 | 15 | 11 | 0 | 1 | 8 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.2% | 21.724 | 4.258 | 0.434 | 0.114 | 0.670 | 0.322 | 0.396 | 0.712 | 0.162 | 0.364 | 0.550 | 0.706 | 0.440 | 0.956 | 0.684 | 0.326 | 48.0% | 26.9% | 25.1% |
| After | 500 | 53.0% | 22.362 | 4.360 | 0.396 | 0.100 | 0.736 | 0.276 | 0.414 | 0.736 | 0.170 | 0.308 | 0.530 | 0.622 | 0.368 | 0.866 | 0.634 | 0.360 | 45.3% | 27.9% | 26.8% |

**Changed since the previous run:** baseline: cleanBreaks 2.3 → 2.1 (-0.2*); baseline: kickMetres 53.2 → 47.3 (-5.9*)

## Second-man play alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.0 ↓ | 6.7 ↓ | 2.0 | 13.5 | 0.0 | 3.1 ↓ | 4.2 ↓ | 4.2 ↓ | 4.1 ✓ | 0.3 | 21.7 | 7.1 | 0.5 | 0.7 | 49.6 | 5.1 | 2.1 | 0.5 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.2 | 0.1 | 0.5 | 48.4 | 1.0 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.3 | 0.4 | 0.1 | 74.3 ✓ | 0.790 | 0.174 ↓ | 0.032 ↓ | 0.188 ↑ | 0.396 | 0.4 | 0.1 | 0.6 | 0.1 | 0.1 | 1.2 | 0.2 | 0.7 | 0.6 | 0.4 | 0.9 | 0.3 | 0.6 | 0.4 | 0.5 | 2.6 | 1.3 | 0.1 | 0.3 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 50.0 | 409.9 | 50% (5% drawn) | 47.2% (5.7% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 53 | 15 | 1.7 | 8.3 | 8.3 | — | 3.54 | 3.18 | 12 | 4 | 5 | 15 | 19 | 44 | 46 | 27 | 27 | 25 | 5.8 | 0.39 | 32.8 | 7.3 | 3.7 |

_Tries 4.1 and last tackles 6.5 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/162 | 9.9% | 10.4 (16) | 8.0 (146) | 0/16 | 32/146 |
| baseline | 20m | 22/52 | 42.3% | 12.7 (22) | 17.6 (30) | 1/22 | 13/30 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2080 | 2 | 182 | 152/500 (30.4%) | 117 | 3 | 17 | 16 | 19 | 0 | 0 | 10 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.6% | 20.974 | 4.038 | 0.366 | 0.120 | 0.714 | 0.366 | 0.366 | 0.786 | 0.166 | 0.348 | 0.568 | 0.722 | 0.398 | 0.960 | 0.614 | 0.346 | 46.7% | 26.6% | 26.7% |
| After | 500 | 49.8% | 21.696 | 4.136 | 0.318 | 0.100 | 0.732 | 0.364 | 0.372 | 0.764 | 0.144 | 0.352 | 0.548 | 0.608 | 0.410 | 0.930 | 0.634 | 0.304 | 45.8% | 27.3% | 26.9% |

**Changed since the previous run:** baseline: breaks 12.7 → 13.5 (+0.8*); baseline: kicks 4.5 → 4.2 (-0.3*); baseline: multiKickerSides 0.8 → 0.7 (-0.1*); baseline: lastLong 0.7 → 0.6 (-0.1*); baseline: kickingPlayers 2.7 → 2.6 (-0.1*); baseline: sidesWithTwoKicks 1.4 → 1.3 (-0.1*)

## Block shift alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 47.3 ↓ | 7.1 ↓ | 2.3 | 13.3 | 0.0 | 3.0 ↓ | 4.0 ↓ | 4.5 ↓ | 4.3 ✓ | 0.2 | 22.2 | 7.1 | 0.4 | 0.7 | 50.0 | 5.2 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.3 | 0.1 | 0.3 | 0.2 | 0.5 | 53.4 | 1.0 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.3 | 0.4 | 0.1 | 75.4 ✓ | 0.824 | 0.196 ↓ | 0.036 ↓ | 0.218 ↑ | 0.374 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 0.8 | 0.4 | 0.9 | 0.3 | 0.7 | 0.4 | 0.5 | 2.7 | 1.4 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.4 | 0.3 | 50.6 | 412.9 | 50% (6% drawn) | 49.8% (6.3% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 48 | 13 | 1.7 | 7.7 | 7.7 | — | 3.62 | 3.47 | 13 | 4 | 5 | 14 | 19 | 46 | 47 | 26 | 27 | 22 | 6.0 | 0.41 | 32.9 | 6.8 | 3.3 |

_Tries 4.3 and last tackles 6.7 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 17/162 | 10.5% | 10.3 (17) | 8.3 (145) | 0/17 | 42/145 |
| baseline | 20m | 11/37 | 29.7% | 12.0 (11) | 16.5 (26) | 1/11 | 17/26 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2032 | 2 | 173 | 153/500 (30.6%) | 100 | 4 | 19 | 27 | 18 | 0 | 1 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.0% | 20.846 | 4.024 | 0.378 | 0.102 | 0.692 | 0.346 | 0.362 | 0.812 | 0.184 | 0.344 | 0.530 | 0.710 | 0.386 | 0.884 | 0.670 | 0.300 | 46.3% | 27.7% | 26.0% |
| After | 500 | 50.2% | 22.188 | 4.324 | 0.386 | 0.104 | 0.712 | 0.346 | 0.406 | 0.790 | 0.170 | 0.378 | 0.546 | 0.776 | 0.434 | 0.898 | 0.664 | 0.298 | 46.8% | 25.7% | 27.5% |

**Changed since the previous run:** baseline: kicks 4.3 → 4.5 (+0.3*); baseline: tries 4.0 → 4.3 (+0.3*); baseline: bonusTries 0.3 → 0.2 (-0.1*); baseline: points 20.8 → 22.2 (+1.3*); baseline: fiveEighthKicks 1.3 → 1.5 (+0.2*); baseline: multiKickerSides 0.7 → 0.9 (+0.1*); baseline: kickingPlayers 2.6 → 2.7 (+0.2*); baseline: bothSidesShared 0.1 → 0.2 (+0.1*); baseline: scrumsForwardPass 0.2 → 0.2 (-0.1*); baseline: elapsedSeconds 407.2 → 412.9 (+5.7*)

## Kick-pass to the corner alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 6.6 ↓ | 2.0 | 12.4 | 0.0 | 1.6 ↓ | 4.2 ↓ | 6.4 ↓ | 4.5 ✓ | 0.3 | 23.1 | 5.8 | 0.4 | 0.8 | 54.4 | 4.7 | 1.9 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.0 | 0.0 | 0.0 | 0.6 | 71.1 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.4 | 0.3 | 0.1 | 77.4 ✓ | 1.068 | 0.062 ↓ | 0.026 ↓ | 0.350 ↑ | 0.630 | 0.5 | 0.1 | 0.7 | 0.2 | 0.1 | 1.5 | 0.2 | 1.0 | 0.9 | 0.6 | 0.8 | 0.2 | 0.7 | 0.6 | 1.8 | 3.0 | 1.7 | 0.2 | 0.3 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 51.0 | 416.6 | 55% (5% drawn) | 54.6% (5.2% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 45 | 11 | 1.8 | 8.2 | 8.2 | — | 3.47 | 3.16 | 15 | 0 | 3 | 12 | 25 | 45 | 66 | 21 | 13 | 23 | 5.5 | 2.05 | 30.5 | 6.3 | 2.7 |

_Tries 4.5 and last tackles 4.8 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/160 | 10.0% | 8.9 (16) | 8.9 (144) | 0/16 | 45/144 |
| baseline | 20m | 7/19 | 36.8% | 10.1 (7) | 14.9 (12) | 0/7 | 9/12 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2439 | 2 | 267 | 214/500 (42.8%) | 177 | 9 | 22 | 29 | 17 | 0 | 1 | 12 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 55.4% | 23.118 | 4.498 | 0.328 | 0.090 | 0.792 | 0.534 | 0.528 | 0.712 | 0.030 | 0.552 | 1.818 | 0.856 | 0.630 | 0.768 | 0.704 | 0.222 | 66.1% | 20.6% | 13.3% |
| After | 500 | 55.4% | 23.144 | 4.502 | 0.328 | 0.090 | 0.792 | 0.534 | 0.528 | 0.716 | 0.030 | 0.552 | 1.818 | 0.856 | 0.630 | 0.768 | 0.704 | 0.222 | 66.1% | 20.6% | 13.3% |

**Changed since the previous run:** nothing beyond noise.

## Chip and chase alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 44.0 ↓ | 6.7 ↓ | 2.0 | 12.8 | 0.0 | 1.4 ↓ | 4.0 ↓ | 6.5 ↓ | 4.2 ✓ | 0.2 | 22.0 | 5.9 | 0.4 | 0.7 | 48.8 | 4.6 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.4 | 0.1 | 0.0 | 0.0 | 0.9 | 74.0 | 0.9 | 0.0 | 0.6 | 0.0 | 0.3 | 0.8 | 0.5 | 1.3 | 0.3 | 0.1 | 77.4 ✓ | 1.368 | 0.080 ↓ | 0.030 ↓ | 0.600 ↑ | 0.658 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.5 | 0.2 | 1.0 | 0.7 | 0.5 | 0.4 | 0.5 | 0.9 | 0.5 | 0.3 | 3.0 | 1.7 | 0.2 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 50.3 | 411.5 | 49% (7% drawn) | 50.2% (6.0% drawn) | 0.66 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.51 | 52 | 16 | 1.8 | 8.4 | 8.4 | — | 3.52 | 3.21 | 9 | 0 | 3 | 14 | 20 | 54 | 65 | 21 | 14 | 23 | 5.5 | 2.36 | 31.9 | 8.8 | 2.1 |

_Tries 4.2 and last tackles 4.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 14/170 | 8.2% | 9.1 (14) | 8.0 (156) | 1/14 | 40/156 |
| baseline | 20m | 9/28 | 32.1% | 12.3 (9) | 14.4 (19) | 1/9 | 6/19 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2022 | 2 | 173 | 143/500 (28.6%) | 107 | 4 | 19 | 18 | 14 | 0 | 2 | 9 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 48.4% | 22.060 | 4.222 | 0.378 | 0.112 | 0.658 | 0.346 | 0.812 | 0.786 | 0.024 | 0.464 | 0.310 | 0.680 | 0.516 | 0.428 | 0.860 | 0.454 | 64.9% | 20.9% | 14.2% |
| After | 500 | 48.6% | 22.030 | 4.216 | 0.378 | 0.112 | 0.656 | 0.346 | 0.812 | 0.786 | 0.024 | 0.466 | 0.310 | 0.680 | 0.518 | 0.428 | 0.860 | 0.454 | 65.0% | 20.9% | 14.1% |

**Changed since the previous run:** nothing beyond noise.

## The Rambo alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.0 ↓ | 8.0 ↓ | 2.3 | 15.3 | 0.0 | 3.6 ↓ | 4.2 ↓ | 3.9 ↓ | 4.9 ✓ | 0.2 | 25.2 | 6.5 | 0.5 | 0.8 | 58.0 | 4.8 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 41.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.6 | 0.3 | 0.1 | 73.8 ✓ | 0.718 | 0.158 ↓ | 0.026 ↓ | 0.190 ↑ | 0.344 | 0.3 | 0.1 | 0.8 | 0.1 | 0.0 | 1.3 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.2 | 0.3 | 2.5 | 1.2 | 0.1 | 0.5 | 0.2 | 2.8 | 0.2 | 2.7 | 0.3 | 49.6 | 423.1 | 45% (5% drawn) | 45.1% (6.0% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.64 | 44 | 15 | 2.2 | 8.0 | 8.0 | — | 4.11 | 3.93 | 10 | 3 | 15 | 13 | 16 | 42 | 44 | 23 | 32 | 22 | 5.8 | 0.33 | 32.3 | 8.1 | 4.1 |

_Tries 4.9 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/190 | 4.7% | 10.2 (9) | 9.1 (181) | 0/9 | 51/181 |
| baseline | 20m | 11/32 | 34.4% | 13.5 (11) | 17.7 (21) | 1/11 | 9/21 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1927 | 2 | 152 | 134/500 (26.8%) | 89 | 6 | 15 | 15 | 14 | 0 | 0 | 13 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 44.8% | 25.198 | 4.900 | 0.480 | 0.134 | 0.822 | 0.298 | 0.326 | 0.722 | 0.124 | 0.246 | 0.334 | 0.514 | 0.298 | 0.596 | 0.590 | 0.404 | 43.7% | 23.9% | 32.4% |
| After | 500 | 44.8% | 25.166 | 4.898 | 0.470 | 0.134 | 0.830 | 0.304 | 0.332 | 0.724 | 0.126 | 0.244 | 0.342 | 0.526 | 0.292 | 0.602 | 0.600 | 0.400 | 44.1% | 23.4% | 32.5% |

**Changed since the previous run:** nothing beyond noise.

## The long ball alone, IQ 70

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.7 ↓ | 7.7 ↓ | 2.3 | 15.3 | 0.0 | 3.6 ↓ | 4.1 ↓ | 3.9 ↓ | 4.8 ✓ | 0.2 | 24.8 | 6.2 | 0.5 | 0.8 | 56.2 | 4.6 | 2.0 | 0.6 | 0.2 | 0.0 | 0.1 | 2.6 | 0.1 | 0.2 | 0.1 | 0.4 | 40.4 | 1.0 | 0.0 | 0.5 | 0.1 | 0.3 | 0.8 | 0.5 | 1.4 | 0.3 | 0.1 | 71.9 ✓ | 0.718 | 0.164 ↓ | 0.030 ↓ | 0.160 ↑ | 0.364 | 0.3 | 0.1 | 0.7 | 0.1 | 0.1 | 1.2 | 0.1 | 0.7 | 0.5 | 0.3 | 0.6 | 0.4 | 0.6 | 0.3 | 0.4 | 2.5 | 1.1 | 0.1 | 0.5 | 0.2 | 2.8 | 0.2 | 2.6 | 0.4 | 50.0 | 421.6 | 48% (7% drawn) | 47.5% (5.7% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 48 | 16 | 2.0 | 8.0 | 8.0 | — | 3.91 | 3.75 | 11 | 1 | 15 | 12 | 16 | 44 | 44 | 25 | 31 | 21 | 5.7 | 0.36 | 32.4 | 7.4 | 4.1 |

_Tries 4.8 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 16/167 | 9.6% | 11.4 (16) | 8.2 (151) | 2/16 | 35/151 |
| baseline | 20m | 12/47 | 25.5% | 11.0 (12) | 15.0 (35) | 1/12 | 15/35 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1969 | 2 | 147 | 129/500 (25.8%) | 89 | 3 | 13 | 20 | 11 | 0 | 0 | 11 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.6% | 25.478 | 4.898 | 0.482 | 0.148 | 0.806 | 0.264 | 0.312 | 0.736 | 0.128 | 0.244 | 0.326 | 0.454 | 0.284 | 0.624 | 0.562 | 0.428 | 42.5% | 24.7% | 32.8% |
| After | 500 | 48.2% | 24.750 | 4.812 | 0.498 | 0.148 | 0.834 | 0.294 | 0.330 | 0.756 | 0.122 | 0.274 | 0.370 | 0.482 | 0.330 | 0.624 | 0.596 | 0.410 | 44.4% | 24.9% | 30.7% |

**Changed since the previous run:** nothing beyond noise.

## Balanced, direct plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 43.6 ↓ | 8.2 ↓ | 2.0 | 15.8 | 0.2 | 2.7 ↓ | 4.1 ↓ | 4.9 ↓ | 4.9 ✓ | 0.3 | 25.4 | 6.0 | 0.5 | 0.7 | 51.6 | 4.2 | 2.0 | 0.5 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.3 | 0.2 | 0.5 | 53.7 | 1.0 | 0.0 | 0.5 | 0.0 | 0.2 | 0.7 | 0.6 | 2.1 | 0.3 | 0.1 | 75.2 ✓ | 1.194 | 0.280 ✓ | 0.046 ↓ | 0.252 ↑ | 0.616 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.3 | 0.2 | 0.8 | 0.7 | 0.4 | 0.7 | 0.4 | 0.8 | 0.4 | 0.4 | 2.8 | 1.5 | 0.1 | 0.4 | 0.2 | 2.6 | 0.2 | 2.5 | 0.3 | 49.6 | 421.1 | 3.2 | 1.3 | 0.5 | 0.3 | 45% (5% drawn) | 44.5% (4.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.56 | 43 | 14 | 2.2 | 7.6 | 7.6 | — | 4.13 | 4.09 | 14 | 5 | 5 | 15 | 15 | 45 | 55 | 24 | 22 | 30 | 5.2 | 0.78 | 32.8 | 9.5 | 5.5 |

_Tries 4.9 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/159 | 5.0% | 8.8 (8) | 9.3 (151) | 0/8 | 47/151 |
| baseline | 20m | 9/34 | 26.5% | 15.7 (9) | 14.2 (25) | 0/9 | 12/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2017 | 2 | 153 | 133/500 (26.6%) | 89 | 1 | 27 | 21 | 11 | 0 | 0 | 4 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.4% | 25.116 | 4.822 | 0.352 | 0.096 | 0.748 | 0.334 | 0.466 | 0.644 | 0.182 | 0.396 | 0.434 | 0.724 | 0.438 | 0.702 | 0.802 | 0.392 | 53.9% | 25.0% | 21.1% |
| After | 500 | 44.8% | 25.394 | 4.872 | 0.398 | 0.108 | 0.742 | 0.306 | 0.448 | 0.734 | 0.174 | 0.360 | 0.428 | 0.696 | 0.410 | 0.698 | 0.816 | 0.408 | 54.5% | 23.7% | 21.7% |

**Changed since the previous run:** baseline: penalties 0.8 → 1.0 (+0.1*)

## Tight, direct plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 48.3 ↓ | 7.2 ↓ | 1.8 | 16.5 | 0.2 | 2.4 ↓ | 3.7 ↓ | 5.1 ↓ | 4.6 ✓ | 0.3 | 24.4 | 6.8 | 0.5 | 0.7 | 49.8 | 5.0 | 2.3 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.4 | 0.3 | 0.6 | 64.0 | 1.0 | 0.1 | 0.6 | 0.0 | 0.3 | 0.8 | 0.6 | 1.5 | 0.4 | 0.1 | 77.6 ✓ | 1.380 | 0.320 ↑ | 0.048 ↓ | 0.344 ↑ | 0.668 | 0.3 | 0.1 | 0.6 | 0.1 | 0.1 | 1.5 | 0.2 | 0.9 | 1.1 | 0.5 | 0.6 | 0.4 | 1.2 | 0.5 | 0.3 | 2.8 | 1.6 | 0.2 | 0.4 | 0.2 | 2.5 | 0.1 | 2.3 | 0.3 | 50.2 | 416.6 | 2.6 | 0.9 | 0.3 | 0.2 | 47% (6% drawn) | 45.0% (5.2% drawn) | 0.67 | 96%/96% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.54 | 49 | 13 | 1.9 | 8.3 | 8.3 | — | 3.70 | 3.54 | 13 | 6 | 4 | 17 | 17 | 43 | 55 | 29 | 16 | 30 | 5.2 | 0.48 | 33.5 | 8.0 | 1.8 |

_Tries 4.6 and last tackles 6.9 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 8/160 | 5.0% | 11.3 (8) | 8.6 (152) | 0/8 | 43/152 |
| baseline | 20m | 15/40 | 37.5% | 16.8 (15) | 13.4 (25) | 1/15 | 8/25 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2003 | 2 | 168 | 149/500 (29.8%) | 107 | 4 | 17 | 24 | 11 | 0 | 0 | 5 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 50.6% | 23.346 | 4.484 | 0.340 | 0.082 | 0.732 | 0.310 | 0.542 | 0.804 | 0.270 | 0.466 | 0.330 | 1.100 | 0.502 | 0.578 | 1.190 | 0.346 | 54.5% | 28.2% | 17.3% |
| After | 500 | 47.2% | 24.426 | 4.644 | 0.382 | 0.124 | 0.686 | 0.336 | 0.514 | 0.764 | 0.304 | 0.462 | 0.350 | 1.140 | 0.512 | 0.566 | 1.172 | 0.352 | 54.7% | 29.2% | 16.1% |

**Changed since the previous run:** baseline: ankleTaps 0.1 → 0.1 (+0.0*)

## Expansive, width plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 46.0 ↓ | 7.4 ↓ | 2.2 | 15.7 | 0.2 | 3.1 ↓ | 4.0 ↓ | 4.0 ↓ | 4.7 ✓ | 0.3 | 24.3 | 6.6 | 0.6 | 0.7 | 50.2 | 4.5 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.5 | 0.1 | 0.2 | 0.1 | 0.5 | 45.8 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.8 | 0.6 | 1.7 | 0.4 | 0.1 | 74.1 ✓ | 0.784 | 0.182 ↓ | 0.028 ↓ | 0.198 ↑ | 0.376 | 0.3 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.7 | 0.6 | 0.4 | 0.8 | 0.3 | 0.6 | 0.3 | 0.5 | 2.5 | 1.2 | 0.1 | 0.4 | 0.2 | 2.7 | 0.1 | 2.4 | 0.4 | 50.2 | 418.2 | 2.9 | 0.9 | 0.3 | 0.2 | 50% (5% drawn) | 48.4% (5.9% drawn) | 0.66 | 96%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.62 | 49 | 17 | 2.3 | 8.2 | 8.2 | — | 3.91 | 3.53 | 11 | 6 | 6 | 15 | 16 | 46 | 44 | 28 | 28 | 29 | 5.7 | 0.43 | 33.5 | 4.9 | 4.2 |

_Tries 4.7 and last tackles 6.3 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 4/142 | 2.8% | 11.3 (4) | 9.4 (138) | 0/4 | 29/138 |
| baseline | 20m | 16/52 | 30.8% | 13.8 (16) | 21.2 (36) | 1/16 | 24/36 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1874 | 2 | 129 | 113/500 (22.6%) | 84 | 4 | 13 | 9 | 12 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 46.4% | 24.174 | 4.644 | 0.414 | 0.102 | 0.796 | 0.314 | 0.362 | 0.758 | 0.172 | 0.290 | 0.518 | 0.624 | 0.328 | 0.886 | 0.628 | 0.328 | 44.8% | 29.3% | 25.9% |
| After | 500 | 49.6% | 24.262 | 4.716 | 0.436 | 0.120 | 0.718 | 0.258 | 0.348 | 0.778 | 0.150 | 0.324 | 0.500 | 0.634 | 0.362 | 0.816 | 0.604 | 0.278 | 43.7% | 28.5% | 27.8% |

**Changed since the previous run:** baseline: dummyPasses 4.8 → 4.5 (-0.3*); baseline: completion 75.7 → 74.1 (-1.6*); baseline: sidesWithTwoKicks 1.3 → 1.2 (-0.1*)

## Kick-chase, kicking plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.9 ↓ | 7.1 ↓ | 2.0 | 14.9 | 0.2 | 1.5 ↓ | 4.3 ↓ | 6.3 ↓ | 4.8 ✓ | 0.3 | 24.6 | 5.5 | 0.5 | 0.8 | 52.8 | 4.5 | 2.1 | 0.5 | 0.3 | 0.0 | 0.1 | 2.5 | 0.0 | 0.1 | 0.1 | 0.5 | 59.3 | 0.9 | 0.0 | 0.5 | 0.1 | 0.2 | 0.7 | 0.6 | 1.7 | 0.4 | 0.1 | 77.7 ✓ | 0.890 | 0.062 ↓ | 0.022 ↓ | 0.332 ↑ | 0.474 | 0.5 | 0.1 | 0.7 | 0.1 | 0.0 | 1.2 | 0.1 | 0.8 | 0.6 | 0.4 | 0.4 | 0.4 | 0.6 | 0.4 | 1.4 | 2.8 | 1.7 | 0.1 | 0.4 | 0.2 | 2.8 | 0.2 | 2.6 | 0.3 | 49.8 | 420.4 | 3.5 | 1.4 | 0.4 | 0.3 | 51% (4% drawn) | 51.2% (4.0% drawn) | 0.67 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.57 | 49 | 15 | 2.2 | 7.8 | 7.8 | — | 3.71 | 3.37 | 14 | 0 | 2 | 15 | 24 | 45 | 59 | 26 | 15 | 25 | 5.4 | 2.75 | 30.7 | 10.1 | 2.4 |

_Tries 4.8 and last tackles 4.2 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 9/157 | 5.7% | 10.4 (9) | 9.2 (148) | 0/9 | 37/148 |
| baseline | 20m | 7/18 | 38.9% | 12.5 (7) | 15.4 (11) | 0/7 | 3/11 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 2287 | 2 | 243 | 198/500 (39.6%) | 153 | 1 | 28 | 30 | 17 | 0 | 1 | 13 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 52.2% | 24.708 | 4.812 | 0.350 | 0.098 | 0.792 | 0.484 | 0.446 | 0.694 | 0.060 | 0.354 | 1.506 | 0.592 | 0.412 | 0.394 | 0.608 | 0.386 | 58.3% | 26.2% | 15.5% |
| After | 500 | 50.6% | 24.624 | 4.782 | 0.374 | 0.106 | 0.778 | 0.486 | 0.454 | 0.686 | 0.062 | 0.362 | 1.392 | 0.602 | 0.424 | 0.384 | 0.608 | 0.400 | 58.5% | 26.2% | 15.3% |

**Changed since the previous run:** nothing beyond noise.

## All-out, razzle plays, IQ 50 v 60

_Side win is the tracked side over 1000 matches, both ways round. The other columns are the matchup as written (500)._

| Variant | tackles | lineBreaks | cleanBreaks | breaks | lateBusts | offloads | errors | kicks | tries | bonusTries | points | bigHits | runDowns | heldUp | heldUpMatches | dummyPasses | dummyBites | dummyBreaks | dummyTries | gassed | subs | goals | fieldGoals | touchFinds | fortyTwenties | deadBalls | kickMetres | penalties | penaltiesWaived | sixAgains | penaltyGoals | scuffles | sinBins | shortMin | binSwing | lostInContact | injuries | completion | grubbers | grubberTries | grubberRepeats | grubberDropouts | grubberTurnovers | stands | ankleTaps | savesOrHolds | bombLeft | bombRight | fiveEighthKicks | fullbackKicks | multiKickerSides | lastLong | lastBomb | lastCross | lastChip | lastGrubber | bombDuels | crossFieldDuels | kickingPlayers | sidesWithTwoKicks | bothSidesShared | trySavers | coverMisses | scrumsKnockOn | scrumsForwardPass | scrumRetains | scrumSteals | possession | elapsedSeconds | lapses | lapsesCaught | lapseBreaks | lapseTries | Home win | Side win | Wrestle s | Legs end H/A |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 42.6 ↓ | 8.2 ↓ | 2.3 | 17.1 | 0.1 | 3.7 ↓ | 4.1 ↓ | 3.8 ↓ | 5.0 ✓ | 0.3 | 25.8 | 6.0 | 0.5 | 0.8 | 52.6 | 4.4 | 2.1 | 0.6 | 0.2 | 0.0 | 0.1 | 2.7 | 0.1 | 0.2 | 0.1 | 0.4 | 40.4 | 0.9 | 0.0 | 0.5 | 0.0 | 0.3 | 0.7 | 0.5 | 1.4 | 0.4 | 0.1 | 73.0 ✓ | 0.792 | 0.174 ↓ | 0.026 ↓ | 0.184 ↑ | 0.408 | 0.2 | 0.1 | 0.7 | 0.1 | 0.1 | 1.3 | 0.1 | 0.7 | 0.4 | 0.3 | 0.6 | 0.4 | 0.7 | 0.3 | 0.3 | 2.4 | 1.2 | 0.1 | 0.5 | 0.2 | 2.7 | 0.2 | 2.6 | 0.4 | 49.3 | 423.6 | 3.5 | 1.4 | 0.5 | 0.3 | 45% (5% drawn) | 43.4% (4.9% drawn) | 0.66 | 97%/97% |

| Variant | Lead changes | Within 6, 1 min out % | Decided last min % | Winner's biggest deficit | Eligible dart % | Fresh marker dart % | Tired marker dart % | Early line breaks | Late line breaks | Try kick % | Try set play % | Try offload % | Try break 20 m+ % | Try drive <5 m % | Try other % | Last tackle kick % | Last tackle run % | Last tackle pass % | 1st receiver same man % | 1st receiver slots | 2nd-last kicks | Set start m to go | Long return m | Bomb return m |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 0.61 | 48 | 13 | 2.2 | 8.0 | 8.0 | — | 4.32 | 3.91 | 10 | 3 | 12 | 13 | 17 | 45 | 43 | 24 | 33 | 21 | 5.7 | 0.38 | 33.0 | 9.4 | 3.6 |

_Tries 5.0 and last tackles 5.6 a match in the baseline row. Origins and last-tackle plays are shares of those; their ± test treats each try or last tackle as an independent draw. The attribution rules are in balance/README.md._

| Variant | Tap mark | Quick / all | Quick % | Quick first play m (n) | Ordinary first play m (n) | Quick breaks | Ordinary breaks |
|---|---|---:|---:|---:|---:|---:|---:|
| baseline | penalty | 3/156 | 1.9% | 15.2 (3) | 7.8 (153) | 0/3 | 38/153 |
| baseline | 20m | 14/40 | 35.0% | 11.8 (14) | 12.8 (26) | 0/14 | 8/26 |

| Variant | Starts inside 20 | Min sets | Stands | Matches with a stand | try | strip | error | held-up | turnover | outside-20 | goal-attempt | clock | Unfinished |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| baseline | 1856 | 2 | 120 | 111/500 (22.2%) | 71 | 2 | 16 | 12 | 12 | 0 | 0 | 7 | 0 |

_Goal-line stands are raw counts in the written matchup. Each passage counts once when the attacking side earns the required consecutive starts inside the opposition 20._

**baseline per match** (ankle taps included in try-savers, drop goals included in kick share)

| Run | Matches | Home wins | points | tries | trySavers | ankleTaps | heldUp | stands | dropOuts | sinBins | fortyTwenties | bombDuels | crossFieldDuels | lastLong | lastBomb | lastCross | lastGrubber | lastChip | Kick % | Run % | Pass % |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Before | 500 | 47.6% | 27.034 | 5.218 | 0.488 | 0.116 | 0.884 | 0.258 | 0.304 | 0.692 | 0.096 | 0.264 | 0.358 | 0.450 | 0.314 | 0.612 | 0.602 | 0.382 | 43.8% | 24.3% | 31.8% |
| After | 500 | 44.8% | 25.796 | 4.988 | 0.490 | 0.124 | 0.834 | 0.240 | 0.324 | 0.738 | 0.108 | 0.268 | 0.322 | 0.426 | 0.322 | 0.572 | 0.654 | 0.384 | 43.3% | 24.2% | 32.5% |

**Changed since the previous run:** baseline: points 27.0 → 25.8 (-1.2*)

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

_55 cells in 20758 s._
