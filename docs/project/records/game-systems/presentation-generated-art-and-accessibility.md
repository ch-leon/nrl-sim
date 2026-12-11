# Presentation, generated art and accessibility

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Purpose and current behaviour

Purpose: present simulation state as a readable pixel-art club and match experience. Phaser scenes draw the grounds/pitch and generated art; the DOM overlay owns navigation, panels and controls. Match playback layers render snapshots and commentary without feeding presentation state back into simulation. Accessibility includes text-size settings, non-colour cues, orientation/layout behavior and reduced-motion handling in relevant effects. Dependencies include typed events, generated art textures, GameState and UI tokens/fonts. Caveats: presentation is intentionally not authoritative for game logic; generated assets are built at runtime, and some textures are prepared in idle slices or workers to manage performance.

## Implementation and verification

Implemented; presentation is split between Phaser canvas and persistent DOM overlay, with code-generated pixel art.

Source revision: <code>90f70967dfd65ede53d51f604e2c3153d233156a</code>. Checked on 2026-11-07 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/main.ts)

## Code map

- [src/scenes/](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/scenes/)
- [src/art/](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/art/)
- [src/world/](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/world/)
- [src/match/view/](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/match/view/)
- [src/ui/](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/)
- [src/fx/atmosphere.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/fx/atmosphere.ts)
- [src/main.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/main.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Assets.** [click](../assets/click.md), [coin](../assets/coin.md), [build](../assets/build.md), [cheer](../assets/cheer.md), [tackle](../assets/tackle.md), [try](../assets/try.md), [grounds](../assets/grounds.md), [match](../assets/match.md)
- **Summary.** Renders the club grounds and match world in Phaser, with DOM-based menus, HUD, match controls and accessible text cues.
- **Decisions.** [Launch hosting and tester delivery use Firebase](../decision-log/launch-hosting-and-tester-delivery-use-firebase.md), [Android distribution app identifier](../decision-log/android-distribution-app-identifier.md)
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/main.ts
- **Code paths.** src/scenes/<br />src/art/<br />src/world/<br />src/match/view/<br />src/ui/<br />src/fx/atmosphere.ts<br />src/main.ts
- **Area.** Presentation
- **System.** Presentation, generated art and accessibility
- **Last verified.** 2026-11-07
