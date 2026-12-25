# Aussie rules: live match design

**26 December 2026 · Revised design. Implementation on hold.** Leon chose twelve a side on 25 December. Every
number is a starting point until its slice is signed off in the match lab; the ones about the real
game are from general knowledge and have not been looked up. Slice A2 measures the first of them.

[Whole-game plan](../plans/aussie-rules-whole-game.md) · [Contest limits and tests](../plans/2026-12-three-sport-careers.md#contests-and-balance) ·
[The three-sport plan](../plans/2026-12-three-sport-forks.md) ·
[Basketball's match design](basketball-live-match.md) ·
[Rugby league rules](BAK-208-match-rules-and-skills.md)

## 1. What makes it Aussie rules

1. **The mark.** A long kick, a pack of players, and somebody going up over the top. It is the
   picture people have of the game.
2. **No offside.** Players are everywhere, and every player has an opponent.
3. **Shots at goal from a set kick,** with six points or one hanging on it.
4. **It never stops for long.** Possession changes hands in seconds.

Under the surface it is closer to basketball than to rugby league: a side moves the ball through
players who are being guarded, then takes a shot whose chance depends on distance and pressure. So
the sim follows basketball's structure and borrows rugby league's tackling, kicking and grass.

## 2. Format

| | Rule | Why |
|---|---|---|
| Players | 12 a side, bench of 4: four back, four in the middle, four forward | 24 on the ground against rugby league's 18 |
| Ground | An oval about 100 m by 76 m, four posts at each end | See below |
| Length | Four quarters of 2:00 | A2 decides (O1) |
| Clock | Stops from a goal to the next centre bounce | |
| Points | Goal 6, behind 1. Shown as goals, behinds and total: 5.3 (33) | |
| Contact | Full tackling | [AFL Nines](https://play.afl/sites/default/files/2026-08/AFL%20Nines%20Rules%20-%20Adult%202026.pdf), the social small-sided game, is a separate non-tackling format |
| Level at full time | League round: a draw. Final: extra time, two halves of 1:00, then next score wins | Draws are part of the game |

**Ground size is arithmetic.** Rugby league here plays 18 players on 60 m by 68 m, about 227 m² each,
and that reads on a phone. An oval of 100 by 76 is about 5,970 m², or 249 m² each for 24. A full
ground is roughly 160 m long, so distances shrink to about five eighths: the 50 m arc is drawn at 31 m
and still called the 50, as rugby league's field squeezes its marked lines today.

**Left out of v1:** the stand rule's exact wording, the six-six-six starting rule by name (starting
positions do the job), reports and suspensions, and score reviews.

## 3. Players

### 3.1 Positions

Seven positions in three groups. Twelve separate names would be more faithful and make recruiting
twelve players a chore.

| Position | On the ground | Group |
|---|---|---|
| Key defender | 2 | Talls |
| Small defender | 2 | Smalls |
| Ruck | 1 | Talls |
| Midfielder | 2 | Runners |
| Wing | 1 | Runners |
| Small forward | 2 | Smalls |
| Key forward | 2 | Talls |

| Group | Shown stats |
|---|---|
| Talls | Strength, Handling, Kicking, Footy IQ |
| Runners | Stamina, Speed, Handling, Kicking |
| Smalls | Speed, Handling, Kicking, Footy IQ |

Rugby league's nine positions do not map onto these, so the fixed player catalogue is rebuilt by its
script, as basketball's was.

### 3.2 Stats and height

All six stats keep their names. Handling covers marking and handballs.

**Height is added,** as basketball did: a fixed number in centimetres, never trained. It counts in
marking contests and at the ruck. Starting bands: ruck 196–208, key players 190–201, everybody else
173–191.

**The two hidden stats start at 35 to 50, not 10 to 25.** Basketball measured this: at 10 to 25 its
starters tired too fast and its turnovers and close games fell outside their bands. Here it would
leave talls with almost no Speed on the biggest ground of any of the games.

| Rating (worked out, not stored) | Made from | Used for |
|---|---|---|
| Aerial | (Handling + Strength) / 2, plus height | Contested marks, spoils |
| Ruck | (Strength + Footy IQ) / 2, plus height | Bounces and throw-ins |
| Ground ball | (Speed + Handling) / 2 | Picking up a loose ball in traffic |
| Delivery | (Kicking + Footy IQ) / 2 | Hitting a target by foot |
| Pressure | (Speed + Strength) / 2 | Tackling and closing down |

## 4. How play flows

```
centre bounce → ruck contest → loose ball → clearance
  → chain: kick to a target · handball · run and bounce
      → mark  → play on, or go back and take the kick
      → spoil → loose ball → ground-ball contest
      → tackled → handball away | ball spills | holding the ball | ball-up
  → inside 50 → shot: set shot · on the run · snap
      → goal   → centre bounce
      → behind → kick-in from the goal square
      → miss   → out of bounds or play on
out of bounds → throw-in → ruck contest
```

**Everyone has a job every tick,** as in basketball: with the ball, leading for it, holding a spot,
guarding an opponent, or dropping back to help. Defenders have an opponent and a zone. How far they
leave the opponent to help is the defence plan.

**Leading** is what makes it look right. A forward sprints at the kicker, his opponent chases a step
behind, and the kick goes to the space in front of him.

## 5. Contests

Same recipe as every other contest. Baselines are for equal 60-rated players of equal height with
fresh legs.

### 5.1 The kick to a teammate

| Kick | On target |
|---|---|
| Short (under 12 m) | 90% |
| Medium (12 to 20 m) | 76% |
| Long (20 to 32 m) | 60% |

Pressure on the kicker takes 15 points off, and each point of Delivery from 60 adds or takes 0.4. A
kick on target to a player clear by 2.5 m or more is a mark 92% of the time. Anything else is a contest.

### Short play and boundaries

Proposed house distances for the shortened oval. A mark requires an untouched kick travelling at least 10 m in the air. Evaluate that before awarding a mark, even on a clean reception. An ineligible catch stays live. A clean mark can be played on immediately or taken as a protected kick. At 10 m of continuous carrying require a bounce. Start with 95% control in space and 80% under pressure. A failed bounce spills, overrunning without bouncing gives a free. Use the same distance scale in coaching hints.

A handball reaches a free teammate within 6 m 92% of the time, otherwise 78% up to 12 m. Take 15 points off under pressure and add 0.4 points per Handling point above 60, subtract below. A failed pass goes to an intervening defender if present, otherwise loose. A tackle's successful disposal uses this table with pressure once. Prior opportunity means a clear disposal window after gaining control. Without it move the holding row to a ball-up. Only apply the run-down penalty after prior opportunity.

Use an oval boundary with a short straight goal mouth at each end. Project the same crossing point for simulation, camera and minimap. Out on the full from a kick gives a free at the exit. A normal exit means throw-in. A kick touched through the centre or hitting a central post is a behind. Treat contact with an outer post as a boundary exit. Allow a rushed behind under immediate pressure, otherwise a free to the attack. Award the final mark or free taken before the siren one direct shot. A kick in flight can score. End on a new disposal or stopped ball. After extra time, limit next-score play to two minutes, then advance the higher seed if level. These are proposed simplifications.

### 5.2 The marking contest

One forward, one defender, a kick that hangs.

| Result | Baseline |
|---|---|
| Attacker marks | 30% |
| Defender marks | 20% |
| Spoiled; loose ball | 34% |
| Dropped; loose ball | 9% |
| Free kick, either way | 7% |

Moved by Aerial, by who has the front spot, and by a running start. For Aerial and Ruck start with half a rating point per centimetre relative to 190 cm, capped at ±6. Move one percentage point per two points of rating advantage between the competitors, up to ten in a mark and 25 at a ruck. Apply shared probability bounds to crowded packs, deliveries and shots. Each extra defender takes 9
points from the attacker's mark; each extra attacker adds 6 and makes the loose ball more likely to
be his side's.

**The big grab:** when the winner comes from behind with a run-up, he goes up over the player in
front. It is the match's dunk: slow motion, crowd, and a still for the full-time report.

### 5.3 The loose ball

The nearest two or three race to the ball. For a pair, give each player a 50% starting chance, ten percentage points per metre closer and half a point per Ground ball rating advantage, with the skill shift capped at ±15 points. Clamp to 0–100%. The opponent gets the remainder.

For three players calculate each player's mean chance against the other two. Divide each mean by the sum of the three means (always 1.5), then make one seeded draw in stable ID order. Equal players at 1.0, 1.1 and 1.2 m get 34⅓%, 33⅓% and 32⅓%. At equal distances and skill each gets one third. Reordering the input cannot change the winner and moving a player closer cannot reduce his chance. The winner is under pressure at once.

### 5.4 The tackle

| Result | Baseline |
|---|---|
| Handballs away in time | 40% |
| Ball spills loose | 22% |
| Holding the ball: free kick to the tackler | 14% |
| Ball-up | 12% |
| Breaks the tackle | 12% |

A player who has just picked it up is safer from holding the ball. One who has run and been caught
from behind is not: +20 points to that row.

### 5.5 The ruck

At bounces and throw-ins, Ruck against Ruck decides who taps it (50/50 when even, moved up to 25
points). The winning tap goes to a midfielder of his choice 60% of the time and spills otherwise. A
dominant ruck is felt as clean clearances.

### 5.6 The shot

| From | Straight in front, set shot |
|---|---|
| Inside 12 m | 88% goal |
| 12 to 20 m | 70% |
| 20 to 31 m | 50% |
| Beyond the arc | 28% |

- **Angle** takes up to 30 points off, near the boundary.
- **On the run** −12. **Snap under pressure** −20.
- **Kicking** ±0.5 for each point from 60. Tired legs take points off the long ones first.
- **A miss** is a behind 75% of the time. Otherwise it falls short, or goes out of bounds on the full.

Six points or one is the drama of the sport, so set shots get the full routine: the walk back, the
hush, the run-up. Highlights always stop for one in the last two minutes of a close game.

## 6. Tactics

| With the ball | What changes | Costs |
|---|---|---|
| **Long and direct** | Kicks long to the key forwards | Lives on winning marks |
| **Balanced** | The reference | |
| **Keep it** | Short kicks to free players; waits for a gap | Slow; the defence gets set |
| **Run and carry** | Handballs and overlap running | Legs; caught holding the ball |
| **Through the middle** | Takes the straight, risky line | A turnover there is a shot the other way |

| Without the ball | What changes | Costs |
|---|---|---|
| **One on one** | Everybody stays with an opponent | No help in the air |
| **Press** | The whole side squeezes up the ground | Space behind for a long kick |
| **Drop back** | Extra players behind the ball | Few forwards to kick to when you win it |

**Starting counter matrix.** A plus means the side with the ball gains.

| | One on one | Press | Drop back |
|---|---|---|---|
| Long and direct | 0 | + | − |
| Keep it | 0 | − | + |
| Run and carry | + | − | 0 |
| Through the middle | − | + | 0 |

Same acceptance test as the other games: a counter is worth 4 to 6 points of win share, and no plan
averages above 53% across a round-robin of all fifteen.

## 7. Coaching

**The magnet board is the coach's tool, and the reason this game could stand out.** At any time the
coach can queue a swap of two players' spots: throw a key defender forward, move a tired midfielder to a
pocket. Drag or tap twice, preview and confirm for the next stoppage. Follow the [board rules](../plans/aussie-rules-whole-game.md#one-board-from-selection-to-the-siren). Each player keeps the same position-fit rule the lineup
uses today, so a defender in the goal square is worth less, but tall is tall.

| Call | Effect |
|---|---|
| **Swing him** | The magnet board: swap two players |
| **Tag him** | One player shadows a chosen opponent and gives up his own attack |
| **Go long** | The next three entries go to the key forwards |
| **Slow it down** | Keep the ball; wind the clock |
| **Extra man back** | Protect a lead |
| **Fresh legs** | Bring a runner on now |

**Quarter breaks** let the coach change the plan and say one thing to the group.

**Set plays,** up to three as now: two centre-bounce plays, two kick-in plays, two for a set shot out
of range.

**Interchange** is unlimited, from a bench of four. Legs run the rotation, with the same three presets as now.

## 8. Traits

Every rugby league trait still means something here, and one of them, Don't Argue, is already the
usual word for fending off a tackler. Two change their job: Offload King becomes quick handballs out of a tackle, and
Poacher becomes the intercept mark. New ones:

| Trait | Fires when |
|---|---|
| **Big Grab** | A contested mark from behind |
| **Dead Eye** | A set shot |
| **Crumber** | A loose ball at the foot of a pack |
| **Tap King** | A ruck contest |
| **Shadow** | Tagging an opponent |

## 9. Balance targets

For 60 v 60, Balanced against One on one, four 2:00 quarters. The counts are guesses to be measured in A2.

| Measure | Band |
|---|---|
| Scoring shots, each side | 7–10 |
| Goals, share of scoring shots | 50–60% |
| Points, each side | 26–42 |
| Marks, both sides | 40–60 |
| Contested marks, both sides | 6–12 |
| Big grabs, both sides | 0.5–1.5 |
| Tackles, both sides | 25–40 |
| Free kicks, both sides | 4–8 |
| Shots from a turnover | 35–55% |
| Draws, even sides | 1–4% |
| Final margin under two goals, even sides | 45–60% of matches |
| Stronger side wins at a 20-point rating gap | 70–75% |

## 10. How it is shown

**Following the ball is the risk that could sink this.** 24 players on a ground about half as big again
as rugby league's, with kicks that cross a third of it.

- The camera frames the ball and the likely target together, and pulls out as a long kick leaves the boot.
- A ring marks where the kick will land, as it does for bombs today.
- Only players within about 25 m of the ball are drawn in full detail. The rest are simpler, which
  also protects the frame rate with a third more players on.
- A small oval in the corner shows all 24 as dots.
- Pop-ups: MARK!, BIG GRAB!, HOLDING THE BALL!, GOAL!, BEHIND.

**If A1 does not read,** test camera framing, stronger contrast, landing cues and simpler far-off players. Keep twelve a side unless Leon reopens the decision.

## 11. Code

A new folder, `src/match/aussie/`, with its lab at `/#aussielab` and Flag codes starting `aussie1`.
State plus phase modules, as basketball.

| Source | What comes across |
|---|---|
| Shared match core | Engine, bodies, steering, kick flights, knobs, lab control, balance run loop |
| Basketball | The structure, jobs off the ball, `exact.ts`, height, minutes and rotation |
| Rugby league | Tackle and catch poses, kick poses, the high-ball contest and landing ring, weather, grass, crowd, officials' travel |
| New | The oval and its stands, four posts, leading, marking packs, ruck leaps, spoils, handballs, bouncing on the run, goal and boundary umpires, sleeveless guernseys |

The stadium art assumes a rectangle, so the ground is the largest single piece of new art.

## 12. Delivery

| Slice | Builds | Done when |
|---|---|---|
| **A1** Bounce to shot | 24 players, basic swap, switches, leads, marks, loose balls, rebound and shot | On a phone, Leon can say who has the ball and where it is going for ten passages in a row. **Check frame times and identify both the benefit and risk of the swap** |
| **A2** A whole game | Quarters, goals and behinds, kick-ins, throw-ins, ball-ups | A headless match finishes, is deterministic, and is measured against [§9](#9-balance-targets). O1 is decided |
| **A3** Pressure | The full tackle table, holding the ball, free kicks, spoils | Tackle and free-kick bands hold |
| **A4** Legs and bench | Fatigue, rotation, injuries | Tired runners stop getting to contests |
| **A5** Tactics | Five plans with the ball, three without, fit, counters | The counter test in [§6](#6-tactics) passes |
| **A6** The coach | Magnet board, tagging, calls, quarter breaks, set plays, the rival coach | Swinging a tall forward changes where the ball goes, by the harness |
| **A7** Traits | The kept ones and the five new | Each fires by name and moves its own contest |
| **A8** Contract and balance | What the club needs back, the quick score model, the standard plan | Every band in [§9](#9-balance-targets) holds |
| **A9** Look and sound | Big grab, umpires, siren, crowd, commentary | Leon watches a full match and signs it off |

## 13. Open questions

| # | Question | Recommendation | Needed by |
|---|---|---|---|
| O1 | Quarters of 2:00 or 2:30 | Start at 2:00 and decide after watching A2 | A2 |
| O2 | Seven positions, or the twelve traditional names | Seven for recruiting and ratings. The lineup screen can still print "Full-forward" on the spot | Club switch-over |
| O3 | Squad cap for 12 on and 4 on the bench | 32, up from 30, with a full group of 16 and the short-side rule in the whole-game plan | Club switch-over |
| O4 | Ladder: 4 points a win, 2 a draw, then percentage | Yes. Percentage is a new tie-break rule in `src/data/competition.ts` | Club switch-over |
| O5 | Can a behind be rushed on purpose? | Yes for a defender under pressure on his own line, conceding one point | A3 |
