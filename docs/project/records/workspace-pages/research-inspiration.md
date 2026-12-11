# Research & Inspiration

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

Reference area; expand when a design question needs research.

## Kairosoft references

The documented reference is Kairosoft-style club management. Basketball Club Story is the live-match quality bar: moving players, clear ball ownership, possessions resolving on screen and special moves that stand out. [Source design](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/docs/specs/BAK-207-live-match-sim.md).

## Rugby league rules

Use [current match rules](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/docs/specs/BAK-208-match-rules-and-skills.md) and executable [league configuration](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/league/) for how this game implements Nines. Do not assume every real-world rule is simulated, or use historical spec phases as current behaviour.

## Competitor games

Competitor and player-review study filed: [Player feedback & competitor reviews (8 Nov 2026)](player-feedback-competitor-reviews-8-nov-2026.md) (4,130 unique reviews; Competitors table; corpus.csv). When comparing a game, capture the specific mechanic, what works, what fails and the decision it informs; distinguish observed behaviour from an idea to borrow.

## Research note format

Question → sources and observation date → findings → applicability to NRL Sim → proposed change or no change → remaining uncertainty.

Source review: 2026-11-07.

## Implemented rules versus outside references

Reviewed 2026-11-08 at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. The executable pack specifies nine on field, five tackles per set and two seven-minute halves. Tries score 4, bonus-zone tries 5, conversions 2 and field goals 1. Finals can use four minutes of golden point. These are this game's configured Nines rules, not a claim of complete real-world competition compliance. UK uses AU match rules while changing league shape and vocabulary. [AU rules and league](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/content/au.ts) · [UK pack](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/content/uk.ts). Older README text describing nine-minute halves is stale.

## Questions worth researching next

| Question | Existing project evidence | Research needed before a decision |
| --- | --- | --- |
| Can a new player read the match and influence it? | Live movement, coach calls, set-play tray and result tags. | First-match observation at phone size and ×1/×2. |
| Does club planning feel meaningful? | Training/facilities, recruitment, fit, finance and board goals. | Player account of how preparation changed a match; observe where explanations fail. |
| Which audience should guide depth? | Management-game and rugby-league audiences are both named. | Feedback from both groups; prioritisation remains a product choice. |
| What should the final name and paid offer be? | Free demo / one-off unlock direction; name and prices open. | Naming/store review and competitor offer research; no market conclusion is recorded yet. |

Basketball Club Story remains an attributed quality reference. Competitor review study: see Player feedback & competitor reviews (8 Nov 2026).

[Player feedback & competitor reviews (8 Nov 2026)](player-feedback-competitor-reviews-8-nov-2026.md)
