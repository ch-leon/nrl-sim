# Win bonus sponsor

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A pizza chain will pay \$2,000 for every win in the next 4 weeks if its logo goes on the shorts.

Stable ID: <code>shortsSponsor</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"weeks":[1,20]}</code>.
- Subject rule: no subject required.
- Relative weight: 7; cooldown: 20 weeks.
- Default if unanswered: <b>No thanks</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Deal

Pizza win bonus: +\$2,000, win for 4 weeks.

Outcome: The pizza chain logo is on the shorts: \$2,000 a win for 4 weeks.

### No thanks

no effect.

Outcome: The shorts stay sponsor-free.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 7; cooldown 20 weeks. Not a fixed draw probability.
- **Effect.** Deal: Pizza win bonus: +\$2,000, win for 4 weeks<br />No thanks: no effect
- **Trigger.** \{"weeks":\[1,20\]\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Win bonus sponsor
- **Last verified.** 2026-11-08
