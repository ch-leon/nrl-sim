# Developing the player art

This is a working, standalone study. No game scene reads these files. The game still runs from its usual sources. For a release, the existing project convention is to keep art in TypeScript. Use the exported PNGs and Aseprite files as working art and review material outside version control.

## Run from the matching checkout

The reference build is NRL Sim `d70989bd377b9bead69a9728bc5ea23ca5468b7a`. The scripts import the actual game via `../../src` and reuse the checkout’s dependencies. Run `npm ci` at the repo root first if the checkout has no installed dependencies. Use Node 22.2 or newer. The supplied build was tested on Node 24.19.0.

Copy the **contents** of `source` into `e2e-output/player-study` under the checkout. This places the source exactly two levels below the root, in the existing ignored output tree. Use a clean destination and keep any hand edits separate. Run these commands there.

```bash
../../node_modules/.bin/tsc --noEmit -p tsconfig.json
node verify.mjs --full
node build.mjs player-study.html
node export.mjs working/assets
node check-export.mjs working/assets
node editor.mjs working/editor
```

The build records the same passage afresh. Changes to game rules, art or lab rosters may change the passage. The recording step stops if the selected ticks cease to be open play with seven completed passes. To save the raw recording once and reuse it for studio layout work, run these commands.

```bash
node record.mjs excerpt.json replay-metrics.json
node build.mjs player-study.html excerpt.json
node timing.mjs runner-timing.json
```

When changing the pitch art, regenerate the capture. For a second squad wearing the same strip, use another destination. The optional last argument accepts any of the eight names in `identity.ts`.

```bash
node export.mjs working/royals Royals
node check-export.mjs working/royals
node editor.mjs working/royals-editor Royals
```

## Bring an artist’s changes back

The editor outputs use RGBA cels. The independent reader and importer use the optional `ase-parser` package. Install it into the working directory’s private tools folder. These Bash commands leave the game’s package files alone.

```bash
npm install --prefix ./tools --no-save --no-audit --no-fund --ignore-scripts --package-lock=false ase-parser@0.0.19
export NODE_PATH="$PWD/tools/node_modules"
node check-editor.mjs working/editor
node check-import.mjs working/editor/halfback-harbour.aseprite
```

Try the full return trip with a **copy** of the halfback. Edit the inside of the V on the `Jersey` layer during the `carry` tag. Save that copy as `working/edited.aseprite`. Reuse the named shades to keep changes recolourable. The following preview needs FFmpeg.

```bash
node import-layer.mjs working/edited.aseprite carry Jersey revised-jersey.ts
node preview-jersey.mjs revised-jersey.ts revised.gif
```

`imported-jersey.ts` is the unedited example, ready to try without the optional reader. The preview reassembles the halfback from the other original layers, substituting the converted shirt grid. Check all three chevron palettes. The preview script executes the supplied TypeScript, so use a trusted conversion.

```bash
node preview-jersey.mjs imported-jersey.ts three-kits.gif --check-original
```

The importer handles **one ungrouped, normal, full-opacity image layer in one tag**. Use fully opaque pixels or transparency and stay within the original moving Player slice. Keep the original timing for this preview. The importer deduplicates grids, records local offsets and duration, and emits a palette resolver and a call to `PixelBuffer.sprite`. Pass swatches such as `Jersey 2` and `Piping 3` when resolving a new kit. New RGBs without named chips stay fixed. Equal chip colours can be ambiguous. Inspect the generated palette, especially when changing the piping or shorts. Distinct patterns require their own art.

The preview exercises the 12-frame halfback carry. For another pose, choose the relevant tag and layer, review its bounds, then call the generated `drawPart` at that layer’s place in the draw order. Rebuild outlines after silhouette edits. Defender and loose-ball cels use stage coordinates and are outside the single-player importer’s scope. The game and studio keep using their normal painter until a developer explicitly connects the approved grids.

## Read the transparent exports

`assets/index.json` is the entry point. File paths in every manifest are relative to the assets root. All indices are zero-based. Pixel coordinates start at the top left with positive Y down. Angles in the action data are in degrees. Read cells left to right, then down. Skip unused cells after `count`. Use nearest-neighbour sampling.

- Each actor entry points to a `poses.json` file. `clips` has ten three-quarter actions. `match` has a small and detailed run and carry. `cues` lines up with the frames and includes the beat and attachment points.
- For the 176 × 168 master, place (76, 148) on the player’s ground point, at quarter scale. For 88 × 84 use (38, 74) at half scale. For 44 × 42 use (19, 37). Mirroring changes the horizontal origin to `width − anchorX`. Keep shirt numerals readable after the turn.
- `held` means the ball is already in the primary image under the fingers. If `flight` exists, use its `cell` in the separate ball sheet and draw it at `topLeft` relative to the primary frame. A loose ball can travel outside the cell. In the match, use the actual flight and hand anchors.
- `wrap` has a second sheet with the same sample index. The defender already faces left. Add `defenderOffset` to the main player’s foot point, then subtract the defender’s own anchor. Paint the defender after the carrier.
- To reproduce a clear studio frame, create a 320 × 192 surface. Place the carrier’s foot at `(160 + presentationShift, 164)` in master pixels. Follow the rules above. This shift composes a preview. The game uses its own player coordinates.
- Studio PNG downloads combine the visible participants on 320 × 192 transparent cells. The manifests describe the separate actor and ball sheets in the ZIP. Decorative marks, ground shadows and joint guides stay out of these transparent exports.

