# Spoken match commentary spike (#981)

[Caller C and player milestones](caller-c-commentary.md) is a private follow-up from 24 December 2026. Only an explicitly enabled developer build offers Caller C. Its nine local recordings stay separate from the stock files. The modes below describe the original experiment.

Open **Settings → Developer settings → Experiments → Spoken match commentary**.
The choice takes effect at the next watched match. Reset all returns it to Off.

| Mode | What you hear |
| --- | --- |
| Off (default) | The usual match audio. |
| Stock clips | Twenty short, generic calls. The recordings in this spike use placeholder speech. |
| Phone voice | The leading commentary line for the same moments, spoken by the device. It prefers an Australian English voice when the device has one. |

## Stock recordings

The recording script lists the exact lines. The clip manifest maps commentary keys
to recordings and sets their playback priority. To regenerate the placeholders,
run `node scripts/generate-commentary-placeholders.mjs` with FFmpeg built with
libflite. [Recording script](../../scripts/commentary-lines.json) · [Clip manifest](../../src/fx/commentaryClips.ts)

The placeholders were made offline using CMU Flite 2.2 and its US English
`kal16` diphone voice. Flite's BSD-like licence allows commercial use, and
the `kal16` source carries the corresponding CMU notice. The game ships
the generated speech files. The engine and voice model are build-time tools.
For the voice quality playtest, replace these recordings with an excited Australian footy caller
once a voice and terms permitting commercial distribution in a paid game
have been verified. [Flite licence](https://github.com/festvox/flite/blob/v2.2/COPYING)
· [kal16 voice notice](https://github.com/festvox/flite/blob/v2.2/lang/cmu_us_kal16/cmu_us_kal16.c)

The clips are AAC-LC in M4A, mono, encoded at a target of 56 kbps. They run
1.5–3.1 seconds and total 322,337 bytes (about 315 KiB). That's the cold
download when Stock clips first runs and about 315 KiB of additional media
in the Android build before APK packaging. The media is served separately from
the JS and CSS and excluded from the PWA precache. Only Stock clips fetches
these files.

## Playback

Playback takes the leading commentary line after the view has chosen it. Stock
mode fetches and decodes the clips when the watched match starts and skips an
event if its clip is still loading. Each frame offers a single call, with
higher-priority calls able to cut in. At ×4 and ×8 only tries, 40/20s, field
goals, sin bins and the break or result calls are eligible. The open-play
calls in that set also have a shorter time limit at higher speeds. The sim
runs at the selected pace while voice plays.

Both modes use the game's mute and volume. A separate crowd gain drops the bed
while a call plays and restores it when speech ends or is cancelled. Replay,
Skip, paused play and the catch-up stretch of a resumed match stay silent.

On iOS Safari, Web Audio resumes through the game's gesture listeners. Phone
speech also needs a gesture to prime it, such as picking Phone voice or tapping
to start the match after a reload. Safari can fill its voice list asynchronously,
so the app checks for an Australian voice on each call. The available voices
vary by device. A background tab stops speaking. When you return, only new
moments can trigger a call.
