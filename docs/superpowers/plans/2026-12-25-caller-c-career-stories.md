# Caller C career stories implementation plan

> **For agentic workers** — Use `superpowers:subagent-driven-development` or `superpowers:executing-plans` for task-by-task implementation. Track each step with the checkboxes.

**Goal** — Compare a Barrow try and an ordinary scoreless passage on a phone. Prove the career line belongs, the play-by-play follows the ball and the banter leaves room for the crowd.

**Architecture** — Keep match facts in the game. Freeze evidence once per watched fixture. Select one cue per event deterministically and offer it to the existing bounded voice cache. Extend the private pilot first. Separate any future save changes from playback.

**Tech stack** — Node 22, TypeScript, Phaser, Web Audio, mono AAC, Vite, Vitest, Playwright WebKit and physical phones.

---

[Product spec](../../specs/caller-c-career-stories.md) · [Existing pilot](2026-12-24-caller-c.md) · [Evidence](../../status/2026-12-24-caller-c-sizing.md)

**Implementation update · 25 December 2026.** [Issue #1912](https://github.com/ch-leon/nrl-sim/issues/1912) and the [build report](../../status/2026-12-25-caller-c-integration.md) track actual coverage. The checkboxes below describe the complete trial, including physical device and listening gates still open. The implementation keeps unrecorded cues silent or uses the existing appropriate fallback.

## Delivery order

| Step | Playable outcome | Exit condition |
| --- | --- | --- |
| 1 · Phone baseline | Marlow scores with the ordinary match mix on. | The affected transitions, sound and frame times pass on device. |
| 2A · Former club | Compare the same try with and without a verified former spell. | One new phrase earns its place in a full match. Saves stay identical. |
| 2B · General calls and banter | Hear a scoreless passage with crowd alone, straight calls, then a cheeky alternative. | Both sides get calls without career facts. No stale lines, repeated gags or lost scoring calls. |
| 2C · Spoken nicknames (proposed) | Rename a player, preview a nickname and hear it on his next milestone. | Written name, player history and speech choice remain independent through save and resume. |
| 3 · Finals and rivalries | The club’s history changes the call. | A confirmed title can speak once. A loss never borrows a winner’s line. |
| 4 · Longer memories | Academy, then drought, then season record. | Each fact survives a career test before it gets audio. |

**25 December 2026 · Planning check.** The private pilot is on `codex/caller-c-commentary-spec` at `c5c8f4965` with follow-up evidence through `ea56afe3b`. [Current main](https://github.com/ch-leon/nrl-sim/tree/2da8d3387072adee9bfa14883052cafa777bfe6a) has since changed match playback, audio and history. Searches of issues and open and merged PRs found the [original spike #981](https://github.com/ch-leon/nrl-sim/issues/981), [merged #982](https://github.com/ch-leon/nrl-sim/pull/982), [records #65](https://github.com/ch-leon/nrl-sim/pull/65), [match audio #635](https://github.com/ch-leon/nrl-sim/issues/635), [recordings #1772](https://github.com/ch-leon/nrl-sim/pull/1772), [set-play feedback #1880](https://github.com/ch-leon/nrl-sim/pull/1880) and [title squads #1885](https://github.com/ch-leon/nrl-sim/pull/1885). No dedicated open Caller C story PR surfaced. Recheck ownership and newer work before building.

- **Depends on** the [pilot integration](2026-12-24-caller-c.md#task-3--bound-the-work-and-connect-the-experiment), current match audio and club history. Preserve the existing set-play response and stock voice modes.
- **Blocked by** the [open phone checks](../../status/2026-12-24-caller-c-sizing.md#sound-check-before-the-scoring-play) for expansion. Private audio access is required for listening. Distribution clearance is separate. Standard derby eligibility, title timing and historical record coverage need evidence for their individual lines.
- **Blocks** wider recording and any recommendation to enable voice publicly. Future GitHub issue IDs are unassigned. Before each build, refresh main, recheck overlapping issues and PRs, link dependencies and put the step’s done condition on the issue. Keep one writer on the agreed branch and one change per PR.

## 1 · Make the iPhone comparison trustworthy

**Files** — Extend `scripts/e2e-webkit/match/callerC.mjs` and `tests/fx/callerCPlayback.test.ts`. Trace `src/main.ts`, `src/fx/audio.ts`, `src/ui/back.ts` and `src/scenes/MatchScene.ts`. Keep disposable preview controls in a private harness outside the release build. Record the device matrix in `docs/status/2026-12-24-caller-c-sizing.md`.

- [ ] Integrate the pilot with current main in isolation. Compare the touched files with #1772 and #1880. Establish the nine-clip baseline before adding a tenth.
- [ ] Recreate the silent failure in WebKit with an AudioContext that requires a trusted tap. Assert a nonzero pre-match sample **and** separate crowd, surname and phrase starts in play. A working preview alone must fail this check.
- [ ] Make Check sound and Play the try resume the same context on tap. Exercise retry and mute. Run the same match with the normal mix, then with speech off. Require crowd in both and zero Caller C requests when off.
- [ ] Repeat Play Week → watch the try → Skip → Back to Club across four matches, including one natural finish. Record document loads, last button, current scene, career and week before and after each action. Assert one result and one advance, no unexpected title return and no missing save. Use a disposable career.
- [ ] Compare the affected in-app browser and standalone iPhone Safari with the same build. If a reload recurs, change only history handling in a diagnostic copy. If lag recurs, trace all audio decodes and frame stalls, then vary concurrency alone. Keep the full mix, graphics and browser Back in the candidate. A stripped preview cannot pass this gate.
- [ ] Run the private checks below, then the [paired phone protocol](2026-12-24-caller-c.md#acceptance-and-performance) with voice actually audible. Include the iPhone native shell and lower-end Android. Record device, OS, browser, build SHA, manifest hash and individual off/on results. Commit the regression test and evidence with any verified fix.

```sh
# Node 22, ffprobe and CALLER_C_DIR pointing at the private takes
node scripts/check-caller-c.mjs
npx vitest run tests/fx/callerC.test.ts tests/fx/callerCPlayback.test.ts
VITE_CALLER_C=1 VITE_DEV_SETTINGS=1 npx vite build --outDir e2e-output/caller-c
VITE_CALLER_C=1 VITE_DEV_SETTINGS=1 npm run e2e:webkit -- --caller-c-only
```

**Done when** the phone plays “Marlow! His first career try!” above the crowd, repeat navigation preserves the career and every paired performance gate passes. Log an unavailable device as untested. The successful “Straight through!” sound check proves only the first tap.

## 2A · Let Barrow score against his old club

**Baseline check · 25 December 2026.** Running the example below in a temporary copy of the pilot suite at `ea56afe3b` passed the existing 11 cases. Both new cases failed at the first try as expected. The pilot returned no story for Barrow at home or away.

**Files** — Extend `tests/fx/callerC.test.ts`, `src/fx/callerC.ts` and `src/match/view/livePlayback.ts`. Reuse `lastSpell` in [current main’s formerPlayers.ts](https://github.com/ch-leon/nrl-sim/blob/2da8d3387072adee9bfa14883052cafa777bfe6a/src/systems/formerPlayers.ts) after integration. Use `src/fx/callerCCache.ts` for audio choice, `src/fx/voiceCommentary.ts` for scheduling and `tests/fx/callerCPlayback.test.ts` for behavior.

- [ ] Add this case inside the existing `match` fixture suite. Run `npx vitest run tests/fx/callerC.test.ts`. Expect the missing former-club cue to fail before implementation.

```ts
it.each(['home', 'away'] as const)('calls a completed opponent spell once at %s', side => {
  const { state, mick, them, start } = match(side);
  const date = { season: 1, week: 1 };
  mick.clubHistory = { academyDiscountUsed: true, spells: [
    { clubId: them.clubId, start: date, arrival: 'opening', end: date, departure: 'transfer' },
    { clubId: state.clubId, start: date, arrival: 'transfer' },
  ] };
  const call = start();
  const scorer = { playerId: mick.id };
  expect(call(scorer)).toEqual({ name: 'barrow', story: 'former' });
  expect(call(scorer)).toBeUndefined();
  expect(call(scorer)).toEqual({ name: 'barrow', milestone: 'hat' });
});
```

- [ ] Add controls for a different opponent, open or missing spell, future end, duplicate ID, stale name, same surname on the other sheet, rival scorer, another eligible scorer and a starter on 99 games. The fixture’s Barrow is a substitute. Use a starter for the hundredth-game collision.
- [ ] Freeze a set of eligible player IDs in `callerContext`. Require unique ownership, a valid open spell with us and a dated, completed transfer, release or expiry with the opponent before that spell. Allow same-week transfers in recorded order. A missing career tally cannot manufacture a first try. Keep pronunciation checks separate.
- [ ] Add `story?: 'former'` to `CallerCue`. After existing milestones, select it for the player’s first awarded try when the fixture story slot is free. Consume the slot at selection. Keep payoff and ordinary clip behavior for other tries.
- [ ] Evaluate selection exactly once after `Commentator.said` in live playback, including silent reconstruction. Only offer sound during normal playback. Update the test helper’s restoring path so it rebuilds the slot. Resume before and after the try. Check one audible call before the cut or after it, never both. Repeat with a missing clip and a second eligible scorer.
- [ ] Rerun the focused suite. Require all earlier milestones and controls to pass. Commit the selection and resume tests together with the resolver.
- [ ] Audition one shared “That’s one against his old club!” in C’s delivery. Keep the original and encoded files private. Add `former` to `scripts/caller-c-lines.json` and `scripts/check-caller-c.mjs` with actual length, bytes and hash. Validate mono 32 kHz AAC and a maximum 2.5 s phrase. Reject missing, duplicate and unlisted takes. Update `docs/audio-credits.md`.
- [ ] Warm the phrase only when a sheet contains an eligible scorer. Measure the surname pause by ear. Test joined, phrase-only, ordinary try and silent fallbacks at ×1, ×2, ×4 and ×8. Cancel stale audio on speed change, Skip, hide, mute, replay and exit. Verify `vite.config.ts` still excludes the recordings from normal builds, releases and service worker precaching.
- [ ] In the WebKit fixture, give Barrow prior tries and fewer than 99 credited starts. Use the same player ID, seed and scoring event for all three listening takes. For the negative control remove only the former spell. Rerun step 1 with ten clips. Compare results, stats, RNG and save data with voice off. Commit the private integration and measured evidence without media.

**Done when** Leon can compare ordinary, unnamed and named calls in the same passage, the negative control is ordinary, priority and resume tests pass, and the new line fits the phone budget. Record keep, trim or stop before growing the pack.

## 2B · Call an ordinary game

**Files** — Add `src/fx/callerCGeneral.ts` and `tests/fx/callerCGeneral.test.ts`. Use `src/match/view/commentary.ts` for event keys and match context. Connect `src/match/view/livePlayback.ts`, `src/fx/voiceCommentary.ts` and `src/fx/callerCCache.ts`. Exercise the [ordinary match brief](../../specs/caller-c-career-stories.md#an-ordinary-saturday) in `tests/fx/callerCPlayback.test.ts` and `scripts/e2e-webkit/match/callerC.mjs`. This trial only needs the phone baseline. It can proceed if the former-club take is cut.

- [ ] Write failing tests with no recognised surnames, both sides and no career tallies. Expect a bomb, intercept, held-up tackle and knock-on scrum to qualify. Exclude a chip, missed intercept, ordinary tackle and forward-pass scrum. Count one scrum call for an error followed by the scrum.
- [ ] Run `npx vitest run tests/fx/callerCGeneral.test.ts tests/fx/callerCPlayback.test.ts`. Check the missing general calls fail. Add a Caller C route before the stock `commentaryClipFor` lookup. The stock map lacks several live keys and the current pilot only accepts breaks and tries. Keep stock and phone voice unchanged. Never route an unknown key to “He’s in!”
- [ ] Choose at most one eligible line per event using the existing seed and tick. Keep the half allowance and used jokes in match memory. Rebuild decisions silently on resume, including the coach joke. Enforce the eight-second real-time gap at playback. Reuse the ticker’s close-finish rule of six points or fewer in the last four minutes. Give scores priority over every routine line and cancel any stale take.
- [ ] Prove the same scrum can receive either straight or cheeky delivery in a controlled comparison. Test two scrums in one half, the same joke after half-time, a coach payoff, replay, resume, a late close score, golden point and ×4/×8. Verify an intercept immediately followed by a milestone yields the milestone with no trailing joke.
- [ ] Rerun the focused suites and `npx vitest run tests/fx/callerC.test.ts tests/fx/voiceCommentary.test.ts`. Commit the selection rules and tests. Add the five private takes through `scripts/caller-c-lines.json` and `scripts/check-caller-c.mjs` with measured metadata. Update `docs/audio-credits.md`. Keep priority clips ready first and stay inside the same memory and loading limits.
- [ ] Compare three mixes of one seeded scoreless passage at ×1 on the phone. Use identical play, gaps and crowd settings. Change only the scrum take between the two voiced runs. Follow with three full fixtures and rerun the phone checks. Record missed events, interruptions, repeated lines, listener preferences and measured bytes. Commit the private integration and evidence without media.

**Done when** the listener can follow an ordinary passage by ear, hear the crowd between calls and compare the straight and cheeky versions. A try or milestone always wins over a joke. An uneventful half is allowed to have no joke.

## 2C · Choose a spoken nickname when editing a player

**Scope** — [Proposed editor behaviour](../../specs/caller-c-career-stories.md#spoken-nicknames-in-the-player-editor). The [rename issue #398](https://github.com/ch-leon/nrl-sim/issues/398) and [merged PR #401](https://github.com/ch-leon/nrl-sim/pull/401) cover written names. Main at `2da8d3387` stores a string per player in the names file. Preserve that format. This step depends on the phone baseline and agreement on a recorded list and save behaviour. It can proceed independently of the new story types.

- [ ] In `tests/systems/rename.test.ts` and `tests/ui/screens/player.test.ts`, cover nickname-only edits, changing both fields, invalid written names, Cancel, clearing and a second rename. Run `npx vitest run tests/systems/rename.test.ts tests/ui/screens/player.test.ts`. Expect the new picker and independent save cases to fail initially.
- [ ] Extend the player form in `src/ui/screens/player.ts` and the edit patch in `src/systems/rename.ts`. Keep the club form in `src/ui/rename.ts` unchanged. Save one optional, validated choice on the player in `src/core/state.ts`. Store a stable clip key or explicit silence. Absence means Automatic. Check `src/core/save.ts` and `src/core/saveValidation.ts` for compatibility. Cover older saves, save export and reload, names-file imports, separate careers and transfers in `tests/core/playerPopulationSave.test.ts` and the rename suite.
- [ ] In `src/fx/callerC.ts`, resolve the match actor first and the spoken key second. Check both sheets for duplicate pronunciations. Extend `src/fx/callerCCache.ts`, `scripts/caller-c-lines.json` and `scripts/check-caller-c.mjs` for approved private takes. Use the same recorded name and phrase for preview and in-game joins. Release preview audio on close. Keep the editor usable if a clip fails.
- [ ] Run `npx vitest run tests/systems/rename.test.ts tests/ui/screens/player.test.ts tests/core/playerPopulationSave.test.ts tests/fx/callerC.test.ts tests/fx/callerCPlayback.test.ts`. Require the correct player’s tally with duplicate nicknames, no stale surname, no preview writes, no off-mode requests and phrase-only fallback. Repeat the phone checks including mute, landscape keyboard, save, resume and memory use.

**Done when** renaming Finn Marlow to Leon Baker and selecting Rocket produces “Rocket! That’s his hat-trick!” on his third try with Leon Baker credited on screen. Clearing the choice removes Rocket without changing his stats. A second player called Rocket never inherits his tries.

## 3 · Give the Grand Final a memory

**Files** — Create `src/fx/callerCTitle.ts` and `tests/fx/callerCTitle.test.ts`. Read `src/data/leagueCareer.ts` and `src/systems/leagueCareer.ts`. Trace `src/systems/matchday.ts` and `src/scenes/MatchScene.ts` for the result boundary. Keep derby logic in `src/fx/callerC.ts`.

- [ ] First write table tests for last year’s final loss, prior title, missing year, changed league, semi-final, minor title, unresolved decider, forfeit, defeat, Skip and duplicate finish. Run `npx vitest run tests/fx/callerCTitle.test.ts` and confirm the absent selector fails.
- [ ] Implement a pure selector returning `'redemption' | 'repeat' | undefined`. Match previous season and league, both final participants and official champions against club IDs and premiership flags. Check the accepted current final’s fixture ID. Never use a score lead or a hard-coded round.
- [ ] Trace a real final through full-time and season close. Play at most once on a still-visible result surface after confirmation. If confirmation occurs after leaving, omit the call and log the timing gap. Test a late loss, an official tie-break and a save/resume. Commit the selector with evidence before recording either line.
- [ ] Separately verify the derby pairing in standard career. If confirmed, test the first try moving our side from behind or level to ahead, then exclude an equaliser, a kick and a board-only opponent. Run `npx vitest run tests/fx/callerC.test.ts tests/fx/callerCTitle.test.ts`. Keep the derby change separate from title delivery.

**Done when** the same winning final with two different histories produces the right single line each time, a defeat produces neither and the derby rule is verified or explicitly deferred.

## 4 · Earn the longer stories one at a time

Each row is a separate follow-up with its own save design and approval before writing data. Start with a failing test in the named suite, then implement the smallest verified fact, rerun the suite and commit it separately from audio. Use `src/core/saveValidation.ts` and the supported migration path. Include missing fields, invalid values, round trips and older saves. Measure save growth over multiple seasons.

| Order | Evidence and files | Done when |
| --- | --- | --- |
| Academy | Follow `src/data/academyProspect.ts` through `src/systems/freeagency.ts` and `src/data/playerCareer.ts`. Test in `tests/systems/freeagency.test.ts` and `tests/systems/playerCareer.test.ts`. | A signed graduate can leave, return, score and win six seasons later. A young recruit, unused squad member, different Academy or losing finalist gets no winner’s line. |
| Drought | Use the accepted fixture and credited starts in `src/systems/matchday.ts` and `src/systems/stats.ts`. Test in `tests/systems/matchday.test.ts` and `tests/systems/stats.test.ts`. | Runs of 11, 12 and 13 scoreless starts select silence, exact and generic drought wording respectively on the next try. Simulated starts count. A bench try resets it. A bye, injury, duplicate result or rewind cannot add a start. |
| Record | Align `src/systems/stats.ts`, `src/systems/playerTransfers.ts` and `src/ui/screens/history.ts`. Test the Trophies comparison in `tests/systems/stats.test.ts`. | Equalising stays quiet. Passing a complete high speaks once. A departed leader still counts, a transfer brings no prior-club tries, and Trophies agrees after rollover. Incomplete coverage suppresses the claim. |

Run `npx vitest run tests/systems/freeagency.test.ts tests/systems/playerCareer.test.ts tests/systems/matchday.test.ts tests/systems/stats.test.ts tests/systems/leagueCareer.test.ts`. Compare watched, simulated and resumed careers for the same accepted events. Only after parity add the corresponding cue and replay the listening comparison.

## Every game-changing PR

- [ ] Run `npx tsc --noEmit -p tsconfig.tools.json`, `npx vitest run`, `npm run build`, `npm run e2e:perf -- --budget` and `npm run e2e:perf -- --native --budget`. Require green checks and unchanged budgets.
- [ ] Compare three cold and three warm pairs per device. Pilot caps are 500,000 encoded bytes, 12 MB of decoded and reserved speech, two concurrent voice loads, zero retained buffers after teardown, ≤100 ms added hand-off, ≤2 ms p95 frame interval increase and ≤150 ms p95 start for ready cues. Check ten matches for growth and new stalls. Track total game memory and installed size separately.
- [ ] Update Features under Recently added, roadmap, relevant specs and evidence with actual availability. Request a fresh independent checker on the final SHA, record the provider and verdict, and require green check, WebKit shards and aggregate plus QA. Keep private takes out of uploads and production tags under Leon’s release process.
