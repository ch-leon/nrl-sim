# The clip

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

The separate `nightClip` card was retired in the December 2026 deck pass. The borrowed hat and curfew outcome belong to the original karaoke choice in News. [Current club decisions](../../../specs/club-decisions.md#current-deck)

## Card

A phone video from the other night is doing the rounds: \{player\} murdering a karaoke ballad in a borrowed hat. The comments are brutal, and nobody was hurt.

Stable ID: <code>nightClip</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"flag":"nightOut"}</code>.
- Subject rule: any.
- Relative weight: 7; cooldown: 40 weeks.
- Default if unanswered: <b>Fine \$800</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Fine \$800

+\$800; playerMorale -8; reputation +1.

Outcome: \{player\} was fined \$800 over the clip.

### Laugh it off

playerMorale +5; reputation -2.

Outcome: The club laughed the clip off. The comments did not.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 7; cooldown 40 weeks. Not a fixed draw probability.
- **Effect.** Fine \$800: +\$800; playerMorale -8; reputation +1<br />Laugh it off: playerMorale +5; reputation -2
- **Trigger.** \{"flag":"nightOut"\}; subject: any
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** The clip
- **Last verified.** 2026-11-08
