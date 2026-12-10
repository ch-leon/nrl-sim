# Block shift

[Project library](../../README.md) · [Tactics & Coach Calls](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Set play

A sweep: two decoys run block lines, the fullback comes into the line behind them and finds the winger.

This record is a <b>set play</b>, catalogued under Coach call because it is callable from the COACH tray. It is distinct from the ordinary 18 coach calls.

- ID: <code>block-shift</code>.
- Attack style: expansive; family: width.
- Purchase price: \$14,000. Hiring the corresponding attack coach opens the family for purchase; bought plays remain owned after the coach leaves.
- Launch types: ptb (ptb = play-the-ball).
- Launch conditions: <code>{"zones":["attackingHalf","redZone"],"tackles":[2,3],"side":"overlap"}</code>.
- Roles / minimum IQ requirements: caller (5): 65; link (0): 58; receiver (wing): 50; decoy (3): 48; decoy (8): 48. Numeric role references are match-sheet indices, not player names.

## Match use

Buy in Office → Playbook; take up to three owned plays via Lineup. While attacking, call an eligible play from the COACH tray; it waits for an eligible launch. Weak IQ, disrupted timing and defence can spoil execution. Rival playbooks are not populated in this revision. A catalogue launch type does not establish that every corresponding real-world restart (for example scrums) is implemented.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/plays.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08; no runtime playtest.

[Ownership and selection](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/playbook.ts) · [Live calling](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/live/setPlays.ts).

## Record properties

- **Systems.** [Set plays and the club playbook](../game-systems/set-plays-and-the-club-playbook.md)
- **Kind.** Coach call
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/plays.ts
- **Effect.** A sweep: two decoys run block lines, the fullback comes into the line behind them and finds the winger.
- **When available.** Owned and selected in Lineup (maximum three); width family; launch ptb; \{"zones":\["attackingHalf","redZone"\],"tackles":\[2,3\],"side":"overlap"\}
- **Last verified.** 2026-11-08
