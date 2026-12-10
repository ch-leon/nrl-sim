# Business & Launch

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

> Reference area. Preserve existing decisions here; launch operations do not need to run yet.

## Documented direction

Source: [marketing decisions](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/marketing.md), checked 2026-11-07. These are recorded plans; implementation and vendor/legal details need their own current verification.

- Premium game with free demo and one-off unlock. Prices, demo length, cross-buy and existing-player treatment remain open.
- League-neutral final name remains open. Fictional identities and the non-affiliation disclaimer are already documented.
- Launch direction: Firebase Hosting and FCM; PostHog EU for anonymous cookieless analytics and presentation flags; own styled pop-ups targeted by Firebase Remote Config; EmailOctopus opt-in list; Firebase App Distribution for testers.
- Remote presentation flags must not change RNG, match results, sim knobs, saves or entitlements.
- Payment/login providers are seams or stubs behind a disabled commercial switch.
- Anonymous PostHog analytics (EU, no cookies, after the title screen) and JavaScript error tracking are merged. The Pages build still has no public project token, so it sends nothing until that is configured. Session replay and surveys remain off. Implementation is not the same as verified live delivery.
- Setup checklist: [launch tracker #456](https://github.com/ch-leon/nrl-sim/issues/456). Final name, domain, pricing and readiness need owner decisions.

The sections below expand the recorded direction from the source; outstanding commercial choices remain open. Rechecked against the repository at 9985b29 on 2026-11-11.

## Monetisation

Premium with a free demo and one-off unlock. Implemented entitlement tiers are demo, standard (purchased platform) and all platforms. Price is unset; the paywall shows a placeholder until a store supplies it. Demo through season 1 round 3 and existing-career full access are code placeholders awaiting Leon's decision. Standard cross-buy is off. RevenueCat is planned behind a local stub; web checkout provider remains open. The commercial gate is disabled in the normal Pages build. [Flags](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/commercial/flags.ts) · [Commercial specs](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/specs/commercial-entitlements.md).

## Store listings

Store copy and screenshots are still open. Source-based draft pitch: “Build your rugby league club, recruit and train your squad, and watch live Nines matches play out.” This is draft copy, not an approved listing. Prepare phone screenshots of grounds, lineup and live match after choosing the final name; avoid presenting Labs or disabled commercial paths as standard features. Use the exact brand disclaimer below. A support URL is not configured in brand.ts.

## Platforms

| Platform | Current evidence | Remaining work |
| --- | --- | --- |
| Browser / installed PWA | Current play link is GitHub Pages; iPhone Home Screen use is documented. | Move to own-domain Firebase Hosting before launch (#448). |
| Android | Capacitor test APK workflow exists. | App Distribution migration and final app ID wiring (#454); store launch remains separate. |
| iOS native | App roadmap exists (#335 / #89). | Native-store delivery is not established by PWA support. |
| Steam / desktop storefronts | No release evidence found in the reviewed project sources. | Treat as unconfirmed scope. |

The decided Android app ID is <code>au.com.supercooked.bigrugbycoach</code>, according to [marketing.md](http://marketing.md); changing an installed app ID requires testers to reinstall. Do not infer the final public game name from this ID.

## Legal

The game uses fictional clubs and players. Required brand disclaimer: “Not affiliated with or endorsed by the NRL, its clubs or players.” A league-neutral final name is unresolved. Naming/trademark risk is tracked in #335; this documentation is not legal clearance.

Privacy work (#455) covers analytics, push, email and overseas EU/US storage, plus the recorded children's privacy-code review. Opt-in email boxes start unticked; use double opt-in, sender identity and working unsubscribe. The source requires unsubscribe within five working days. No email address belongs in saves or analytics. Official legal/pricing claims in the source are dated research and have not been independently revalidated here.

## Marketing

Recorded launch stack: Firebase Hosting/FCM, PostHog EU anonymous cookieless analytics, own styled pop-ups targeted by Firebase Remote Config, EmailOctopus and Firebase App Distribution. Remote presentation flags must never change RNG, results, sim knobs, saves or entitlements. Session replay and PostHog surveys remain off under the documented cookieless choice.

SuperCOOKED games share one Firebase project and one EmailOctopus list tagged by game. X is for announcements/cross-promotion; agents draft and Leon publishes. The custom domain, account setup, pricing and privacy outcome remain open in [launch tracker #456](https://github.com/ch-leon/nrl-sim/issues/456). Implementation status is separate from these decisions; no launch service was tested in this pass.

## Competitors

Kairosoft-style management is the documented genre reference; Basketball Club Story is the live-match quality reference. No competitor pricing, market-size study or storefront audit is present in the reviewed sources. Use [Research & Inspiration](research-inspiration.md) for evidence before choosing positioning.
