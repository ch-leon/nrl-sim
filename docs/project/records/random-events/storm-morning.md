# Storm morning

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A storm is sitting on the ground. The gates can still open. The car park is a creek.

Stable ID: <code>matchDayStorm</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"nextMatch":"any"}</code>.
- Subject rule: no subject required.
- Relative weight: 5; cooldown: 20 weeks.
- Default if unanswered: <b>Play on</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Play on

squadMorale -3; reputation +1.

Outcome: Kickoff is on. The diehards are already in the creek.

### Refund (\$4,000)

close gates: no crowd or ticket income for the fixture; −\$4,000; squadMorale +2; reputation +1.

Outcome: Members were refunded \$4,000 and the storm blew through empty stands.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 5; cooldown 20 weeks. Not a fixed draw probability.
- **Effect.** Play on: squadMorale -3; reputation +1<br />Refund (\$4,000): close gates: no crowd or ticket income for the fixture; −\$4,000; squadMorale +2; reputation +1
- **Trigger.** \{"nextMatch":"any"\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Storm morning
- **Last verified.** 2026-11-08
