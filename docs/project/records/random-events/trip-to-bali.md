# Trip to Bali

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

The season is done and the squad wants the end-of-season trip to Bali. The group chat is already full of jet skis.

Stable ID: <code>baliTrip</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{"offer":"rollover"}</code>.
- Subject rule: no subject required.
- Relative weight: 1; cooldown: 27 weeks.
- Default if unanswered: <b>Ban the trip</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Let them go

squadMorale +6; 25% risk of suspension 2–3 weeks (trip); −\$2,500; reputation -2; boardPatience -1; set follow-up flag baliIncident (Welfare Manager halves risk).

Outcome: The squad is off to Bali.

### Ban the trip

squadMorale -8.

Outcome: The trip is off. The senior players are filthy.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 1; cooldown 27 weeks. Not a fixed draw probability.
- **Effect.** Let them go: squadMorale +6; 25% risk of suspension 2–3 weeks (trip); −\$2,500; reputation -2; boardPatience -1; set follow-up flag baliIncident (Welfare Manager halves risk)<br />Ban the trip: squadMorale -8
- **Trigger.** \{"offer":"rollover"\}; subject: none
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Trip to Bali
- **Last verified.** 2026-11-08
