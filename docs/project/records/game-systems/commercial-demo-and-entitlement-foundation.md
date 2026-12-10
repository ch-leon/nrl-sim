# Commercial demo and entitlement foundation

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Purpose and current behaviour

Purpose: support a time-limited demo and future store entitlements without changing the free build when disabled. With the commercial flag on, advance gating checks entitlement and demo scope; the local stub can stand in for purchases, and entitlement snapshots are cached. Storefront rules control which purchase/link options the paywall may show. Dependencies include the week-advance gate, browser storage, paywall UI and build environment flags. Caveats: current source says the service uses a local stub and no account, SDK or keys exist yet; storefront rules include a stated review date and require re-check before launch.

## Implementation and verification

Implemented as an off-by-default foundation with a local stub provider; production payment/store integrations remain seams rather than active providers.

Source revision: <code>90f70967dfd65ede53d51f604e2c3153d233156a</code>. Checked on 2026-11-07 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/commercial/demo.ts)

## Code map

- [src/commercial/flags.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/commercial/flags.ts)
- [src/commercial/demo.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/commercial/demo.ts)
- [src/commercial/entitlements.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/commercial/entitlements.ts)
- [src/commercial/revenuecat.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/commercial/revenuecat.ts)
- [src/commercial/storeRules.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/commercial/storeRules.ts)
- [src/ui/screens/paywall.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/screens/paywall.ts)
- [src/core/time.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/time.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Summary.** Optional commercial flag gates demo progression and exposes entitlement, storefront and purchase-provider seams.
- **Decisions.** [Anonymous cookieless analytics and presentation-only flags](../decision-log/anonymous-cookieless-analytics-and-presentation-only-flags.md), [Shared opt-in email list for SuperCOOKED](../decision-log/shared-opt-in-email-list-for-supercooked.md)
- **Status.** Experimental
- **Source.** https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/commercial/demo.ts
- **Code paths.** src/commercial/flags.ts<br />src/commercial/demo.ts<br />src/commercial/entitlements.ts<br />src/commercial/revenuecat.ts<br />src/commercial/storeRules.ts<br />src/ui/screens/paywall.ts<br />src/core/time.ts
- **Area.** Commercial
- **System.** Commercial demo and entitlement foundation
- **Last verified.** 2026-11-07
