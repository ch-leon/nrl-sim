# Charity gala

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A children's hospital asks for \{player\} to speak at its charity gala.

Stable ID: <code>charityGala</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{}</code>.
- Subject rule: any.
- Relative weight: 6; cooldown: 20 weeks.
- Default if unanswered: <b>Training first</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Send them

playerMorale +5; reputation +2.

Outcome: \{player\} was a star at the charity gala.

### Training first

no effect.

Outcome: \{player\} stayed home to train.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 6; cooldown 20 weeks. Not a fixed draw probability.
- **Effect.** Send them: playerMorale +5; reputation +2<br />Training first: no effect
- **Trigger.** \{\}; subject: any
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Charity gala
- **Last verified.** 2026-11-08
