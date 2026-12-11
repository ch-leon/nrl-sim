# Upside-down crest

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

\{player\} got the club crest tattooed on a shoulder. It is upside down. The group chat will never recover.

Stable ID: <code>dodgyTattoo</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{}</code>.
- Subject rule: any.
- Relative weight: 4; cooldown: 24 weeks.
- Default if unanswered: <b>Leave it</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Leave it

playerMorale -3; squadMorale +4.

Outcome: The tattoo stays. The squad has not stopped laughing.

### Fix it (\$1,200)

−\$1,200; playerMorale +8.

Outcome: The crest was fixed for \$1,200. \{player\} can look in a mirror again.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 4; cooldown 24 weeks. Not a fixed draw probability.
- **Effect.** Leave it: playerMorale -3; squadMorale +4<br />Fix it (\$1,200): −\$1,200; playerMorale +8
- **Trigger.** \{\}; subject: any
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Upside-down crest
- **Last verified.** 2026-11-08
