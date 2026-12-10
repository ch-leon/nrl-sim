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
  The curve is steep on purpose. With the provisional numbers a footy IQ 60 man has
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

Provisional until the measurement in this ticket picks the defaults.

| Knob | Provisional | Meaning |
|---|---:|---|
| `lapse.on` | 0 | 1 turns the mechanic on. 0 draws nothing and changes nothing. |
| `lapse.chance` | 0.06 | Chance per catch in front of a marker at full shortfall. The main strength knob. |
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

Plan `balance/plans/experiments/<date>-ball-watching.json` (the plan and its report
are kept on the `balance-log` branch). Scenarios: even 60 v 60; footy IQ 30 defence
against an average side; footy IQ 80 defence; 70 v 50; player v rival (Normal), both
ways round. Variants: baseline (off) and `lapse.chance` swept with `lapse.on: 1`.
Report tries, line breaks, points, home win and draws per row, plus `lapses`,
`lapseBreaks` and `lapseTries`.

Pick the largest chance at which: even 60 v 60 stays inside the §7 bands; 70 v 50
is not starred as more lopsided; the footy IQ 30 line's line breaks and tries
conceded are starred up; and the footy IQ 80 row does not move.

## Sign-off

Lab: `/#lab?knobs=lapse.on:1` with a low footy IQ side defending. Watch for a
defender drifting in off his man as the pass arrives, the runner going straight at
the spot he left, the BALL WATCHING! pop-up over the defender as the runner goes
through, and the break that follows.
