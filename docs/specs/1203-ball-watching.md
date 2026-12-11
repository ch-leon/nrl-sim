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
himself instead of passing: no pass or dummy at the line, and no quick hands on
either. A link in an open-side shift keeps it and the shift is off for that play,
as when the line closes on it; a kicker whose own call on the last was to shift it
wide takes it himself instead. Both are the side's own choices (a coach's call puts
no open-side shift on, and his calls on the last are kicks or run it); a manually
controlled pass still goes, and a kick on the last is still kicked. One fewer real tackler is coming, and the one who does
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

Runs on the `balance-log` branch, whole matches (two 2.5-minute halves) on the 60 m
default field with chasing late on (current main), counts for both sides together.
Each row was compared with the 0.35 row; `*` on a 0.35 row = differs from off beyond
luck (over two standard errors).

- `20261210-090901-ball-watching`: 200 matches a row, `lapse.chance` swept.
- `20261210-091918-ball-watching-confirm`: 600 seeds both ways round (1200 matches a
  row) for the win rates.
- Earlier, on the 80 m field: `20261210-082211-ball-watching` and
  `20261210-083230-ball-watching-confirm` (with chasing late, before the shift links
  backed themselves), `20261210-054532-ball-watching` and
  `20261210-055058-ball-watching-confirm` (before chasing late). The same two plans,
  the same story at lower scores. `20261210-052808-ball-watching` is the third build
  (see above), kept as the null result.

| Matchup | Variant | Line breaks | Tries | Points | Lapses | BALL WATCHING! | of those: line break / try | Home win (drawn) |
|---|---|---:|---:|---:|---:|---:|---:|---:|
| even 60 v 60 | off | 6.2 | 3.0 | 16.2 | 0 | 0 | 0 / 0 | 48% (9%) |
| | 0.2 | 6.2 | 3.1 | 16.4 | 1.0 | 0.3 | 0.1 / 0.0 | 48% (4%) |
| | **0.35** | 6.3 | 3.1 | 16.4 | 1.8 | 0.4 | 0.2 / 0.0 | 48% (6%) |
| | 0.5 | 6.2 | 3.0 | 16.1 | 2.5 | 0.7 | 0.2 / 0.1 | 45% (9%) |
| average v footy IQ 30 line | off | 6.8 | 3.4 | 18.0 | 0 | 0 | 0 / 0 | 57% (5%) |
| | 0.2 | 6.8 | 3.5 | 18.3 | 6.1 | 2.5 | 0.9 / 0.3 | 53% (8%) |
| | **0.35** | 6.9 | 3.5 | 18.5 | 10.4 | 4.4 | 1.5 / 0.5 | 50% (7%) |
| | 0.5 | 7.4 | 3.7 | 19.5 | 14.5 | 6.1 | 2.2 / 0.7 | 52% (7%) |
| average v footy IQ 80 line | off | 5.9 | 2.7 | 14.3 | 0 | 0 | 0 / 0 | 42% (5%) |
| | **0.35** | 5.9 | 2.7 | 14.3 | 0.0 | 0 | 0 / 0 | 41% (6%) |
| footy IQ 30 v footy IQ 30 | off | 7.1 | 3.5 | 18.6 | 0 | 0 | 0 / 0 | 45% (7%) |
| | 0.2 | 8.0 | 4.2 | 22.6 | 14.4 | 7.4 | 2.5 / 0.8 | 45% (5%) |
| | **0.35** | 8.2* | 4.5* | 23.7* | 23.6 | 11.8 | 4.0 / 1.3 | 50% (4%) |
| | 0.5 | 8.5 | 4.7 | 25.3 | 32.1 | 15.5 | 5.1 / 1.7 | 45% (6%) |
| 70 v 50 | off | 6.0 | 2.9 | 15.8 | 0 | 0 | 0 / 0 | 65% (8%) |
| | **0.35** | 6.2 | 3.1 | 16.4 | 1.9 | 0.5 | 0.2 / 0.1 | 67% (6%) |
| Normal: player v rival | off | 3.5 | 2.6 | 14.3 | 0 | 0 | 0 / 0 | 44% (11%) |
| | **0.35** | 3.5 | 2.5 | 13.5 | 4.1 | 1.2 | 0.2 / 0.1 | 45% (11%) |
| Normal: rival v player | off | 3.5 | 2.6 | 14.1 | 0 | 0 | 0 / 0 | 47% (8%) |
| | **0.35** | 3.4 | 2.6 | 13.8 | 4.0 | 1.0 | 0.2 / 0.1 | 49% (10%) |

A flat footy IQ 30 side against a flat 60 side plays at about 42 on the day, because
the rating spread keeps a fifth of the gap between two sides (tuning §19). The
30 v 30 row is the mechanic at full strength.

Win rates over 1200 matches a row (the confirmation run):

| Matchup | off | 0.2 | 0.35 |
|---|---:|---:|---:|
| 70 v 50, the 70 side wins | 62.9% | 63.7% | 64.7% |
| even 60 v 60, home wins | 45.8% | 45.9% | 47.3% |
| Normal, the player wins | 48.3% | 49.5% | 46.7% |
| Hard, the player wins | 46.7% | 45.1% | 43.9% |
| average v footy IQ 30 line, the average side wins (400 matches, the sweep run) | 52.5% | 54.3% | 54.5% |

**Default: on, `lapse.chance` 0.35.** Two footy IQ 30 sides score 29% more tries
(3.5 to 4.5), 27% more points and make 15% more line breaks. 0.5 adds a third more
lapses for 0.2 more tries, inside luck, so 0.35 is the lowest value that gets
nearly all of it. An even 60 v 60 match gets under two lapses and one BALL WATCHING!
every two or three matches, with no count moving beyond luck. A footy IQ 80 line
never lapses. A 20-point rating gap is no more lopsided beyond luck (62.9% to
64.7% over 1200).

One thing to watch: the Hard player's win rate was 2 to 3 points lower with the
knob on in all three confirmation runs (46.7% to 43.9% here; 45.8% to 44.2% and
46.2% to 44.5% on 80 m). Each is inside luck by itself (the gap between two
1200-match shares moves about 4 points on luck), but the direction is the same each time. On Hard the
player's side sees more lapses a match than on Normal (5.7 against 4.1). The Normal
player's win rate goes both ways across the runs.

What it does not do: lift scoring in an ordinary fixture, or by itself win matches.
Player v rival on Normal does not gain tries beyond luck in any run, and the
average side's win share against a footy IQ 30 line (which plays at about 42) does
not move beyond luck. It makes footy IQ count in defence; it is not the lever for
more points across the board.

## Sign-off

Lab: `/#lab?home=rival-larrikins&away=rival-brollys` (two low footy IQ clubs; add `&knobs=lapse.on:0` to play the same match without it). Watch for a
defender drifting in off his man as the pass arrives, the runner going straight at
the spot he left, the BALL WATCHING! pop-up over the defender as the runner goes
through, and the break that follows.
