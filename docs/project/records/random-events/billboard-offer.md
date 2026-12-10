# Billboard offer

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A local car yard offers \$5,000 to put a billboard on the hill at the \{club\} ground.

Stable ID: <code>billboardSponsor</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{}</code>.
- Subject rule: no subject required.
- Relative weight: 10; cooldown: 20 weeks.
- Default if unanswered: <b>Take the cash</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Take the cash

+\$5,000.

Outcome: The car yard billboard goes up on the hill.

### Keep it clean

reputation +1.

Outcome: The fans like the clear view of the hill.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 10; cooldown 20 weeks. Not a fixed draw probability.
- **Effect.** Take the cash: +\$5,000<br />Keep it clean: reputation +1
- **Trigger.** \{\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Billboard offer
- **Last verified.** 2026-11-08
