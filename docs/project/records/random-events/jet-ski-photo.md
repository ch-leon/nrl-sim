# Jet-ski photo

[Project library](../../README.md) · [Random Events](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Card

\{player\} posted a jet-ski photo from a day off, club cap on backwards. The comments have found it.

Stable ID: <code>jetSki</code>. The imported display text uses the default AU pack; the UK pack changes the season-end trip to the coast.

## Eligibility and draw

- Conditions: <code>{}</code>.
- Subject rule: any.
- Relative weight: 4; cooldown: 22 weeks.
- Default if unanswered: <b>Have a word</b>.

The weekly system draws at most one card from eligible cards using a separate seeded deck stream. Weight is relative among eligible cards; it is not the percent chance of seeing this card. Rollover offers use the season hook instead.

## Choices

### Have a word

playerMorale -4; reputation +1.

Outcome: A quiet word, and the photo came down.

### Leave it

playerMorale +4; 25% risk of suspension 2–3 weeks (event); reputation -2; boardPatience -1 (Welfare Manager halves risk).

Outcome: The photo stays up. The boys love it.

## Source

[Executable source](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. Reviewed 2026-11-08. Source review only.

[Resolution and risk rules](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/events.ts).

## Record properties

- **Odds.** Relative weight 4; cooldown 22 weeks. Not a fixed draw probability.
- **Effect.** Have a word: playerMorale -4; reputation +1<br />Leave it: playerMorale +4; 25% risk of suspension 2–3 weeks (event); reputation -2; boardPatience -1 (Welfare Manager halves risk)
- **Trigger.** \{\}; subject: any
- **Systems.** [Events and temporary club modifiers](../game-systems/events-and-temporary-club-modifiers.md)
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/data/events.ts
- **Event.** Jet-ski photo
- **Last verified.** 2026-11-08
