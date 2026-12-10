# Pay rise demand

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

\{player\} wants a 15% pay rise and is threatening to sulk if the club says no.

Stable ID: <code>starPayRise</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{}</code>.
- Subject rule: star.
- Relative weight: 8; cooldown: 30 weeks.
- Default if unanswered: <b>Say no</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Pay up (+15%)

player wage +15%; playerMorale +15.

Outcome: \{player\} gets the pay rise and is all smiles.

### Say no

playerMorale -20.

Outcome: \{player\} is sulking after the club refused a pay rise.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 8; cooldown 30 weeks. Not a fixed draw probability.
- **Effect.** Pay up (+15%): player wage +15%; playerMorale +15<br />Say no: playerMorale -20
- **Trigger.** \{\}; subject: star
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Pay rise demand
- **Last verified.** 2026-11-08
