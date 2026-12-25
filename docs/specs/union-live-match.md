# Rugby union: live match design

**26 December 2026 · Revised design. Implementation on hold.** Leon chose ten a side on 25 December. Every
number is a starting point until its slice is signed off in the match lab; the ones about the real
game are from general knowledge and have not been looked up. Slice U2 measures the first of them.

[Whole-game plan](../plans/union-whole-game.md) · [Contest limits and tests](../plans/2026-12-three-sport-careers.md#contests-and-balance) ·
[The three-sport plan](../plans/2026-12-three-sport-forks.md) ·
[Rugby league rules](BAK-208-match-rules-and-skills.md) ·
[Basketball's match design](basketball-live-match.md)

## 1. What makes it union

Rugby league already has carrying, tackling, passing, kicking and tries. Union is a different game
to watch because of four things, and the design spends its effort on them:

1. **Every tackle is a fight for the ball.** There is no tackle count. A side keeps the ball until
   it loses it.
2. **Set pieces matter.** Scrums and lineouts are contests a coach can build a squad around.
3. **Kicking to touch is a weapon,** because it leads to a lineout.
4. **A penalty is a choice:** three points, the corner, a scrum, or a quick tap.

The test for the whole match: with the sound off, a rugby league fan can tell within a minute that
this is not rugby league.

## 2. Format

| | Rule | Why |
|---|---|---|
| Players | 10 a side, bench of 5 | Tens is a real format: [five forwards and five backs, five in the scrum](https://en.wikipedia.org/wiki/Rugby_tens). 20 on screen against 18 today |
| Field | 60 m by 68 m with in-goals, as now. The marked lines squeeze to fit, so the 22 is drawn 13 m out | Same ground, new markings. The 80 m and 100 m test fields already exist if 60 m is too tight for 20 players (O6) |
| Length | Two halves of 3:00 on the match clock | League plays 2:30. Union needs a little longer because set pieces take time. U2 decides (O1) |
| Clock | Stops from a score to the restart, and while a scrum or lineout forms | Waiting never eats the match |
| Points | Try 5, conversion 2, penalty 3, drop goal 3 | |
| Level at full time | League round: a draw. Final: bounded sudden death, then higher seed (§5.8) | Draws are part of union |

**Left out of v1:** the 20-minute red card, video referee, front-row replacement rules, uncontested
scrums, and marks (a clean catch in your own 22).

## 3. Players

### 3.1 Positions: a rename, not a redesign

Union in this format has nine positions, and each has a rugby league counterpart. That means the
816 catalogue profiles before exclusions, their ceilings, the intake profiles and the lineup rules convert mostly by renaming.

| Rugby league today | Union | Group | Shown stats |
|---|---|---|---|
| Prop | Prop | Tight five | Strength, Stamina, Handling, Footy IQ |
| Hooker | Hooker | Tight five | same |
| Second-row | **Lock** | Tight five | same |
| Lock | **Flanker** | Loose forward | Strength, Speed, Stamina, Footy IQ |
| Halfback | Scrum-half | Halves | Handling, Kicking, Footy IQ, Speed |
| Five-eighth | Fly-half | Halves | same |
| Centre | Centre | Outside backs | Speed, Handling, Strength, Footy IQ |
| Winger | Winger | Outside backs | same |
| Fullback | Fullback | Outside backs | same |

**The trap in the rename:** "lock" means a different player in each code. Second-row becomes lock
and lock becomes flanker, so both must change in one pass. Done one after the other, every
second-row ends up a flanker.

**The ten who start:** two props, hooker, lock, flanker, scrum-half, fly-half, centre, winger,
fullback. League starts two wingers and one prop; union starts two props and one winger. The catalogue has 97 wingers and 91 props across all cohorts. Check supply by club and rating band, including reserve cover.

Hookers already show these four. Props and locks (today's second-rows) show Speed now and would show
Handling instead, so those 181 players need new Handling and ceiling values rolled when the catalogue is converted.

### 3.2 Stats

All six stay, with their names: Speed, Strength, Stamina, Handling, Kicking, Footy IQ. Basketball had
to rename two and it touched 64 files. Union does not.

| Rating (worked out, not stored) | Made from | Used for |
|---|---|---|
| Shove | Strength, scaled by legs left | Scrum, maul (this is `shoveOf` today) |
| Jackal | (Strength + Footy IQ) / 2 | Stealing at the breakdown |
| Clear-out | (Strength + Speed) / 2 | Protecting the ball at the breakdown |
| Lineout | (Handling + Footy IQ) / 2 | Jumping and throwing |

**Hidden stats start at 35 to 50, not 10 to 25,** as basketball measured. It matters here because the
tight five hide their Speed and Clear-out uses it. The conversion script raises them.

Player height is not added in v1 (O3).

## 4. How play flows

```
kick-off
  → open play: carry · pass · step · offload · kick
  → tackle → breakdown → quick ball | slow ball → next phase (no limit)
                       → turnover → the other side plays, often with space
                       → penalty  → posts · corner · scrum · tap
  → knock-on or forward pass → scrum
  → into touch → lineout → quick ball to the backs | drive it (maul)
  → try → conversion → restart
  → successful penalty or drop goal → restart
```

**Use the back foot as the offside line.** In league the defence retreats 10 m after
each tackle. In union it stands level with the back foot of the breakdown. So front-foot ball comes
from speed: a quick ball catches defenders still getting up, a slow one meets a set line.

That gives the coach the central choice of the sport, and it can be seen on screen. **Every player
sent into the breakdown is one fewer in the line.**

## 5. Contests

Every contest uses the existing recipe: baseline for the situation, then stats, then traits
(announced when they fire), then one roll. Baselines are for equal 60-rated players with fresh legs.

Use the shared contest limits. A 5% steal chance facing a six-point reduction falls to zero. A 15-point shift from a 9% scrum penalty transfers nine. A 94% throw with ten points added stops at 100%. Check for excessive certainty in strong teams. Apply the [pack links](../plans/union-whole-game.md#the-pack-belongs-to-people) after physical advantage and before traits.

### 5.1 The tackle

The league's contest carries over (`contest.ts`): step, big hit, bust, fend, offload. Two changes:

- **Held** no longer starts a wrestle. The carrier goes to ground and a breakdown forms.
- **Who won the hit** is kept, because it feeds the breakdown: carrier forward, even, or carrier
  driven back.

### 5.2 The breakdown (new, and the heart of the match)

It forms where the carrier lands. Each side has the players who arrive in the first 1.2 seconds.

| Result | Baseline | What follows |
|---|---|---|
| Quick ball | 50% | Out in under 2 s. The defence is not set |
| Slow ball | 38% | Out in 3 to 5 s against a set line |
| Turnover | 5% | A steal, or the ball pushed over. The other side plays at once |
| Penalty to the defence | 4% | Holding on |
| Penalty to the attack | 3% | Hands in, or not rolling away |

What moves it:

| Factor | Effect |
|---|---|
| Won the hit / driven back | Quick ball +12 / −15 points |
| Attackers there first, each beyond the defenders | Quick ball +8, turnover −2 |
| Nobody in support within 6 m | Turnover +12, penalty to the defence +6 |
| Best jackal against best clear-out | Up to 6 points each way between turnover and quick ball |
| Tired legs | Late arrivals, not a separate penalty |

It must read at a glance. The ball stays visible, the arriving players bind over it, and one word
says what happened: QUICK BALL, STOLEN!, HOLDING ON!

### 5.3 The scrum

Five against five: three in the front, two behind. It is a shoving contest over about two seconds,
drawn with the existing wrestle bar.

| Result for the side putting in | Baseline |
|---|---|
| Clean ball | 74% |
| Penalty won by the shove | 10% |
| Penalty given away | 9% |
| Lost against the head | 7% |

Each point of average Shove either way moves about one point between the penalty rows, up to 15. The
league's three-player scrum (`scrum.ts`) already picks a pack, covers a short-handed side and moves
the mark in from touch; that logic extends to five.

A clean win at a five-metre attacking scrum with the pushover play called starts a drive. Use the close maul table once. Count the feed as won before the drive. For the win band, include clean ball and a penalty won. Do not include a conceded penalty. A lost drive does not create a second scrum attempt unless a new scrum is actually fed.

### 5.4 The lineout

The [test build of 2 December](../plans/2026-12-three-sport-forks.md#what-already-exists) found a
good version of this, and the design keeps it: the defence visibly loads one end, and the thrower
picks front, middle or tail.

| Situation | Clean win |
|---|---|
| Baseline | 82% |
| Thrown away from where the defence loaded | 94% |
| Thrown at where the defence loaded | 66% |

What is left over splits into stolen (half), not straight or knocked on (a third, a scrum to the
other side) and a penalty either way. The hooker's and the jumper's Lineout ratings move the clean win by up to
10 points. By default the hooker reads the defence with his Footy IQ, so the coach never has to
make the call.

After the catch: **off the top** (quick ball to the backs), or **drive it** (a maul).

### 5.5 The maul

A pushing contest that repeats every half second, using the wrestle's strength maths. It moves the
ball 0 to 12 m and ends one of four ways. From inside ten metres:

| Result | Baseline |
|---|---|
| Ball comes out to the backs | 44% |
| Try | 24% |
| Penalty to the attack (pulled down) | 18% |
| Held up; the defence gets the scrum | 14% |

From further out the try row goes to nothing and the ground gained takes its place.

### 5.6 Kicks

The league's kicks and catching contests carry over (`kickContest.ts`, `kicks.ts` as the reference).

| Kick | From league | In union |
|---|---|---|
| Touch-finder | new | Territory. From inside your own 22 it can go out on the full; from outside it must bounce first |
| 50:22 | The 40/20 | From your own half, bouncing into touch inside their 22: your throw |
| Box kick | new | From the scrum-half behind a slow ball; contested in the air |
| Bomb, grubber, chip, cross-field | as now | as now |
| Drop goal | The field goal | Three points, so worth trying more often |
| Penalty and conversion | `goals.ts` | as now, for three and two |

A penalty kicked to touch keeps the throw. That is what makes the corner a real choice.

### 5.7 Penalties, advantage and cards

- **Most penalties come out of contests** (breakdown, scrum, lineout, maul). Offside and high tackles
  add about 1.5 a match between the two sides.
- **Advantage** exists already for errors and offside, and is used for every penalty.
- **Yellow card:** the sin bin as built. The third penalty in a row inside your own 22 is a card.

### 5.8 Restarts and clock

House rules for this compressed game. After points, the scoring team kicks off. A missed conversion still leads to that restart. A missed penalty or drop stays live until dead, then the defending side drops out from its 22. A direct ordinary kick to touch from outside the 22 gives the opponent a throw level with the kick or exit, whichever gives the kicker less territory. A legal 50:22 or penalty to touch takes precedence. Scale the 22 with the field length.

A drop goal is legal in open play without a tackle threshold. The captain considers it in range in the last 30 seconds when level or down one to three. At four down prioritise a try. End a half at the next dead ball. Finish an earned conversion, unresolved penalty advantage and any resulting penalty lineout. No new kick-off after time. For a tied final play up to two one-minute sudden-death periods, changing ends. If still level advance the higher seed with the drawn score intact.

## 6. The penalty choice

This is the coach's best moment and it stops the clock.

| Choice | Good when |
|---|---|
| **Posts** (3) | In range, close game |
| **Corner** | Strong lineout and maul, or behind by more than three |
| **Scrum** | Their pack is beaten or a player is in the bin |
| **Tap** | Their line is not set |

A small card shows the kicker's chance at goal and the side's lineout record today. Without the coach,
the captain decides by Footy IQ, the score and the time left. League already has this shape in its
"take the two" and "tap and go" calls.

## 7. Tactics

The stored ids stay as they are, so the club's tactics screen, rival styles and the counter matrix
keep their shape. The meaning is union's.

| Attack (stored id) | Union name | What changes | Costs |
|---|---|---|---|
| `grind` | Forwards first | Short carries, corners and mauls | Slow; few points from far out |
| `balanced` | Balanced | The reference | |
| `expansive` | Go wide | More passes, quick ball to the edges | Long passes get picked off; players left without support |
| `kick-chase` | Kick and chase | Box kicks, touch-finders, contests in the air | Gives the ball away |
| `all-out` | All-out | Offloads, taps, plays from anywhere | Turnovers |

| Defence (stored id) | Union name | What changes | Costs |
|---|---|---|---|
| `slide` | Drift | Pushes the attack to the touchline | Gives up metres in the middle |
| `rush` | Blitz | Up fast, hits behind the line | Beaten by a kick or a long pass |
| `compressed` | Attack the ball | First arrival attempts a steal | Short on the edges |

**Starting counter matrix.** A plus means the attack gains.

| | Drift | Blitz | Attack the ball |
|---|---|---|---|
| Forwards first | + | 0 | − |
| Go wide | − | 0 | + |
| Kick and chase | − | + | 0 |
| All-out | + | − | 0 |

These are the league's signs. They hold up in union terms, which is why the ids can stay.

**One new setting: how many into the breakdown** (one, two or three), as three taps on the tactics
screen. It is the choice in [§4](#4-how-play-flows), and it applies to both sides of the ball. This is a commitment ceiling. Attack the Ball changes the first arrival’s job and cannot override it. Use two as the default.

The acceptance test is the league's: a counter is worth a 4 to 6 point swing in win share, and no
plan averages above 53% across a round-robin of all 45 combinations (5 × 3 × 3). Check the original fifteen at two committed as a control.

## 8. Set plays, calls and traits

**Set plays** are bought and taken as now. In union they start from a scrum, a lineout or a tap, not
from the play-the-ball. The existing ten convert: the block plays and cut-outs run off a scrum or
lineout, the kick plays stay, and the tap play stays. Two are new: a peel around the front of the
lineout, and a pushover from a five-metre scrum.

**Coach calls** kept: shift left or right, kick early, bomb, grubber, drop goal, rush, hold, fresh
legs, offload. "Hit-up" becomes "Pick and go", "Gang tackle" becomes "Get over the ball", and
"40/20" becomes "50:22". New: "Drive it" and "Box kick".

**Traits.** None of the league's has to go. Pickpocket changes from stripping the ball to stealing
it at the breakdown. Three are new:

| Trait | Fires when |
|---|---|
| **Cornerstone** | A scrum: his side shoves harder |
| **Lineout Lighthouse** | A lineout throw to him, or against him |
| **Bulldozer** | Clearing out a breakdown |

## 9. Balance targets

For 60 v 60, Balanced against Drift, two 3:00 halves, both sides together. The breakdown count is
arithmetic: about 70% of six minutes in open play at one breakdown every 6.5 seconds is about 39.

| Measure | Band |
|---|---|
| Breakdowns | 32–46 |
| Quick + slow as share of all breakdowns | 88–93% |
| Quick ball, share of those kept | 50–62% |
| Tries | 3–5 |
| Points | 24–38 |
| Penalty goals | 0.4–1.4 |
| Penalties | 4–7 |
| Scrums / lineouts | 2–4 / 3–6 |
| Scrums won by the side putting in | 82–90% |
| Clean throws as share of all throws | 78–88% |
| Tries that start from a lineout or scrum | 30–50% |
| Draws, even sides | 3–7% |
| Stronger side wins at a 20-point rating gap | 70–75% |

Fatigue test for U5. With equal starting positions and players at 25% versus 90% energy, target a 5–20 percentage point fall in arrivals within 1.2 seconds. Swapping in fresh legs must recover at least half the lost share. Measure a new sample for the substituted player.

## 10. Code

A new folder, `src/match/union/`, with its lab at `/#unionlab` and Flag codes starting `union1`.

**Build it as state plus phase modules, not on top of `LiveSim`.** The league's live sim is one
chain of fourteen classes built around the play-the-ball: `positioning.ts` alone mentions the ruck,
markers, dummy-half or tackle count on roughly 90 lines and `restarts.ts` on 60. Basketball's sim,
written as state plus phases, is the pattern to follow.

Copy, do not import. The league folder is deleted at the club switch-over, so anything imported from
it would have to move then.

| Part of `src/match/league/` | Lines | In union |
|---|---|---|
| `contest`, `wrestle`, `goals`, `kickContest`, `gas`, `fatigue`, `weather`, `sinbin`, `bench`, `spread`, `lapse`, `controls`, `kickoff`, `morale`, `boost`, `traits` | about 1,550 | Copied, small edits |
| `tactics`, `presets`, `counters`, `fit`, `breaks`, `penalties`, `touch`, `scrum`, `plays`, `calls`, `specials`, `events`, `match`, `sheets` and the like | about 3,650 | Copied, reworked |
| `live.ts` and `live/` | about 8,850 | Read as a reference, written new |

**The view is the big saving.** If union's snapshot keeps the league snapshot's field names and adds
its own, 33 of the 45 view files (4,364 of 8,633 lines) import nothing from the league rules and are
candidates to carry over as they are. That is an estimate from imports; U1 proves it. The two
largest files, `livePlayback.ts` and `commentary.ts`, need rewriting.

**New art:** a ruck pile, a five-player scrum, a lineout lift, a maul, touch-kicking, and the
22 m lines. Carrying, passing, tackling, kicking, catching and celebrating exist.

**Same match on every device.** Copy basketball's `exact.ts` and its test from the first slice.
Browsers may round `Math.sin`, `exp` and `pow` differently, and one bit can turn a roll.

## 11. Delivery

| Slice | Builds | Done when |
|---|---|---|
| **U1** One passage of play | Twenty players, two preset packs, breakdowns and a scripted penalty to a lineout | On a phone, Leon can say who won the ball at ten breakdowns in a row, and it does not look like league |
| **U2** A whole game | Kick-offs, scoring, halves, touch; scrum and lineout as one plain roll each | A headless match finishes, is deterministic, and is measured against [§9](#9-balance-targets). O1 is decided |
| **U3** Set pieces | The scrum shove, the lineout read and throw, the maul | A pack 20 points stronger visibly wins penalties and ground |
| **U4** Kicks and penalties | Touch-finders, 50:22, box kick, drop goal, the penalty choice, advantage | All four penalty choices are worth taking in some situation, by the harness |
| **U5** Legs and cards | Fatigue, bench, sin bin, injuries | Fatigue bands hold; a tired side arrives late at breakdowns |
| **U6** Tactics | Five attack and three defence plans, players into the breakdown, fit, counters | The counter test in [§7](#7-tactics) passes |
| **U7** Plays, calls, traits | Set plays, coach calls, the three new traits, the rival coach | Each is seen firing by name and moves its own contest |
| **U8** Contract and balance | What the club needs back, the quick score model, the standard plan | Every band in [§9](#9-balance-targets) holds |
| **U9** Look and sound | New poses, markings, referee calls, commentary | Leon watches a full match and signs it off |

## 12. Open questions

| # | Question | Recommendation | Needed by |
|---|---|---|---|
| O1 | Halves of 2:30, 3:00 or 3:30 | Start at 3:00 and decide after watching U2 | U2 |
| O2 | Does the coach call each lineout? | No by default: the hooker calls it. A coach who wants to can, on throws inside their 22 only, so the match is not stop-start | U3 |
| O3 | Add player height, as basketball did? | Not in v1. Without it the player model keeps its shape. Add it later if lineouts feel samey | Club switch-over |
| O4 | Bonus points on the ladder (a fourth try, or losing by seven or fewer) | Trial a close loss and three tries, compare four after U2 | Club switch-over |
| O5 | Keep the wrestle anywhere in open play? | No. A tackled player held up off the ground could become a maul later | U1 |
| O6 | Is 60 m long enough? With the offside line at the ball and two more players, space is tighter than in league | Watch U1 on 60 m and 80 m and pick one | U1 |
