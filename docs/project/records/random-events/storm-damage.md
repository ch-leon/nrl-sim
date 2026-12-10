# Storm damage

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A storm ripped through the grounds overnight. A proper repair costs \$6,000.

Stable ID: <code>stormDamage</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"minFacilities":1}</code>.
- Subject rule: no subject required.
- Relative weight: 5; cooldown: 30 weeks.
- Default if unanswered: <b>Patch it up</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Repair (\$6k)

−\$6,000.

Outcome: The grounds are repaired after the storm.

### Patch it up

squadMorale -5; reputation -1.

Outcome: The patched-up grounds are getting the squad down.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 5; cooldown 30 weeks. Not a fixed draw probability.
- **Effect.** Repair (\$6k): −\$6,000<br />Patch it up: squadMorale -5; reputation -1
- **Trigger.** \{"minFacilities":1\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Storm damage
- **Last verified.** 2026-11-08
