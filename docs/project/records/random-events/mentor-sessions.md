# Mentor sessions

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

\{player\} offers to run extra sessions for the young players. The club would cover \$3,000 in costs.

Stable ID: <code>veteranMentor</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"minMoney":3000}</code>.
- Subject rule: veteran.
- Relative weight: 5; cooldown: 24 weeks.
- Default if unanswered: <b>Not now</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Back it (\$3k)

−\$3,000; squadMorale +3; playerMorale +5.

Outcome: \{player\}'s sessions have lifted the whole squad.

### Not now

playerMorale -5.

Outcome: \{player\} is disappointed the club said no.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 5; cooldown 24 weeks. Not a fixed draw probability.
- **Effect.** Back it (\$3k): −\$3,000; squadMorale +3; playerMorale +5<br />Not now: playerMorale -5
- **Trigger.** \{"minMoney":3000\}; subject: veteran
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Mentor sessions
- **Last verified.** 2026-11-08
