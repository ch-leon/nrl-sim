# Radio gaffe

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

\{player\} said something daft about the referees on breakfast radio.

Stable ID: <code>radioGaffe</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{}</code>.
- Subject rule: any.
- Relative weight: 6; cooldown: 20 weeks.
- Default if unanswered: <b>Fine them \$600</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Fine them \$600

+\$600; playerMorale -10; reputation +1.

Outcome: \{player\} was fined \$600 for the radio gaffe.

### Back them

playerMorale +8; reputation -3.

Outcome: The club stood by \{player\}; the papers were less kind.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 6; cooldown 20 weeks. Not a fixed draw probability.
- **Effect.** Fine them \$600: +\$600; playerMorale -10; reputation +1<br />Back them: playerMorale +8; reputation -3
- **Trigger.** \{\}; subject: any
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Radio gaffe
- **Last verified.** 2026-11-08
