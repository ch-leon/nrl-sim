# Player study · Chibi art and animation

[Plan and build order](https://github.com/ch-leon/nrl-sim/issues/1393) · [Four reference players](https://github.com/ch-leon/nrl-sim/issues/1400) · [Live passage](https://github.com/ch-leon/nrl-sim/issues/1406) · [Equipment and skills](https://github.com/ch-leon/nrl-sim/issues/1426)

This is the editable drawing and animation source behind the offline player studio. The game does not import this directory. All club samples and drawn players are fictional. The code creates the artwork locally with the game’s existing pixel tools. No downloaded team art, reference images, screenshots or rendered sheets are needed.

## Rebuild on this branch

Use Node 22.2 or later, Git and the repository dependencies. The recorded checks used Node 24.19. Run these commands from the repository root on the review branch.

```sh
npm ci
node docs/design/chibi/prepare.mjs current
cd e2e-output/chibi-current
../../node_modules/.bin/tsc --noEmit -p tsconfig.json
node verify.mjs --full
node record.mjs excerpt.json replay-metrics.json
node build.mjs player-study.html excerpt.json
```

Open `player-study.html` offline. In **Replay**, pause on **Pass 1** and alternate between **Current** and **New art**. Try **Wide**. In **Motion**, select the prop, switch kits with the animation paused and step through **Wrap**. **Match size** compares the two candidate drawings and today’s field footprint. **Asset sheet** shows portraits, kits and icons.

The source is copied into a fresh ignored folder. Preparation refuses to overwrite edits. To make another copy, first keep your work in a separate place. Source files import the game via `../../src`, so keep their working folder two levels below the checkout root.

### Checks and output

```sh
node record.mjs --cues review-cues.json
node export.mjs working/assets
node check-export.mjs working/assets
node editor.mjs working/editor
# Set CHROMIUM_PATH to your installed Chromium executable.
node check-studio.mjs player-study.html
node check-touch.mjs player-study.html
```

The last two scripts also accept `BROWSER=webkit` if that Playwright engine is installed. They test the studio. The match’s own WebKit and device checks remain separate. [Animator notes](ORIGINAL.md) describe the four timelines and named layers. [Developer notes](DEVELOPER.md) cover the optional Aseprite import, verification and media tools. Use the **original** mode for the historical production brief and its measured examples.

## Two reproducible revisions

| Mode | Game at capture | Portrait comparison | Seven-pass window |
| --- | --- | --- | --- |
| Current branch baseline | [7b502fc](https://github.com/ch-leon/nrl-sim/commit/7b502fc8aaa7cdc565f5a88150f7bc50fe983458) | 48 × 52 and 80 × 80 | 7557–7731, 175 ticks, 111 held and 64 in flight |
| Original study | [d70989b](https://github.com/ch-leon/nrl-sim/commit/d70989bd377b9bead69a9728bc5ea23ca5468b7a) | 16 × 16 and 80 × 80 | 6903–7049, 147 ticks, 95 held and 52 in flight |

The 47 files in [source](source/) are preserved exactly, with [SHA-256 hashes](SHA256SUMS). [The compatibility patch](current.patch) applies only to the working copy in current mode. It uses the new portrait API, gives the offline recorder a stand-in for Vite’s browser worker URL, matches the lab’s touch-judge setting and updates the excerpt and checks. The simulation runs normally. The cue index records actual presentation events for review. It changes no rules.

To rebuild the original studio from this branch, use a fresh archive of the original revision. Fetch the revision first if your clone has shallow history. These commands use a fresh temporary directory so they leave your checkout and current-mode copy alone.

```sh
set -e
original=$(mktemp -d)
git archive d70989bd377b9bead69a9728bc5ea23ca5468b7a | tar -x -C "$original"
node docs/design/chibi/prepare.mjs original "$original"
cd "$original"
npm ci
cd e2e-output/chibi-original
node build.mjs player-study.html
pwd
```

With the original game, locked dependencies and tested toolchain, the rebuilt HTML had SHA-256 `1c9c4714bace6b192f5736e4f565f77d2fa5d919d2ebc8e4fae3a2cd733ff89b`. The production brief and earlier developer notes describe that build. Later changes to game or tooling can change those results.

## The passage to build next

The studio’s replay uses prepared drawings and an inspection camera. Use the game’s real camera to judge the match. On the current branch baseline open `/#lab?seed=1&home=rival-reapers&away=rival-wolves&tick=470`. Clear conditions, fresh legs, default rotation and no added calls.

| Tick | What to follow |
| --- | --- |
| 474, 480, 484 | Pass, Deakin Stampton catches and carries |
| 495, 523 | One defender wraps, carrier goes down |
| 541, 552 | Play-the-ball and roll |
| 556, 562, 574 | Taj Quartermaine gathers and passes, Dane Addison catches |

In the longer open-play excerpt the study verifies that the two painters receive the same actor positions, depth, identity and action decisions. It checks that exactly one ball is held or in flight and each pass reaches its receiver. The standalone tackle ends at a hold. The full fall, restart, live camera and sustained device performance are still build work.

## Find a drawing

| Work | Files in `source/` |
| --- | --- |
| Reference cast and eight sample kits | `identity.ts`, `ink.ts`, `jersey.ts` |
| Face, close-up, small version and directions | `head.ts`, `mini.ts`, `turns.ts`, `scales.ts` |
| Anatomy, hands, feet and ten action clips | `athlete.ts`, `limbs.ts`, `actions.ts`, `ball.ts` |
| Card portraits and twelve symbols | `cards.ts` |
| Live picture adapter and frame storage experiment | `pitch-player.ts`, `capture.ts`, `spans.ts` |
| Working sheets, editor and import | `export.mjs`, `editor.mjs`, `import-layer.mjs` |

Keep personal or licensed additions out of the public source unless their reuse is cleared. Keep generated pictures, videos and editor files in the ignored working directory. Put review images in PRs or CI artifacts.
