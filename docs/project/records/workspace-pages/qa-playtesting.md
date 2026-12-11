# QA & Playtesting

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

Source review on 2026-11-07. This is a checklist to execute; no boxes represent tests run in this documentation session.

Sources: [PWA QA](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/docs/QA-pwa.md), [Android build](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/docs/android-test-build.md), [CI](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/.github/workflows/ci.yml), [QA workflow](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/.github/workflows/qa.yml), [current navigation](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/ui/nav.ts). The older PWA checklist’s seven navigation items have been corrected here to the five-tab layout.

### Before testing a web/PWA build

- [ ] Build with <code>npm run build</code>. This runs icon generation before Vite; expected result is a successful typecheck and production bundle.
- [ ] Serve <code>dist/</code> in a secure context (<code>npm run preview</code> is the documented example; HTTPS or [localhost](http://localhost) is required for service workers).
- [ ] Confirm the built output contains <code>sw.js</code>, <code>manifest.webmanifest</code>, <code>icons/icon-192.png</code>, and <code>icons/icon-512.png</code>; inspect <code>sw.js</code> and confirm the Phaser chunk is in the precache manifest.
- [ ] On the title screen, check the build label reads <code>Build <UTC date> <short SHA></code> and compare the SHA with the commit intended for QA.

### Android Chrome install and offline

- [ ] On an Android phone, open the served URL in Chrome. Open the settings popup and tap <b>Install</b>; expected: the native install prompt appears. Accept it (browser <b>Add to Home screen</b> is also supported).
- [ ] Launch from the home-screen icon. Expected: full-screen app with no browser chrome, correct splash background <code>#1a1a2e</code>, and menus usable upright. Match and grounds screens should request sideways orientation.
- [ ] Start the app, allow it to load, enable airplane mode, then relaunch. Expected: game loads and remains playable offline.

### iOS Safari install and offline

- [ ] Open the URL in Safari on iOS. Expected on first visit: one-time hint “Tap Share → Add to Home Screen to install.” To repeat this check, clear <code>localStorage</code> key <code>nrlsim.iosInstallHintShown</code>.
- [ ] Use Share → Add to Home Screen and launch from the icon. Expected: standalone view without Safari chrome.
- [ ] Enable airplane mode and relaunch. Expected: game loads offline.

### Installed app update prompt

- [ ] On installed build A, keep a save, then make build B available. Within 15 minutes or when returning to foreground, expect <b>New version ready · Reload · Later</b>; it must not reload automatically.
- [ ] Tap <b>Reload</b>. Expected: app starts on B and the local save remains.
- [ ] Repeat and tap <b>Later</b>. Expected: prompt goes away until next launch; waiting build activates after every app tab closes.
- [ ] During a live match, make an update ready. Expected: no prompt during match; prompt can appear after returning to club. For a headless prompt check, <code>?e2e</code> enables <code>window.__nrlUpdateReady()</code>.

### Layout and rotation

- [ ] Check grounds, live match, and one menu at 390×844, 360×740, 768×1024, and 1280×800 (device emulation or devices). Expected: canvas fills viewport without dark-navy bands.
- [ ] At 360 px width, reach all five tabs (Club, Squad, League, Build, Office) and the Office destinations; confirm buttons are at least 44 px tall.
- [ ] On a notched phone, confirm HUD, navigation, and scoreboard clear safe-area insets.
- [ ] Rotate during a live match. Expected: playback continues and camera re-frames.

### Android sideload test build

- [ ] Obtain APK via Actions → <b>Android test APK</b> → <b>Run workflow</b>, or build locally with Node 22, JDK 17+, Android SDK platform 36/build-tools 36/platform-tools, and <code>npm run build:android</code>, <code>npx cap sync android</code>, <code>./android/gradlew -p android assembleDebug</code>.
- [ ] On phone, open APK in Files. If Android blocks installation, enable <b>Allow from this source</b> for Files, return, install, and open. Expected: <code>NRL Sim (Test)</code> launches landscape and full screen.
- [ ] Restart app and verify local save persists. Export a save before reinstalling. Uninstalling clears local saves; resolve signing mismatches only after preserving any career the tester wants to keep.
- [ ] Keep release expectations clear: PR APK runs upload an artifact only. Push to <code>main</code> and manual runs also replace the <code>android-test-latest</code> release asset. That publishing behavior is workflow-defined.

### Automated evidence and gates

- [ ] CI PR checks: <code>check</code> must pass (typecheck, production build, all unit-test partitions), plus all <code>webkit (<group>)</code> shards and aggregate <code>webkit</code> (<code>.github/workflows/ci.yml</code>).
- [ ] QA is nightly at 02:20 AEST or manually dispatched; it runs a 3-season × 10-seed soak, phone/desktop playthrough sizes (default 844×390 and 1280×800), and phone performance budget on a separate runner. Artifacts (<code>e2e-output</code>, screenshots/reports/save dumps) are retained seven days (<code>.github/workflows/qa.yml</code>).
- [ ] For save-version changes, check the save corpus migration and invariants; run <code>npm run e2e:season</code> on new main and refresh corpus from <code>e2e-output/saves/</code> without editing prior fixture files.

## First-match player observation

Record build/SHA, device/browser, new or existing career, difficulty and what the tester tried. Observe before prompting.

- <b>Understanding:</b> can the player find the next action, select a side and explain the result?
- <b>Friction:</b> where did they hesitate, mis-tap, ask for help or stop?
- <b>Meaningful choices:</b> which club or tactical choice did they notice affecting play?
- <b>Continue playing?:</b> would they start another match or season, and why?
- Link reproducible bugs to Work Items; keep subjective feedback as observations.
- End with the single most useful next improvement, not an automatic commitment to every suggestion.

## Playtest sessions

[Playtest Sessions](../playtest-sessions/README.md)

## First-match and set-play session

Suggested next playtest; <b>not executed</b> in this documentation pass. Record title-screen build SHA, device/browser, career slot, difficulty, content pack and settings first. Export a save before changing the career.

1. Start a new career. Check coach/club/ground naming, town choice and expansion introduction. Observe whether the two trials and staged unlock explanations make sense.
2. Select the nine and bench; review fit stars and rival scouting. Ask the player to explain their plan before kick-off, then note what the screen helped them understand.
3. For set-play coverage, use a career that can hire an attack coach. Buy a play in Office → Playbook and select up to three in Lineup. Check owned plays remain after the coach leaves.
4. While attacking, open COACH and tap a taken-in play. At ×1 and ×2, check IQ feedback, waiting/launch behaviour and the result tag can be read. Compare a side with no selected plays; its ordinary tray should remain usable.
5. Check half-time readouts, result explanations, cash runway and the next “Coach says” action. Continue, reload and confirm career state persists. New careers are format <b>24</b>; existing format-23 careers will not load — start a new career, and export originals first.
6. Separately check UK setup produces 12 clubs / 22 rounds, AU 16 / 24. When checking progression, confirm plain stars, the Potential line and XP text, and that points auto-spend by training focus until the spending screen exists.
7. Developer settings (<code>?labs=1</code>) can set up an isolated playtest career. AI persona playtesters exist as an on-demand QA tool. Open portrait bugs to include in a phone pass: [Game Plan overlap](https://github.com/ch-leon/nrl-sim/issues/550), [clipped Finance P&L](https://github.com/ch-leon/nrl-sim/issues/551), [narrow Staff & Board text](https://github.com/ch-leon/nrl-sim/issues/552).

Capture observations as: action → expected result → actual result → severity/player impact → exact evidence. For match-sim issues, attach a Match lab flag and note; for UI issues, attach screenshot/video plus build SHA. Keep observation separate from the player's proposed fix.

Source baseline: [playbook](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/systems/playbook.ts), [set-play calling](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/ui/screens/matchOverlay.ts), [features](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/hub/features.md) and [state version](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/core/state.ts), reviewed 2026-11-11.
