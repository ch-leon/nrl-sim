# Art & Audio

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Style guide — reference baseline

The current presentation combines generated pixel art in Phaser with DOM menus and overlays. The UI direction is Broadcast Quiet; text size and non-colour cues support readability. See [UI spec](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/docs/specs/ui-broadcast-quiet.md), [art source](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/art/) and [Presentation, generated art and accessibility](../game-systems/presentation-generated-art-and-accessibility.md).

### Visual language

- Hard-edged pixel art is authored with sprite grids or procedural drawing into PixelBuffer, then uploaded as textures; avoid smoothing that changes its pixel character. [Pixel engine](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/art/pixel.ts).
- Grounds share a bright palette: outline <code>#2a1d2b</code>, grass mid <code>#5cad3b</code>, club gold <code>#f4c430</code>, club navy <code>#24346b</code>. [Grounds palette](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/art/grounds/palette.ts).
- UI uses navy <code>#0e1630</code>, panel <code>#141d3a</code>, yellow primary <code>#f4d03f</code>, white text and muted <code>#9aa6c7</code>. These UI tokens are separate from the world-art palette. [UI tokens](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/ui/tokens.ts).
- Barlow Condensed handles labels/headings; IBM Plex Sans handles body text; IBM Plex Mono handles numbers. Fonts are self-hosted for offline use. [Fonts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/ui/fonts.ts).
- Broadcast Quiet calls for one yellow primary action, visible context behind sheets, disabled actions with reasons and tap targets at least 44px. Its original landscape mock dimensions are a reference, while current menus support upright phones.

### Audio

Six runtime-synthesised SFX: click, coin, build, cheer, tackle and try. Two chiptune music tracks: grounds and match. Oscillators and noise buffers generate sound; no binary audio assets are required. Audio waits for the first pointer/key gesture because of browser autoplay policy. Settings expose mute and volume. [Audio implementation](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/fx/audio.ts).

### Asset production and review

Record the generator path, exact texture key/dimensions and consuming scene before changing an asset. Check kits remain distinguishable, portraits and effects read at phone size, and information survives without colour. Keep external provenance/licensing when introducing external material. The audio catalogue below records real sound/track identifiers; visual texture-by-texture cataloguing remains available when needed.

Expanded source review: 2026-11-08 at <code>e8e626d1786bcd2fe0c89b289533d64a5793af80</code>. No visual or listening sign-off was performed.

Source review: 2026-11-07. Code-level art generation and contracts remain in Git.

## Assets

[Assets](../assets/README.md)
