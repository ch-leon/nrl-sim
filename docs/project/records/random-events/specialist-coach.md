# Specialist coach

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A famous conditioning coach is in town and offers \{player\} a week of one-on-one work for \$8,000.

Stable ID: <code>specialistCoach</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"minMoney":8000}</code>.
- Subject rule: youngster.
- Relative weight: 4; cooldown: 40 weeks.
- Default if unanswered: <b>Too dear</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Hire (\$8k)

−\$8,000; gain/raise Workhorse.

Outcome: \{player\} came back from the week a workhorse.

### Too dear

no effect.

Outcome: The club passed on the specialist coach.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 4; cooldown 40 weeks. Not a fixed draw probability.
- **Effect.** Hire (\$8k): −\$8,000; gain/raise Workhorse<br />Too dear: no effect
- **Trigger.** \{"minMoney":8000\}; subject: youngster
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Specialist coach
- **Last verified.** 2026-11-08
