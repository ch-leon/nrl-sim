# Events and temporary club modifiers

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

The current spec records the December 2026 changes to event choices, cash settlement, fixture deadlines and saved follow-ups. [Club decisions](../../../specs/club-decisions.md)

## Purpose and current behaviour

Purpose: add management decisions and incidents to the weekly career loop. The system filters cards by eligibility and cooldown, draws from a seeded event RNG stream, resolves selected or expired choices, applies typed effects and tracks modifiers with start/end weeks. Welfare staff can alter selected risks and card weights. Dependencies include event-card definitions, players/rivals, staff, club finance/reputation, the tick and season lifecycle, and UI decision surfaces. Caveats: event card text/effects are data-driven and pack-specific text can differ; unanswered events may resolve automatically after their configured deadline.

## Implementation and verification

Implemented; events are stateful, with pending choices, expiry/default handling and temporary modifiers.

Source revision: <code>90f70967dfd65ede53d51f604e2c3153d233156a</code>. Checked on 2026-11-07 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/events.ts)

## Code map

- [src/data/events.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/data/events.ts)
- [src/systems/events.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/events.ts)
- [src/core/state.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/state.ts)
- [src/ui/inbox.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/inbox.ts)
- [src/ui/decisions.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/decisions.ts)
- [src/ui/weekSummary.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/weekSummary.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Random events.** [Billboard offer](../random-events/billboard-offer.md), [Pay rise demand](../random-events/pay-rise-demand.md), [TV feature](../random-events/tv-feature.md), [Fan day](../random-events/fan-day.md), [Charity gala](../random-events/charity-gala.md), [Homesick youngster](../random-events/homesick-youngster.md), [Mentor sessions](../random-events/mentor-sessions.md), [Coastal camp](../random-events/coastal-camp.md), [Radio gaffe](../random-events/radio-gaffe.md), [Merchandise deal](../random-events/merchandise-deal.md), [Storm damage](../random-events/storm-damage.md), [Junior clinics](../random-events/junior-clinics.md), [Specialist coach](../random-events/specialist-coach.md), [Win bonus sponsor](../random-events/win-bonus-sponsor.md), [Unsettled player](../random-events/unsettled-player.md), [Food truck](../random-events/food-truck.md), [Unsettled at a rival](../random-events/unsettled-at-a-rival.md), [Night out](../random-events/night-out.md), [The clip](../random-events/the-clip.md), [Mouthing off](../random-events/mouthing-off.md), [Sponsor jitters](../random-events/sponsor-jitters.md), [Storm morning](../random-events/storm-morning.md), [Still filthy](../random-events/still-filthy.md), [Jet-ski photo](../random-events/jet-ski-photo.md), [Missed curfew](../random-events/missed-curfew.md), [Upside-down crest](../random-events/upside-down-crest.md), [Trip to Bali](../random-events/trip-to-bali.md), [The sponsor saw it](../random-events/the-sponsor-saw-it.md)
- **Summary.** Seeded event-card deck presents choices and consequences that can affect players, finances, reputation and club state.
- **Decisions.** [Supporters become the visible face of reputation](../decision-log/supporters-become-the-visible-face-of-reputation.md), [Club loop build order: drills, then supporters, then missions and sponsors, then gear](../decision-log/club-loop-build-order-drills-then-supporters-then-missions-and-sponsors-then-gear.md)
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/events.ts
- **Code paths.** src/data/events.ts<br />src/systems/events.ts<br />src/core/state.ts<br />src/ui/inbox.ts<br />src/ui/decisions.ts<br />src/ui/weekSummary.ts
- **Area.** Club
- **System.** Events and temporary club modifiers
- **Last verified.** 2026-11-07
