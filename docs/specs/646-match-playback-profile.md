# Match playback profile at phone size

Exact `7bbba4bad05c9adc1491f00b7e0bf792174f3077`; production build (sourcemaps only), no app or budget diff. Same real regular-career opening trial in both arms: Budget FC vs Broken Hill Brollys, wind, fixture `au-career-3x8:trials:s1:i2:f0`, match seed 325011495, first tick 0. Played naturally to full time, including the half-time Continue control (unchanged tactics); no skip, timeline fast-forward, or sim input changes. Only the chosen presentation speed differed.

Local headless Chromium, 844×390 CSS px, DPR 2, real Phaser WebGL, CDP CPU ×4. Frame gaps use successive actual Phaser postrender timestamps; step from prestep, render from prerender. Cache counters are the game’s; texture staging is actual Canvas2D putImageData, upload is actual WebGL texImage2D/texSubImage2D with the mapped actor/contact dimensions. Upload function wall is synchronous API cost, not measured GPU completion. CDP sampled the heap and CPU; only forced GC after full-time outside timing. No claim for physical iPhone or independent runners.

| Metric | ×1 | ×2 |
|---|---:|---:|
| Real seconds from first render | 269.88 | 160.2 |
| Frame intervals | 16169 | 9588 |
| Median frame gap (ms) | 16.6 | 16.6 |
| p95 frame gap (ms) | 19.5 | 19.2 |
| p99 frame gap (ms) | 20.7 | 20.5 |
| p99.9 frame gap (ms) | 24.5 | 24.4 |
| Maximum frame gap (ms) | 278.6 | 281.4 |
| Gaps >100 ms | 2 | 2 |
| Gaps >100 ms after 2s | 0 | 0 |
| Warm p95 frame gap (ms) | 19.5 | 19.2 |
| Open play p95 frame gap (ms) | 19.5 | 19.2 |
| p95 Phaser step (ms) | 2.8 | 3.1 |
| p95 render-only wall (ms) | 0.9 | 0.9 |
| Median visible render-list children | 118 | 119 |
| Pose-cache hits / misses | 27518 / 28252 | 27506 / 28214 |
| Pose-cache miss % | 50.66 | 50.64 |
| Player WebGL uploads / second | 216.95 | 365.14 |
| Contact WebGL uploads / second | 5.73 | 8.72 |
| Total player WebGL uploads | 58550 | 58494 |
| Total contact WebGL uploads | 1547 | 1397 |
| Runner.history entries | 154 | 154 |
| Runner.history JSON UTF-8 bytes (not retained heap estimate) | 46233 | 46233 |
| History array still reachable after exiting and forcing GC? | False | False |

Exact gameplay signature and ordered event history matched: yes.

`{'score': {'home': 0, 'away': 0}, 'tick': 6411, 'half': 2, 'calls': 0, 'plans': 0, 'v': 44}`

No p95 playback row exists in the current checked-in budget. The existing separate perf step prints the longest frame of an early 15s ×4 window without a playback budget entry. No thresholds or scripts are changed in shipping source. Whole-page heap includes the game plus the probe’s own frame samples and WebGL tooling: raw growth cannot be attributed to the tiny history array. The exact event count/payload and weak-reference disposal are separate evidence.


## Decision

Keep the current warm playback, cache capacity and history policy. Motion after the first two seconds did not show a frame above 100 ms in either run. The roughly 51% miss rate is real, but the measured WebGL call time was about 0.05 ms per rendered frame or less on the CPU. This does not rule out different GPU costs on a handset. Whole-match history was the same 154 events (46,233 bytes serialized) and its array was no longer reachable after leaving the match and forcing garbage collection; neither that array nor its JSON length explains whole-page heap samples. Do not cap history based on this trace.

Both runs had two gaps above 100 ms in the first 0.45 seconds (roughly 121–124 ms and 279–281 ms). If this is visible on physical devices, profile first playback frames separately. Do not use this report to infer a result for Grounds setup, the first-match committing handler, or other advance-week performance checks.

## Reproduce

Use a disposable checkout of the [offline witness](https://github.com/ch-leon/nrl-sim/tree/5a43793eb7e7181ddc01c30d8c92777f7f5407f8), with macOS Chrome installed in the standard Applications location, the repository lockfile installed, and no real saves or account. The only shipping source is the pinned base. The witness adds a browser driver and analysis, not game behaviour.

```sh
npm ci
npm run build -- --sourcemap --outDir dist-baseline
RATE=4 SPEEDS=2,1 node playback.mjs dist-baseline
python3 report646.py
```

The final ×1 was captured in a second fresh browser process on the same Mac after the interrupted first run; both completed runs were full-length in isolated profiles. The seeds, result and ordered history hash match. The witness includes per-speed JSON summaries. Raw samples are benchmark artifacts, not shipped assets.

One fixture and one host are insufficient to choose a durable cross-runner acceptance threshold. This records the profiling part of [#646](https://github.com/ch-leon/nrl-sim/issues/646) without closing it or inventing a playback limit.
