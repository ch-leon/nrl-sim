# TV feature

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A TV crew wants to follow the squad this week. A win on camera would do wonders; a loss will be replayed all week.

Stable ID: <code>tvFeature</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"nextMatch":"any","weeks":[1,24]}</code>.
- Subject rule: no subject required.
- Relative weight: 8; cooldown: 12 weeks.
- Default if unanswered: <b>Closed doors</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Let them in

TV feature: win next week: reputation +4, win for 1 weeks; TV feature: lose next week: reputation -1, loss for 1 weeks.

Outcome: The TV crew is filming the squad this week.

### Closed doors

no effect.

Outcome: The club turned the TV crew away.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 8; cooldown 12 weeks. Not a fixed draw probability.
- **Effect.** Let them in: TV feature: win next week: reputation +4, win for 1 weeks; TV feature: lose next week: reputation -1, loss for 1 weeks<br />Closed doors: no effect
- **Trigger.** \{"nextMatch":"any","weeks":\[1,24\]\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** TV feature
- **Last verified.** 2026-11-08
