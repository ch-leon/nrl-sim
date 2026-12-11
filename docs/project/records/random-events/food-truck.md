# Food truck

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A food truck wants to park at home games and will pay \$250 a week for 8 weeks.

Stable ID: <code>foodTruck</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"nextMatch":"home"}</code>.
- Subject rule: no subject required.
- Relative weight: 6; cooldown: 30 weeks.
- Default if unanswered: <b>Let it park</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Let it park

Food truck rent: +\$250, weekly for 8 weeks.

Outcome: The food truck pays \$250 a week for 8 weeks.

### Club canteen only

squadMorale +1.

Outcome: The canteen staff are pleased to keep the trade.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 6; cooldown 30 weeks. Not a fixed draw probability.
- **Effect.** Let it park: Food truck rent: +\$250, weekly for 8 weeks<br />Club canteen only: squadMorale +1
- **Trigger.** \{"nextMatch":"home"\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Food truck
- **Last verified.** 2026-11-08
