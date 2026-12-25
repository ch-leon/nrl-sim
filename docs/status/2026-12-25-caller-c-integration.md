# Caller C · 25 December integration

[Issue #1912](https://github.com/ch-leon/nrl-sim/issues/1912) · [Story rules](../specs/caller-c-career-stories.md) · [Build plan](../superpowers/plans/2026-12-25-caller-c-career-stories.md) · [Original phone findings](2026-12-24-caller-c-sizing.md#sound-check-before-the-scoring-play)

**Private developer build only.** Three isolated sessions worked on the full audio mix, spoken choices and live commentary. First integrated on main `2da8d3387`, then refreshed with the iPhone list fixes at `b10165a84`. The earlier physical iPhone result confirms the opening sound check only. The title-screen reset and reported lag remain open until the device comparison.

## What works in this build

- Turn on Caller C in Developer settings, open a player and tap Rename. The written name can be Leon Baker while the voice says Barrow. Hear sample plays the selected name and the existing hat-trick phrase. Save keeps that choice through a career reload. Automatic and No spoken name are separate choices. Duplicate pronunciations across the frozen match sheets suppress the name.
- The [manifest](../../scripts/caller-c-lines.json) still contains nine private recordings totalling 111,278 bytes. Marlow, Barrow and Sampson can be chosen explicitly. The other six clips are a first career try, game 100, a hat-trick, a try, a clean break and a coach payoff. There are no private recordings in Git or the ordinary build.
- The full-mix preview resumes Web Audio during a tap and reuses that context. The private build limits simultaneous decodes to two across music, effects and speech with voice on or off. Normal browser Back handling and graphics remain in use.
- The former-club rule uses a completed spell against the actual opponent, with a single story slot reconstructed during a silent seek. General commentary can select a bomb, intercept, held-up tackle or scrum. Banter gets at most one opportunity per half. A verified Grand Final can select redemption or a repeat title after both the watched finish and settlement. A skipped result stays quiet.

## Limits

Sound blocked the extension containing the proposed pickups. No substitute speech was generated. The unrecorded Rocket, Chook and Big Red choices keep the phrase alone. The former-club call falls back to the ordinary try. New general, scrum banter and title lines stay silent. Selector and simulated-buffer tests establish behaviour only. The existing coach joke and clean break remain audible. Add approved private takes to the manifest with measured length, bytes and hash, then repeat listening and size checks.

The only new saved player fact is the optional spoken choice. Standard League derby eligibility needs confirmation. Academy origin, droughts and club-attributed try records need the separate history work and save design described in the plan. These claims stay off. The next recording decision depends on listening, physical performance and rights for the intended distribution.

## Repeat the checks

Use Node 22, ffprobe, WebKit and the verified private directory in `CALLER_C_DIR`.

```sh
node scripts/check-caller-c.mjs
npx tsc --noEmit -p tsconfig.tools.json
npm run build
VITE_CALLER_C=1 VITE_DEV_SETTINGS=1 npm run e2e:webkit -- --caller-c-only
```

The WebKit command writes a disposable `caller-c.html` inside `e2e-output/dist-webkit` when using the local server. Serve only that build directory on a private test origin. Check sound → Play the try. Compare the same resume point using Try a renamed player and the voice-off link. On the affected phone, repeat Play Week, Skip and Back to Club in the in-app browser and Safari. Keep the Mac and phone on the same trusted network. The test club resets on reload.

## Local evidence

- Tools typecheck and standard build passed on Node 22. The ordinary build contains no Caller C media. The private manifest passed the nine-file check.
- The combined targeted test run passed 225 cases in 14 files. The new former-club and edited-name tests first failed against the earlier pilot. Desktop WebKit at 568 × 320 and 667 × 375 exercised the editor, preview, Cancel and Save. The preview fetched Barrow and the hat-trick phrase only.
- The phone session’s full-mix desktop WebKit comparison at 844 × 390 and DPR 3 counted two concurrent decodes at peak with and without speech. One document survived three Skips and a fourth finish from near the whistle. The stored weeks reached 6, 7, 9 and 10, with one result each. The same seeded try with the nickname selected started Barrow and the first-try phrase. This is automated playback evidence. Speaker listening, keyboard ergonomics on hardware, retained memory over ten matches and paired speed measurements are outstanding.
- At `517d79615`, all eight original private WebKit checks passed. A follow-up compared the complete stored slot from the same disposable resume at ×1, ×2, ×4 and ×8 after watching the first try, skipping and returning to the club. Each speech-on save matched its speech-off partner byte for byte. The first-try phrase started at all speeds, joined to Marlow at ×1 and ×2. The expanded private section now repeats those four comparisons.

Keep live check results, the reviewed SHA and any follow-up fixes on the pull request. No production release is authorised.
