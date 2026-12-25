# Set plays that work

**Issue:** [#326](https://github.com/ch-leon/nrl-sim/issues/326) · **Plan:** [build plan](../plans/2026-12-set-plays.md) · **Written:** 23 December 2026, against `main` at `f948c3558` (engine revision 50, save version 65). Rechecked at `351607c6e`: nothing in the set-play code has changed since
**Status:** Proposed. The direction is agreed. The numbers marked *starting point* are defaults Leon can change before the issue that uses them starts.

Phases 1 to 3 shipped: ten plays, four attack coaches, the Playbook, the Lineup picker and live calling. This spec covers what is left: making the plays work, making them worth buying, showing the coach what happened, and giving them to rivals.

## What is wrong today

**1. The three wide plays rarely finish.** A play has 60 ticks to run. The ball often can't get to the last man in that time, or he is too far away when it is his turn. The play then stops and nothing tells the coach. With every man at 70 footy IQ, over 100 matches:

| Play | Came off | Broke down | Tackled first | Fell apart, with no message |
|---|---|---|---|---|
| Cut-out to the winger | 22% | 12% | 9% | 58% |
| Second-man play | 10% | 12% | 12% | 66% |
| Block shift | 11% | 9% | 20% | 59% |

**2. Some plays aren't worth running.** This is the share of points won by a side with plays against the same side without them, over 1,000 matches a row (±1.5). 50% means the plays did nothing.

| Attack style and its plays | Share |
|---|---|
| Kick-chase with the kicking plays | 58.2% |
| All-out with the razzle plays | 52.5% |
| Balanced with the direct plays | 49.4% |
| Expansive with the width plays | 49.2% |
| Tight with the direct plays | 46.2% |

The kicking result comes mostly from one play: the kick-pass alone wins 59.0%, chip and chase alone 53.4%.

**3. The half always calls the first play that fits.** `pickAutoPlay` walks the list in order, so a play in third place may never run. Block shift, listed third, was never launched in any test.

**4. Footy IQ is meant to matter, but the intercept almost never happens.** A bad play is supposed to risk an intercept. The code needs a defender standing in the passing lane, and otherwise turns the intercept into an ordinary breakdown.

**5. The coach can't see how his plays went**, during the match or at full time.

**6. Rivals carry no plays from the play-the-ball.** `rivalPlays` and the 0 / 1 / 3 setting exist, but only tests use them. Rivals do already carry scrum plays.

## Decisions already made

From Leon, 6 and 7 November, unchanged here:

- Up to three plays are taken into a match. The half calls them, and the coach can call them live.
- Bought plays stay if the attack coach leaves. One attack coach at a time. All four are always available, and razzle needs reputation 50.
- A botched play is mostly a wasted tackle. There is a small intercept risk that grows when footy IQ is low.
- Plays lean into attack styles and counters.

## What we want

| Goal | Target (*starting point*) |
|---|---|
| A side with the right IQ gains from its plays | 52–56% of points with a style's own family, over 2,000 matches |
| No single play dominates | No play on its own above 56% |
| Low IQ costs you | 46–50% with every man ten points short |
| Wide plays finish | At IQ 70, at least 50% of cut-outs come off, and 40% of second-man plays and block shifts |
| Every play in the list gets used | Each of the three plays runs at least once every two matches when its conditions come up |
| Nothing ends silently | Every launch ends in a message the coach can see |

## The rules

### R1. Every launch has one recorded ending

A launch ends as exactly one of: **came off**, **broke down**, **intercepted**, **tackled first** or **fell apart**. The sim counts them per side and per play. The balance harness reports them next to metres gained and the metres an ordinary run makes from the same part of the field on the same tackle.

The first ending stands. The edges, as the sim counts them (`PLAY_ENDINGS`, `src/match/league/plays.ts`):

- **Came off** is the last man taking his turn with the ball, whatever happens to him next. A kick play comes off when the kick is struck.
- **Intercepted** is a pass thrown to a defender: a botched play's, or a cut-out the lane defender read.
- **Fell apart** is everything the other four don't cover: out of time, a man out of reach or on the ground, a dropped or forward pass, a penalty, or an earlier man scoring himself.

The comparison has to be like for like. A plain average misleads, because some plays only run close to the line, where there is less ground to gain.

### R2. A wide play starts only when it can finish

These apply to plays launched from the play-the-ball or a tap:

- A play has **120 ticks** instead of 60 (`plays.scriptTicks`).
- It launches only if each man after the caller is within his pass's reach, plus **4 m** (`plays.launchSlackM`), of the man before him. When the half's first choice can't reach, he runs the next play in the list that can.
- During the ruck, a runner who is out of reach closes the gap until the ball can reach him. Everyone else holds his normal line (`plays.closeUp`).
- If the coach has called a play, it goes with each man up to **30 m** from the man before him (`plays.callReachM`), because a lapsed call costs the set its play. If a man is further out than that, the call waits for the next play-the-ball in the set. If the set ends first, it lapses as it does now.

**Not changed:** plays launched from a scrum, Posts charge and the other specials. They keep 60 ticks and get no reach check. Scrum plays already finish (the long ball came off 78% of the time), and the reach check broke their tests in the trial.

**Rejected:** moving every runner to his script position before the launch. It cut the cut-out from about 11 m a launch to between 5 and 6 m, because the defence had time to follow.

### R3. The half picks the play that suits the moment

From the plays that fit the field position and tackle, and are off cooldown, he picks:

1. the one run least recently in this match
2. then the one least likely to break down
3. then the one highest in the coach's list

`plays.auto.suits` 0 puts the old rule back (the first in the list). The Hard rival coach and scrums use the same rule; a scrum still looks for a shift before a solo move.

No dice are rolled for this. The cap of four plays a half and the two-set cooldown stay. Lineup, the Playbook and the guide page say that the half picks the one that suits and that the order breaks ties.

### R4. Each family of plays is worth buying

Every family lands in the 52–56% band when the side has the IQ for it.

- **Kicking comes down.** The kick-pass goes on tackle 5 only, inside 20 m of the line. It was tackles 4 and 5 inside 25 m.
- **Direct plays go up.** Like for like, block play gained about a metre less than an ordinary run (6.7 m against 7.7 m) and the inside ball gained nothing (5.9 m against 6.2 m). Nobody held the defender the lead runner is there to hold, and the last man took the ball too deep. So as the last pass goes, the defender nearest the lead runner stays with him for 40 ticks (`plays.holdTicks`) and makes no tackle on the ball, and the last man takes it 1 m behind him instead of 2.5 m (`plays.runOnM`). The bust bonus goes up too: 0.16 on the block play, 0.14 on the inside ball, 0.12 on the short-side raid.
- **Razzle goes up.** On a long throw the winger ran past the ball and it went to ground, so a man who is early now checks at the catch point on throws of 16 m or more (`plays.timeRunM`). The long ball can go on tackles 1 and 2. The tap Rambo's runner holds a defender as well.
- **Plays off a scrum are left as they were.** Every club carries those, so changing them would change every match.
- **Ordinary attacking shapes stay switched off for a side that carries plays**, as now. Two trials that switched them back on lowered three of the four families tested.

### R5. Low footy IQ costs you

- With the needs met, a play breaks down about as often as now.
- With every man ten points short, taking plays is a small loss (46–50%).
- An intercept that is rolled becomes a real intercept when any defender can reach the pass, not only one already in the lane. While nobody can, the passer holds on and throws it late. The share is capped at 12% of botches (`plays.interceptCap`, 30% before), because now nearly every one costs the ball. Plays off a scrum are left as they were.
- **A kick play has no pass to pick off**, so half its botches are kicked straight to a defender (`plays.kickMishit`).
- **Block play needs 8 less IQ and inside ball 6 less**, so a new club can start with one. On Normal, the share of new clubs that meet block play's needs goes from 10% to 66%, and inside ball's from 29% to 74%.

Card levels II and III are built from the same base needs, so Card Week and Roguelite have to be measured in the same change.

### R6. The coach sees how each play ended

| Ending | During the match |
|---|---|
| Came off | A pop-up over the carrier and a commentary line |
| Broke down | As now |
| Intercepted | As now, naming the play |
| Fell apart | A muted pop-up, a commentary line and a tag on the tray tile |
| Tackled first | Commentary line only |

It has to be readable at ×1 and ×2. The feel of the tap and the pay-off belongs to [#825](https://github.com/ch-leon/nrl-sim/issues/825): the moment a coach-called play busts a tackle, breaks the line (a half break counts) or scores, it slows the match, pulls the camera in and shows a PLAY CALLED banner, or a credit on the try's banner. A verdict of a line break or a try then drops the COACH'S CALL! pop-up, which would say it twice; a play that comes off on ground alone keeps it.

### R7. Full time says what the plays did

"What won it" can name a play when it earned the place, for example "Cut-out to the winger: came off 3 of 4, one try". It competes for the existing three rows and adds no new panel. Nothing new is saved.

### R8. Rivals run plays by difficulty

Easy rivals carry none, Normal rivals one and Hard rivals up to three, from the family that matches their attack style. The kicking and razzle families only have two plays each. They use the same picking rule and the same IQ odds as the player's side. The pre-match read names what they carry. Matches between two rivals carry no plays, so their results don't move.

**Decided 25 December 2026:** rivals in Card Week and Roguelite careers get none. The maintainer chose normal careers only, with the soak figures below in front of them.

## What must not change

- A match where neither side carries plays is identical, event for event. The Balanced and Expansive pins stay as they are.
- The sim stays deterministic, and R1, R3, R6 and R7 add no dice rolls.
- The save version. Nothing here needs a save change.
- Posts charge and the other specials.
- The edge from the Card Week Playmaker and wing-finish pairing. `prepareCalledCutOut` already closes the gap for that pair, so R2 must leave them better off than an unpaired side.
- Rules for short matches (#513). The cap is per half, so it needs no change.

## Evidence

### What shipped in step 2 ([#1814](https://github.com/ch-leon/nrl-sim/issues/1814))

Measured with the harness on flat 60-rated squads, home and away swapped. "Before" is the step 1 baseline ([report](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261224-021434-plays/report.md)). Each play is on its own, everyone at footy IQ 70, over 1,000 matches a row.

| Play | Came off before | After | Metres a launch before | After | Launches a match before | After |
|---|---|---|---|---|---|---|
| Cut-out | 20.2% | 58.6% | 9.3 | 11.8 | 4.17 | 3.48 |
| Second-man | 12.1% | 47.6% | 7.5 | 7.7 | 4.16 | 3.93 |
| Block shift | 9.7% | 48.2% | 6.5 | 8.1 | 3.17 | 1.32 |

- **Points share:** Expansive with its three wide plays, against the same side without them, takes 53.8% at IQ 60 and 56.6% at IQ 70 (2,000 matches each, ±1.1). Before, it was 53.1% and 49.3% (1,000 each, ±1.5).
- **In the full Expansive list the block shift is rare,** 0.08 to 0.09 launches a match, because the half takes the first play that reaches. Step 3 (R3) looks at which play he picks.
- **Card Week pair (160 matches a row):** with the cut-out called each set, the Playmaker and wing-finish pair makes 7.3 m an opportunity on the left and 7.7 m on the right. The unpaired side makes 6.3 m and 5.5 m, and the pair with the partner out makes 4.3 m and 5.2 m. The pair's lead is now in metres: the side without the partner gets a useful carry about as often or more often (41% and 47%, against 44% and 39%), because every winger now closes up.
- **Plays the coach calls (100 matches a row, IQ 70, called at the first chance each set):** the launch check on its own cut a called Block shift from about 58% of calls run to 16%. With `plays.callReachM`, Block shift runs on 52 to 53% of calls (57 to 58% before) and the Cut-out on 57 to 61% (70 to 71% before). More of the calls come off: Block shift 24 to 25% (5 to 6% before), Cut-out 32 to 37% (13 to 15% before).
- **Matches with no plays are unchanged:** 32 matches across four attack styles gave the same state at every one-second check as `main`. Match time is within 3% of `main`.

### What shipped in step 3 ([#1815](https://github.com/ch-leon/nrl-sim/issues/1815))

Flat 60-rated squads, home and away swapped. The old pick is the same code with `plays.auto.suits` 0. Expansive with its three wide plays, over 1,500 matches a cell:

| Launches a match | IQ 60, old pick | New pick | IQ 70, old pick | New pick |
|---|---|---|---|---|
| Cut-out | 2.95 | 2.20 | 3.02 | 2.50 |
| Second-man | 2.62 | 2.82 | 2.68 | 2.61 |
| Block shift | 0.09 | 0.55 | 0.08 | 0.59 |

- **Each wide play now runs at least once every two matches.** The block shift comes off 45 to 46% of the time and makes 7.5 to 7.6 m a launch, against 32 to 37% and about 3.5 m for the few the old pick ran.
- **It costs a clever Expansive side some points.** Over 3,000 matches a cell (these runs pooled with the reviewer's on fresh seeds), the points share at IQ 70 goes from 56.3% to 52.9%, a drop of 3.4 ± 1.25, which is more than luck. At IQ 60 it goes from 54.3% to 53.0%, a drop of 1.3 ± 1.25, which could still be luck. The half now shares launches with plays that make fewer metres than the cut-out. Both stay above the 51% target.
- **Direct plays (1,000 matches a row):** the short-side raid goes from 0.46 to 0.86 launches a match in Balanced and from 0.45 to 0.84 in Tight. Points share is 47.2% in Balanced (47.0% before) and 46.4% in Tight (48.0% before), ±1.5. That is still below what the plays should be worth, and steps 4 and 5 look at it.

### What step 4 measured ([#1816](https://github.com/ch-leon/nrl-sim/issues/1816))

Kick-chase against the same side without plays, flat 60-rated squads, home and away swapped, on top of step 3. Points share:

| | Tackles 4–5, inside 25 m (before) | Tackle 5, inside 25 m | Tackle 5, inside 20 m (now) |
|---|---|---|---|
| Both kicking plays, IQ 60 | 55.1% ±1.1 | 53.0% ±1.1 | 53.0% ±0.8 |
| Both kicking plays, IQ 70 | 56.6% ±1.1 | 54.3% ±1.1 | 54.0% ±1.1 |
| Kick-pass alone, IQ 60 | 56.5% ±1.1 | 56.1% ±0.8 | 54.3% ±0.8 |
| Chip and chase alone, IQ 60 | 50.0% ±1.1 | not affected | not affected |

- ±1.1 is 2,000 matches and ±0.8 is 4,000.
- Tackle 5 on its own left the kick-pass alone on the 56% limit, so it also has to be closer to the line. Taking away the winger's chance under the ball (`plays.kickPassChase` 0) made no difference: 56.0% against 56.1% on the same 2,000 matches.
- The kick-pass goes 0.77 times a match beside the chip (1.69 before) and 0.97 times on its own (1.91 before).

### What step 5 measured ([#1817](https://github.com/ch-leon/nrl-sim/issues/1817))

**Why block play lost ground.** Nobody held the defender, so a block play that came off made 4.1–4.5 m before contact against about 5.7 m for an ordinary carry, and its last man took the ball too deep. Which way the block play runs made no difference. On long throws the winger ran past the ball: 73 of 258 long balls went loose, against 9 of 249 with his run timed, and 30 of 251 cut-outs against 5 of 244.

Each style with its own plays against the same side without them, flat 60-rated squads, home and away swapped, 2,000 matches a row (±1.1), on top of step 4. Points share:

| | IQ 60 | IQ 70 |
|---|---|---|
| Balanced, direct plays | 53.0% | 55.0% |
| Tight, direct plays | 55.3% | not run |
| Expansive, wide plays | 53.8% | 52.7% |
| Kick-chase, kicking plays | 55.5% | not run |
| All-out, razzle plays | 51.7% | 54.1% |
| Block play alone | 53.7% | not run |
| Inside ball alone | 52.2% | not run |
| Short-side raid alone | 52.3% | not run |
| Cut-out alone | 53.9% | 55.2% |
| Long ball alone | 51.8% | not run |

Metres a launch at IQ 60, against the other side's ordinary plays from the same restart, tackle and field position:

| | Balanced | Tight |
|---|---|---|
| Block play | 10.7 against 8.6 | 10.7 against 8.0 |
| Inside ball | 8.4 against 7.4 | 8.8 against 6.9 |
| Short-side raid | 9.6 against 7.6 | 9.6 against 7.1 |

- **Razzle is only a small lift.** All-out at IQ 60 took 51.7% here and 50.2% ±1.7 in the reviewer's 800 matches on fresh seeds, about 51.3% together, so it is not shown to be worth buying until IQ 70. The Rambo still gains less than an ordinary run (7.1 m against 7.7 m here).
- The same review had Tight's direct plays at 51.2% ±1.7 at IQ 70, which was not run here.
- The three direct plays together do no worse than block play or the inside ball alone, within luck.
- Timing the run on short passes as well lifted All-out but cost Expansive (54.0% to 51.4% at IQ 70), so only throws of 16 m or more are timed.
- The long ball off a scrum still has the overrun. Fixing it would change every match, so it is left alone.

### What step 6 measured ([#1818](https://github.com/ch-leon/nrl-sim/issues/1818))

Each position on both sides about ten points under what the family's plays ask of it, 2,000 matches a row (±1.1). These rows are in `plays.json` as 'ten short'.

| | Points share |
|---|---|
| Balanced, direct plays | 48.8% |
| Expansive, wide plays | 48.9% |
| All-out, razzle plays | 46.0% |
| Kick-chase, kicking plays | 50.6% |

- The target is 46–50%. Kicking is 0.6 over it, inside the ±1.1.
- A forced intercept roll became a real one in 86 of 89 launches (97%), at footy IQ 50.
- With the old 30% cap, razzle fell to 44.5% ±1.5. Sending every botched kick to a defender instead of half made no difference (50.6% against 50.7%).

### What shipped in step 7 ([#1819](https://github.com/ch-leon/nrl-sim/issues/1819))

- Two events: `play-comes-off` (IT'S ON! over the carrier) and `play-falls-apart` (a muted FELL APART, and "fell apart" on the tray tile). A try, a kick or a lost ball in the same tick shows its own pop-up instead.
- A coach-called play that falls apart is a miss in "Calls paid off". The ground still decides one that comes off.
- The tackle or intercept that stops a play names it. The commentary strip has left the match screen, so these lines are heard in the voice commentary, where it is on, and seen in the lab.
- A half's own play off a scrum stays quiet when the side brought no plays. Every club runs those, and matches without plays must not change.
- No dice and no scores move: with the two events left out, both plays-on pins are the step 6 matches.

### What shipped in step 8 ([#1820](https://github.com/ch-leon/nrl-sim/issues/1820))

- What won it gets a set play row between the special and the trait: "Cut-out to the winger · Came off 3 of 4 · 1 try", over the man who scored off it, else the man who broke the line.
- A try or a line break (a half break counts) is the play's until the next tackle, turnover, stoppage or kick. A kicking play runs on through its own kick. One called back for a penalty doesn't count.
- One row, for the play with the most tries, then the most line breaks. Only the player's side, and only plays it brought: every club runs the ones off a scrum.
- With the special and the trait that makes three rows, so all three can show. A lent-gear row would have to compete.
- Nothing new is saved, and the result, the pins and the engine revision stay as they were.

### What shipped in step 9 ([#1821](https://github.com/ch-leon/nrl-sim/issues/1821))

- `withRivalPlays` puts `plays.aiPlays` plays (0 / 1 / 3) on a rival's sheet when he faces the player's club. They follow his attack style, and from Normal up he picks that to beat the defence the coach usually runs. So the plays follow the coach's defence too: direct plays against Slide (the default), kicking plays against Rush and width plays against Compressed. Next match lists them.
- Card Week and Roguelite rivals bring none, and neither does either side of a match between two rivals.
- Engine revision 59. Older pinned seasons keep their results with `plays.aiPlays.normal` at 0.

20 managed careers of two seasons for each row, the same seeds with rivals' plays off and on (`npm run soak -- --managed-only`, `--set-plays` for a Balanced club with the width coach and his plays, which suit its style, `--tune plays.aiPlays.normal=0 --tune plays.aiPlays.hard=0` for off):

| Difficulty | The club | Win rate, off | On | Change | Ladder finish, off to on |
|---|---|---|---|---|---|
| Normal | no plays | 59.9% | 57.3% | −2.6 ± 2.5 | 5.2 to 5.8 |
| Normal | plays that suit its style | 62.0% | 62.1% | +0.1 ± 2.2 | 4.8 to 4.3 |
| Normal | direct plays, which don't | 62.8% | 57.9% | −4.8 ± 2.8 | 4.2 to 5.8 |
| Hard | no plays | 51.5% | 49.9% | −1.6 ± 2.8 | 8.3 to 8.6 |
| Hard | plays that suit its style | 51.7% | 50.4% | −1.2 ± 2.2 | 7.8 to 8.8 |
| Hard | direct plays, which don't | 48.5% | 49.7% | +1.1 ± 2.6 | 8.6 to 8.7 |

The ± is one standard error, so each row on its own is within about two of no change. Easy rivals bring none, so Easy is unchanged.

### The trial before the build

These numbers come from flat 60-rated squads on both sides, Slide defence, home and away swapped. The fix was tried in a throwaway copy that is not in the repo. Step 1 ([#1813](https://github.com/ch-leon/nrl-sim/issues/1813)) reproduces the baseline with the harness: `balance/plans/plays.json`, with the runs on the `balance-log` branch. Read those before these figures.

**Share of points with plays against without (1,000 matches, ±1.5)**

| Style and plays | Today | R2 | R2, plus ordinary shapes always on | R2, plus ordinary shapes on unless a play is due |
|---|---|---|---|---|
| Balanced, direct | 49.4 | 48.7 | 46.8 | 47.4 |
| Tight, direct | 46.2 | 50.0 | 47.8 | 46.5 |
| Expansive, width | 49.2 | 52.9 | 52.0 | 54.4 |
| All-out, razzle | 52.5 | 50.5 | 47.9 | 47.5 |

Differences under about 4 points between two cells can be luck. The "always on" trial also applied the reach check to scrum plays, which affects its razzle row. Kick-chase was only run with ordinary shapes always on, and won 57.0% (58.2% today).

**How the wide plays end at IQ 70 (100 matches each, one play taken)**

| Play | Came off today | Came off with R2 | Metres a launch today | With R2 | Launches a match today | With R2 |
|---|---|---|---|---|---|---|
| Cut-out | 22% | 64% | 7.8 | 10.9 | 4.5 | 3.3 |
| Second-man | 10% | 46% | 6.3 | 6.5 | 4.5 | 3.7 |
| Block shift | 11% | 53% | 4.0 | 4.2 | 3.4 | 0.6 |

**Against an ordinary run from the same spot and tackle, with R2 (200 matches, needs not fully met at IQ 60)**

| Play | Metres | Ordinary run | Try straight off it | Ordinary run |
|---|---|---|---|---|
| Cut-out | 13.7 | 6.6 | 9.4% | 6.6% |
| Second-man | 7.5 | 6.5 | 4.4% | 6.1% |
| Block play | 6.7 | 7.7 | 3.5% | 2.7% |
| Inside ball | 5.9 | 6.2 | 8.4% | 8.1% |

## Tests that will move

In the trial of R2, 939 of the 958 tests that touch set plays still passed. The other 19 are in seven files:

| Test file | Tests | Why |
|---|---|---|
| `tests/match/view/livePlaybackPlays.test.ts` | 7 | They look for a scrum on a fixed seed, and the seed's match has changed |
| `tests/match/league/cardWeekCutOut.test.ts` | 4 | Two are a real clash with the Card Week pair (below). Two set up a launch from out of reach |
| `tests/match/balance/balance.test.ts` | 3 | The plays-on pins |
| `tests/prologue/final.test.ts` | 2 | The launch demo's pinned finals |
| `tests/match/league/setPlay.test.ts`, `tests/match/balance/watch.test.ts`, `tests/ui/screens/matchTrayPlays.test.ts` | 1 each | A named seed, and two that expect a play to be over after 60 ticks |

**The clash to avoid:** `prepareCalledCutOut` asks `playAtLaunch` whether the play is on. Once that answer includes reach, it says no exactly when the paired winger needs to close up, and the pair loses its edge. The set-up has to ask without the reach check, and the pair's own set-up has to win over the general one.
