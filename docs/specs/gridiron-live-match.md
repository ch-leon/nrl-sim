# Gridiron: live match design

**26 December 2026 · Revised design. Implementation on hold.** Leon chose eight a side with two-way players on 25
December. Every number is a starting point until its slice is signed off in the match lab; the ones
about the real game are from general knowledge and have not been looked up. Slice G2 measures the
first of them.

[Whole-game plan](../plans/gridiron-whole-game.md) · [Contest limits and tests](../plans/2026-12-three-sport-careers.md#contests-and-balance) ·
[The three-sport plan](../plans/2026-12-three-sport-forks.md) ·
[Basketball's match design](basketball-live-match.md) ·
[Rugby league rules](BAK-208-match-rules-and-skills.md)

## 1. What makes it gridiron

1. **The coach can call every offensive play.** No other sport gives the coach this much to do, and it is what
   this kind of game is about.
2. **Four downs to make ten yards.** Every snap has a small question in it.
3. **The pass.** A few seconds of protection, players running routes, and a ball in the air.
4. **Different jobs.** A lineman and a receiver hardly play the same sport.

It is the easiest of the three to structure: a match is about forty separate plays of about six
seconds. It is the hardest to put a club around, because of squads and setting.

## 2. Format

| | Rule | Why |
|---|---|---|
| Players | 8 a side, most playing both ways | 16 on screen, fewer than rugby league |
| Field | 80 yards by 40, plus 10-yard end zones | [Eight-man football](https://en.wikipedia.org/wiki/Eight-man_football) is 40 yards wide and played on 100 or 80 yards |
| Downs | Four to make ten yards | |
| Length | Four quarters of 2:00, with the clock run down between plays | Aims at about 40 plays. G2 decides (O1) |
| Points | Touchdown 6, extra point 1 (kick) or 2 (play), field goal 3, safety 2 | |
| Level at full time | Paired overtime with a bounded decider in §4 | |

**Left out of v1:** penalties other than offside, holding and pass interference; onside kicks;
challenges, unscripted laterals and fake kicks. The designed flea flicker is the sole scripted backward exchange after a handoff.

## 3. The squad

This is the part that needed the most thought. A full team is really three teams. Two-way football
solves it, and arena football's ["ironman" rules](https://www.thenationalarenaleague.com/news/nal-unveils-2022-ironman-rules)
are the model: the same players attack and defend, with a few named specialists.

| Position | On attack | On defence | In the side |
|---|---|---|---|
| Quarterback | Quarterback | Rests | 1 |
| Running back | Running back | Linebacker | 1 |
| Receiver | Receiver | Cornerback | 2 |
| Tight end | Tight end | Linebacker | 1 |
| Lineman | Blocks | Rushes | 3 |
| Safety | Rests | Safety | 1 |
| Kicker | Kicks only | | 1 |

That is eight on attack (1 + 1 + 2 + 1 + 3) and eight on defence (three rushing, two linebackers, two
cornerbacks, one safety). The quarterback jogs off and the safety jogs on at the dead ball following a change of possession. The same eight stay on for a live return. **Ten players do the main jobs, with a bench of five: 15 on match day and a squad cap of 20.**

**Why it makes a good club game.** Every signing is a two-sided question. A quick receiver who
cannot tackle wins you points and costs you points. A squad of twenty stays small enough to know.

### 3.1 Stats

The six stats stay in the code. Only the label changes, from Footy IQ to Football IQ, and the
label is already a content setting (`iqStat`).

| Stat | On attack | On defence |
|---|---|---|
| Speed | Getting open, running clear | Coverage, chasing |
| Strength | Blocking, breaking tackles, throwing deep | Rushing, tackling |
| Stamina | Playing both ways. It matters more here than in any other game | |
| Handling | Catching, throwing accuracy, holding on to the ball | Interceptions |
| Kicking | The kicker only | |
| Football IQ | Reading the defence, picking a hole | Reading the play |

| Group | Positions | Shown stats |
|---|---|---|
| Quarterback | Quarterback | Handling, Football IQ, Strength, Speed |
| Backs and receivers | Running back, receiver, safety | Speed, Handling, Strength, Football IQ |
| Big men | Tight end, lineman | Strength, Stamina, Speed, Football IQ |
| Kicker | Kicker | Kicking, Football IQ, Strength, Stamina |

Hidden stats start at 35 to 50, as basketball measured. A receiver's hidden Stamina of 15 would
finish him by half-time when he plays every snap.

Show two-way players both ratings and workload. Show specialists their actual job. Stamina is visible and trainable for every two-way player, including receivers. Use the [roster weights](../plans/gridiron-whole-game.md#one-roster-three-unit-cards) for pricing and selection.

## 4. A play

```
the call (attack card, defence plan) → line up → snap
  run  → blocks open or close the hole → carry → tackle contest
  pass → protection timer · routes · coverage
         → throw → catch | drop | broken up | intercepted
         → or scramble · sack
  → whistle → spot the ball → next down
fourth down → go for it · punt · field goal
touchdown → one or two point attempt → kick-off
field goal → kick-off · safety → conceding side kicks from its 20
```

Each play is a short script with roles, then contests decide it. The league's set plays already
work this way: named steps, roles, one roll at the launch, and a visible success or breakdown.

**Dead time is cut.** About five seconds from whistle to snap, enough to read the next call.

### Field position and clock

House rules for the 80-yard field. Measure progress before rounding the display. At or beyond the line earns a new first down. Within ten of goal, use goal-to-go. Short on fourth gives the opponent the spot. A loose fumble uses the nearest eligible player from each team, even odds shifted by Handling difference × 0.5 points, capped at ±15. A live recovery or interception can be returned. A punt into the end zone or a knee there starts at the 20. A missed field goal gives possession at the previous snap or receiving 20, whichever benefits the receiver. A one-point kick starts at the three, a two-point play at the two. No clock runoff on either. A safety scores two for the defence.

For v1 enforce offside for five yards and replay, offensive holding for ten back and replay, defensive interference at the spot with first down, capped at the one. Use half the remaining distance for fixed penalties near a goal line. Roll at most one per snap, initially 1%, 2% and 2% respectively, the last on contested passes only. The beneficiary can keep a better play. Replay an accepted defensive foul at expiry as an untimed down.

Run the clock during play. Use seven seconds of simulated runoff after an in-bounds tackle, none after an incompletion, boundary exit, score or possession change. Keep real choice time separate. Carry the drive across quarters one and three. Alternate the opening receiver at halftime. Finish a live snap and earned conversion after expiry. Tied games get alternating pairs of possessions from the opponent's 20, switching order each round and finishing both attempts even after a first score. No kick-offs in overtime. Cap at four pairs. If still level, use one paired two-point attempt per side for up to three rounds, then a seeded lot with an explicit decider, retaining actual totals and a separate winner. Log this fallback and review any occurrence before release.

## 5. Contests

Same recipe as every other contest. Baselines are for equal 60-rated players with fresh legs.

### 5.1 Protection

Each lineman against each rusher, by Strength and Speed. An even line gives the quarterback **2.9
seconds**. Each point of average edge is worth 0.03 s. A blitz takes 0.7 s off and leaves a receiver
in single coverage.

### 5.2 Getting open

Receiver against cornerback, by Speed and Football IQ. Baseline gap at the break of the route is 1.2
m, up to 3 m for a clear win. A route that suits the coverage adds 1 m.

### 5.3 The throw

The quarterback looks at two or three receivers in order. How many he gets through is Football IQ
and time.

| Depth | Caught | Broken up or missed | Intercepted |
|---|---|---|---|
| Behind the line, screens | 84% | 15% | 1% |
| Short (under 8 yards) | 70% | 28% | 2% |
| Medium (8 to 18) | 54% | 43% | 3% |
| Deep (over 18) | 34% | 61% | 5% |

An open receiver adds up to 15 points; pressure takes 15 and doubles the interception row. When time
runs out: sack 55%, throw it away 25%, scramble 20%.

### 5.4 The run

The hole is wide, narrow or closed (30%, 45%, 25%), from the blocks at that spot and how many
defenders were set for a run. Then the ordinary **tackle contest from rugby league** takes over: step,
bust, fend, big hit. A strip becomes a fumble, at about 1.5% a carry.

### 5.5 Kicks

Field goals use the league's goal formula, re-tuned. The aim is about 90% from 20 yards, 70% from 35
and 40% from 50. As it stands the formula gives 76%, 42% and 25% at Kicking 60, because league's are
drop kicks. A punt
nets about 35 yards. Kick-offs start the other side near its 20 unless the returner breaks one.

## 6. Coaching: the play call

**The coordinator always has a call ready, so the coach never has to act.** Before each snap a strip
shows three cards: the coordinator's pick, one safe option and one shot. One tap changes it.

| Run | Pass | Trick |
|---|---|---|
| Inside run | Quick slants | Reverse |
| Outside run | Screen | Flea flicker |
| Draw | Crossing routes | |
| Quarterback sneak | Deep shot | |
| | Play action | |

A club starts with six plays and buys the rest from the offensive coordinator, as set plays work now.

- **Repeating a play makes it worse.** The defence reads the third run in a row. A play that has
  worked sets up the fake.
- **Fourth down** offers go, punt or field goal with conversion chance, expected field position or kicking chance. A valid coordinator choice is always preselected.
- **Highlights** offers at most two optional prompts total. Reserve the first for a close fourth down and the second for a one-score possession in the final 30 seconds. Otherwise run automatically. Show the outcome before skipping. Allow five real seconds in Full or at an offered Highlights choice, with pause. Suspend the countdown when backgrounded. Result Only asks nothing.

### 6.1 Game plans

| Attack | Leans on | Costs |
|---|---|---|
| **Ground game** | Runs, long drives, a tired defence | Slow when behind |
| **Balanced** | The reference | |
| **Quick passing** | Short throws, little time needed | Few big plays |
| **Air it out** | Deep shots | Sacks and interceptions |
| **Bag of tricks** | Misdirection, screens, fakes | Falls apart against patience |

| Defence | Leans on | Costs |
|---|---|---|
| **Man** | Cornerbacks on their own | Beaten by a faster receiver |
| **Zone** | Everything in front of you | Short throws all day |
| **Blitz** | Pressure | One missed tackle is a touchdown |

**Starting counter matrix.** A plus means the attack gains.

| | Man | Zone | Blitz |
|---|---|---|---|
| Ground game | 0 | + | − |
| Quick passing | − | + | 0 |
| Air it out | + | − | 0 |
| Bag of tricks | 0 | − | + |

Same acceptance test: a counter is worth 4 to 6 points of win share, and no plan averages above 53%.

## 7. Legs

Two-way players make fatigue the hidden story. A long drive tires the two-way players on both sides. Rest follows actual time off, including special teams. Subs are free between plays. The coach's rotation
preset decides who rests on which side of the ball.

## 8. Traits

Kept with a gridiron meaning: Dancing Feet, Wrecking Ball, Don't Argue, Jets, Playmaker (a quarterback
who finds the third receiver), Finisher (inside the 20), Big Boot (kicker), Hitman, Brick Wall, Last
Line, Pickpocket (strips), Poacher (interceptions), Hothead, Razzle Dazzle, Gambler.
The five about a career rather than a play (Workhorse, Young Gun, Veteran, Club Legend, Injury Prone)
stay as they are. Offload King goes. New:

| Trait | Fires when |
|---|---|
| **Cannon** | A deep throw |
| **Ice Cold** | Third and fourth down |
| **Pancake** | A block that puts somebody on his back |
| **Glue Hands** | A contested catch |
| **Sack Artist** | Rushing the passer |

## 9. Balance targets

For 60 v 60, Balanced against Man. The counts are arithmetic from about 40 plays and nine drives a match.

| Measure | Band |
|---|---|
| Plays, both sides | 36–46 |
| Drives, each side | 4–5 |
| Points, each side | 8–15 |
| Runs, share of plays | 38–48% |
| Passes caught | 58–66% |
| Yards a play | 4.8–6.2 |
| Third downs made | 36–46% |
| Sacks, both sides | 1–3 |
| Turnovers, both sides | 1–2 |
| Plays of 20 yards or more, both sides | 3–6 |
| Final margin of 8 or fewer, even sides | 58–70% of matches |
| Stronger side wins at a 20-point rating gap | 70–75% |

## 10. How it is shown

- **The camera sits behind the attack at an angle,** wide enough for the routes, and follows the ball
  once it is thrown.
- **Before the snap,** the call's routes are drawn on the grass for a second, and the first-down line glows.
- **Helmets hide faces.** The players' hair, hats and face paint are a big part of this game's
  charm, and none of it shows in a helmet. Big numbers, body shapes and celebrations with helmets
  off have to carry it. G1 must show that a coach can still pick out his own players.
- Pop-ups: FIRST DOWN!, TOUCHDOWN!, SACKED!, PICKED OFF!, FUMBLE!

## 11. The setting

The other games are Australian, and most of their charm is in the towns, names, jokes and event cards.
An American setting could help the game reach new players. Test this assumption with readers before committing to the rewrite.

**Recommendation: a small American town** and a semi-pro club that plays under the high school's lights.
Everything a player reads then has to be written new: towns, names, sponsors, event cards, commentary,
drills, the guide. That is the largest hidden cost of this port, and it needs somebody who knows the
place to check the voice.

No real league, team or player names, and "NFL" appears only in the not-affiliated line.

## 12. Code

A new folder, `src/match/gridiron/`, with its lab at `/#gridlab` and Flag codes starting `grid1`. State
plus phase modules, as basketball. Distances are metres in the sim and yards on screen.

| Source | What comes across |
|---|---|
| Shared match core | Engine, bodies, steering, flights, knobs, lab control, balance run loop |
| Rugby league | The tackle contest, carrying and tackling poses, goal kicks, the set-play script idea, weather |
| Basketball | The structure, `exact.ts`, coverage and getting open, the play book and call strip, rotation |
| New | Pads and helmets, stances, blocking, throwing, routes, the pocket, downs and drives, the play-call strip |

## 13. Delivery

| Slice | Builds | Done when |
|---|---|---|
| **G1** Ten snaps | Rough helmets and numbers, run, two passes, punt, turnover and a defensive series | On a phone, Leon can say what the play was and why it worked or failed for ten snaps in a row and recognise the receiver on defence |
| **G2** A whole game | Downs, drives, clock, scoring, kick-offs, punts, field goals | A headless match finishes, is deterministic, and is measured against [§9](#9-balance-targets). O1 is decided |
| **G3** Both ways | Two-way roles, specialists, subs, legs, injuries | A thin squad fades in the last quarter |
| **G4** The call | The play book, the three-card strip, fourth downs, the coordinator | A match can be played by tapping, or by not tapping, and both are fair |
| **G5** Game plans | Five attack, three defence, fit, counters, repeating a play | The counter test in [§6.1](#61-game-plans) passes |
| **G6** Traits | The kept ones and the five new | Each fires by name and moves its own contest |
| **G7** Contract and balance | What the club needs back, the quick score model, the standard plan | Every band in [§9](#9-balance-targets) holds |
| **G8** Look and sound | Pads, helmets, the lights, the band, commentary | Leon watches a full match and signs it off |

## 14. Open questions

| # | Question | Recommendation | Needed by |
|---|---|---|---|
| O1 | How long is a match? | About 40 plays; set the clock to give that | G2 |
| O2 | American or Australian setting | American, for the reason in [§11](#11-the-setting) | Before G1, because it decides if this is worth making |
| O3 | Does the coach also call the defence? | A plan and one "blitz now" tap. Calling both sides of every snap is too much | G4 |
| O4 | Two ratings on each player card | Both for two-way players, one for specialists | Club switch-over |
| O5 | Who checks the American voice? | A local reader reviews the sample before bulk writing | Before G1 |
