# Still filthy

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

\{player\} is still filthy about the whistle last week and wants to say so at training, loudly, where the cameras are.

Stable ID: <code>captainFuming</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"nextMatch":"any"}</code>.
- Subject rule: star.
- Relative weight: 5; cooldown: 18 weeks.
- Default if unanswered: <b>Calm him</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Calm him

playerMorale +6.

Outcome: \{player\} had his say in the sheds and trained like he meant it.

### Let him fire up

playerMorale +4; squadMorale +3; 25% risk of suspension 2–3 weeks (event); reputation -1 (Welfare Manager halves risk).

Outcome: \{player\} is fired up and not being quiet about it.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 5; cooldown 18 weeks. Not a fixed draw probability.
- **Effect.** Calm him: playerMorale +6<br />Let him fire up: playerMorale +4; squadMorale +3; 25% risk of suspension 2–3 weeks (event); reputation -1 (Welfare Manager halves risk)
- **Trigger.** \{"nextMatch":"any"\}; subject: star
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Still filthy
- **Last verified.** 2026-11-08
