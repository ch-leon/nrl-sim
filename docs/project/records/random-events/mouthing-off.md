# Mouthing off

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

The coach across town told breakfast radio your side is soft, and that your captain could not organise a sausage sizzle.

Stable ID: <code>pressSpray</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{}</code>.
- Subject rule: no subject required.
- Relative weight: 4; cooldown: 16 weeks.
- Default if unanswered: <b>Rise above</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Rise above

reputation +2.

Outcome: The club said nothing. The quote died by Thursday.

### Bite back

squadMorale +5; reputation -1; 20% risk of boardPatience -1; reputation -1 (Welfare Manager halves risk).

Outcome: The club bit back on radio.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 4; cooldown 16 weeks. Not a fixed draw probability.
- **Effect.** Rise above: reputation +2<br />Bite back: squadMorale +5; reputation -1; 20% risk of boardPatience -1; reputation -1 (Welfare Manager halves risk)
- **Trigger.** \{\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Mouthing off
- **Last verified.** 2026-11-08
