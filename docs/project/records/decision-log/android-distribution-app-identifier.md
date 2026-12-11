# Android distribution app identifier

[Project library](../../README.md) · [Decision Log](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Recorded decision

Use [au.com](http://au.com).supercooked.bigrugbycoach instead of placeholder au.supercooked.nrlsim.test.

## Update, 1 December 2026 (#940)

Leon set the Android id to `au.straightcooked.bigrugbycoach` for the Play Console closed test. It is wired into the Android build, and `android-aab.yml` builds the signed bundle. The iPhone id is separate.

## Consequences and open work

The source marks build wiring as remaining work; app ID changes require reinstall. This does not settle the public game name.

Imported from the project's documented decisions, not newly approved in this chat. The Date property is the source's decision date. Implementation has not been independently verified. [Marketing decisions](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/marketing.md) at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>, reviewed 2026-11-08. [Launch tracker #456](https://github.com/ch-leon/nrl-sim/issues/456).

## Record properties

- **Systems.** [Presentation, generated art and accessibility](../game-systems/presentation-generated-art-and-accessibility.md)
- **Status.** Active
- **Source.** https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/marketing.md
- **Context.** The source marks build wiring as remaining work; app ID changes require reinstall. This does not settle the public game name.
- **Decision.** Android distribution app identifier
- **Date.** 2026-11-04
