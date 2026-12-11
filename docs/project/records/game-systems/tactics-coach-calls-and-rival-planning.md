# Tactics, coach calls and rival planning

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Purpose and current behaviour

Purpose: make team selection and tactical choices matter before and during a match. Lineup state carries attack/defence plans, rotation and named kicker/captain; calls are scheduled into the deterministic sim, and rival-round context can select a counter-plan using recent player-plan history. The same habit-based rival plan is surfaced in scouting, while lineup-fit and matchup explanations are presented in the UI. Dependencies include lineup resolution, player stats/traits, match simulation options and persisted rival plan history. Caveats: current docs/features describe a mixture of fully active plans and newer matchup branches behind switches; some counter behavior is difficulty-gated, so code defaults and flags should be checked before presenting a mechanic as active for every career.

## Attacking patterns in open play

Either team can organise an attack while the tackle is finishing. Watch the players away from the ball at the play-the-ball. Their first few steps show the shape. The half then decides whether to carry or pass as the defence moves.

| Pattern | What to watch | Status on 20 November 2026 |
| --- | --- | --- |
| Spread | Support players fan out into their usual lanes. The ball carrier has options on either side. | On main |
| Forward pod | Two forwards gather near the ruck with a half sitting slightly deeper. A short carry or pass is on. Early tackles and play deep in the attacking side’s own half favour this shape. | Merged in [#715](https://github.com/ch-leon/nrl-sim/pull/715) |
| Edge shift | The half, link runner and winger on one side line up progressively wider and deeper. The attack can move the ball along that edge when there is room. Later tackles and play near the try line favour it. | Merged in [#715](https://github.com/ch-leon/nrl-sim/pull/715) |
| Back-door sweep | The fullback starts from depth as the tackled player gets up. A forward runs a short line outside the half. If the half passes behind the forward, the fullback can catch at pace farther out and carry through. | In review in [#722](https://github.com/ch-leon/nrl-sim/pull/722) |
| Defender honours the lead | During that sweep, a spare defender can hold his depth and step toward the forward while the fullback runs behind. This is a reaction to the back-door shape. | In review in [#744](https://github.com/ch-leon/nrl-sim/pull/744), built on #722 |

### How the attack decides

1. <b>Check who can get there.</b> The sim checks the players’ real positions. For the sweep it needs a free half, a forward and the fullback. During contact each must be within 12 m of his setup spot, or 7 m if the shape forms at a standalone play-the-ball. A player playing the ball, acting as dummy half, tied up, off the field or interchanging cannot fill one of those roles.
2. <b>Choose once from the available shapes.</b> The team’s attack preset gives each shape a relative weight. Tackle count, field position and room toward touch change the available options and their odds. Expansive gives the back-door shape more weight than Balanced. Kick-chase gives it zero. The selected players start their runs and keep the same shape through the ruck. A called play or accepted attacking instruction takes priority.
3. <b>Decide where the ball goes.</b> The dummy half still chooses the first receiver. If the chosen half gets the ball, he can carry or choose among eligible receivers behind him. Their spacing, roles and the overlap affect that choice. The forward can get a short pass while legally positioned. If the half goes out the back, the ball must travel backwards behind the lead to the outside fullback. The usual interception and handling checks apply. A different pass, contact or turnover can end the move. [Shape selection](https://github.com/ch-leon/nrl-sim/blob/da770b3fa3c7892f3cdbae1dd0372e62427098e1/src/match/league/attackingShapes.ts) · [Receiver selection](https://github.com/ch-leon/nrl-sim/blob/da770b3fa3c7892f3cdbae1dd0372e62427098e1/src/match/league/tactics.ts)

### What the centre does after an edge catch

<b>Draft for review.</b> The centre can choose a running line as he takes an ordinary pass between 3 and 22 metres from touch. He reads the nearest eligible defender ahead of him in his channel. A defender holding infield leaves his outside shoulder open, so the centre can straighten. A defender sliding towards touch can expose his inside shoulder, giving the centre room to cut back. Cover in the projected lane or insufficient room near touch sends him looking for the usual gap. The centre uses his normal acceleration, and can still pass, step or be tackled. The read lasts at most 0.9 seconds. [Carrier-line PR #755](https://github.com/ch-leon/nrl-sim/pull/755)

To see both choices in the Match Lab, use the review branch and watch at normal speed. Both examples use seed 6.

- <b>Outside shoulder.</b> Open <code>/#lab?seed=6&home=rival-brumbies&away=rival-mariners&tick=4263</code>. Digger Kestwick catches at tick 4287. Rafe Quartermaine is holding infield, so Kestwick squares up. By tick 4292 he is 0.54 m wider than on the same catch with that read switched off. His subsequent sidestep has its own outcome.
- <b>Inside shoulder.</b> Open <code>/#lab?seed=6&home=rival-diggers&away=rival-scorpions&tick=7253</code>. Wiremu Chargeworth catches at tick 7277 as Mitch Wolstenby slides towards touch. By tick 7294 Chargeworth has carried 2.31 m infield. Without the read he travels 0.19 m towards touch over the same interval. [Movement rules](https://github.com/ch-leon/nrl-sim/blob/02a6dec5/src/match/league/live/centreCarry.ts) · [40-seed balance comparison](https://github.com/ch-leon/nrl-sim/blob/6be2b2df62fac6277e606a7ce77e677b64617210/runs/20261120-011122-centre-shoulder-carry/report.md)

### What makes a defender bite

The half must still have the ball, with a forward close to him, ahead and outside, running towards goal. If another defender already covers the ball carrier, the nearest eligible line defender in front of the lead and within 8 m can hold his depth and step across. The tacklers covering the half, held markers, retreating defenders and the covering fullback keep their assignments. If everyone nearby already has a job, nobody bites.

One defender can honour the lead for up to 0.4 seconds. He resumes his assignment when the half releases the ball, the threat passes, he needs to tackle, or time runs out. The current read uses position, movement and defensive duties. There is no separate player-IQ roll for being fooled. [Defensive positioning](https://github.com/ch-leon/nrl-sim/blob/da770b3fa3c7892f3cdbae1dd0372e62427098e1/src/match/league/live/positioning.ts)

### Replay to use when we come back

On the reviewed #744 build (<code>da770b3f</code>), open <code>/#lab?seed=5&tick=4270</code> with the default teams at normal speed. Watch Xavier Stampton run outside the half. Hunter Faleolo honours him from ticks 4310–4317 and returns to his line at 4318. Compared with the same play with the reaction switched off, Hunter gives up about 0.7 m less ground. The half passes at 4322. Cruz Goalby catches at 4338, about 10.4 m outside the lead and travelling at 7.5 m/s. These figures describe this replay. The two-matchup, 40-seed check found no statistically significant changes in the outcomes the harness tested. [Replay PR](https://github.com/ch-leon/nrl-sim/pull/744) · [Balance report](https://github.com/ch-leon/nrl-sim/blob/924fce62927e4f8166a9fd02439b51ac2cd003b3/runs/20261119-025656-lead-decoy-bounded-check/report.md)

<b>Review decision, </b><b>2026-11-20</b><b>.</b> Park further polish and keep moving. Use the same passage for the next review so the change in movement is easy to see. [Follow-up tracker #649](https://github.com/ch-leon/nrl-sim/issues/649)

- [ ] Rewatch the defender at normal speed before turning on labels or slow motion. Can you see him honour the short runner and then recover? Compare the same passage with the reaction off before deciding whether the step or its timing needs to change.
- [ ] Compare the fullback’s run with the annotated screenshot from the review. In that passage he should keep sweeping right and take the ball on the fly near the marked spot. Revisit the spacing between half, lead and fullback and the first strides after the catch. Review the opposite edge as its own variation.

### When a runner steps his defender

In open play the attack can try a sidestep when the ball carrier has one committed defender within 2.6 metres. The game plan influences whether he tries it. The carrier’s footwork, the defender’s tackling ability, their approach angle, fatigue and traits influence whether he gets past. A manual step can change the runner’s line even if he fails to beat anyone.

<b>In review.</b> On a successful step, the carrier plants and pushes off with the ball tucked. The defender reaches toward the runner’s position just before the cut, then gathers his feet as the runner slips past. In Match Lab, choose Redcliffe Reapers v Woolloomooloo Wolves, seed 34, default settings at 1×. Start at tick 3141. At 3162, Levi Fonoti in red and gold steps Wade Fullbrook in grey headgear. For a cut the other way, try Brumbies v Mariners, seed 5, from tick 3246. Rafe Quartermaine beats Jaxon Thornwell at 3267. Both plays happen without a coach call. [Sidestep PR #765](https://github.com/ch-leon/nrl-sim/pull/765)

### Getting an offload away in contact

The carrier can offload in ordinary play when his game plan allows it and an available teammate is within seven metres. The contact contest weighs the carrier, the defenders and fatigue. Extra tacklers make an offload harder. Offload King improves the chance of freeing the ball. Razzle Dazzle can produce a riskier pass that the receiver is more likely to spill. If the carrier gets the ball away, the pass can still be intercepted or dropped. A completed offload keeps the tackle count where it was.

<b>In review.</b> Watch the carrier brace under the defender, free one arm and send the ball to support while the defender finishes the tackle. In Match Lab, choose Broken Hill Brollys v Launceston Larrikins, seed 7, default settings at 1×. Start at tick 3182. Jarrah Mauafetu wraps Deakin Sefoleva in orange, who releases at 3198. Finn Scrumworth catches it at 3206 with the count still at zero, then passes again. [Offload animation PR #766](https://github.com/ch-leon/nrl-sim/pull/766)

For an offload leading to a line break, choose Redcliffe Reapers v Woolloomooloo Wolves, seed 8. Start at 2268. Taj Quartermaine gets his arm free from Hunter Faleolo at 2284. Levi Fonoti catches the pass at 2293 and breaks the line at 2310. Both examples happen without a coach call.

### Reading a pass for an intercept

On an ordinary pass, the defence checks for an available defender close to the line from the passer to the intended catch. A defender still retreating onside or tied up in contact cannot make this read. Footy IQ, the length of the pass and traits such as Poacher and Gambler affect the chance. A Gambler who misses can leave a gap. A successful read sends the pass into the defender’s path. Possession changes when he catches it. The defender does this during normal play without a coach call.

<b>Replay in review.</b> In Match Lab, select Redcliffe Reapers v Woolloomooloo Wolves, seed 5. On the current review branch Wiremu Goalby releases at tick 445. Taj Quartermaine reads it with Poacher I, reaches into the lane at 447 and turns upfield. The original review film shows Toby Cobbleton on the earlier match engine. [Interception animation PR #769](https://github.com/ch-leon/nrl-sim/pull/769)

### When the referee calls six again

At the end of a tackle, the defence can concede a set restart for holding down the carrier or being slow to clear the ruck. A slow wrestle makes the call more likely. The attack keeps possession, the count goes back to zero and play continues at the ruck.

<b>Replay in review.</b> In the same Match Lab fixture, use seed 5 and watch the referee in pink at tick 2438. Redcliffe are slow off the ruck, and the Wolves retain possession for a fresh set. The original review film shows the Reapers receiving the call on the earlier match engine. His signal lasts just over a second. [Referee signal PR #767](https://github.com/ch-leon/nrl-sim/pull/767)

## Long kicks into space

<b>In review.</b> Once the kicker chooses a long punt in general play, he looks at the receiving fullback. If the fullback has moved more than 6 metres to one side of centre, the kicker can aim across him. He checks the proposed landing spot for cover. It must clear every on-field defender by at least 10 metres and stay at least 12 metres inside touch. A centred fullback or covered landing spot keeps the usual target. A deliberately aimed kick, touch-finder or 40/20 follows its own call. This read applies on an ordinary early punt as well as the last tackle. [Rules and review PR #756](https://github.com/ch-leon/nrl-sim/pull/756)

<b>Watch the fullback in Match Lab.</b> On the review branch, open <code>/#lab?seed=21&home=rival-reapers&away=rival-wolves&tick=2358</code> at 1×. Dane Addison kicks on the last at tick 2382. From the same decision, the previous target was 7.55 m from Wade Fullbrook and he caught the ball on the full at 2445. The new target is 23.23 m from him. The ball bounces at 2445 and he gathers at 2464, 0.95 seconds later. The chase and pickup play out in the normal sim. [Gameplay revision](https://github.com/ch-leon/nrl-sim/commit/f5474ea4ef450bb13750452db19753ee0a43daa1)

Across the even-sided kick sample, the average distance from the intended landing spot to the nearest receiving back at the kick increased from 8.0 m to 15.5 m. The standard run put Rush below its points-share target at 41.25%. A separate check on 200 fresh seeds, with each side playing home and away, measured 49.25% for Rush and 50.38% for Kick-chase. Points share counts a draw as half a win. [Standard report and landing measurements](https://github.com/ch-leon/nrl-sim/blob/c86be223/runs/20261120-113829-ordinary-long-kick-space-on-v-off-standard/report.md) · [Held-out check](https://github.com/ch-leon/nrl-sim/blob/a71ec16f/runs/20261120-114448-ordinary-long-kick-space-held-out-presets/report.md)

## Attacking bombs to the corner

<b>In review on top of the long-punt change.</b> Within 38 metres of the try line, a kicker putting up an ordinary bomb checks his wingers. A winger must be onside at the strike, wide enough to chase and able to reach the corner while the ball is in the air. If both can arrive, the kicker prefers the winger with more time to spare. The target is 8–12 metres short of the try line and 8–12 metres in from touch. If the chase is unavailable, the usual bomb goes towards the fullback. The fullback reads the target as the kicker winds up. The existing high-ball contest decides who takes it. [Rules and PR #757](https://github.com/ch-leon/nrl-sim/pull/757)

Inside the attacking 22, the team still chooses whether to run, pass or kick. If it chooses to kick and a winger can reach the corner, a bomb joins the kick options. With Balanced tactics that gives it about one chance in six <i>among eligible kicks</i>. The attack preset can change that share. A called bomb can use the same corner read. An explicitly aimed kick keeps the coach’s target.

<b>Watch the two wingers.</b> In the review branch’s Match Lab, open <code>/#lab?seed=36&home=rival-reapers&away=rival-wolves&tick=4538</code> at 1×. Dane Addison kicks at 4564. Wade Trylingham chases about 29 metres and gets within 0.46 metres of the drop. Cruz Mudsworth, 0.67 metres away, catches it for the Wolves at 4645. On the long-punt build, the fullback catches the same kick near the middle. [Gameplay revision](https://github.com/ch-leon/nrl-sim/commit/9358921018a9c9215d1e8bee9484f5ae9c73692a)

<b>A close-range choice in ordinary play.</b> Open <code>/#lab?seed=27&home=rival-brumbies&away=rival-mariners&tick=4600</code>. From 21.46 metres out, Sione Sidestepney chooses a bomb at tick 4611. He strikes at 4628. Tane Bumpus gets within 0.70 metres of the drop and opposing fullback Kane Muddock gathers at 4709. Add <code>&knobs=wingBomb.closeWeight:0</code> to the same Lab link to see Sidestepney choose a grubber from the identical decision. [Review PR](https://github.com/ch-leon/nrl-sim/pull/757)

<b>How often it showed up.</b> In 100 sample matches, 2 of 118 ordinary bombs took the new target, one on each edge. Both brought a winger within a metre of the ball. In the Kick-chase v Balanced matches, a winger got within 3 m on 5 of 99 bombs with the read, up from 3 of 99 without it. Both versions had 94 aerial contests. Rush’s points share was 40.50% on the standard seeds and 48.75% on the separate 400-match check, compared with 41.25% and 49.25% on the long-punt build. [Landing table](https://github.com/ch-leon/nrl-sim/blob/9e0b4b0f95a42e4c2990fcfda1ed196375dbf339/runs/20261120-203708-ordinary-wing-bombs-on-v-off-standard-close-range/geometry.md) · [Standard balance run](https://github.com/ch-leon/nrl-sim/blob/9e0b4b0f95a42e4c2990fcfda1ed196375dbf339/runs/20261120-203708-ordinary-wing-bombs-on-v-off-standard-close-range/report.md) · [Held-out Rush check](https://github.com/ch-leon/nrl-sim/blob/9e0b4b0f95a42e4c2990fcfda1ed196375dbf339/runs/20261120-204343-wing-bombs-held-out-rush/report.md)

### What the high-ball contest looks like

In review. When a chaser and a receiver reach the landing area of an open-play bomb in time, they plant while the ball is still falling. The chaser reaches with one hand and the receiver with two. Watch the space between their boots and their shadows. The player who secures the ball draws it in as he lands. If it spills, both players come down empty-handed and the loose ball stays visible. The existing contest rules decide possession, including the chaser’s Speed and the receiver’s Handling. [Animation PR #761](https://github.com/ch-leon/nrl-sim/pull/761)

<b>Replay on the PR build.</b> Dubbo Diggers v Shellharbour Scorpions, seed 19, default tactics and 1× speed. Start at tick 958 for Nate Bombscombe in the dark kit chasing Taj Tryhorn in orange. Tryhorn takes the bomb at tick 1049. Start again at 2834 and the same pair arrive under the next bomb, which Tryhorn spills at tick 2925.

### Recovering a loose ball from the turf

In review. After a spill or a kick that has bounced loose, the first eligible player within pickup range can recover it. On a knock-on, only the side entitled to the loose ball can collect it. Watch the collector’s empty hand dip to the ball on the grass, then tuck it in as he moves into his carry. A tackle or try at the point of recovery goes straight into the contact or scoring action. [Ground pickup PR #764](https://github.com/ch-leon/nrl-sim/pull/764)

<b>Replay on the PR build.</b> In Match Lab, select Dubbo Diggers v Shellharbour Scorpions, seed 32, default settings at 1×. Start at tick 5697. Cruz Bootle spills at 5707 and Nate Bombscombe in the dark Diggers kit scoops the ball at 5733. To follow the seed 19 high-ball example above, start at 2914. Tyrese Kahutia comes through the traffic and recovers Taj Tryhorn’s spill at 2938.

### Future trait idea — High Flyer

Leon suggested a winger trait that substantially improves the chance of catching an attacking bomb. <b>High Flyer</b> is a working name. The proposed trigger is the aerial contest itself: the winger has chased onside, reached the drop, and is competing with a defender. Give the winger a meaningful chance to take a clean catch under pressure. A brief trait cue when he wins it would make that skill visible, like Brick Wall on a tackle. The seed 36 Trylingham–Mudsworth contest above is a reference for playtesting. Exact odds and scaling by trait level are open for tuning.

## Two kicking options on the last tackle

In review for Nines. On the fifth and final tackle the halfback sets up flatter on the open side. The five-eighth drops across dummy-half and deeper behind the ruck while the tackled player gets up. The heel releases the onside defensive line. Markers hold at the ruck, and defenders still owing their retreat stay out of the pressure read.

Dummy-half usually finds the halfback. He can pass to the five-eighth when a defender is close to the halfback or moving up on him, the five-eighth offers more room, and the pass is legal and within reach. At equal kicking ability the five-eighth needs about three extra metres of projected space. Kicking and Big Boot tip a close decision. Whoever takes the pass can kick, run or shift it wide. A specific coach call, manual pass or set play still has priority.

<b>Watch in Match Lab on the PR build.</b> Redcliffe Reapers v Woolloomooloo Wolves, seed 12, default settings, 1×, labels off. Start at tick 739. Look for the Reapers’ pale-mohawk halfback, Dane Addison. Toby Cobbleton steps up on him as Levi Fonoti drops about six metres across the ruck. Taj Quartermaine passes to Fonoti at tick 780, and Fonoti kicks at 808. Jump to 3739 for the other read. Addison has room, takes Quartermaine’s pass at 3771 and punts at 3792.

<b>How often it happens.</b> Across 1,320 full simulated matches the five-eighth took 324 passes through this option. He kicked 286 times, ran 11 times and passed 27 times. In 15 matches both teams kicked with both halves. [PR #760](https://github.com/ch-leon/nrl-sim/pull/760) · [Kicker participation](https://github.com/ch-leon/nrl-sim/blob/fa9629b9a720b292cfd9463228768a990c042bac/runs/20261121-215937-ordinary-five-eighth-kicks-on-v-off-standard/participation.md) · [Standard balance report](https://github.com/ch-leon/nrl-sim/blob/fa9629b9a720b292cfd9463228768a990c042bac/runs/20261121-215937-ordinary-five-eighth-kicks-on-v-off-standard/report.md)

### Grubber kicks along the turf

A grubber is a low kick into space for the chasers. The last-tackle kicker can choose one near the line, and a coach can call for one. The oval takes four diminishing hops. Attackers and defenders can race to gather it. A try, a defensive recovery or a spill still depends on what happens on the field.

<b>Replay in review.</b> Redcliffe Reapers v Woolloomooloo Wolves, Match Lab seed 39. Start at tick 972 and watch the Wolves kick at 990. The ball tumbles through its low hops, reaches its landing spot at 1034 and the Reapers gather it at 1047. For an attacking regather and try, use seed 5, starting at tick 875. [Grubber animation PR #777](https://github.com/ch-leon/nrl-sim/pull/777)

### Reading the conversion flags

After a try, two touch judges stand behind the posts at the end the team is attacking. Both keep their flags low while the ball is airborne. The judges stand upright and look up to follow the ball. When a conversion adds two points, both flags go straight up. On a miss, both judges sweep their flags twice from side to side at waist height, then lower them. The automatic camera holds the posts briefly during the existing restart setup.

<b>Match Lab replays on main.</b> Select Redcliffe Reapers v Woolloomooloo Wolves and start at tick 2066 in seed 37. At 2126 the flags go up and the score changes from 5–0 to 7–0. For the miss from the same end, start at tick 2056 in seed 18. At 2116 the score stays 4–0. Watch both officials start the horizontal wave as the miss is confirmed. [Conversion flags PR #778](https://github.com/ch-leon/nrl-sim/pull/778)

### Touch judges during open play

<b>In review for career matches and Match Lab.</b> One judge follows play on each touchline. Both jog with their flags down, slow when the ruck settles, and take a few strides to turn and chase a long kick. After a try they head for the posts, give the conversion signal, then work back out to the sidelines. Their movement follows the ball independently of the match result.

In Match Lab, watch Redcliffe Reapers v Woolloomooloo Wolves, seed 6, from tick 1154 for a long kick. Seeds 18 and 37 above show the same officials at the posts. [PR #782](https://github.com/ch-leon/nrl-sim/pull/782)

## Supported kick returns

<b>In review.</b> When a player catches an ordinary long kick or bomb on the full with room, he looks ahead at where the chasers are moving and can burst toward a thinner part of the line. Up to two nearby teammates run behind him as passing options. They can both stay infield on the same side. The catcher still has to beat the chase. An early hit, a spill, or a catch in his own in-goal produces a different passage of play.

In Match Lab, set both attacks to Kick-chase for Redcliffe Reapers v Woolloomooloo Wolves. In seed 6, Ryder Thornwell fields a long kick at tick 637 and gains about 11 metres with two teammates following. In seed 1, the chase arrives with the bomb at tick 1121 and tackles the catcher almost on the spot. [PR #781](https://github.com/ch-leon/nrl-sim/pull/781)

Over 50 matched neutral games per variant at the historical seven-minute half length, average first-play gain after a direct long-kick catch moved from 5.38 to 5.48 metres. Bomb returns moved from 1.35 to 1.49 metres. Both differences were within sampling uncertainty. [Return metres and preset comparisons](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261123-000735-standard-660/comparison.md)

<b>Open balance finding.</b> In live-length matches Kick-chase took 46.25% of available points with supported returns. In two longer-match samples it averaged 39.0% across 300 games, below the 42% floor. Requiring 7 or 8 metres of room also missed that floor. The draft keeps the 5-metre rule for review. [Historical comparison](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261123-001753-kick-chase-holdout-660/comparison.md) · [Clearance alternatives](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261123-002142-kick-chase-room-historical-660/comparison.md)

## Dummy-half darts at tired markers

<b>In review.</b> At an ordinary play-the-ball with a pass available, dummy-half can choose to run. The base chance is 8%. Two tired markers take it to 17%, and two spent markers take it to 26%. A <b>TIRED MARKER</b> cue appears when fatigue tips that choice. The defenders’ legs also affect how quickly their onside line advances. A coach call or a set play keeps its own instructions.

In Match Lab, select Redcliffe Reapers v Woolloomooloo Wolves, seed 5, with late legs and default tactics. At tick 823 Tyrese Sidestepney goes himself and gains about seven metres. On the same seed with the marker bonus switched off, he passes to Darcy Wingfield. [PR #780](https://github.com/ch-leon/nrl-sim/pull/780)

In 40 matched late-legs stretches with normal rotation, dummy-half ran on 8.2% of eligible reads against fresh markers (80/977) and 17.8% against tired markers (160/897). Three fresh-start career games never reached the tired threshold. The late-break comparison did not establish that this change creates more late breaks. [Dart rates and match outcomes](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261123-000616-standard-656/comparison.md)

## Quick taps at the mark

<b>In review.</b> At a direct penalty tap or a 20 m restart, the on-field captain can send the taker as soon as he reaches the mark and two nearby defenders are still short of their legal line. A sharper Footy IQ or a Hothead trait makes the captain take a smaller opening. The taker touches the ball to his boot and gathers on the run. Each retreating defender must get back before tackling. An onside defender can come forward immediately. A coach’s call, an active interchange or an available set play takes priority. [PR #783](https://github.com/ch-leon/nrl-sim/pull/783)

In Match Lab on the review build, use Redcliffe Reapers v Woolloomooloo Wolves. At seed 79 with club defaults, Wade Fullbrook taps from the 20 at tick 5469 and Toby Cobbleton breaks through. At seed 13 with both attacks set to All-out, Dane Fonoti taps a penalty at tick 5620. Dane Addison gets back onside and tackles him with Deakin Stampton. [Rules and tuning](https://github.com/ch-leon/nrl-sim/blob/feat/quick-taps/docs/specs/BAK-208-match-rules-and-skills.md)

Across 720 five-minute matches, 125 of 241 eligible 20 m taps were quick. The first play gained 11.1 m on average and produced six clean breaks. The 116 ordinary taps averaged 10.2 m and produced 28 clean breaks. The captain chooses based on the positions at the mark, so these groups start against different defences. Only two of 76 direct penalty taps went early. [Standard and matched balance results](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261123-034106-standard/acceptance.md)

## Goal-line stands across repeat sets

<b>In review.</b> Count a fresh set when the same side starts with the ball inside the opposition 20 m. A kick regather, a six-again played at the ruck or a penalty tap can extend the run. The first set uses ordinary defensive width. On the second, defenders pull toward the ruck and spend more energy moving and making tackles. The effect reaches its full strength on the third. The attack gives a wide shift, a forward drive or a viable kick to the corner more weight. The third set gets one call and a lift in the crowd. A try, held-up call, strip, error, handover, goal attempt, fresh set outside the 20 or the whistle ends the passage. [PR #784](https://github.com/ch-leon/nrl-sim/pull/784)

In Match Lab on the review build, select Redcliffe Reapers v Katherine Crocs, seed 22, seven-minute halves and standard penalties. Start at tick 12728. Redcliffe regather, earn six again and take a penalty tap. The Crocs’ wingers narrow from 58 m apart on the first set to 41 m on the third. Taj Quartermaine scores at tick 13171. [Rules and tuning](https://github.com/ch-leon/nrl-sim/blob/feat/goal-line-stands/docs/specs/BAK-208-match-rules-and-skills.md)

Six of 720 five-minute matches reached a third set. Four stands ended in tries and two in errors. A separate seven-minute-halves fixture with Kick-chase against Compressed ended held up. Even sides averaged 4.81 tries per 14-minute match with stands enabled and 4.85 with them disabled. [Standard and matched balance results](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261123-034326-standard/acceptance.md)

## Impact interchanges

<b>In review.</b> A fresh substitute has two involvements to spend in a stint. These can be two carries, two tackles, or one of each. On attack, running 2 m with the ball or reaching contact triggers the benefit. Grounding a try after starting a shorter run counts too. The runner can gain up to 12% on his speed ceiling for 0.8 seconds and has a small edge on first contact. On defence, a legal tackle or assist uses one involvement and adds 8% to that player’s grip. A catch and immediate pass leaves the allowance intact. The popup says <b>FRESH LEGS</b> over the player and commentary names him. At a stoppage the outgoing player heads for his side’s bench and finishes the jog in his own kit while his replacement joins play. Half-time swaps happen in the sheds. [PR #785](https://github.com/ch-leon/nrl-sim/pull/785)

<b>Watch in Match Lab on the review build.</b> Choose Redcliffe Reapers v Katherine Crocs, seed 29, standard rotation and the Late Legs preset. Start at tick 1848. Xavier Stampton goes off and Darcy Wingfield comes on with 90% legs. Wingfield’s first two carries, at ticks 2168 and 2352, both end in ordinary tackles. His third carry gets the usual treatment. In a stock-length watched career game with Heavy rotation, Mackay Marlins reserve Angus Bumpus spent one involvement on a carry and the other on a tackle. [Rules and tuning](https://github.com/ch-leon/nrl-sim/blob/feat/impact-interchanges/docs/specs/BAK-208-tuning.md)

<b>How much does the bench help?</b> In 240 five-minute games, the team with standard rotation won 92, drew 56 and lost 92 against an otherwise equal side with automatic rotation off. The totals were identical when the two-involvement edge was disabled. At 14 minutes, the rotating team won 123 of 240 with the edge and 126 with only the new bench route. Fresh legs change individual contests. These samples give no evidence of an extra win advantage from the boost. The 200-game follow-up recorded 0.31 grubber tries per long match against the 0.20–0.30 guardrail, compared with 0.295 on the original interchange. [Matched games and balance results](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261123-085604-standard/acceptance.md)

## Implementation and verification

Implemented; current plan-counter mechanics include feature switches, and rival behavior differs by difficulty.

Source revision: <code>90f70967dfd65ede53d51f604e2c3153d233156a</code>. Checked on 2026-11-07 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/tactics.ts)

## Code map

- [src/match/league/tactics.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/tactics.ts)
- [src/match/league/presets.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/presets.ts)
- [src/match/league/calls.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/calls.ts)
- [src/match/league/fit.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/fit.ts)
- [src/match/league/counters.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/counters.ts)
- [src/match/league/ai.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/ai.ts)
- [src/systems/rivals.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/rivals.ts)
- [src/systems/matchday.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/matchday.ts)
- [src/ui/screens/coachCalls.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/coachCalls.ts)
- [src/ui/planFit.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/planFit.ts)
- [src/ui/matchupRead.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/matchupRead.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

[Match sim improvements · seven plays to review](../workspace-pages/match-sim-improvements-seven-plays-to-review.md)

## Record properties

- **Tactics & coach calls.** [Tight](../tactics-coach-calls/tight.md), [Balanced](../tactics-coach-calls/balanced.md), [Expansive](../tactics-coach-calls/expansive.md), [Kick-chase](../tactics-coach-calls/kick-chase.md), [All-out](../tactics-coach-calls/all-out.md), [Slide](../tactics-coach-calls/slide.md), [Rush](../tactics-coach-calls/rush.md), [Compressed](../tactics-coach-calls/compressed.md), [Hit-up](../tactics-coach-calls/hit-up.md), [Hold](../tactics-coach-calls/hold.md), [Fresh legs](../tactics-coach-calls/fresh-legs.md), [Short kick](../tactics-coach-calls/short-kick.md), [Long kick](../tactics-coach-calls/long-kick.md), [Shift left](../tactics-coach-calls/shift-left.md), [Shift right](../tactics-coach-calls/shift-right.md), [Rush](../tactics-coach-calls/rush-3cd8c7e6.md), [Offload](../tactics-coach-calls/offload.md), [Gang tackle](../tactics-coach-calls/gang-tackle.md), [Kick early](../tactics-coach-calls/kick-early.md), [Run it](../tactics-coach-calls/run-it.md), [Grubber](../tactics-coach-calls/grubber.md), [Take the two](../tactics-coach-calls/take-the-two.md), [Tap and go](../tactics-coach-calls/tap-and-go.md), [Bomb](../tactics-coach-calls/bomb.md), [Field goal](../tactics-coach-calls/field-goal.md), [40/20](../tactics-coach-calls/40-20.md)
- **Summary.** Player-selected plans, lineup fit, in-match coach calls and rival plan adaptation shape match behavior and scouting.
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/tactics.ts
- **Code paths.** src/match/league/tactics.ts<br />src/match/league/presets.ts<br />src/match/league/calls.ts<br />src/match/league/fit.ts<br />src/match/league/counters.ts<br />src/match/league/ai.ts<br />src/systems/rivals.ts<br />src/systems/matchday.ts<br />src/ui/screens/coachCalls.ts<br />src/ui/planFit.ts<br />src/ui/matchupRead.ts
- **Area.** Match
- **System.** Tactics, coach calls and rival planning
- **Last verified.** 2026-11-07
