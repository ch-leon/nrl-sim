# Anonymous cookieless analytics and presentation-only flags

[Project library](../../README.md) · [Decision Log](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Recorded decision

Use PostHog EU, loaded after the title screen, with anonymous cookieless analytics. Keep replay/surveys off under the documented choice. Use own styled pop-ups with Firebase Remote Config targeting.

## Consequences and open work

Remote flags must never change match results, RNG, simulation knobs, saves or entitlements. Implementation and privacy verification remain separate.

Imported from the project's documented decisions, not newly approved in this chat. The Date property is the source's decision date. Implementation has not been independently verified. [Marketing decisions](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/marketing.md) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>, reviewed 2026-11-08. [Launch tracker #456](https://github.com/ch-leon/nrl-sim/issues/456).

## Record properties

- **Systems.** [Commercial demo and entitlement foundation](../game-systems/commercial-demo-and-entitlement-foundation.md)
- **Status.** Active
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/marketing.md
- **Context.** Remote flags must never change match results, RNG, simulation knobs, saves or entitlements. Implementation and privacy verification remain separate.
- **Decision.** Anonymous cookieless analytics and presentation-only flags
- **Date.** 2026-11-02
