# Specs & Decisions

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Documentation map

Read [Product](product.md) for intent and [Game Design Bible](game-design-bible.md) for the system catalogue. Git keeps detailed contracts and versioned specs.

| Need | Repository source |
| --- | --- |
| Current features and recent additions | [features.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/hub/features.md) |
| Work direction, with dated status caveats | [roadmap.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/hub/roadmap.md) |
| Architecture and processing order | [ARCHITECTURE.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/ARCHITECTURE.md) — ownership, offline integrations, synchronous saves and match recovery |
| Save validation and recovery | [save-validation.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/specs/save-validation.md) — compatibility, permitted repairs and preservation |
| Match rules and player skills | [BAK-208 rules](https://github.com/ch-leon/nrl-sim/blob/main/docs/specs/BAK-208-match-rules-and-skills.md) |
| Tuning names and rationale | [BAK-208 tuning](https://github.com/ch-leon/nrl-sim/blob/main/docs/specs/BAK-208-tuning.md) |
| Balance evidence and acceptance | [balance guide](https://github.com/ch-leon/nrl-sim/blob/main/balance/README.md) |
| Delivery and review process | [AGENTS.md](https://github.com/ch-leon/nrl-sim/blob/main/AGENTS.md) and [CLAUDE.md](https://github.com/ch-leon/nrl-sim/blob/main/CLAUDE.md) |
| Commercial decisions and open questions | [marketing.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/hub/marketing.md) |

Checked 2026-11-07. Links in this map follow main; system records pin the revision actually reviewed. Rechecked at <code>9985b290181bbff2080305638963a3b1dfda72a3</code> on 2026-11-11: save format is <b>24</b> for new careers. The [Player progression: stars, potential and XP](../product-documents/player-progression-stars-potential-and-xp.md) spec is partly implemented; see that page for shipped vs remaining work. AU league size does not cover the UK pack. Verify status against code and merged changes before implementation.

## Architecture review outcome

Reconciled 2026-11-11: [NRL Sim — Development architecture review (Codex proposal)](../product-documents/development-architecture-review.md) records the five merged core follow-ups, with issue-to-PR links. [#527](https://github.com/ch-leon/nrl-sim/issues/527) (overlay decomposition) and [#528](https://github.com/ch-leon/nrl-sim/issues/528) (Preact evaluation) remain deferred; Preact remains an option. The original proposal and Claude assessment are preserved as historical discussion. Current development contracts are in [ARCHITECTURE.md](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/ARCHITECTURE.md) and [save-validation.md](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/specs/save-validation.md), read at 9985b29. The batch kept format 23; later progression introduced the current format-24, new-careers-only policy.

## Keeping knowledge current

For a design change, record the problem, chosen behaviour, alternatives and why. Link source/PR and affected systems. Explicitly mark proposals and superseded decisions. Keep current summaries short and link detailed mechanics rather than duplicating changing constants.

## Specs & docs

Shared Product Documents, filtered to NRL Sim. New docs need <b>Project</b> set to NRL Sim to show here.

[NRL Sim Specs](../product-documents/README.md)

## Decision log

[Decision Log](../decision-log/README.md)

## Career progression and competitions

[Career progression, competitions and rewards](../product-documents/career-progression-competitions-and-rewards.md) — product specification v0.1, <b>In review</b>, filed in the shared Product Documents database with Project set to NRL Sim on 2026-11-11. Covers the league climb, persistent players, Open Cup, Sponsor Shield, Rising Stars and later Champions Series, with an open expansion catalogue. [Tracker #323](https://github.com/ch-leon/nrl-sim/issues/323) links 14 scoped delivery issues; [#569](https://github.com/ch-leon/nrl-sim/issues/569) is the starting task. The spec reconciles the existing annual-cap finance and player-progression directions. No gameplay implementation is claimed.
