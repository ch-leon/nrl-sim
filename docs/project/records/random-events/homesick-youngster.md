# Homesick youngster

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

\{player\} is homesick and not sleeping. Flying the family in for a week costs \$2,000.

Stable ID: <code>homesick</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{}</code>.
- Subject rule: youngster.
- Relative weight: 6; cooldown: 20 weeks.
- Default if unanswered: <b>Tough love</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Fly them in (\$2k)

−\$2,000; playerMorale +15.

Outcome: \{player\} is beaming after a week with family.

### Tough love

playerMorale -10.

Outcome: \{player\} is still homesick.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 6; cooldown 20 weeks. Not a fixed draw probability.
- **Effect.** Fly them in (\$2k): −\$2,000; playerMorale +15<br />Tough love: playerMorale -10
- **Trigger.** \{\}; subject: youngster
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Homesick youngster
- **Last verified.** 2026-11-08