## Connect a first playable passage

| Area | Where to look | Development step |
| --- | --- | --- |
| Identity | `identity.ts` and game `src/art/prototype/player.ts` | Reuse `appearanceFor` and `castLooks`. Keep hair, beard, skin, build and gear stable. Put the current strip and match number on top. |
| Club screens | `cards.ts`, `head.ts`, `turns.ts` and game `src/art/portrait.ts` | Replace the old 16 × 16 crop with the shared head and a deliberate bust. Cache by look and kit. Retain the free-agent training strip. Check transfers and small list rows. |
| Character and kit | `athlete.ts`, `limbs.ts`, `jersey.ts`, `ink.ts` | Author shared poses. Swap builds, five-shade ramps and kit markings. Check new kit coverage against game `src/art/match/kitClash.ts`. |
| Match movement | `pitch-player.ts`, `capture.ts` and game `src/match/view/playerPicture.ts` | The game already has six beats per four metres. Add the half-beat from the odometer. Preserve the separate jog range 6–11 and planted state −1. Animate the hands independently of the legs. |
| Ball and contact | Game `src/match/view/handling.ts`, `contactLayout.ts`, `contactAnimation.ts`, `src/art/prototype/contact.ts`, `src/art/match/ruck.ts` and `moments.ts` | Follow the actual release and receipt ticks. Check drops and interceptions. Draw a tackle as one coordinated scene and hand the correct bodies back to the ordinary painter after the ruck. |
| Renderer | Game `src/scenes/matchPlayers.ts`, `src/art/match/artWorker.ts` and study `spans.ts` | Reuse one texture per actor. Update both picture equality and cache keys for substeps, shoulder direction, numbers and other pixel-changing fields. Prepare common poses in a worker. Keep today’s painter available during the trial. |

The studio’s 20 samples per second let us inspect a pose sequence. A player running quickly needs to cycle faster. The game already determines movement, possession, lifts and outcomes. Keep those authoritative. The supplied match adapter deliberately rejects actions outside the recorded open-play subset. Expand coverage behind a lab switch before touching career matches.

## What the evidence means

`evidence/replay-metrics.json` comes from the actual Nines lab with seed 1, clear conditions and no extra coach calls. Ticks 6903–7049 contain 147 snapshots of 18 players. The capture checks identical placement, depth and picture decisions in both versions, exactly one ball owner or loose ball per tick, and the intended receiver on each catch. The inspection camera, yellow marker and edited silhouettes belong to the study. The separate 600-tick facing sample counts pose requests before any shared-contact hiding.

The indexed test round-tripped 9,520,896 pixels from 1,288 picture keys, including repeated drawings under distinct keys. The actors used 82–99 colours apiece. Omitting empty ends of rows used 2,496,285 bytes for those 1,288 frames plus 6,292 palette bytes. A 768-frame estimate at the same mean is 1.43 MiB. This excludes objects, lookup keys, decoded buffers, GPU textures and all other scene art. Keep a fallback when a new palette exceeds 256 entries. The cold-cache model in the report shows the cost of additional frame choices. It is one passage starting empty.

`evidence/runner-timing.json` measures pure drawing on this Linux machine with Node 24. The median time per request across nine measured rounds was about 0.115 ms for the existing painter, 2.52 ms for the detailed study and 0.0035 ms to expand a prepared frame with empty row ends removed. Each round covers four actors, two actions, three directions and twelve phases. The current painter repeats poses. The test excludes uploads, gameplay and precomputation. The studio replay uses prepared PNGs. These numbers do not predict phone frame rate.

## Rebuild and check the presentation

Set `CHROMIUM_PATH` to an installed browser. The MP4 scripts need FFmpeg with libx264. The scripts below use headless Chromium and local inputs. The browser can remain offline.

```bash
export CHROMIUM_PATH=/usr/bin/chromium
node check-studio.mjs player-study.html
node check-touch.mjs player-study.html
node board.mjs Player-board.png
node gif.mjs Carry.gif
node reel.mjs Motion.mp4
mkdir -p stills
node compare-video.mjs player-study.html Replay.mp4 stills
node brief.mjs Production-brief.pdf stills
```

The brief records this study’s counts and timings. Refresh its text if the sample changes. Once Playwright WebKit is installed, the two studio checks also accept `BROWSER=webkit`. They use offline pages, including emulated touch. The supplied checks passed in Chromium. The WebKit download was blocked here, and hardware testing remains open.

For the actual game change, follow `AGENTS.md`. Use small issues with observable acceptance criteria, an independent checker, TypeScript, Vitest, build, WebKit and QA. Exercise the phone performance budget, keep screenshots in review artifacts, update the feature log and play-test the released build.
