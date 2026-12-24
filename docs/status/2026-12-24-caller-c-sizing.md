# Caller C · listening and sizing evidence

24 December 2026 · [Spec](../specs/caller-c-commentary.md) · [Test plan](../superpowers/plans/2026-12-24-caller-c.md#acceptance-and-performance)

## Evidence available now

Leon preferred C (Straight Cooked) in a level-matched comparison of three callers on the same scripted 20-second play. A, B and C used the same effects from [PR #1772](https://github.com/ch-leon/nrl-sim/pull/1772), with speech matched to −19 LUFS. C was the performance with a chuckle after the try and “We’ll never hear the end of it.” The reference is the final C mix from the owner's local casting session, SHA-256 `672d4a4e1f5988d8d25980ec894c296fa11be8abcc2cc1171b72a1fbea7718d8`. Preserve the original dry recording and voice reference privately. No casting media is included in this change.

The comparison UI ran in desktop Chromium and WebKit. The audition did not include a player's name. No in-game Caller C build, commercial clearance, real phone performance, name pronunciations or listening verdict for joined words has been demonstrated.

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

**Ready for Leon’s listening test.** Built against the plan at `164cc905e`. The approved C mix matched the checksum above. The original OpenAI Sound casting voice recorded three whole calls, three isolated surnames and three separate milestone phrases in a dry session. Each test pair has identical words and crowd timing, with speech matched to −19 LUFS. Joined samples use a natural pause of 130–220 ms after the separate name recording. These are edited samples, not the game scheduling separate clips.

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
- Pending Leon’s ratings for each pairing on headphones and a phone speaker, pronunciation checks, and any objectionable gap, pitch or energy change. Keep whole takes as the pilot baseline until the comparison is judged. Distribution clearance, runtime scheduling, physical device performance and the 15-clip inventory remain unverified.
