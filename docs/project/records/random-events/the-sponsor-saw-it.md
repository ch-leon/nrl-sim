# The sponsor saw it

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

A sponsor has seen the footage from the trip and wants a quieter club this season.

Stable ID: <code>baliHangover</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"flag":"baliIncident","weeks":[1,8]}</code>.
- Subject rule: no subject required.
- Relative weight: 8; cooldown: 40 weeks.
- Default if unanswered: <b>Ride it out</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Smooth it (\$3,000)

−\$3,000; reputation +1.

Outcome: A \$3,000 lunch, and the sponsor is willing to see how the season starts.

### Ride it out

reputation -2; boardPatience -1.

Outcome: The club rode it out. The sponsor, and the board, noticed.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 8; cooldown 40 weeks. Not a fixed draw probability.
- **Effect.** Smooth it (\$3,000): −\$3,000; reputation +1<br />Ride it out: reputation -2; boardPatience -1
- **Trigger.** \{"flag":"baliIncident","weeks":\[1,8\]\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** The sponsor saw it
- **Last verified.** 2026-11-08
