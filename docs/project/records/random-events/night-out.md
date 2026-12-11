# Night out

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

\{player\} wants a night out before the game. The group chat is already picking a karaoke bar.

Stable ID: <code>nightOut</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"nextMatch":"any"}</code>.
- Subject rule: star.
- Relative weight: 5; cooldown: 18 weeks.
- Default if unanswered: <b>Keep him in</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Keep him in

playerMorale -8.

Outcome: \{player\} stays in. He is filthy about it.

### Let him go

playerMorale +10; set follow-up flag nightOut; 25% risk of suspension 2–3 weeks (event); reputation -2 (Welfare Manager halves risk).

Outcome: \{player\} is out for the night.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 5; cooldown 18 weeks. Not a fixed draw probability.
- **Effect.** Keep him in: playerMorale -8<br />Let him go: playerMorale +10; set follow-up flag nightOut; 25% risk of suspension 2–3 weeks (event); reputation -2 (Welfare Manager halves risk)
- **Trigger.** \{"nextMatch":"any"\}; subject: star
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Night out
- **Last verified.** 2026-11-08
