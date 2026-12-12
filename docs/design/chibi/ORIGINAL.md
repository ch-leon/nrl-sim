# NRL Sim player art and animation

An offline art study for the Nines match and club screens, built against game revision `d70989b`. All players, strip samples and pixel drawings here are fictional. This kit leaves the game, deployed site and careers unchanged.

## Start with the ball

1. Watch `Replay.mp4`. Both sides follow the same seven passes at half speed. Find the receiver as he reaches, tucks the ball and turns his back.
2. Open `Player-studio.html` in a browser. The file works offline. If your file viewer shows a blank page, save the file locally and open it in a desktop browser. In **Replay**, select **Pass 1** and alternate between **Current** and **New art**. **Wide** is the tougher test.
3. In **Motion**, select **Pass**, turn on **Joints** and use **¼×**. Mint marks the near limbs, blue the far limbs, white the trunk and gold the ball centre. Pause and step with the arrows. Try the prop and the winger in the same kit. Change the kit while paused to see what stays fixed.
4. **Match size** shows three runners at one field footprint. The grass row estimates the normal camera at 100% browser zoom. **Asset sheet** lets you dress the squad and choose a portrait.

`Player-board.png` is the art overview. `Carry.gif` loops one stride. `Three-kits.gif` shows the same imported shirt in three colour combinations. `Motion.mp4` is a short, silent reel of all ten actions. `Production-brief.pdf` gives the art direction, integration plan, costs measured in this study and suggested acceptance checks.

## For an animator

Start with a copy of `editor/halfback-harbour.aseprite`. The other timelines are the prop in Valley, winger in Coast and hooker in Goldfields. Each file contains 316 samples, 10 animation tags, 22 editable layers, 45 named colour chips and a moving **Player** slice with its pivot at the feet. Each sample lasts 50 ms. Held poses can repeat across samples. Use a single tag for a clean loop.

| Tag | Editor frames, counting from 1 | Look for |
| --- | --- | --- |
| `carry` | 1–12 | The ball rests inside the elbow. The other arm drives. |
| `run` | 13–24 | Opposed arms, weight transfer and flight. |
| `idle` | 25–72 | Breathing and a blink. |
| `step` | 73–96 | An outside-foot plant followed by acceleration. |
| `pass` | 97–136 | Release on frame 111. |
| `catch` | 137–172 | Secure on 147 and pull the ball in. |
| `kick` | 173–212 | Drop before the boot strikes on 189. |
| `wrap` | 213–244 | First contact on 225. The defender is a separate layer. |
| `score` | 245–280 | Ground on 262. |
| `cheer` | 281–316 | Lift, land and settle. |

The 320 × 192 canvas gives the loose ball and defender space. The main player fits a 176 × 168 rectangle. Keep the **Player** slice, its (76, 148) pivot, named palette, timing and layer names intact for the sample importer. Keep the held ball under the gripping hand. Move the outline layers too if you change a silhouette. The tackle ends in a hold. The defender is one editable composite.

The proof of concept uses code-drawn pixel art and invented markings. The editable timelines are independent copies. Editing an Aseprite file does not change the studio automatically. Save edits in a separate folder so that regenerating the examples cannot overwrite them. See [the developer notes](DEVELOPER.md) for the tested handoff.

## What is ready to reuse

- `assets/index.json` lists the four sample players, kits, image dimensions, key moments and shared artwork. Each player’s `poses.json` maps animation cells to the hands, neck, hips, ankles, ball and defender.
- `assets/cards` contains the portrait grid, all eight shirts and lineups, 11 head styles from three angles, four numbered runners from three angles, the loose ball and 12 skill or equipment icons.
- The other `assets` folders contain transparent player and defender sheets. Each also has separate 44 × 42 and 88 × 84 carry and run cycles. The studio can make transparent scene sheets for any of the 32 player and kit pairings.
- `source` contains the drawings, movement, Aseprite and PNG tools, match capture, player studio and checks. `evidence` contains the replay counts and timing results. The code needs the NRL Sim checkout when rebuilding. Viewing the studio and using the art files needs no checkout.

## The next decision

Use the normal game camera on a real iPhone to choose between the two pitch treatments. Ask a viewer to identify the carrier, next receiver and teams without help. Check jersey numbers while running in both directions. Keep the expressive portrait and close-up art even if wide shots need simpler shapes.

The replay uses the existing match engine’s recorded positions, actions and ball ownership with an inspection camera and marker. Its images are prepared in advance. It proves an open-play example. A full release still needs real-camera play, tackles and ruck transitions, special actions, accessibility, performance checks and independent review.
