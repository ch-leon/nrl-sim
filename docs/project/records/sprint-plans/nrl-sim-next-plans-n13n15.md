# NRL SIM next plans (N13–N15)

[Project library](../../README.md) · [Sprint plans](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

Mirrored from [docs/plans/N13-N15.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/plans/N13-N15.md) in ch-leon/nrl-sim (PR #256, merged 20 Oct 2026 \~10:45 PM Brisbane). The repo copy is the source of truth.

Written 20 Oct 2026 (<code>main</code> at <code>2ca609f</code>; #252, #253, #257 and #258 open; N12.2–N12.4 in

flight) while Leon is travelling and unavailable until about Thu 22 Oct. These follow the N10–N12 plans

(<code>docs/plans/N10-N12.md</code>): N10 (nothing freezes) has five of seven items merged, N11 (the

coach's levers) its first two, N12 (a season worth managing) three, with three more in

flight and the retune to come. Three plans, each one

autonomous coding session: an ID, a one-line scope, goals, what it may and may not touch,

phased work items (one PR each), acceptance criteria, tests, and a copy-paste session prompt

carrying the standing rules. Every design choice taken without Leon is marked Assumed

(needs Leon).

## Where things stand

- <b>The live sim decides every match and the club game is being re-measured on it.</b> N12.1's


  re-baseline (#246) ran the matrix soak on the live sim: a managed club 16–21 points up




  wins 18–19 of 24 and about a third of premierships (the old engine gave it 90–100%), so




  <b>managed Normal shrinks</b> (\$174k → \$31k over five seasons, 57% in the red by season 5)




  while <b>idle Normal banks</b> +\$68k to +\$142k a season from season 2; <b>squads run out</b>




  (idle Hard forfeits whole rounds in season 2, managed Normal in season 4) because a club in




  the red cannot sign and every expiring contract leaves; and the player's club has an edge




  at a level rating (within ±5 rating points it beats its three nearest-rated rivals 54% on




  Easy, 58% on Normal and 61% on Hard, within luck of each other, so difficulty does not




  show in an equal-rated match). N12.2–N12.4 and N12.7 answer




  the difficulty and money findings; the cascade and the forfeits are left for the next




  wave (N14 below).


- <b>N10 so far:</b> the perf budget is a gate (#220), the multi-week advance yields (#225),


  boot paints what the first frame needs (#230), the fast-forwarded match (#237) and Skip




  (#245) play in the Worker. Still open: N10.5, the hand-off that paints the match textures




  inside the tap (#154; 1.3–2.0 s against the plan's 1 s), and N10.7's docs (ARCHITECTURE §6




  still says a headless match is 0.6 s and rival fixtures stay on the cheap model).


- <b>N11 so far:</b> team tactics on the Lineup screen (#238, saves at <b>v14</b>); changing the


  plan at the breaks (#244). Still to come from that session: rival




  styles derived from their squads (N11.3; #249 asks to measure them over a season), the




  kicker and captain (N11.4), the training focus (N11.5), the Guide and tutorial (N11.6).




  N11.2's measuring found the presets out of balance once a side picks (#241: Compressed




  wins about 61%, Expansive 35%, All-out 37% against Balanced / Slide).


- <b>The match itself</b> has shipped every mechanic BAK-208 §9 lists (A–F, F2, F2+), coach


  calls (<code>docs/specs/coach-calls.md</code> steps 1–4), interchanges, goal kicking, sin bins, golden




  point, the AI coach behind a knob, and a match report. What is left is the refinement




  pass BAK-208 §11 asked for (Leon: "we may need to refine it still, come back to it




  later"): completion 68% against §7's 70–80%, the 20-point gap winning 74–81% against about




  70%, grubbers scoring one try in about 300 (#99's open criterion), no home edge, the




  stamina slope and cruise knobs left "for the Phase 3 pass", and #241.


- <b>The show</b> has not started: BAK-207 Phase 5 (traits as visible moves, the Nines extras


  of #77, store builds), the instant replay and the commentary pass were parked by every plan




  so far; the live view's pop-ups carry the whole story and <code>src/sim/commentary.ts</code> is still




  the old engine's templates.


- <b>Open QA items:</b> findings 3 (a "Decision needed" toast over the match ticker; a long club


  name wraps in the ladder) and 4 (a pop-up clipped at the top edge at ×8) are observations




  no plan took; #216 is fixed by #217/#218 but open (N8's next QA PR takes the playthrough's




  season allowance from 40 calls to 24 now that #239 has merged). The UX log's "What I would do




  next" (five items) and "Out of N7's reach" (26px swatches, a 13px Mute box, 36px lineup




  rows, the toast over the ticker) are untaken.


- <b>Needs Leon, off-limits here as before:</b> app-store builds (#89); the Nines kick-off rule;


  a coarser sim step for headless speed; whether to slow training; the sign-offs that close




  #85 (the feel), #99 (bombs) and the tracking issues #68, #83 and #94.


### What the logs ask for next

The three plans below are built from the "What I would do next", "Seen along the way",

"Parked" and "Needs Leon" sections of the status logs and the N10–N12 plan, the open issues,

and the specs' undelivered rows:

| Source | Ask | Plan |
| --- | --- | --- |
| #241 (N11.2's measuring), tuning §27 | Once a side picks a preset, Compressed wins about 61%, Expansive 35%, All-out 37%; the fix is a sweep of <code>presets.defence.compressed.*</code> and the Expansive / All-out costs, "Leon's go-ahead or a match-sim session" | <b>N13</b> |
| #99, <code>docs/status/2026-10-sign-off.md</code> | Grubbers barely score (0.008 tries a match from 2.5 grubbers; "the chaser's race to a grubber in the in-goal" is the follow-up); the bombs criterion is Leon's | <b>N13</b> |
| Tuning §12 (§7 targets), sprint log "Assumed" | Completion 68.2% against 70–80%; the stronger side at a 20-point gap wins 74–81% against about 70%; no home edge (#87 asked 52–58%); rain errors about 21 a match; grubbers rolling dead and grounded in-goal cost a try a match (2d, #72); Hit-up every play costs 15 points | <b>N13</b> |
| Tuning §25 (N9.3), BAK-208 §11 | The stamina slope and cruise knobs "kept for the Phase 3 pass"; the refinement pass on everything shipped in A–D | <b>N13</b> |
| #246 surprise 1 (if N12.2 finds it in the match) | The player's club beats its nearest-rated rivals 54–61% within ±5 rating points; N12.2 diagnoses, N13 tunes what is match-side | <b>N13</b> |
| Checker note on #213 | <code>kickInAir</code> is set when a kick goes up and never reset | <b>N13</b> |
| N10–N12 "Parked", coach-calls §6 | AI rival coaches that change plans at the breaks (N11.2 lets the player; rivals stay on one plan); AI calls "as a later balance lever" | <b>N13</b> (the rule and its hook in the sim), <b>N14</b> (the club side) |
| #249 (N11.3's follow-up) | Measure each rival style's win rate over a season with rival rounds on the live sim (the soak's <code>--live-rivals</code> from #246) | <b>N14</b> |
| Season log "Seen along the way", #246 surprise 3 | The forced-sale cascade sells down to the squad minimum in one week; in debt every expiring contract leaves at the rollover (a renewal needs four weeks' wage in the bank); squads run out and forfeit | <b>N14</b> |
| Economy log "What I would do next" 3 | Hand the season books to the season review and the History screen | <b>N14</b> |
| N10–N12 "Parked", economy log | Staff as hires ("the economy log's overhead is the first step toward it") | <b>N14</b> |
| UX log "What I would do next" and "Out of N7's reach", QA finding 3 | A forecast on the next-match card; a sticky close for the League and Guide at phone height; the Contracts screen's <code>window.confirm</code>; Guide links to screens; rollover toasts in the review; 26px swatches, 13px Mute, 36px lineup rows; the toast over the ticker | <b>N14</b> |
| N10–N12 "Parked", BAK-207 §5 Phase 5 | Instant replay of a try from a wider camera (<code>replayTo</code> already re-simulates from the seed); a commentary pass; traits as visible moves | <b>N15</b> |
| BAK-208 §4.4 and §6, #99's scope | The camera goes wide on kicks, with a trail; "pop-ups and wide camera per kick" | <b>N15</b> |
| BAK-206 "Polish already noted", QA finding 4 | Break visibility and kick-chase spectacle (the bomb contest, the driven tackle backwards); commentary for fends, breaks and kick types; the pop-up clipped at ×8 | <b>N15</b> |
| #77 (the Nines switch) | The bonus zone drawn on the pitch art; a History note for pre-Nines seasons | <b>N15</b> |
| N10 item 7, #216 | ARCHITECTURE §6's cost paragraph and BAK-207 §3.5 are stale; #216 is fixed but open | <b>N15</b> |

## How the plans fit together

| ID | Scope (one line) | Code | Runs | Value to phone play-testing |
| --- | --- | --- | --- | --- |
| <b>N13</b> | The Phase 3 pass: the presets back in balance, grubbers that score, completion and the 20-point gap inside §7, a designed home edge, the stamina knobs, the rival's break rule inside the sim (for N14), the loose ends, and the close-out docs refreshed | <code>src/match/league/presets.ts</code> (tables), <code>live.ts</code> (kick resolution, the break-rule hook), <code>tactics.ts</code> or a new <code>breaks.ts</code>, <code>fatigue.ts</code> / <code>gas.ts</code>, <code>spread.ts</code> (home edge), <code>tuning.ts</code>, the harness's options, <code>balance/plans/</code>, tuning §12/§19/§25/§27, the sign-off doc | after N12.2 and N12.7 (the spread and difficulty) and N11.3 (#252, <code>presets.ts</code>); the harness is the only measure | high: every plan the player picks on the Lineup screen should be a real choice, and the match's rates should match the spec |
| <b>N14</b> | A living club: rivals that change their plan at the breaks, rival styles measured over a season, the debt cascade and the contracts that leave, the season's books in History, staff as hires, and the phone backlog | <code>src/systems/rivals.ts</code> / <code>matchday.ts</code> (which rival gets N13.5's break rule, the AI coach default), <code>systems/contracts.ts</code>, <code>economy.ts</code> (the cascade), <code>youth.ts</code>, <code>fixtures.ts</code>, a new <code>systems/staff.ts</code>, <code>core/state.ts</code>  • <code>save.ts</code>, <code>ui/screens/history.ts</code>, <code>finance.ts</code>, <code>board.ts</code>, <code>contracts.ts</code>, the next-match card, the Guide, <code>qa/soak.ts</code> | now for items 4 and 6; items 3 and 5 after N12.3 (3 re-measured after N12.7); items 1–2 after N11.3 (#252) and N13.5 | high: a club that cannot field thirteen and forfeits is the worst thing a play-tester meets today; the phone backlog is every small thing N7 saw and left |
| <b>N15</b> | Phase 5, the match as a show: the bonus zone and the Nines notes, commentary for the live sim, the camera wide on kicks, traits you can see, an instant replay of a try, the pop-up and contest polish, ARCHITECTURE §6 | <code>src/match/view/**</code>, <code>src/scenes/MatchScene.ts</code>, <code>matchArt.ts</code>, <code>matchField.ts</code>, <code>src/art/match/**</code>, a new <code>src/match/view/commentary.ts</code> (replacing <code>src/sim/commentary.ts</code>), <code>ui/screens/matchOverlay.ts</code>, <code>matchReport.ts</code>, <code>history.ts</code> (one note), ARCHITECTURE §6, BAK-207 §3.5 | after N10.5 (PR #253, closes #154; <code>MatchScene.create</code>); N11.2 (the overlay) has merged; never the league sim | medium-high: the match is what the player watches; today it tells its story in pop-ups |

Start order by value: <b>N14 now</b> for the two club-side items that need nothing from N12 (4

the books, 6 the phone backlog), then items 3 and 5 once N12.3 has merged (the cascade is

re-measured after N12.7), and items 1–2 after N11.3 (#252) and N13.5; N13 as soon as N12.2

and N12.7 have merged (it re-sweeps the same tables they move; <code>presets.ts</code> also waits for

N11.3); <b>N15 after N10.5 (#253)</b> (it shares <code>MatchScene.create</code> with the hand-off work;

N11.2's overlay has merged). N13 and N15 do not overlap: N13 is the league sim and its tables, N15 is the view

and the scene; the one shared file is <code>src/match/league/live.ts</code>, where N15 reads events and

N13 changes how kicks resolve — rebase often and say in the status files which files you

have open.

## Standing rules (in every prompt below)

1. <b>Merge to </b><b><code>main</code></b><b> yourself (squash)</b> when CI is green, your own checks pass and the


   checker has approved: <code>npx tsc --noEmit</code>, <code>npx vitest run</code>, <code>npm run build</code>, and Playwright




   screenshots at <b>844×390</b> and <b>1280×800</b> that you have looked at yourself, committed




   under <code>docs/screenshots/<issue>/</code>. Chromium is at <code>/opt/pw-browsers/chromium</code> (use




   <code>playwright-core</code> the way <code>scripts/e2e-season.mjs</code> does); <b>never run </b><b><code>playwright install</code></b>




   in this container (CI's <code>webkit</code> job fetches WebKit itself).


2. <b>Checker review before merging, on a different model than the coder's</b> (Leon, 19 Oct:


   N8 is the checker for every new open sprint PR; Leon, 20 Oct, to the N12 orchestrator: a




   checker on a different model than the coder's before every merge).




   Ask N8 in a PR comment; the review is a comment starting "Checker review:" that ends




   "Checker: approved" or a numbered list of must-fix items; fix, ask again. If no N8 session




   answers within an hour, run a separate reviewer subagent on a different model against the




   plan and the diff and paste its verdict into the PR; never review your own PR alone, and




   never merge on your own review.


3. <b>Every </b><b><code>GameState</code></b><b> change bumps </b><b><code>SAVE_VERSION</code></b> (<code>src/core/state.ts</code>) with one step in


   <code>MIGRATIONS</code> (<code>src/core/save.ts</code>), a test that a save of the previous version loads with the




   defaults filled, and three new saves in the corpus (<code>tests/fixtures/saves/</code>, made the way




   the v14 ones were). Saves are v14 today; N11.4 (#257) claims v15, N11.5 (#258) v16 and N12.3 the next;




   whoever merges first keeps its number and the others renumber on rebase; never reuse a




   number, a draft PR's included.


4. <b>When something is Leon's call,</b> choose the simplest reasonable option and mark it


   <b>"Assumed (needs Leon)"</b> in the PR body and in your status file. Mark anything that needs




   his go <b>"Needs Leon"</b> and leave it. No secrets, payments, accounts or Leon's devices.


5. <b>Log every PR</b> in your plan's status file, <code>docs/status/2026-10-<plan>.md</code>, in the style


   of <code>docs/status/2026-10-season.md</code>: what merged, the numbers before and after, every




   assumption, what is next; a summary and a "Needs Leon" list at the end.


6. <b>GitHub by REST and the </b><b><code>/ccr/</code></b><b> routes only; GraphQL is blocked.</b> <code>gh pr create</code>,


   <code>gh pr merge</code> and <code>gh pr view</code> fail here; <code>gh api</code> works: open a PR with




   <code>POST repos/ch-leon/nrl-sim/pulls</code>, read CI with <code>GET repos/ch-leon/nrl-sim/commits/<sha>/check-runs</code>,




   merge with <code>PUT repos/ch-leon/nrl-sim/pulls/<n>/merge -f merge_method=squash</code>, open issues




   with <code>POST repos/ch-leon/nrl-sim/issues</code>, comment with <code>POST repos/ch-leon/nrl-sim/issues/<n>/comments</code>.


7. <b>Pull </b><b><code>main</code></b><b> and rebase often:</b> several sessions merge daily. Rebase before opening a PR


   and again before merging. Commit with the clone's default identity; never a bare




   <code>git stash</code> in a shared clone (worktrees share the stash).


8. <b>No model identifiers</b> in commits, PR titles or bodies, code comments, docs or the


   balance-log.


9. <b>Match-sim numbers</b> belong in <code>docs/specs/BAK-208-tuning.md</code> and become harness knobs;


   never write throwaway measurement scripts for the match sim (<code>balance/README.md</code>); re-run




   the standard plan on any match-code change, publish the run to <code>balance-log</code> and link it




   in the PR. The sim is deterministic: compare averages over many seeds, never one seed




   against itself; a new dice roll reshuffles every seed.


10. <b>Do not change game code outside your plan's "may touch" list.</b> If a fix needs one,


    write it up in the status file and open an issue for the owning session instead.


11. <b>The perf budget is a gate</b> (<code>scripts/perf-budget.json</code>, N10.1): any change to the


    match screen, the scene or the view runs <code>npm run e2e:perf</code> before the PR and says the




    numbers in the body; a budget row moves only with a reason in the file's notes.


## Shared off-limits and coordination

- <b>Needs Leon, nobody's:</b> #89 (Capacitor), the kick-off-after-a-try rule, a coarser sim


  step for headless speed, slowing training (<code>TRAINING_CURVE</code>), closing #68, #83, #85, #94




  and #99 (the sign-offs are his; comment the state, leave them open).


- <b>N10's remainder</b> (N2, <code>docs/status/2026-10-perf.md</code>): N10.5 the hand-off (PR #253, closes #154)


  and N10.7's docs. N15 waits for N10.5 as the table says and takes N10.7's ARCHITECTURE §6




  paragraph only if N10 has not done it by then (say so in both logs).


- <b>N11's remainder</b> (N1, <code>docs/status/2026-10-coach.md</code>): N11.3 rival styles


  (#252: <code>presets.ts</code>, <code>rivalTactics</code>), N11.4 kicker and captain (#257, save v15), N11.5




  training focus (#258, save v16), N11.6 the Guide. N13.1 waits for N11.3 (the same file);




  N13.5 builds on N11.2's break mechanism; N14.1 and N14.2 wait for N13.5 (N14.2 for N11.3




  too, since it counts the rule's switches).


- <b>N12's remainder</b> (<code>docs/status/2026-10-season.md</code>): N12.2 difficulty through the spread,


  N12.3 running costs (the save number after #257's v15 and #258's v16), N12.4 free money




  (#247), N12.7 the retune. N13 waits for




  N12.2 and N12.7; N14's cascade (N14.3) and staff (N14.5) items wait for N12.3, and the cascade is




  re-measured after N12.7; N14's staff wages join N12.3's <code>overhead</code> finance line rather than adding one.


- <b>N8 is running, not merged</b> (until Leon is back). <code>scripts/e2e-season.mjs</code>,


  <code>scripts/e2e-perf.mjs</code>, <code>scripts/soak.ts</code>, <code>src/qa/**</code>, <code>tests/qa/**</code>,




  <code>tests/fixtures/saves/</code>, <code>.github/workflows/qa.yml</code> and <code>docs/status/2026-10-qa.md</code> are




  N8's, and it merges into them. Another plan changes them <b>additively only</b>: it rebases on




  N8's open QA PR first, says what it changed under "Changes to the QA files by other plans"




  in <code>docs/status/2026-10-qa.md</code>, and N8 reviews it as checker. The changes these plans need




  there, each to be listed in that section: N14.2's per-style soak table and <code>styles</code> column;




  N14.3's <code>forfeits</code> column; N14.5's three corpus saves and the soak manager's hiring (a




  change of policy that moves the matrix baselines: N14.5 re-runs the matrix and says so);




  N14.6's control-size read in <code>scripts/e2e-season.mjs</code> (<code>layoutProblems</code> checks overflow and




  clipping today); N15.3's longest-frame read in the perf probe's match step; N15.5's Replay




  step in the phone playthrough. N13 needs nothing there.


- <b>Open PRs to merge or rebase on first:</b> #252 (N11.3 rival styles), #253 (N10.5 the


  hand-off), #257 (N11.4, save v15), #258 (N11.5, save v16), and the N12 PRs as they open




  (N12.2 <code>season/difficulty-spread</code>, N12.3 <code>season/overhead</code>, N12.4 <code>season/free-money</code>, then




  N12.7 <code>season/retune</code>).


- <b><code>src/main.ts</code></b> is shared: additive registrations only. <b>No new nav buttons</b> (eleven


  already; #130, #186): open new screens from existing ones (staff from the Board screen,




  the books from History).


- <b>The Guide's Nines page</b> (<code>src/ui/guide/nines.ts</code>) quotes rule numbers checked by a test


  against the rule files; any rule you change updates it in the same PR.


- <b>Status files:</b> N13 <code>docs/status/2026-10-balance.md</code>, N14 <code>docs/status/2026-10-living.md</code>,


  N15 <code>docs/status/2026-10-show.md</code>.


---

## N13 — The Phase 3 pass

<b>Scope:</b> the refinement pass BAK-208 §11 asked for, on the league sim only and measured

with the harness: the presets back in balance once a side picks one (#241), grubbers that

score at a rate inside §7 (#99's open criterion), completion and the 20-point gap inside the

§7 bands, a designed home edge, the stamina slope and cruise knobs left from N9.3, the rival's

break rule inside the sim (the hook N14 wires to the club), the loose ends the checkers noted

(<code>kickInAir</code>, Hit-up's cost, rain errors), and the sign-off and tuning docs refreshed so Leon

can close the tracking issues from one page.

<b>Goals</b> (the standard plan, <code>npm run balance -- --plan balance/plans/standard.json --jobs 4</code>,

plus the scenarios below; 200 whole matches a row unless said):

- Each attack preset against Balanced and each defence preset against Slide wins <b>45–55%</b>


  between even sides (today Compressed 61%, Expansive 35%, All-out 37%), and the whole-match




  presets matrix is a scenario in the standard plan so it cannot drift again.


- Grubbers score <b>0.2–0.5 tries a match</b> from about 2.5 grubbers (today 0.008), without


  grubbers becoming the best kick: the kick mix and the territory from deep stay within luck.


- Completion <b>70–80%</b> (today 68%); the stronger side at a 20-point gap wins <b>about 70%</b>


  (today 74–81%); tackles, line breaks, offloads, errors, kicks and tries stay inside §7's




  bands (tuning §12).


- A home side wins <b>52–58%</b> between even sides (today 50–57% across the runs, the coin


  toss), as #87 and #77 asked.


- Fliers against stayers and the late-match tries move toward §8.2's design (the stamina


  slope and cruise, tuning §25) without the legs mechanic test breaking.


- A side's plan can change at the breaks inside the sim by a rule the harness can switch on


  per side (N14 wires it to the rivals); the rule on one side stays within two standard




  errors of even over 400 matches.


- <code>kickInAir</code> is cleared when its kick is resolved; rain errors and Hit-up's cost are


  measured and, if moved, moved inside their bands with a tuning row each.


- <code>docs/status/2026-10-sign-off.md</code>, tuning §12 and BAK-208 §9/§11 say what is true now, and


  each tracking issue carries a comment with its state (closing is Leon's).


<b>Why:</b> N11.2's measuring (#241) showed that the Lineup screen's plans are not real choices

yet: one defence wins six in ten and two attacks lose two in three, so a player who picks is

either rewarded or punished for reading the names. N9.7's close-out left #99 open on grubbers

("one in about 300 grubbers" scores) and the sprint log's Assumed list left 2d's lost try (grubbers

rolling dead and defenders grounding them in-goal, #72), the stamina knobs and the grubbers

"for the Phase 3 pass", and kept completion at 68%, the gap at 77%, no home edge and Hit-up's

15 points as they were, each marked Assumed. N14 needs the rival's plan to change at the

breaks, which is match code: this plan builds the hook and the rule (item 5) and N14 wires it.

N12.2 and N12.7 move the spread and difficulty; this pass comes after them so it tunes the

tables once, on the final spread. Everything here is a number in the tuning reference and a

knob in the harness; nothing changes what the player sees except the match's rates.

<b>May touch:</b> <code>src/match/league/presets.ts</code> (the tables only; <code>rivalTactics</code> is N11.3's),

<code>src/match/league/live.ts</code> (kick resolution: the grubber's skid, the race and the in-goal

grounding, <code>kickInAir</code>, and the break-rule hook at the two break points N11.2 handles),

<code>tactics.ts</code> or a new <code>breaks.ts</code> (the default break rule), <code>fatigue.ts</code> and <code>gas.ts</code> (the

stamina slope and cruise), <code>spread.ts</code> (a

<code>homeEdge</code> beside <code>spread</code>, applied after it; coordinate with N12.2's <code>difficultyEdge</code> in

the same file), <code>contest.ts</code> and <code>events.ts</code> only for the completion knobs that already exist

there, <code>tuning.ts</code> (knob registration), the harness's scenario options (<code>src/match/balance/**</code>;

the break rule per side), <code>balance/plans/**</code> (new scenarios; the standard plan gains the

presets matrix), <code>tests/match/**</code>, <code>docs/specs/BAK-208-tuning.md</code> (§12, §19, §25,

§27 and a new section for the pass), <code>docs/specs/BAK-208-match-rules-and-skills.md</code> (§9, §11),

<code>docs/status/2026-10-sign-off.md</code>, <code>docs/status/2026-10-balance.md</code>.

<b>May not touch:</b> <code>src/match/view/**</code>, <code>src/scenes/**</code>, the overlay and the match report

(N15); <code>src/match/league/calls.ts</code> and the AI coach's rules (they stay as they are: the

break rule is a plan change, item 5, not a call); the lineup, tactics UI, kicker, captain and training focus (N11); the

club side (<code>src/systems/**</code>, <code>src/ui/**</code>); <code>RATING.spread</code> itself and <code>difficultyEdge</code>

(N12.2 and N12.7 own them; N13.3 may propose a value in the status file and open an issue);

the lab's UI beyond a picker the new knobs need; <code>TRAINING_CURVE</code>.

### Work items (one PR each; open an issue by REST first with the title given)

1. <b>"Presets back in balance"</b> (<code>match/presets-balance</code>, closes #241). Sweep


   <code>presets.defence.compressed.*</code> and the Expansive and All-out costs with the harness (a




   presets matrix scenario: each attack against Balanced, each defence against Slide, even




   sides, both ways; the <code>calls</code> and <code>aiCoach</code> off) until each wins 45–55% over 200 matches;




   check that the eight presets still read as their names (Grind keeps the ball longer,




   Expansive breaks the line more, Kick-chase kicks more, All-out offloads more, Rush rushes,




   Compressed holds the middle), that N11.2's change at the breaks still moves the match in




   the expected direction, and that rival styles from N11.3 do not make one style the




   league's winner (the whole-match matrix here; N14.2's soak table is a later long-run




   check, not a dependency). Write the presets matrix into the standard plan so #241 cannot




   recur unseen. Tests: the preset tables' invariants in <code>tests/match/league/presets*.test.ts</code>




   still hold; a golden test that an even Balanced / Slide match is unchanged. Assumed (needs




   Leon): the 45–55% band; #241 said this needs "Leon's go-ahead or a match-sim session" —




   this is that session, so proceed and mark it.


2. <b>"The chaser's race to a grubber"</b> (<code>match/grubber-chase</code>, #99's open criterion).


   BAK-208 §4.4: a grubber "skids and hops 3 m into the in-goal; race for the loose ball: try,




   or the defender runs it out". Today the race is lost 299 times in 300. Make the chaser




   (the kicker or the nearest attacker) start when the kick is struck, the ball's skid and




   hop readable (<code>ball.ts</code> has the bounce), and the defender's cover depend on his Speed and




   position, so a well-placed grubber from inside 22 m scores about one in six and a bad one




   is run out or goes dead; keep the kick mix (the §4.4 table: grubber 60 / chip 40 when




   going early inside 25 m) and the dead-ball restart (§4.4) as they are. The sprint log's




   2d note belongs here: grubbers rolling dead and defenders grounding them in-goal cost




   about a try a match (#72); measure both before and after the race, since a better chase




   moves both. Measure with the




   kicks close-out scenario (<code>20261020-023321-kicks-close-out</code> is the reference) and the




   standard plan; a scenario per field position. Tests: a grubber from 10 m out with a fast




   chaser against a slow fullback scores more often than the reverse over 40 seeds; the




   dead-ball rule unchanged. <b>Assumed:</b> the 0.2–0.5 band and the one-in-six.


3. <b>"Completion, the gap and a home edge"</b> (<code>match/completion-gap-home</code>). Three knobs,


   one PR, each measured on the standard plan: (a) completion to 70–80% through the




   handling-error and contact-error knobs that exist (tuning §4 and §18; rain stays ×1.6 and




   is reported separately), (b) the 20-point gap toward about 70% — the sweep in tuning §19




   says <code>rating.spread</code> 0.15 gave 69% and 0.2 72–81%; since N12.2 adds <code>difficultyEdge</code>




   after the spread and N12.7 re-tunes difficulty on it, this item does not move <code>spread</code>




   itself: it measures the gap on the final spread, and if it is still over 74% writes the




   number and the proposed value in the status file and opens an issue for N12.7's owner




   (or takes it if N12.7 has closed), (c) a <code>rating.homeEdge</code> (rating points added to the




   home side's post-spread stats, default 0 for the harness so every existing run stands,




   set from <code>matchday.ts</code>'s home flag — the one line in <code>matchday.ts</code> this plan may touch, in




   the sheet-building block N12.2 also edits, so rebase on it) swept so the home side wins




   52–58% between even sides. Tests: the spread test gains the home-edge cases (bench




   included, Normal with edge 0 bit-identical); the completion band in <code>tests/match/league/</code>




   over 40 seeds. <b>Assumed:</b> the home-edge size and that it is rating points, not a crowd




   effect; #87's 52–58%.


4. <b>"Legs: the stamina slope and cruise"</b> (<code>match/legs-pass</code>, tuning §25). N9.3 kept the


   stamina slope and the cruise knobs "for the Phase 3 pass": sweep them so fliers against




   stayers and the late-match try share move toward §8.2's design (a stayers side wins the




   last eight minutes more often than the first eight by a measurable margin; fliers break




   the line more early), without the legs mechanic test (<code>tests/match/league/fatigue*.test.ts</code>,




   sheets as written) breaking. Measure with the standard plan's fliers-v-stayers row and the




   stamina 30 v 80 row (tuning §19 has their current numbers: 30% and 40%). <b>Assumed:</b> the




   target margins.


5. <b>"The rival's plan changes at the breaks, in the sim"</b> (<code>match/break-rule</code>). N11.2 made


   plan changes tick-indexed inputs fixed before the match (<code>plans[]</code>); a rule that reads the




   score at half-time and after a try has to run inside the sim. Add a <code>breakRule</code> option on




   the match options — a pure function <code>(score, minute, plan, side) → TeamTactics | null</code>




   that <code>live.ts</code> evaluates at the two break points N11.2 already handles, for either side —




   with a default rule exported from <code>tactics.ts</code> or a new <code>breaks.ts</code> (a side 8 or more down




   at half-time or after conceding twice in a row goes one step more open: Grind → Balanced




   → Expansive → All-out, Slide → Rush; a side 12 or more up at a break after the 15th minute




   of a 2 × 9:00 match — the last three minutes — goes one step tighter; otherwise it keeps




   its plan), the harness option to switch it on per




   side, and the thresholds as knobs in a new tuning section. Measure between even sides with




   the rule on one side (within two standard errors of even over 400 matches) and against




   the presets matrix from item 1 (the rule must not make one plan the winner). Which rival




   gets the rule, the report line and the AI coach's default are N14.1. Tests: the rule's




   table; the hook fires at the breaks only; with no rule a match is bit-identical. Assumed




   (needs Leon): the rule and its thresholds.


6. <b>"Loose ends in the live sim"</b> (<code>match/loose-ends</code>). Small, each its own commit and


   tuning row: <code>kickInAir</code> cleared when the kick is caught, regathered, touched or dead (the




   #213 checker note; a test that an attacking kick's flag does not leak into the next set);




   rain errors about 21 a match (2f) — report with




   and without rain and move the rain multiplier only if the dry-day band breaks with (a)




   from item 3; Hit-up every play costing a side 15 points — soften the repeated-call penalty




   toward §5's "a call made every play loses its edge" if the standard plan's call rows still




   show Hit-up as the one call a side must never spam (<b>Assumed (needs Leon):</b> the




   softening; the sprint log kept the cost as it was). Each change measured before and after




   on the standard plan; each left alone if inside its band, with the number written down.


7. <b>"Close-out, round two"</b> (<code>docs/close-out-2</code>). <code>docs/status/2026-10-sign-off.md</code> re-run


   against <code>main</code> with items 1–6 in: each "done when" of #85, #86, #87, #94 and #99 with its




   current number and run name; tuning §12's table refreshed (the measured column and "met")




   and BAK-208 §11's stale "§7 outliers" replaced by a pointer to §12; BAK-208 §9's delivery




   table gains a row for the pass; a comment by REST on #68, #70, #73, #77, #83, #85, #86,




   #87, #94 and #99 saying what is shipped and what is Leon's to sign off, with the issues




   left open (<b>Needs Leon:</b> closing them). Docs only; no code.


8. <b>Status file and docs</b> ride with each PR: <code>docs/status/2026-10-balance.md</code> gets the


   before/after tables and the run names; tuning gets a row per knob; the balance-log INDEX




   gets every run.


### Acceptance

- The standard plan's presets matrix shows every preset between 45% and 55% against the


  default, two ways, over 200 matches; an even Balanced / Slide match is bit-identical to




  before item 1.


- Grubber tries 0.2–0.5 a match on the kicks scenario and the standard plan; the kick mix


  within luck of before; the dead-ball restart tests unchanged.


- Completion 70–80% dry; home 52–58% between even sides; the 20-point gap measured on the


  final spread and either inside 66–74% or written up with a proposed value and an issue.


- The legs test still passes with its sheets as written; fliers v stayers and 30 v 80 move


  in the design's direction by more than luck (starred in the report).


- The break-rule hook fires only at the breaks; with no rule a match is bit-identical; the


  rule on one side is within two standard errors of even over 400 matches.


- <code>kickInAir</code> has a test; rain and Hit-up each have a measured number and a decision; 2d's


  lost try is measured with item 2.


- The sign-off doc, tuning §12 and BAK-208 §9/§11 agree with <code>main</code>; each tracking issue


  carries the state comment; none is closed.


- Every match-code PR links its balance-log runs and its standard-plan comparison.

### Tests

- Unit: the preset tables' invariants and the Balanced / Slide golden match; the grubber race


  (fast chaser v slow fullback over 40 seeds; dead ball unchanged); the home edge in the




  spread test (bench, clamping, edge 0 identical); the completion band over 40 seeds; the




  <code>kickInAir</code> leak; the break rule's table, its hook and the no-rule golden match; the legs




  mechanic test as written.


- Harness: the presets matrix, the kicks scenario per field position, the home-edge sweep,


  the stamina sweeps; the standard plan on every PR, compared with the previous run.


- QA: both playthroughs and WebKit on every PR (the match screen is unchanged, but the sim


  under it is not).


### Session prompt (copy-paste, for the coding session)

```javascript
You are N13, an autonomous session on ch-leon/nrl-sim while Leon is travelling (back about
Thu 22 Oct). Read CLAUDE.md, README.md, docs/ARCHITECTURE.md, balance/README.md and the
balance-experiments skill, docs/specs/BAK-208-match-rules-and-skills.md (§4.4, §5, §7, §8.2,
§9, §11), docs/specs/BAK-208-tuning.md (§12, §19, §25, §27 and the index), docs/status/
2026-10-sprint.md (the Assumed list and N9.3/N9.7), docs/status/2026-10-sign-off.md,
docs/status/2026-10-coach.md (N11.2's measuring, #241), docs/status/2026-10-season.md
(N12.1's level-rating finding and N12.2's result), issue #241 and #99, and
docs/plans/N13-N15.md (your plan is N13). Start when N12.2 and N12.7 have merged and N11.3
(#252) is in (git log origin/main). Keep your log in docs/status/2026-10-balance.md.

Scope: the Phase 3 refinement pass on the league sim, measured with the harness only: the
presets back in balance once a side picks (#241: Compressed 61%, Expansive 35%, All-out 37%
→ 45–55% each), grubbers that score (0.008 → 0.2–0.5 tries a match, the chaser's race),
completion 70–80% and a designed home edge 52–58% (the 20-point gap measured on the final
spread, proposed not moved), the stamina slope and cruise knobs from N9.3, the rival's
break rule inside the sim as a hook and a harness option (N14 wires it to the club), the
loose ends (kickInAir never reset, rain errors, Hit-up's cost), and the sign-off and
tuning docs refreshed with a state comment on each tracking issue (closing is Leon's).

Work items, one PR each, in order (open or reuse a GitHub issue by REST first):
1. Presets back in balance: sweep presets.defence.compressed.* and the Expansive / All-out
   costs to 45–55% against Balanced / Slide, two ways, 200 matches; the presets matrix joins
   the standard plan; an even Balanced / Slide match is bit-identical. Assumed: the band.
2. The chaser's race to a grubber: the chaser starts on the strike, the skid and hop are
   readable, the cover depends on Speed and position; one in six from inside 22 m scores; the
   kick mix and the dead-ball restart unchanged; 2d's lost try (grubbers dead, grounded
   in-goal, #72) measured with it.
3. Completion, the gap and a home edge: completion to 70–80% through the existing error
   knobs; rating.homeEdge after the spread (0 in the harness by default) swept to 52–58%; the
   20-point gap measured on the final spread and, if over 74%, written up with a proposed
   value and an issue for N12.7's owner — do not move rating.spread or difficultyEdge.
4. Legs: the stamina slope and cruise toward §8.2 (fliers v stayers, 30 v 80, the late-match
   tries) with the legs mechanic test unbroken.
5. The rival's plan changes at the breaks, in the sim: a breakRule option evaluated by
   live.ts at half-time and after a try (N11.2's break points), a default rule (8+ down or
   two tries conceded → one step more open; 12+ up at a break after the 15th minute of the
   2 × 9:00 match → one step tighter), a harness option per side, the thresholds as tuning knobs; within two standard
   errors of even over 400 matches; no rule, bit-identical. N14.1 wires the club side.
6. Loose ends: kickInAir cleared on resolution (test); rain and Hit-up measured and moved
   only if outside their bands, a tuning row each (Hit-up's softening Assumed).
7. Close-out, round two: the sign-off doc re-run against main, tuning §12 refreshed, BAK-208
   §9/§11 updated, a state comment on #68, #70, #73, #77, #83, #85, #86, #87, #94 and #99;
   none closed (Needs Leon).

You may touch: src/match/league/presets.ts (tables only), live.ts (kick resolution,
kickInAir, the break-rule hook), tactics.ts or a new breaks.ts (the default rule),
fatigue.ts, gas.ts, spread.ts (homeEdge beside spread; N12.2's difficultyEdge is not yours),
contest.ts and events.ts for existing completion knobs, tuning.ts, one line in
src/systems/matchday.ts for the home flag, the harness's options (src/match/balance/**),
balance/plans/**,
tests/match/**, BAK-208 and its tuning reference, the sign-off doc, your status file. Do not
touch src/match/view/**, src/scenes/**, the overlay or the match report (N15), calls.ts and
the AI coach's rules (the break rule is a plan change, item 5, not a call), the lineup / tactics UI / kicker / captain /
focus (N11), the club side, rating.spread, difficultyEdge, TRAINING_CURVE, or the lab's UI
beyond a picker a new knob needs. src/main.ts: additive only. No new nav buttons.

Standing rules:
- Merge to main yourself (squash) when CI is green, your own checks pass and a checker on a
  different model has approved: npx tsc --noEmit, npx vitest run, npm run build, the standard
  plan compared with its previous run (publish every run to balance-log and link it), npm run
  e2e:season at 844x390 and 1280x800, npm run e2e:webkit, and Playwright screenshots at
  844x390 and 1280x800 that you have looked at yourself (the lab with a new knob; a match on
  the live view) under docs/screenshots/<issue>/. Chromium is at /opt/pw-browsers/chromium
  (playwright-core); never run `playwright install` in this container.
- Checker review before merging: ask N8 in a PR comment ("Checker review:" … "Checker:
  approved"); if no N8 answers within an hour, run a separate reviewer subagent on a
  different model against the plan and the diff and paste its verdict. Never merge on your
  own review.
- Every match-sim number goes in BAK-208-tuning.md and becomes a harness knob; use the
  harness, never throwaway scripts; the sim is deterministic, so compare averages over many
  seeds and expect a new dice roll to reshuffle every seed.
- Every GameState change bumps SAVE_VERSION with a migration step, a test and three corpus
  saves (none expected here: the sim and the harness keep no save state); whoever merges
  first keeps its number, the others renumber on rebase; never reuse a number.
- When something is Leon's call, take the simplest reasonable option and mark it
  "Assumed (needs Leon)" in the PR body and the status file; mark anything that needs his go
  "Needs Leon" and leave it (closing the tracking issues; the kick-off rule; a coarser sim
  step). No secrets, payments, accounts or devices.
- Log every PR, with the before/after tables and run names, in docs/status/2026-10-balance.md.
- GitHub by REST and the /ccr/ routes only (GraphQL is blocked): gh api for PRs
  (POST repos/ch-leon/nrl-sim/pulls), check-runs, merging
  (PUT repos/ch-leon/nrl-sim/pulls/<n>/merge -f merge_method=squash), issues and comments.
- Pull main and rebase often; N11, N12, N14 and N15 merge alongside you; live.ts is shared
  with N15 (it reads events, you change how kicks resolve). Commit with the clone's default
  identity; never a bare git stash.
- No model identifiers in commits, PR titles or bodies, comments, docs or the balance-log.
- Finish with a summary in your status file: every target met or the number reached, every
  assumption, what you would do next.
```

---

## N14 — A living club

<b>Scope:</b> the club game after N12, where its re-baseline and the two logs point: rivals that

change their plan at the breaks the way N11.2 lets the player (with the AI coach's default

re-decided per difficulty), rival styles measured over a season (#249), a debt cascade that

sells one player a week instead of a squad in one, contracts that can be kept in debt, a

squad that is topped up from the Academy before it forfeits, the season's books in History,

staff as three hires that act for the player when he is not watching, and the phone backlog

N7 left. Club side, with two sim inputs (the rival's break rule and the AI coach default)

coordinated with N13 through the status files.

<b>Goals</b> (20 seeds × 5 seasons, <code>npm run soak -- --difficulties easy,normal,hard --jobs 4</code>,

after N12.3, N12.4 and N12.7):

- Rivals change plans at half-time and after conceding by a simple rule, the match report


  says so, and no rival style or rule wins more than luck allows over a season (#249's




  table: each style's win rate within ±4 points of the league mean at a level rating).


- <b>No fresh game forfeits a round in five seasons</b> on Normal and Easy, and on Hard fewer


  than one run in ten does (today idle Hard forfeits whole rounds in season 2 and managed




  Normal in season 4): the cascade sells one player a week, a renewal in debt is possible




  at a price, and the Academy fills a squad under the match minimum with juniors.


- The season's books (every past season's P&L and its review line) open from History; the


  weekly ledger and the books still agree (the soak's check).


- Three staff roles with wages in the Running costs line, each with one effect no facility


  gives, and a managed club that hires them still ends season 5 ahead of one that does not




  (the soak's managed manager hires when it can afford to).


- Every item in the UX log's "What I would do next" and "Out of N7's reach" lists is done


  or written down as Needs Leon; no control under 44px on touch (the toast over the ticker is




  N15.6's).


<b>Why:</b> the re-baseline's third surprise is the worst thing a play-tester can meet: a club

in the red cannot sign, every expiring contract leaves at the rollover, the forced-sale

cascade sells to the squad minimum in one week, and then the club forfeits every round until

the manager is sacked — N12.5 made the advance stop on it, N12.3 and N12.4 change how fast

money runs out, but nothing yet changes what a broke club can do. The economy log's third

"next" (the books in History) and the Parked list's "staff as hires" and "AI rival coaches

that change plans at the breaks" are the natural follow-ons to N12.3's overhead and N11.2's

breaks. The UX backlog is every small thing N7 saw on a phone and left, each one a tap Leon

will make.

<b>May touch:</b> <code>src/systems/rivals.ts</code> and <code>src/systems/matchday.ts</code> (which rule each rival

gets, by difficulty, passed to the sim through N13.5's <code>breakRule</code> option; the AI coach's

default by difficulty), <code>src/systems/economy.ts</code> (the forced-sale loop, the automatic renewal at contract

end, the staff wages into <code>overhead</code>), <code>src/systems/contracts.ts</code> (a renewal in debt),

<code>src/systems/youth.ts</code> (the call-up), a new <code>src/systems/staff.ts</code> and <code>src/data/staff.ts</code>,

<code>src/core/state.ts</code> + <code>save.ts</code> (<code>staff</code>; <b>bump</b>), <code>src/core/events.ts</code> (new events),

<code>src/ui/screens/history.ts</code> (the books), <code>finance.ts</code> (the loan sub-line, "Past seasons", the

row label), <code>board.ts</code> (the staff panel), <code>contracts.ts</code> (the two-tap guard), <code>fixtures.ts</code>

and <code>src/systems/fixtures.ts</code> (the forecast on the next-match card; the weather roll),

<code>src/systems/events.ts</code> and <code>src/data/events.ts</code> (the Welfare Manager's odds; N12.4's files

too, so rebase on it), the League screen and the Guide (sticky close), <code>src/ui/inbox.ts</code> and

<code>dom.ts</code> (the rollover toasts), <code>src/ui/screens/lineup.ts</code> (row height only), the title

screen's swatches (<code>showTitleFlow</code> in <code>src/core/save.ts</code>) and the settings popup's Mute box

(sizes only), a control-size read in <code>scripts/e2e-season.mjs</code> (N8's, see coordination),

<code>src/ui/screens/matchReport.ts</code> (one line for the rival's switch), <code>src/config.ts</code>,

<code>src/qa/soak.ts</code> and <code>scripts/soak.ts</code> (style and forfeit columns, the manager's hiring; N8's,

see coordination),

tests, <code>docs/specs/BAK-188-economy.md</code>, <code>docs/ARCHITECTURE.md</code> §4, <code>docs/status/2026-10-living.md</code>.

<b>May not touch:</b> <code>src/match/**</code> (the break rule's sim side and its harness switch are

N13.5; N14 passes the option and reads <code>TeamTactics</code>); <code>presets.ts</code> and <code>rivalTactics</code>

(N11.3 / N13.1); the

lineup, kicker, captain and training focus (N11); <code>ECON.OVERHEAD_WEEKLY</code>, <code>TICKET_PRICE</code>,

<code>PRIZE</code>, the board grant and the floor (N12.3 and N12.7 own them; staff wages join the line,

they do not change its base); <code>TRAINING_CURVE</code>; the overlay and the view (N15); the Worker

and the advance loop (N10).

### Work items (one PR each; open an issue by REST first with the title given)

1. <b>"Rivals change their plan at the breaks"</b> (<code>club/rival-breaks</code>, after N13.5). The sim


   side — the <code>breakRule</code> option, the default rule, the harness switch and the knobs — is




   N13.5; this item wires the club: <code>matchday.ts</code> passes the default rule for the rival side




   in every match the player plays (on every difficulty, <b>Assumed</b>), the match report names




   a switch ("Half-time: they went Expansive"), and the AI coach's default (<code>calls.ai.on</code>,




   off since N9.6) becomes per difficulty: <b>Hard on, Normal and Easy off</b> — or stays off




   everywhere if N13.5's harness runs show the break rule alone moves Hard's even-rated rate




   by the 8 points N12.2 targets; say which. Measure with the soak (the rival mean and the




   player's near-rival rate unchanged beyond luck; Hard's rate down if the AI coach is on).




   Tests: the option reaches the sim for the rival side only; the report line; the default by




   difficulty. <b>Assumed (needs Leon):</b> the AI coach's defaults (N9.6 recorded "off by




   default" as Leon's call; a per-difficulty default is the smallest change that gives Hard a




   coach).


2. <b>"Rival styles measured over a season"</b> (<code>club/rival-styles-soak</code>, closes #249). After


   N11.3: the soak's <code>--live-rivals</code> (from #246) plays rival rounds on the live sim; add a




   per-style table to its summary (each style's wins ÷ games at a level rating, the mix of




   styles across the league, and the break-rule switches per match from item 1) and a




   <code>styles</code> column to the season sample; 10 seeds × 3 seasons on Normal is the run (about




   7× a plain soak's cost). A style more than 4 points from the mean is logged for N13's




   owner as a follow-up sweep (N13.1 will have merged), not tuned here. After N13.5 (the




   switches it counts) and N11.3. N8's files: rebase on its open QA PR, note it in <code>docs/status/2026-10-qa.md</code>,




   N8 reviews. Soak-only.


3. <b>"The cascade and the contracts in debt"</b> (<code>club/debt-cascade</code>). Three rules, measured


   with the matrix soak before and after: (a) the forced-sale loop in <code>economy.ts</code> releases




   <b>one</b> player a week (the highest wage, as now) while under the floor, so a club sinks in




   steps and N12.5's stop fires once a week with a name, instead of selling to <code>SQUAD_MIN</code> in




   one tick (BAK-188's "until money ≥ floor" was never what happened); (b) a renewal in debt




   is possible at the cost of a one-season <b>board loan</b> — the renewal's four weeks' wage is




   advanced against next season's grant (shown as a sub-line of the board row on the Finance




   screen's P&L — not a new <code>FinanceLine</code>: it is <code>board</code> money moved, so the books still sum




   — and repaid from the first grant and prize money of the new season), with the Contracts




   screen saying so; (c)




   when a fit squad falls under the match minimum the Academy <b>calls up</b> juniors at junior




   quality and wage to reach it before the round (the youth system has <code>generateProspects</code>;




   the call-up is a contract at the junior wage for the rest of the season, a toast says who




   came up); a club with no Academy gets the lowest-quality juniors, so the idle soak's




   clubs, which never build, are covered too, and the Academy only makes them better




   (<b>Assumed</b>). The soak gains a <code>forfeits</code> column (N8's




   file, as item 2). Tests: the loop releases one a week; a renewal in debt books the loan




   and repays it; the call-up reaches the minimum and never over it; the migration if any




   field is added. <b>Assumed:</b> each rule; the loan's size and term.


4. <b>"The season's books in History"</b> (<code>club/history-books</code>, economy log "next" 3). The


   History screen's season rows gain a <b>Books</b> button beside <b>Review</b> that opens the




   season's P&L (<code>state.finance</code> has every season since v12; <code>fmtSeasonDetail</code> has the




   record) with the thirteen lines, the net and the closing balance, and the review's




   one-line summary at the top; the Finance screen's P&L links "Past seasons" to it, and the season review's card carries




   the season's net and closing balance in one line (the economy log asked for the books in




   the review too). No new nav button. Tests: the formatter; a v12+ save shows every season it has; a pre-v12 season




   shows "no books kept". Screenshots at both sizes.


5. <b>"Staff: three hires"</b> (<code>club/staff</code>). \`GameState.staff: \{ role: StaffRole; name:


   string; wage: number; hiredSeason: number \}\[\]\` (<b>bump</b>), three roles the facilities do




   not cover: the <b>Assistant Coach</b> applies item 1's break rule to the <b>player's</b> side




   when the match is fast-forwarded (today the player's plan never changes unless he is




   watching; Skip's job is posted from the view, N15's file, so a Skip half is N15's to add




   if it wants it); the <b>Analyst</b> shows the rival's current plan and its likely switch on




   the next-match card and the rival squad page (N11.3's style tag says what they play; the




   Analyst says what they will do when behind); the <b>Welfare Manager</b> halves the chance of




   the "unsettled" and "wants out" event cards and takes a tenth off renewal asks. Hired and




   released from a <b>Staff</b> panel on the Board screen (no new nav button); a wage a week




   each (about \$800 / \$600 / \$700, <b>Assumed</b>) paid with the running costs into N12.3's




   <code>overhead</code> line (the Finance screen's row label becomes "Running costs and staff" when




   any is hired); the soak's managed manager hires the Assistant Coach first when the balance




   is over a season of wages. Measure with the matrix: a managed club with staff ends season




   5 ahead of the same seeds without. Tests: each effect (the player's plan changes at the




   break under fast-forward with the Assistant Coach and not without; the card's line; the




   event odds and the renewal ask), the wages in the tick, the migration. Guide: the Money




   page and a Staff paragraph on the Club page. <b>Assumed:</b> the three roles and their




   effects, the wages, that staff never leave on their own.


6. <b>"The phone backlog"</b> (<code>club/phone-backlog</code>; two PRs if the diff passes about 400


   lines). From the UX log: a <b>forecast</b> on the next-match card (roll the weather a week




   early in the fixtures system so the Conditions line fills; the roll is seeded, so the




   match's weather is the forecast); a <b>sticky close</b> for the League and Guide at phone




   height; the Contracts screen's <code>window.confirm</code> dialogs replaced by the player page's




   two-tap guard; the Guide links each page to the screen it describes (Money → Finance,




   Tactics → Lineup); the player page shows the lineup slot the player holds; the rollover's




   toasts (contract warnings, retirements) go in the




   review, not the stack (a <code>ui:notify</code> kind for "already on screen"). From "Out of N7's




   reach" and QA finding 3's ladder name: the title screen's colour swatches 26px → 44px on touch, the




   settings popup's Mute box 13px → 44px, the lineup screen's rows 36px → 44px on touch (the




   field must still fit at 844×390: measure), and the ladder's long club names




   ("Woolloomooloo Wolves") shortened with the short names the match report uses (finding 3's




   toast over the ticker is N15.6's: the overlay is N15's). Tests: the forecast equals the




   match weather over 40 seeds; the toast kind; the guard; the sizes in a new control-size




   read in the phone playthrough (N8's file; see coordination). Screenshots of every changed screen at both sizes.


7. <b>Status file and docs</b> ride with each PR: BAK-188's retune section gains the cascade and


   the staff wages; ARCHITECTURE §4 lists <code>staff</code> and any new field; the Guide's Club and




   Money pages; <code>docs/status/2026-10-living.md</code>.


### Acceptance

- The rival break rule is on in every match the player plays and N13.5's harness run shows


  it within two standard errors of even over 400 matches; the report names each switch; the AI coach's




  default per difficulty is stated and measured.


- #249's table exists in the soak and no style sits more than 4 points from the mean at a


  level rating (or is logged for N13's owner with its number).


- On the matrix after N12.3/N12.4/N12.7: no forfeit in five seasons on Normal and Easy


  (fresh games), under one run in ten on Hard; the cascade's sales are one a week; a club in




  debt renews at a loan; idle Normal still sinks (N12's target 5 holds).


- Every season since v12 opens its books from History and the Finance screen; the books'


  thirteen lines sum to the net and match the ledger (the soak's check passes).


- Three staff roles hired from the Board screen with wages in the running costs; a managed


  club with staff ends season 5 ahead of one without on the same seeds; saves migrate




  (staff <code>[]</code>).


- Every UX backlog item is done or Needs Leon; the e2e size step passes at 44px; both


  playthroughs, WebKit and the corpus pass.


### Tests

- Unit: the option reaches the sim for the rival side only; the report line; the per-style


  soak summary; the




  one-a-week loop; the loan's booking and repayment; the call-up; the books formatter; each




  staff effect and the wages; the forecast; the toast kind; the two-tap guard; the




  migrations (staff; any loan or call-up field).


- Harness: N13.5's run of the break rule between even sides (400 matches, both ways) repeated


  with the AI coach on, for the default's decision.


- QA: the matrix soak before and after items 1, 3 and 5 with the new <code>styles</code> and <code>forfeits</code>


  columns; the live-rivals soak for item 2; both playthroughs, WebKit and the corpus on




  every PR; <code>e2e:perf</code> on item 6 (the lineup rows and the sticky close change layouts the




  probe times).


### Session prompt (copy-paste, for the coding session)

```javascript
You are N14, an autonomous session on ch-leon/nrl-sim while Leon is travelling (back about
Thu 22 Oct). Read CLAUDE.md, README.md, docs/ARCHITECTURE.md §4–§5, docs/specs/BAK-188-economy.md
(the 2026-10 retune section), docs/specs/coach-calls.md §6, docs/status/2026-10-season.md
(N12.1's three surprises and "Seen along the way"), docs/status/2026-10-economy.md ("What I
would do next"), docs/status/2026-10-coach.md (N11.2's break mechanism, N11.3's styles),
docs/status/2026-10-ux.md ("What I would do next", "Out of N7's reach"), docs/status/
2026-10-qa.md (findings 3 and 10), issue #249, and docs/plans/N13-N15.md (your plan is N14).
Start now with items 4 and 6; items 3 and 5 wait for N12.3 (item 3 is re-measured after
N12.7); items 1–2 wait for N11.3 (#252) and N13.5. Keep your log in
docs/status/2026-10-living.md.

Scope: a living club after N12. Rivals change their plan at the breaks by a simple rule (the
report says so) and the AI coach's default is decided per difficulty; rival styles are
measured over a season (#249); a club in debt sells one player a week, can renew at a board
loan and is topped up from the Academy before it forfeits; the season's books open from
History; three staff hires (Assistant Coach, Analyst, Welfare Manager) with wages in the
running costs; the phone backlog N7 left. Measure with the matrix soak
(npm run soak -- --difficulties easy,normal,hard --jobs 4, 20 seeds x 5 seasons) and, for
the rule, the harness.

Work items, one PR each (open or reuse a GitHub issue by REST first); 4 and 6 first, then 3
and 5, then 1–2:
1. Rivals change their plan at the breaks (after N13.5, which builds the rule, the sim hook
   and the harness switch): matchday.ts passes the default rule for the rival side in every
   match the player plays; the report names the switch; calls.ai.on per difficulty (Hard on,
   Normal and Easy off, or off everywhere if N13.5's runs show the rule alone gives N12.2's
   8 points — say which). Assumed: all of it.
2. Rival styles measured over a season (#249): the soak's --live-rivals summary gains a
   per-style table and a styles column; 10 seeds x 3 seasons on Normal; a style over 4
   points from the mean is logged for N13's owner. After N13.5 and N11.3. N8's files:
   additive changes only, rebase on its QA PR, note it in docs/status/2026-10-qa.md.
3. The cascade and the contracts in debt: the forced-sale loop releases one player a week;
   a renewal in debt books a one-season board loan (board money moved, no new finance
   line) that the Contracts screen explains; a fit squad under the match minimum is topped
   up from the Academy at junior wages before the round (no Academy: the lowest-quality
   juniors); a forfeits column in the soak. Matrix before and after.
4. The season's books in History: a Books button beside Review opens the season's P&L and
   closing balance with the review line; Finance links "Past seasons". No new nav button.
5. Staff: three hires from a Staff panel on the Board screen, GameState.staff (bump,
   migration, three corpus saves), wages about $800/$600/$700 into the overhead line (label
   "Running costs and staff"); the Assistant Coach applies item 1's rule to the player's own
   side under fast-forward (not Skip: its job is posted from the view, N15's), the Analyst
   shows the rival's plan and likely switch on
   the next-match card and rival squad page, the Welfare Manager halves the unsettled /
   wants-out cards and takes a tenth off renewal asks; the soak's managed manager hires the
   Assistant Coach first. Matrix: a managed club with staff ends ahead on the same seeds.
6. The phone backlog (two PRs if over about 400 lines): the forecast on the next-match card
   (weather rolled a week early, seeded), sticky close for League and Guide at phone height,
   the Contracts confirms as the two-tap guard, Guide links to screens, rollover toasts into
   the review; swatches 26 → 44px, Mute 13 → 44px, lineup rows 36 → 44px on touch (the field
   still fits at 844x390), long club names shortened in the ladder, the player page showing
   the lineup slot (the Decision-needed toast is N15.6's). Screenshots of every screen touched.

You may touch: src/systems/rivals.ts and matchday.ts (which rival gets N13.5's rule; the AI
coach default), economy.ts (the loop, the automatic renewal, staff wages into overhead),
contracts.ts, youth.ts, new systems/staff.ts and data/staff.ts, core/state.ts + save.ts,
core/events.ts, ui/screens/history.ts, board.ts, contracts.ts, finance.ts (the loan sub-line, "Past seasons", the row label), fixtures.ts
and systems/fixtures.ts (the forecast), systems/events.ts and data/events.ts (the Welfare
Manager's odds; N12.4's files too), the League screen and the Guide, inbox.ts and dom.ts
(the rollover toasts), lineup.ts (row height only), the title swatches (showTitleFlow in
core/save.ts) and the settings popup's Mute box (sizes only), a control-size read in
scripts/e2e-season.mjs (N8's), matchReport.ts (one line), config.ts, src/qa/soak.ts and
scripts/soak.ts (columns, the manager's hiring;
N8's), tests, BAK-188, ARCHITECTURE §4, your status file. Do not touch src/match/** (N13.5 owns
the break rule's sim side and harness switch; you pass the option and read TeamTactics),
presets.ts or rivalTactics (N11.3 / N13.1), the lineup / kicker /
captain / focus (N11), OVERHEAD_WEEKLY / TICKET_PRICE / PRIZE / the grant / the floor
(N12.3, N12.7), TRAINING_CURVE, the overlay and view (N15), the Worker and the advance loop
(N10). src/main.ts: additive only. No new nav buttons.

Standing rules:
- Merge to main yourself (squash) when CI is green, your own checks pass and a checker on a
  different model has approved: npx tsc --noEmit, npx vitest run, npm run build, the matrix
  soak where money or the squad changes, the harness for item 1 (publish the run to
  balance-log and link it), npm run e2e:season at 844x390 and 1280x800, npm run e2e:webkit,
  npm run e2e:perf for item 6, and Playwright screenshots at 844x390 and 1280x800 that you
  have looked at yourself under docs/screenshots/<issue>/. Chromium is at
  /opt/pw-browsers/chromium (playwright-core); never run `playwright install` here.
- Checker review before merging: ask N8 in a PR comment ("Checker review:" … "Checker:
  approved"); if no N8 answers within an hour, run a separate reviewer subagent on a
  different model against the plan and the diff and paste its verdict. Never merge on your
  own review.
- Every GameState change bumps SAVE_VERSION with a migration step, a test and three corpus
  saves; N11.4 (#257) has v15, N11.5 (#258) v16 and N12.3 the next; whoever merges first
  keeps its number, the others renumber on rebase; never reuse a number, a draft's included.
- Every match-sim number goes in BAK-208-tuning.md and becomes a harness knob (the break
  rule's knobs are N13.5's); use the harness and the soak, never throwaway scripts.
- When something is Leon's call, take the simplest reasonable option and mark it
  "Assumed (needs Leon)" in the PR body and the status file; mark anything that needs his go
  "Needs Leon" and leave it (slowing training). No secrets, payments, accounts or devices.
- Log every PR, with the matrix tables before and after, in docs/status/2026-10-living.md.
- GitHub by REST and the /ccr/ routes only (GraphQL is blocked): gh api for PRs
  (POST repos/ch-leon/nrl-sim/pulls), check-runs, merging
  (PUT repos/ch-leon/nrl-sim/pulls/<n>/merge -f merge_method=squash), issues and comments.
- Pull main and rebase often; N11, N12, N13 and N15 merge alongside you. src/qa/soak.ts and
  scripts/soak.ts, scripts/e2e-season.mjs and tests/fixtures/saves/ are N8's: additive
  changes only, rebase on its open QA PR first and note your change in
  docs/status/2026-10-qa.md. Commit with the clone's default identity; never a bare git stash.
- No model identifiers in commits, PR titles or bodies, comments or docs.
- Finish with a summary in your status file: the matrix before and after, every target met
  or the number reached, every assumption, what you would do next.
```

---

## N15 — Phase 5: the match as a show

<b>Scope:</b> BAK-207 Phase 5 on the live view and the match scene, never the league sim: the

bonus zone drawn on the pitch and the Nines notes (#77), commentary written for the live sim

(replacing the old engine's templates), the camera going wide on kicks with a trail (BAK-208

§4.4), traits as moves the player can see, an instant replay of a try from a wider camera

re-simulated from the seed, the pop-up and contest polish (QA finding 4, BAK-206), and the

ARCHITECTURE §6 and BAK-207 §3.5 paragraphs brought up to date. Every PR stays inside N10's

perf budget.

<b>Goals</b> (<code>npm run e2e:perf</code> at ×4 CPU throttle, 844×390; <code>npm run e2e:season</code>; the

screenshots):

- The bonus zone is visible on the pitch at both sizes and the History screen says which


  seasons were played before the Nines switch.


- Every match event kind the live sim emits has commentary lines of its own (six-again, the


  penalty calls, bonus tries, fends, breaks, each kick type, the sin bin, golden point) with




  at least three variants each, and the ticker never shows a template from the old engine.


- A kick is followed by a wider framing and a ball trail from strike to landing, and the


  framing returns within a second of the catch or bounce; at ×4 throttle no frame over




  100 ms is added (the perf probe's longest-frame read).


- Six traits that fire as events in BAK-208 §3 have a visible move beyond the pop-up (a


  fend's arm, a step's cut, a Big Boot's longer trail, a Playmaker's cut-out pass line, and




  two more from §3's table), each only when the trait fires; passive traits (Workhorse's




  drain, a Hothead's temper) are not drawn.


- After a try the player can tap <b>Replay</b> and see the last eight seconds again from a


  wider camera, re-simulated from the seed and the tick (<code>replayTo</code>), in under a second on




  the throttled phone; the match clock and the overlay are unchanged after it.


- No pop-up is clipped at any speed; the "Decision needed" toast is off the ticker; the bomb


  contest and the driven tackle read on the field; every budget row in <code>scripts/perf-budget.json</code> holds (hand-off, Skip, week, bundle




  within its 5% growth, or a note moving it).


- ARCHITECTURE §6 and BAK-207 §3.5 describe the sim's cost, the Worker, the rival rounds and


  the view's layers as they are.


<b>Why:</b> the match is what the player watches, and today it tells its story in pop-ups:

every mechanic of BAK-208 shipped with a word on the field and nothing else, the ticker

reads the old engine's templates, a kick is a ball that vanishes and reappears, and a try

is gone before the player has read the score. Phase 5 was parked by every plan since the

switch-over so the sim and the club could be finished first; with N10 keeping the page

responsive and N11 giving the player plans to watch work, the show is the next thing a

play-tester notices. The replay costs nothing to build on the sim's side: <code>replayTo</code> already

re-simulates to a tick for the lab's scrub.

<b>May touch:</b> <code>src/match/view/**</code> (<code>liveView.ts</code>, <code>livePlayback.ts</code>, <code>popupLayer.ts</code>,

<code>popups.ts</code>, <code>legsLayer.ts</code>, <code>sprintLayer.ts</code>, <code>wrestleBar.ts</code>, new layers), a new

<code>src/match/view/commentary.ts</code> (and the deletion of <code>src/sim/commentary.ts</code> once nothing

imports it), <code>src/scenes/MatchScene.ts</code>, <code>matchArt.ts</code>, <code>matchField.ts</code>, <code>src/art/match/**</code>,

<code>src/ui/screens/matchOverlay.ts</code> (the ticker, the Replay button, the toast's place),

<code>matchReport.ts</code> (commentary lines in the report if they fit), <code>history.ts</code> (one note),

<code>src/match/core/snapshot.ts</code> and <code>engine.ts</code> <b>read-only</b> except a <code>replayTo</code> helper that

takes a tick range, <code>src/match/league/live.ts</code> and <code>contest.ts</code> only for the one-line emit of

an optional event field a move needs (N13's files: say so in both status files and rebase

often), the perf probe's match step in <code>scripts/e2e-perf.mjs</code> (the longest-frame read) and a

Replay step in <code>scripts/e2e-season.mjs</code> (both N8's, see coordination), <code>scripts/perf-budget.json</code>

(a note, never a looser row without a reason), tests, <code>docs/ARCHITECTURE.md</code> §6,

<code>docs/specs/BAK-207-live-match-sim.md</code> §3.5 and §5, <code>docs/specs/BAK-206-nines-match-feel.md</code>

(the polish list), <code>docs/status/2026-10-show.md</code>.

<b>May not touch:</b> how the league sim plays (<code>src/match/league/**</code> beyond reading events,

except the one-line emits of optional event fields named above; N13 owns the tables and the

rules); the overlay's calls row and the Plan chip (N11.2);

<code>MatchScene.create</code>'s texture work until N10.5 has merged (then rebase on it); the Worker and

the record's shape (<code>liveMatchRecord.ts</code>, N10); the club side; the lab's scene beyond

reusing a layer.

### Work items (one PR each; open an issue by REST first with the title given)

1. <b>"The bonus zone on the pitch and the Nines notes"</b> (<code>show/bonus-zone</code>, part of #77).


   <code>matchField.ts</code> draws the bonus zone (the area a five-point try is scored from, as the




   rules file defines it) as a lighter band with a dashed edge in the pitch art, legible at




   844×390 and not louder than the try line; the BONUS TRY! pop-up points at it (its <code>sub</code>




   says "from the zone"); the History screen's season rows before the Nines switch carry a




   note ("13-a-side, 80 minutes" — the seasons recorded before #77 have the old scores); the




   Guide's Nines page gains the zone's picture. Tests: the zone's bounds equal the rule




   file's; the history note by season. Screenshots at both sizes.


2. <b>"Commentary for the live sim"</b> (<code>show/commentary</code>). A new <code>src/match/view/commentary.ts</code>


   keyed by the live sim's <code>MatchEvent</code> kinds (read <code>src/sim/events.ts</code> and <code>live.ts</code>'s




   emits), seeded so the same match reads the same way twice, with at least three variants




   per kind and the footy vocabulary the pop-ups and the Guide use: six-again, the penalty




   calls (shot, tap, touch), bonus tries and conversions, fends, breaks, offloads, each kick




   type and its outcome (caught, regathered, dead, 40/20), the sin bin, interchanges, the




   wrestle won and lost, golden point, the final whistle; the ticker reads it; the match




   report's summary takes its first lines if they fit the card. Delete <code>src/sim/commentary.ts</code>




   when nothing imports it. Tests: every emitted kind has lines (a test enumerates the kinds




   and fails on a missing one); variants ≥ 3; the same seed gives the same lines; no line




   over the ticker's width at 844×390. <b>Assumed:</b> the voice (plain, present tense, no




   player nicknames).


3. <b>"Kicks go wide: the camera and the trail"</b> (<code>show/kick-camera</code>, BAK-208 §4.4/§6, #99's


   scope). When a kick is struck, the view's framing widens to hold the kicker and the




   landing point (the ball snap has the flight; the event has the kind), draws a trail from




   strike to landing that fades after the catch or bounce, and returns to the normal framing




   within a second; the pop-up for the kick type stays. Bombs show the contest under the




   ball (two bodies, one wins — the BAK-206 polish item), grubbers the skid and hop (N13.2




   makes the race real; the view shows it either way). Perf: no new frame over 100 ms at ×4




   (add the longest-frame read to the perf probe's match step if it is not there; N8's file).




   Tests: the framing math (pure); the trail's life; the probe's label. Screenshots mid-kick




   at both sizes. <b>Assumed:</b> the widening amount and the return time.


4. <b>"Traits you can see"</b> (<code>show/visible-traits</code>). Six moves, each drawn only when the


   sim's event says the trait fired (BAK-208 §3's traits emit through the contest and the




   pass events; if a move needs the trait's name on the event, add it as an optional field in




   <code>src/sim/events.ts</code> with its one-line emit in <code>live.ts</code> or <code>contest.ts</code> — N13's files, so




   announce it in both status files): the fend's arm on a FEND!, the step's cut on a STEP!,




   a Big Boot's longer and higher trail, a Playmaker's cut-out pass drawn as a line through




   the skipped man, and two more chosen from the traits §3 marks as firing in the contest or




   the pass (Workhorse and Hothead are passive in §3 and get no move). The pop-ups stay; the moves are a second or less; the




   player page's trait line says "you will see it as …". Tests: a move is drawn only for




   its trait (the view's layer is pure over snapshots and events); the frame budget.




   Screenshots of three moves. <b>Assumed:</b> which six; their look.


5. <b>"Instant replay of a try"</b> (<code>show/replay</code>). After a try the overlay shows <b>Replay</b> for


   eight seconds; tapping it re-simulates from the match seed to the try's tick minus eight




   seconds (<code>replayTo</code> with a range, in the Worker if the sim is there, else on the main




   thread under 300 ms of block), plays those ticks at ×1 from a wider framing with the trail




   and the moves of items 3–4, then returns to the live view where the clock is (the live




   match is paused meanwhile, as half-time pauses it in N11.2). The match record keeps the




   seed and ticks already; nothing is stored. Perf: the replay's block under 300 ms at ×4, timed in the page




   with <code>performance.now()</code> around the call, since CDP throttling never reaches a Worker (QA




   finding 11); the budgets unchanged. Tests: the replay's ticks equal the live ticks (determinism); the pause




   and resume; the button's eight seconds. Screenshots of a replay frame at both sizes.




   <b>Assumed:</b> eight seconds, one replay per try, ×1 speed.


6. <b>"Pop-ups and the contest polish"</b> (<code>show/polish</code>; QA finding 4, BAK-206). Pop-ups are


   kept inside the view at every speed (finding 4: clipped at the top edge at ×8 — clamp the




   anchor); the driven tackle reads (the carrier pushed back a metre with a dust puff when




   the wrestle is lost backwards); the break reads (a line-break flash on the defensive line




   where it was broken); the "Decision needed" toast moved off the match ticker (QA finding




   3: below the HUD or into the overlay's margin — the overlay is this plan's); a one-line




   hint in the ticker, not the calls row (N11.2's), when an old save lost call chips to N9.6's




   unlock tiers (the #224 checker note). Tests: the clamp; the layers are pure. Screenshots at ×8 and ×1.


7. <b>"ARCHITECTURE §6, BAK-207 §3.5 and the stale issues"</b> (<code>docs/show-docs</code>). §6's cost


   paragraph says what a headless match costs now (N9.1), that the fast-forwarded match and




   Skip play in the Worker (N10.3, N10.4), that rival rounds play on the live sim behind the




   setting (N9.2), and lists the view's layers and the <code>runMatch</code> options (golden point, the




   AI coach, plans); BAK-207 §3.5 and §5's Phase 5 row point at this plan's PRs; a comment




   by REST on #216 and #154 saying what fixed them (closing #216 is a one-line call: do it if




   N8 agrees in the PR; #154 closes with N10.5). Docs only. Skip if N10.7 has done §6 by then




   (say so in both logs).


### Acceptance

- The bonus zone shows at both sizes; the History note is right for every season in the


  corpus saves.


- Every live <code>MatchEvent</code> kind has ≥ 3 commentary lines; <code>src/sim/commentary.ts</code> is gone;


  the ticker reads the new lines in both playthroughs.


- A kick widens the framing and draws a trail; the framing returns within a second; the


  perf probe's longest frame in the match step is under 100 ms at ×4.


- Six trait moves draw only when their trait fires; the player page says what to look for.
- Replay works after a try on the phone playthrough (an e2e step taps it), re-simulates


  deterministically, blocks under 300 ms and leaves the clock where it was.


- No pop-up clipped at ×8; the toast off the ticker; the driven tackle and the break read;


  every budget row holds.


- ARCHITECTURE §6 and BAK-207 §3.5 are current; #216 commented or closed with N8's nod.

### Tests

- Unit: the zone's bounds; the history note; commentary coverage, variants, determinism and


  width; the framing math and the trail's life; each trait move's gate; the replay's




  determinism, pause and resume; the pop-up clamp.


- QA: <code>e2e:perf</code> on every PR with the match step's longest frame; both playthroughs (a Replay


  step added to the phone playthrough, N8's file — rebase on its QA PR and note it); WebKit;




  the corpus (the History note).


### Session prompt (copy-paste, for the coding session)

```javascript
You are N15, an autonomous session on ch-leon/nrl-sim while Leon is travelling (back about
Thu 22 Oct). Read CLAUDE.md, README.md, docs/ARCHITECTURE.md (§5–§6), docs/specs/BAK-207-live-
match-sim.md (§3.5, §5), docs/specs/BAK-208-match-rules-and-skills.md (§3, §4.4, §6),
docs/specs/BAK-206-nines-match-feel.md ("Polish already noted"), docs/status/2026-10-perf.md
(the budgets and N10.5), docs/status/2026-10-qa.md (finding 4), issue #77, and
docs/plans/N13-N15.md (your plan is N15). Start when N10.5 (PR #253, closes #154) has
merged (N11.2, #244, has; git log origin/main). Keep your log in docs/status/2026-10-show.md.

Scope: BAK-207 Phase 5 on the view and the scene, never the league sim: the bonus zone on
the pitch and the Nines notes in History; commentary written for the live sim (every event
kind, three variants, seeded; the old engine's templates deleted); the camera wide on kicks
with a trail; six traits as visible moves; an instant replay of a try re-simulated from the
seed (replayTo); the pop-up clamp and the contest polish; ARCHITECTURE §6 and BAK-207 §3.5
current. Every PR inside N10's perf budget (npm run e2e:perf at x4, 844x390).

Work items, one PR each, in order (open or reuse a GitHub issue by REST first):
1. The bonus zone on the pitch and the Nines notes: the zone drawn in matchField.ts from the
   rule file's bounds, the BONUS TRY! pop-up points at it, pre-Nines seasons noted in
   History, the Guide's Nines page shows it.
2. Commentary for the live sim: src/match/view/commentary.ts keyed by the live MatchEvent
   kinds, ≥ 3 seeded variants each, the ticker reads it, the report takes its first lines;
   src/sim/commentary.ts deleted; a test enumerates the kinds.
3. Kicks go wide: the framing widens from strike to landing with a fading trail and returns
   within a second; bombs show the contest, grubbers the skid; no frame over 100 ms at x4
   (add the longest-frame read to the perf probe if missing — N8's file, note it).
4. Traits you can see: the fend's arm, the step's cut, Big Boot's trail, Playmaker's cut-out
   line and two more traits that fire as events in §3 (not Workhorse or Hothead, which are
   passive), each only when the sim says the trait fired (an optional field on the event with
   its one-line emit in live.ts / contest.ts — N13's files, announced in both logs); the
   player page says what to look for.
5. Instant replay of a try: Replay on the overlay for eight seconds after a try; re-simulate
   from the seed to the tick minus eight seconds (replayTo with a range; Worker if the sim is
   there), play at x1 from the wide framing, return to the paused live view; block under
   300 ms at x4, timed in the page (CDP throttling never reaches the Worker); an e2e step
   taps it (N8's file, noted).
6. Pop-ups and the contest polish: the clamp (finding 4 at x8), the driven tackle, the
   line-break flash, the Decision-needed toast off the ticker (finding 3), a hint in the
   ticker (not the calls row) when an old save lost chips to the unlock tiers (#224's note).
7. ARCHITECTURE §6 and BAK-207 §3.5 current (skip §6 if N10.7 did it; say so); #216 and #154
   commented, #216 closed only with N8's nod in the PR.

You may touch: src/match/view/**, new view/commentary.ts (and delete src/sim/commentary.ts
when unused), src/scenes/MatchScene.ts (after N10.5), matchArt.ts, matchField.ts,
src/art/match/**, ui/screens/matchOverlay.ts (ticker, Replay, the toast's place),
matchReport.ts, history.ts (one note), a replayTo range helper in match/core/engine.ts,
optional fields on events in src/sim/events.ts with their one-line emits in live.ts /
contest.ts (N13's files; announced in both logs), the perf probe's match step and a Replay
step in the phone playthrough (N8's), perf-budget.json notes, tests, ARCHITECTURE §6, BAK-207 §3.5/§5,
BAK-206, your status file. Do not touch how the league sim plays (src/match/league/**
beyond reading events, except the one-line emits above; N13), the overlay's calls row and
Plan chip (N11.2),
MatchScene.create's texture work before N10.5 merges, the Worker and the record's shape
(N10), the club side, the lab beyond reusing a layer. src/main.ts: additive only. No new
nav buttons.

Standing rules:
- Merge to main yourself (squash) when CI is green, your own checks pass and a checker on a
  different model has approved: npx tsc --noEmit, npx vitest run, npm run build, npm run
  e2e:perf (the numbers in the PR body; a budget row moves only with a note), npm run
  e2e:season at 844x390 and 1280x800, npm run e2e:webkit, and Playwright screenshots at
  844x390 and 1280x800 that you have looked at yourself (mid-kick, a trait move, a replay
  frame, a pop-up at x8) under docs/screenshots/<issue>/. Chromium is at
  /opt/pw-browsers/chromium (playwright-core); never run `playwright install` here.
- Checker review before merging: ask N8 in a PR comment ("Checker review:" … "Checker:
  approved"); if no N8 answers within an hour, run a separate reviewer subagent on a
  different model against the plan and the diff and paste its verdict. Never merge on your
  own review.
- The sim is deterministic and the view must keep it so: no dice in the view (commentary is
  seeded from the match seed); the replay's ticks must equal the live ticks (a test).
- Every GameState change bumps SAVE_VERSION with a migration, a test and three corpus saves
  (none expected here; the History note is derived).
- When something is Leon's call, take the simplest reasonable option and mark it
  "Assumed (needs Leon)" in the PR body and the status file; mark anything that needs his go
  "Needs Leon" and leave it (store builds #89; the kick-off rule). No secrets, payments,
  accounts or devices.
- Log every PR, with the perf numbers before and after, in docs/status/2026-10-show.md.
- GitHub by REST and the /ccr/ routes only (GraphQL is blocked): gh api for PRs
  (POST repos/ch-leon/nrl-sim/pulls), check-runs, merging
  (PUT repos/ch-leon/nrl-sim/pulls/<n>/merge -f merge_method=squash), issues and comments.
- Pull main and rebase often; N10, N11, N13 and N14 merge alongside you; live.ts is shared
  with N13 (you read events, it changes how kicks resolve). scripts/e2e-*.mjs are N8's:
  additive changes only, rebase on its open QA PR first and note your change in
  docs/status/2026-10-qa.md. Commit
  with the clone's default identity; never a bare git stash.
- No model identifiers in commits, PR titles or bodies, comments or docs.
- Finish with a summary in your status file: every goal met or the number reached, the
  budgets before and after, every assumption, what you would do next.
```

---

## Needs Leon (collected)

- <b>#89 app-store builds</b> (Capacitor, signing, a Mac): not planned; BAK-207 §5's Phase 5 row


  keeps it.


- <b>The kick-off after a try</b> (Nines: the scorer kicks off; the sim keeps the conceding side):


  N9.4's question, untouched by N13–N15.


- <b>A coarser sim step</b> for headless speed under 100 ms (changes how the game plays): N10


  works around it with the Worker; N13 does not touch it.


- <b>Slowing training</b> (<code>TRAINING_CURVE.GAIN_RATE</code>): the league log's probe numbers stand;


  N14's staff do not speed or slow training.


- <b>Closing the tracking issues</b> (#68, #83, #85, #86, #87, #94, #99): N13.7 comments each


  with its state and the sign-off doc; the feel (#85) and the bombs (#99) are his to judge.


- <b>#241's go-ahead:</b> the issue says the preset sweep needs "Leon's go-ahead or a match-sim


  session"; N13.1 is that session and marks the band Assumed.


- <b>The AI coach's default</b> (N9.6 recorded "off by default" as Leon's call): N14.1 proposes


  Hard on, Normal and Easy off, or off everywhere if the break rule alone suffices; Assumed




  either way.


- <b>A real iPhone check</b> of #206–#208, the toasts, the 44px controls and the replay (needs


  Leon's phone).


- <b>The QA log's Needs Leon notes</b>, untouched here: #217's held week (20–22 s after Back to


  Club on a phone with live rivals on; the setting stays off by default and its cost is his




  call); #207's <code>maximum-scale=1</code> (it stops Android pinch-zoom); #224's unlock tiers taking




  an old save from nine call chips to two (N15.6 adds a hint; the tiers are his).


- <b>The ladder's touch rows at 36px</b> if 44 scrolls too much for him (the UX log's offer).
- <b>Every "Assumed (needs Leon)"</b> above becomes a bullet in its plan's status file and PR;


  the biggest are N13's bands (presets 45–55%, grubber tries, the home edge), N14's break




  rule and thresholds, the loan, the call-up, the three staff roles and their wages, and




  N15's replay length, the six moves and the commentary's voice.


## Parked (a later wave, not planned here)

- <b>Store builds</b> (#89) and anything on a device; <b>monetisation</b> (BAK-205, blocked on a


  business decision).


- <b>A coarser sim step</b> and a headless match under 100 ms (BAK-207 Phase 3's target).
- <b>Trait level III through training</b> (BAK-208 §3: "III is only ever trained"); today a


  trait levels only through an event card. It belongs with a training rework, which waits




  on Leon's call about slowing training.


- <b>Staff beyond the three</b> (a head coach whose style shapes the default plan; a scout who


  replaces the Scout Office's roll), and staff who leave or are poached.


- <b>The season review as a page in History with charts</b> (the books from N14.4 are the


  data).


- <b>IndexedDB for saves</b> (BAK-174: only if state outgrows localStorage; saves are about


  125 KB).


- <b>A commentary voice setting</b> (terse / full) once N15.2's lines exist.
