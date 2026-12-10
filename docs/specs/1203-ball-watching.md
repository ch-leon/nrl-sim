# #1203 — Ball-watching: low footy IQ defenders leave a gap

Issue: [#1203](https://github.com/ch-leon/nrl-sim/issues/1203). Rules home: BAK-208
§5.2 (**Ball-watching**). Knobs: tuning reference, **Ball-watching (#1203)**.

## Why

Leon wants more scoring, and wants a defender's footy IQ to matter in the line.
Before this, footy IQ never changed where a defender stood or when he reacted. It
fed dummy bites, intercept reads, the wrestle, the captain's penalty choices and
position fit. A line of footy IQ 30 stood in the same lanes and came up at the same
moment as a line of footy IQ 80.

## What a lapse is on the field

When an attacker catches an ordinary pass in open play, the defender marking him
can be caught **ball-watching**: he was looking at the ball-player, not at his man.
For the next second or two he:

- **drifts in off his man**: he keeps coming up with the line, but a few metres in
  toward where the pass came from, so the spot he was standing in is a hole;
- **makes no tackle**: the line still counts him as on his man, so nobody is sent
  across in his place, but he does not make the tackle and cannot read a lead
  runner until the lapse ends.

The man with the ball sees it and **runs straight at the hole**, flat out, and backs
himself instead of passing. One fewer real tackler is coming, and the one who does
has to come from the next lane. The break itself still goes
through the ordinary carry, step and tackle contest. A lapse adds no bust chance of
its own.

The lapse ends when its time is up, when the carrier is tackled, passes or loses the
ball, or at any stoppage. The defender then goes back to his lane and tackles by the
normal rules.

### Who can lapse

**His marker** is the free line defender nearest the catcher across the field, among
those goal-side of him and within `lapse.markM` of him across the field. Free means
on the field, on his feet, back onside, not just beaten, not held at the ruck as a
marker, not the fullback and not on his way off. With no marker in reach nothing is
rolled: that is already a gap. A kick catch, an offload, a set play, a kick return
and a manually controlled carry roll nothing. One lapse at a time.

### Chance and size

The marker has a **shortfall** between 0 and 1:

```
shortfall = clamp((lapse.iqSafe − footyIQ) / lapse.iqSpan + lapse.tired × tiredness, 0, 1)
```

`tiredness` is the existing 0 (fresh) to 1 (spent) legs measure, so tired legs make
a defender read the game like a duller one. A man at or above `lapse.iqSafe` on
fresh legs never lapses.

- **Chance** per catch in front of him: `lapse.chance × shortfall ^ lapse.curve`.
  The curve is steep on purpose. At the defaults a footy IQ 60 man has
  one sixteenth of the chance of a footy IQ 30 man.
- **Size**: how long he is caught and how far he drifts in both scale with the same
  shortfall: `lapse.ticks × (lapse.sizeFloor + (1 − lapse.sizeFloor) × shortfall)` ticks
  from the catch, and `lapse.shadeM` metres by the same factor (never past the passer).

### Its own dice

The draw comes from a second seeded stream made from the match seed, not the match's
main stream. A match in which nobody lapses is therefore the same match, tick for
tick, as with the knob off. `lapse.on: 0` makes no draw from either stream and keeps
every existing seed and pin.

### What was tried first

Two earlier builds rolled the lapse at the play-the-ball for any man in the line.
In the first he stood still while the line came up, which made him a spare cover
defender behind the hole. In the second he came up with the line but drifted in.
Traced over 16 lapses, the ball went within 4 m of the hole three times and 10 m or
more wide of it nine times, so the lapse almost never mattered. Rolling it on the
marker of the man who has just caught the ball puts every lapse where the ball is.

A third build did that but took the lapsed man out of the tackle count at the catch,
so the next two defenders were sent across at once with 14 m to cover it. Over 200
matches a row the lapses were run at, and total line breaks and tries did not move.
He now keeps his place in the count and simply does not make the tackle.

## How it shows

| Moment | Event | Shown |
|---|---|---|
| The lapse starts (at the catch) | `lapse`, detail `start` | Lab event feed only: "{player} is ball-watching". No pop-up, no commentary. |
| The carrier gets level with him, inside the hole, while he is still caught | `lapse`, detail `caught`, tagged as a duel (carrier beat defender) | **BALL WATCHING!** and his surname over the defender; one commentary line naming him. |
| A line break or try follows in the same play | the usual `line-break` / `try` | Unchanged. The harness counts them as `lapseBreaks` / `lapseTries`. |

Commentary lines (tone: `docs/hub/tone.md`), picked like any other key:

- "{player} is ball-watching. There's a hole where he should be."
- "Nobody home at {player}'s spot. He's watching the ruck."
- "{player} hasn't marked up. You could park the team bus in that gap."
- "{player} switched off. That'll be on the video Monday."
- "They've gone straight at {player}. He never saw it coming."

## Knobs (`src/match/league/lapse.ts`, group `lapse`)

| Knob | Default | Meaning |
|---|---:|---|
| `lapse.on` | 1 | 0 turns the mechanic off: it draws nothing and changes nothing. |
| `lapse.chance` | 0.35 | Chance per catch in front of a marker at full shortfall. The main strength knob. |
| `lapse.iqSafe` | 70 | Footy IQ at or above which a fresh defender never lapses. |
| `lapse.iqSpan` | 40 | Footy IQ points below `iqSafe` for full shortfall (so 30 is full). |
| `lapse.curve` | 2 | Power on the shortfall for the chance. Higher spares average IQ more. |
| `lapse.tired` | 0.25 | Shortfall added on spent legs (a spent man reads like one 10 footy IQ lower). |
| `lapse.ticks` | 40 (2 s) | How long a full-shortfall man is caught, from the catch. |
| `lapse.sizeFloor` | 0.5 | Share of the full time and drift at the smallest shortfall. |
| `lapse.shadeM` | 4 m | How far a full-shortfall man drifts in toward the passer. |
| `lapse.channelM` | 4 m | Half-width of the hole, for "caught". |
| `lapse.markM` | 6 m | How far across the field a defender can be from the catcher and still be his marker. |

## Measurement

Runs on the `balance-log` branch, whole matches (two 2.5-minute halves), counts
for both sides together, `*` = beyond luck (over two standard errors):

- `20261210-054532-ball-watching`: 200 matches a row, `lapse.chance` swept.
- `20261210-055058-ball-watching-confirm`: 600 seeds both ways round (1200 matches a
  row) for the win rates.
- `20261210-052808-ball-watching`: the third build (see above), kept as the null result.

| Matchup | Variant | Line breaks | Tries | Points | Lapses | BALL WATCHING! | of those: line break / try | Home win (drawn) |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| even 60 v 60 | off | 5.7 | 1.8 | 9.8 | 0 | 0 | 0 / 0 | 48% (14%) |
| | 0.2 | 5.8 | 1.9 | 10.2 | 1.0 | 0.2 | 0.1 / 0.0 | 47% (10%) |
| | **0.35** | 5.8 | 1.8 | 9.6 | 1.8 | 0.4 | 0.2 / 0.0 | 46% (10%) |
| | 0.5 | 5.9 | 1.9 | 9.9 | 2.5 | 0.5 | 0.2 / 0.0 | 44% (12%) |
| average v footy IQ 30 line | off | 6.3 | 2.2 | 11.8 | 0 | 0 | 0 / 0 | 43% (11%) |
| | 0.2 | 6.7 | 2.2 | 11.6 | 6.2 | 2.4 | 0.9 / 0.2 | 48% (14%) |
| | **0.35** | 6.8* | 2.4 | 12.5 | 10.3 | 4.1 | 1.5 / 0.3 | 54% (9%) |
| | 0.5 | 6.8* | 2.5 | 13.2* | 14.9 | 5.7 | 2.0 / 0.5 | 49% (9%) |
| average v footy IQ 80 line | off | 5.2 | 1.7 | 9.4 | 0 | 0 | 0 / 0 | 37% (21%) |
| | **0.35** | 5.2 | 1.8 | 9.5 | 0.0 | 0 | 0 / 0 | 37% (21%) |
| footy IQ 30 v footy IQ 30 | off | 6.8 | 2.3 | 12.2 | 0 | 0 | 0 / 0 | 47% (14%) |
| | 0.2 | 7.9* | 2.7* | 14.5* | 14.9 | 7.2 | 2.6 / 0.6 | 44% (10%) |
| | **0.35** | 8.5* | 3.0* | 15.6* | 24.3 | 11.6 | 4.1 / 0.9 | 41% (12%) |
| | 0.5 | 8.4* | 3.0* | 15.8* | 33.5 | 15.0 | 5.3 / 1.0 | 47% (5%) |
| 70 v 50 | off | 6.0 | 2.2 | 11.8 | 0 | 0 | 0 / 0 | 59% (14%) |
| | **0.35** | 5.8 | 2.2 | 11.9 | 1.9 | 0.4 | 0.1 / 0.0 | 64% (9%) |
| Normal: player v rival | off | 3.1 | 1.9 | 10.0 | 0 | 0 | 0 / 0 | 49% (17%) |
| | **0.35** | 3.5 | 2.1* | 11.6* | 4.0 | 0.9 | 0.2 / 0.1 | 46% (17%) |
| Normal: rival v player | off | 3.4 | 1.8 | 9.8 | 0 | 0 | 0 / 0 | 37% (17%) |
| | **0.35** | 3.4 | 2.0 | 10.7 | 4.0 | 0.8 | 0.2 / 0.1 | 36% (12%) |

A flat footy IQ 30 side against a flat 60 side plays at about 42 on the day, because
the rating spread keeps a fifth of the gap between two sides (tuning §19). The
30 v 30 row is the mechanic at full strength.

Win rates over 1200 matches a row (the confirmation run):

| Matchup | off | 0.2 | 0.35 |
|---|---:|---:|---:|
| 70 v 50, the 70 side wins | 63.2% | 61.8% | 61.4% |
| even 60 v 60, home wins | 43.4% | 43.5% | 43.1% |
| Normal, the player wins | 47.3% | 45.8% | 47.7% |
| Hard, the player wins | 46.2% | 46.8% | 44.5% |
| average v footy IQ 30 line, the average side wins (400 matches, the sweep run) | 43.0% | 50.0% | 51.5% |

**Default: on, `lapse.chance` 0.35.** It is the lowest value at which a footy IQ 30
line leaks the most (0.5 adds lapses but no more tries). Two footy IQ 30 sides score
30% more tries (2.3 to 3.0) and make a quarter more line breaks. An even 60 v 60
match gets under two lapses and one BALL WATCHING! every two or three matches, with
no count moving beyond luck. A footy IQ 80 line never lapses. A 20-point rating gap
is no more lopsided and the Normal and Hard win rates stay inside luck.

What it does not do: lift scoring much in an ordinary fixture. Player v rival on
Normal gains 0.1 to 0.3 tries a match across the runs. It makes footy IQ count in defence; it
is not the lever for more points across the board.

## Sign-off

Lab: `/#lab?home=rival-larrikins&away=rival-brollys` (two low footy IQ clubs; add `&knobs=lapse.on:0` to play the same match without it). Watch for a
defender drifting in off his man as the pass arrives, the runner going straight at
the spot he left, the BALL WATCHING! pop-up over the defender as the runner goes
through, and the break that follows.
