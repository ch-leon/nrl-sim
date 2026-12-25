# Caller C · listening and sizing evidence

24 December 2026 · [Spec](../specs/caller-c-commentary.md) · [Test plan](../superpowers/plans/2026-12-24-caller-c.md#acceptance-and-performance)

## Evidence available now

Leon preferred C (Straight Cooked) in a level-matched comparison of three callers on the same scripted 20-second play. A, B and C used the same effects from [PR #1772](https://github.com/ch-leon/nrl-sim/pull/1772), with speech matched to −19 LUFS. C was the performance with a chuckle after the try and “We’ll never hear the end of it.” The reference is the final C mix from the owner's local casting session, SHA-256 `672d4a4e1f5988d8d25980ec894c296fa11be8abcc2cc1171b72a1fbea7718d8`. Preserve the original dry recording and voice reference privately. No casting media is included in this change.

The comparison UI ran in desktop Chromium and WebKit. The audition did not include a player's name. The [private pilot](#private-playback-pilot) below follows the separate surname comparison. Physical phone performance and distribution clearance remain open.

## Measurement method

Reviewed the encoder, playback code and roster on [ea346f8fd](https://github.com/ch-leon/nrl-sim/tree/ea346f8fdb2d6589378719f567168bb6c8fed322). The existing 20 stock files total 322,337 bytes. The opening catalogue contains 816 names with 91 distinct surnames, including the two separately imported players. This count excludes custom renames and does not establish coverage of future intakes.

The casting study took four excerpts of each length from the dry C take, at 0.8, 5.8, 11.3 and 15.8 seconds. FFmpeg settings match [stock speech](../../scripts/generate-commentary-placeholders.mjs). To reproduce, point CALLER_WAV at that private take or use a new approved dry line collection and label the difference.

```sh
out=$(mktemp -d)
for start in 0.8 5.8 11.3 15.8; do
  for seconds in 1.5 3; do
    ffmpeg -nostdin -v error -ss "$start" -i "$CALLER_WAV" -t "$seconds" \
      -ac 1 -ar 32000 -c:a aac -b:a 56k -movflags +faststart "$out/$start-$seconds.m4a"
  done
done
wc -c "$out"/*.m4a
```

Desktop WebKit decoded each file with `AudioContext({ sampleRate: 48000 })` and `decodeAudioData`. Count samples as `buffer.length × buffer.numberOfChannels × 4` bytes. All eight decoded to mono at 48 kHz. The 32 kHz encode does not determine playback allocation.

| Seconds | Encoded bytes in start order | Mean bytes | Decoded bytes per clip |
| ---: | --- | ---: | ---: |
| 1.5 | 11,907 / 12,014 / 11,974 / 11,958 | 11,963.25 | 288,000 |
| 3 | 22,683 / 22,929 / 22,744 / 22,648 | 22,751 | 576,000 |

## Projections, not measured builds

| Inventory | Estimated compressed audio | If all decoded together at 48 kHz |
| --- | ---: | ---: |
| 15 × 3 s | 0.34 MB | 8.64 MB |
| 91 surnames × 3 calls, plus 6 shared, all 3 s | 6.35 MB | 160.70 MB |
| 546 × 1.5 s plus 850 × 3 s | 25.87 MB | 646.85 MB |
| 40 × 3 s resident subset | 0.91 MB | 23.04 MB |

Decimal MB. Add 22,751 bytes per three-second take and 11,963.25 per short take for these projections only. Measure each real asset after trimming and encoding. At four seconds each, 15 mono clips would use 11.52 MB of samples at 48 kHz. On a device with a higher rate, admit fewer clips. File headers are included in the encode samples. Package overhead, JavaScript, manifest, temporary decode buffers, driver allocations and other sounds are outside those sample totals.

**What would change the recommendation?** A natural joined call could reduce duplicate speech. A poor join favours fewer complete recordings. Loading every named line would exceed the proposed memory limit even if the download looks small. Recheck the installed build size, working memory, thermal behaviour and frame times with the paired phone test before expanding.

## Stage 1 player names

**Listening decision recorded on 24 December 2026.** Built against the plan at `164cc905e`. The approved C mix matched the checksum above. The original OpenAI Sound casting voice recorded three whole calls, three isolated surnames and three separate milestone phrases in a dry session. Each test pair has identical words and crowd timing, with speech matched to −19 LUFS. Joined samples use a natural pause of 130–220 ms after the separate name recording. These are edited samples, not the game scheduling separate clips.

| Reel start | Spoken text, A then B | Whole M4A | Name M4A | Phrase M4A |
| --- | --- | ---: | ---: | ---: |
| 0 s | “Marlow! His first career try!” | 22,578 B | 9,955 B | 13,129 B |
| 10 s | “Barrow! A try in his hundredth game!” | 23,898 B | 7,576 B | 15,502 B |
| 20 s | “Sampson! That’s his hat-trick!” | 21,349 B | 7,820 B | 11,399 B |
| Total | | 67,825 B | 25,351 B | 40,030 B |

The three joined examples total 65,381 bytes, just 2,444 bytes smaller than the three whole lines. If a single take of every name worked with all three phrases, the 91-surname version would need 94 recordings instead of 273. Extrapolating only these nine measured files gives **0.81 MB joined or 6.17 MB whole**, excluding shared fallback calls, any extra emotional variants, delivery and manifest overhead. This estimate assumes matching inflection across all combinations. The trial only compares three pairs. A different recording of the name for each mood would reduce the saving.

The comparison player and 30-second reel are private local listening assets in the Big Coach Sound Trial’s Name-Test folder. The mixed WAV SHA-256 is `87d13505719b68d80dbfc69b9272db607b1b944d73e0cc43500d11037ad24e97`. The answer order stays in the player. No audio, reference IDs or continuation files are in the repo.

- Checked the six edited calls by ear with and without the crowd. A/B order is fixed for each pair across the reel and player. The browser version can switch the crowd off and records picks locally.
- Desktop Chromium and WebKit at 375 × 812 passed playback controls, individual takes, pair selection, source reveal, preference and note retention after reload, and horizontal fit. Desktop WebKit decoded all nine mono AAC files at 48 kHz, totalling 3,269,184 bytes of audio samples. The MP3 decoded to 30 seconds.
- Leon said all the comparisons sounded fine and chose the reusable option for the space saving. He did not specify the listening devices. The original full takes stay available for reference. No further casting required for these three names.

## Private playback pilot

24 December 2026 · Local build on macOS 27.2, based on `b939d24f7`. [Manifest](../../scripts/caller-c-lines.json) SHA-256 `935b6b897a6b5adaa1842237ddf5b9dc0364c1980d372f52d9d1d6a6ee8aa245`. The [test commands](../superpowers/plans/2026-12-24-caller-c.md#acceptance-and-performance) need Node 22. The private build also needs ffprobe and the nine local files in `CALLER_C_DIR`. Start with a regular AU League Career and select Caller C in Developer settings before watching the first league round. Trials stay silent. The default remains off.

| Check | Observation |
| --- | --- |
| Encoded inventory | Three names and three milestone phrases use 65,381 bytes. The three general calls add 45,897 bytes. All nine checked at 111,278 bytes total against a 500,000 byte ceiling. An empty directory failed on the missing Barrow take. |
| Ordinary build | Comparing an archive of `b939d24f7` with the edited tree using the same local Vite toolchain, 116 files in each. Total bytes rose from 9,861,778 to 9,867,018, a 5,240 byte increase. The repository bundle checker measured 1,398,654 → 1,400,602 bytes across compressed JS and CSS, up 1,948 bytes. The initial load increased by 1,915 bytes. Both builds already exceed the 590 KB warning line. Installed size remains unmeasured. |
| Private and release builds | The opt-in build contained 125 files and 9,978,522 bytes. No Caller C recordings in the normal build, a release build with the pilot flag set, a closed native test build with that flag set, or the pilot service worker precache. A private build missing its source directory failed before packaging. |
| Desktop audio | With all three names, Chrome and WebKit scheduled all nine pairs at 48 kHz with the chosen gaps. Peak simultaneous loads were two. Decoded mono samples totalled 2,680,804 bytes in Chrome and 2,681,280 in WebKit. These figures exclude other game sounds, driver buffers and decoder overhead. |
| Listening player | The local Name-Test folder includes Caller-C.html. All nine buttons and Stop worked offline in Chrome and WebKit at 375 × 812. This player isolates dry speech. |
| Watched match | [WebKit scenario](../../scripts/e2e-webkit/match/callerC.mjs), 844 × 390, career seed 552345057, first regular round away, match seed 766614070. All four runs reached the same award at tick 2449 and score 4–4. Zero requests when off or in preseason. Each enabled match loaded six shared recordings and one surname. The off and first-try runs also matched after Skip and return to Club on the settled result, week, cash, squad season and career tallies and RNG seed. |
| Controlled histories | The same scoring player was set to Marlow with six games and no tries, Barrow starting on 99 games with five tries, or Sampson with two tries primed in the commentator. Confirmed playback starts for the intended pair in each run. The first version of the test omitted the score when priming Sampson, so he got the first-try call. Supplying the score and asserting two prior tries fixed the test. |

**Other checks.** TypeScript, the normal game build, 9,937 tests across 789 files and the four private WebKit scenarios passed locally. The developer switch was reachable in desktop WebKit at 568 × 320 and the selected value persisted in browser storage. The ordinary web and obfuscated native bundles both passed the required Chromium performance budgets with the pilot off. In the preseason benchmark the match hand-off took 432 ms and 386 ms respectively. Neither run had a frame over 100 ms in the sampled windows. The instrumented web build reported a 1,371 KB bundle warning. This benchmark does not measure active commentary.

### Short desktop comparison with speech active

Three fresh browser pairs in desktop WebKit on the same machine used the first-try scenario above, at ×1 with audio already decoded. Each window began 20 ticks before the award and continued for 30 seconds after the award check. The simulation advanced from tick 2429 to 3139 in all six runs. The named call started once per enabled run. Timing used real animation frames and `performance.now()`. An earlier attempt using the scenario’s mocked browser clock produced artificial 16 ms intervals and was discarded.

| Run order | Off p95 / peak | On p95 / peak | Frames over 100 ms, off / on |
| --- | ---: | ---: | ---: |
| Off then on | 16 / 62 ms | 22 / 123 ms | 0 / 1 |
| On then off | 15 / 25 ms | 15 / 49 ms | 0 / 0 |
| Off then on | 16 / 23 ms | 15 / 27 ms | 0 / 0 |

Median paired p95 difference was 0 ms. The 123 ms frame did not repeat. The full test suite was active in the background and its load varied. Treat these figures as a desktop spot check. Repeat under controlled conditions before deciding whether any clips need trimming.

**Still open.** A primed count does not exercise a real mid-match save. Compare the full event log, stats, progression, save and RNG through resume, and collect paired frame times, memory, thermal behaviour and listening feedback on physical phones. General performance checks run with the pilot off. No expansion, public rollout or production tags.

## 25 December · iPhone playtest follow-up

**Reported by Leon.** The private preview repeatedly returned to the title screen and the match he reached was laggy. Treat this as a failed physical playtest. There is no phone crash log, confirmed trigger or completed on-device retest yet. Keep expansion on hold.

**Coverage gap.** The original desktop WebKit tests ran under automation. The [music guard](../../src/fx/titleMusic.ts) also suppresses [general sample loading](../../src/fx/audio.ts) there. Those runs exercised speech without the normal music and effects load. The two concurrent loads reported for the voice cache remain accurate for that cache alone. They did not bound the whole engine.

**Reproduction.** On the original local HTTP preview of `c5c8f4965`, a fresh WebKit session reached the first regular match after four weeks with one document load and no page error. A synthetic Marlow save and live record from that fixture at tick 2260 allowed a repeatable resume shortly before the award at 2449. The comparison used desktop WebKit at 844 × 390, DPR 3, ×1 speed. For the full-mix baseline a local test route enabled the game's audio guard in the automated browser. A probe counted pending Web Audio decodes, summed the returned sample lengths × channels × 4 and observed buffer-source starts. Bytes below are cumulative decoded PCM for this short test, not peak process memory or a device memory limit.

| First 12.7 s after match controls appeared | Decoded buffers | Peak concurrent decodes | Sample bytes | Frame p95 / longest |
| --- | ---: | ---: | ---: | ---: |
| Normal automation, speech only | 7 | 2 | 2,337,216 | 25 / 44 ms |
| Original preview with music and effects enabled | 47 | 40 | 40,135,832 | 25 / 43 ms |
| Same audio, earlier player art and 1× render density | 47 | 40 | 40,135,832 | 25 / 33 ms |
| Isolated lighter preview, Caller C on | 15 | 2 | 13,786,176 | 25 / 43 ms |
| Isolated lighter preview, Caller C off | 8 | 2 | 11,448,960 | 25 / 46 ms |

**Private diagnostic only.** An isolated local copy capped combined loads at two, prioritised speech, omitted music, kept the crowd and selected match effects with one take each, and used the earlier art and 1× render density. Each launch used the same disposable in-memory save in a separate browser origin. Both versions played crowd bed, tackle and roar. Only the enabled version started Marlow and the first-try phrase. No media, save, network address or temporary server configuration is checked in. The ordinary game and original pilot are unchanged.

**Open.** The audio burst is confirmed. The cause of the title reset and lag is still unknown. The desktop samples show no change to p95. Compare the same passage on the affected iPhone with Caller C on and off, noting whether the page reloads, a message appears, or the game navigates back. Then isolate audio and rendering separately before applying a game-wide change.

### Follow-up on the title screen

Leon encountered the reset around Play Week, Skip or Back to Club after opening the preview inside an app. The exact control and browser engine remain unconfirmed. [Browser Back handling](../../src/ui/back.ts) adds a fragment when the match or a sheet opens and steps back through history when that layer closes. In a normal same-document transition the game stays loaded. We have no evidence yet that the app treated this as a page navigation.

On 25 December, desktop WebKit at 844 × 390 and DPR 3 played four matches from the lighter Marlow preview, tapping Skip and Back to Club and advancing with Play Week. Both versions settled in weeks 6, 7, 9 and 10 with one document load. The original lighter preview made seven browser Back calls during the sequence. An isolated second copy omitted browser Back handling and made zero. It keeps the in-game buttons and remembers the last test control in session storage on the device. A deliberate reload after tapping Skip displayed that control. Test progress resets on reload. No browser history or save handling in the game repository changed.

Try the same in-game buttons on the affected iPhone. If the issue recurs, note any page-reopened message and compare the same link in standalone Safari. A successful run in another browser alone cannot identify the cause. The separate lag report remains open.

### Sound check before the scoring play

Leon reported silence on the iPhone. The test fixture had sound on, and the Marlow asset was reachable. The old launcher forwarded a tap to Continue and [boot](../../src/main.ts) deferred career setup until a later frame. In desktop WebKit with a test double requiring an explicit user gesture to start Web Audio, the context was created after the tap ended. With no further gestures the game output meter stayed at zero. This reproduces one failure mode and does not establish the cause on the phone.

An isolated local preview now creates and resumes one AudioContext directly on **Check sound**, plays “Straight through!” (a whistle for crowd only), then resumes the same context on **Play the try** and passes it to [the engine](../../src/fx/audio.ts). It offers a retry if starting audio fails. A WebKit output meter on the same stricter test recorded nonzero sample peaks for the check (0.50) and the match (0.68). In a separate run the crowd bed, tackle, roar, surname and career phrase started. The control played the same effects without speech. Both stayed within two concurrent decodes. Replay worked at 568 × 320.

**25 December 2026 · iPhone sound check passed.** Asked whether “Straight through!” played before the match, Leon confirmed it worked and said he was happy. The preview remains local and temporary. Full-match audio on the phone, the title-screen resets and lag still need verification. No change to the shipping game.
