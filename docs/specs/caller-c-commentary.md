# Big Coach · Caller C remembers your players

[Roadmap](../hub/roadmap.md#designs-and-ideas) · [Implementation plan](../superpowers/plans/2026-12-24-caller-c.md) · [Existing voice experiment](voice-commentary-spike.md)

**24 December 2026 · Direction selected by Leon. Pilot proposed.** No change to the live game. Evidence comes from the three-way listening session and Leon's follow-up about player names, career history and performance. Code references use [main at ea346f8fd](https://github.com/ch-leon/nrl-sim/tree/ea346f8fdb2d6589378719f567168bb6c8fed322).

## What a coach should hear

Finn Marlow has played six games without scoring. On the last tackle he ducks through a gap. The crowd lifts. Only when the referee awards the try does the caller say **“Marlow! His first career try!”** If Finn scores again after half-time, the caller leaves the first-try line alone. On his third, the call changes again. The coach hears the career they’ve built.

Keep Caller C’s local footy delivery. Give the play room to breathe. Save the cheek for the moment after the score, and let the crowd take over when the picture moves on. Follow the [game tone](../hub/tone.md). The 20-second audition demonstrates delivery. In play each call must earn its place independently.

| Decision | Status and reason |
| --- | --- |
| Caller C, Straight Cooked | Selected after A, B and C called the same passage. Keep the lift on the break and the chuckle after the try. |
| **First career try only** | Leon’s explicit choice on 24 December. Use the player’s recorded career across clubs and seasons. Promotion, a new club or a new division never renews it. Drop “first in the top grade” entirely. |
| Names plus match and career history | Explore the three moments below. Reduce content if the game suffers. Keep the story in each call even if the surname has to go. |
| Delivery, coverage, volume, limits and rollout | Proposals for testing. No public default, download size, new setting or mass recording commitment has been approved. |

## The three calls to prove

All examples are new audition scripts. The pilot uses real catalogue identities in controlled fixtures. Any of the three can earn any of the three calls.

| Moment | Required evidence at the awarded try | Full take | Short or unnamed fallback |
| --- | --- | --- | --- |
| First career try | Known pre-match career tries = 0 and scorer’s try count now = 1 | “Marlow! His first career try!” | “His first career try!” |
| Hundredth game | 99 credited games before kick-off, in the frozen starting nine, first try this match | “Barrow! A try in his hundredth game!” | “A try in his hundredth!” |
| Hat-trick | Same scorer’s third awarded try this match, including bonus tries once each | “Sampson’s got three! They’ll have nightmares about him tonight.” | “That’s his hat-trick!” |

The hundredth-game line here celebrates **scoring** on the occasion. No invented score or automatic announcement for a non-scoring starter. A future pre-match mention for a non-scorer is a separate choice. If the long Sampson take exceeds four seconds, test “Sampson’s got three!” and leave the joke in the listening study.

### Facts before flair

- Start with watched Australian League Career fixtures, regular rounds and finals, at home and away. Use the coached club for career assertions. A rival may earn a match-only hat-trick. Leave trials, cups, Card Week, the prologue, standalone scenarios, simulations without a viewer and other packs outside this pilot. Keep existing modes intact. Earlier games still count exactly as the saved tally counts them.
- Freeze the pre-result facts for the fixture. [Career stats](../../src/systems/stats.ts) credit a game to a starter only. An interchange player can score, including a first try or hat-trick. A reserve on 99 games does not reach 100 by coming on. A bench try counts in career tries even if games is zero.
- Resolve the event against the [frozen sheet](../../src/sim/matchActors.ts), including the bench, using side and player ID. Never infer a scorer from the current slot occupant or split the commentary text. Without a valid ID, allow only a unique exact legacy match on that side. Reject an explicit ID absent from that side. An unresolved actor gets a generic try.
- Track match tries by side and ID. Use the existing [Commentator](../../src/match/view/commentary.ts) count after the event. Never count possession, replay frames, the conversion or the celebration a second time. A fourth try is not another hat-trick. Only a qualified try event can trigger these three lines.
- Missing history means unknown. Never use `?? 0` to assert a first. Use valid recorded game and try totals from [supported saves](../../src/core/save.ts). If a tally is missing or unreliable, suppress the affected career claim. Do not change the existing save-version boundary. No alternative stat ledger or save migration in the pilot.
- Resolve speech separately from identity. Match the current frozen name to an approved pronunciation. Use a full-name alias table for the three pilot players. For a renamed player with no match, use the unnamed line. If two active squad members share a surname, prefer an unambiguous approved full name or omit the name. Never pronounce a prior name, upload a save, or send typed names to a voice service.
- A valid fact survives missing audio. For an eligible ranked moment try its named recording, then its unnamed recording, then a generic current-event clip, then silence. Never append a late name. The existing on-screen information remains available.

### What wins the microphone

One voice, one winning call per frame. At a try choose hat-trick, first career try, hundredth-game try, confirmed coach payoff, then ordinary try, in that order. A first career try in game 100 gets one first-try call. A coach payoff requires the coached side’s confirmed `playHit === 'try'` for that play. A coach opening the tray or an AI move is insufficient. No commentary about the final result before confirmation.

| Playback | Proposed rule |
| --- | --- |
| ×1 and ×2 | Up to 4 s per call. Priority 1 for a clean break, 2 for scores, 3 for stoppages, 4 for results. Only a higher priority can interrupt. |
| ×4 and ×8 | Keep match speed. Drop priority 1. Limit scores to 3 s and 2.5 s respectively. Allow up to 4 s at breaks and results. Cancel a now-ineligible call on a speed change. |
| Repeats | Once per player per milestone per fixture. Leave at least 8 real seconds between routine break calls. Rotate eligible lines using a stable fixture/event key. Avoid the last variant when another fits. Scores bypass the routine cooldown. |
| Pause, replay, Skip, save and exit, hidden app, mute or audio stall | Cancel immediately, restore crowd and music gains, clear pending speech. No backlog. During resume rebuild counts silently up to the saved tick. Only fresh events speak. |

Preserve stock and phone voice behaviour. The pilot has its own Developer settings choice, **Caller C**, off on a fresh install and after Reset all. Select before watching. Use the existing master volume and mute. Never fall back to a different speaker mid-game. Dialogue must never delay the simulation, coach prompt, replay, results, save or exit.

## How much to record

**First listening study.** For each line compare a complete take with the same words joined at the pause after the surname. Record “Marlow! His first career try!”, “Barrow! A try in his hundredth game!” and “Sampson! That’s his hat-trick!” for this test. Compare matched speech levels, effects and timing blind on phone speaker and headphones. Listen for a pitch jump, a clipped consonant or a mismatched emotion. Keep complete takes for any audible seam. An approved pronunciation is required for each new surname.

**Playable pilot.** Nine complete named calls (three names × three moments), three unnamed equivalents, one ordinary try, one clean break and one confirmed coach payoff. **15 clips total.** Put the three separated surname takes in the offline listening study only. Record speech dry, then mix with the existing crowd and effects during playback. Retain private originals outside Git. Record approved source, script, contributor, commercial distribution clearance and encode settings before packaging. The [CC0 effects decision](../project/records/decision-log/sound-effects-are-cc0-recordings.md) remains unchanged. A casting audition establishes preference, not distribution rights.

**Only after a successful pilot.** Consider full named calls for all 91 surnames in the [opening catalogue](../../src/content/career/players.v1.ts), with intake, other regions and custom names audited separately. Prefer three good milestone takes per surname over six variations of every routine touch. Extend to a break against a former club, a debut, a late change of lead or an academy player winning a premiership only when the game has reliable evidence for every part of the line. Keep a second caller and alternate dialects outside this decision.

## Size, memory and the order of cuts

[Measurements](../status/2026-12-24-caller-c-sizing.md) distinguish encoded storage from live memory. The **proposed** pilot budgets are 0.5 MB of additional encoded speech and 12 MB of decoded samples, including active and reserved buffers. For scale, aim for 20 MB of resident samples and a hard 24 MB allocation limit including in-flight reservations. These are decimal MB. Track whole-process memory separately.

| Option | Audio only, estimated | Decision |
| --- | ---: | --- |
| 15 pilot calls averaging 3 s | 0.34 MB | Listen in a real match first. |
| 273 named calls averaging 3 s plus 6 shared calls | 6.35 MB | Candidate if named lines are convincing. Load a subset per match. |
| 1,396 clips from the earlier broad concept | 25.9 MB | Comparison only. Loading every clip would require about 647 MB of decoded samples at 48 kHz. |

**Keep the initial game light.** The existing [web build](../../vite.config.ts) excludes commentary from initial offline caching. The [native build](../../capacitor.config.ts) copies bundled assets even if disabled. Stage pilot recordings in an explicitly enabled test build only. A large optional library would need its own versioned download, verified free space, progress, cancel, retry, offline reuse, removal and safe rollback after interrupted updates. Test both native storage and web cache eviction before offering it. No required network at kick-off. A switch that only silences bundled recordings saves no install space.

**Keep playback light.** Load common calls first, then relevant names from both sheets. Only a starter on 99 needs the hundredth call. Warm a hat-trick at two tries if it is not ready. Limit concurrent decodes to two, reserve bytes first, protect playing clips, evict unused clips and release the cache on teardown. No blocking file work or network wait in the event loop. Skip an unready call. Cache failures must never prevent play.

**If the test fails**, first fix decode bursts, leakage or bad scheduling. Reduce preloaded sounds and move rare files out of the initial download. Then cut duplicate routine variants, long jokes and rarely heard names, retaining an unnamed version of all three milestones. If a name sounds stitched, cut the join. If the small pilot still hurts the game, keep it off. Re-run the same test after each change. A smaller download alone does not fix excess decoded memory.

## Done when

1. Leon can play the same fixture off and on, hear all three named moments in controlled examples and compare a full call with a joined call. The caller is understandable above the crowd and responds to the correct event. No routine joke obscures the next scoring play.
2. All [acceptance cases and paired performance checks](../superpowers/plans/2026-12-24-caller-c.md#acceptance-and-performance) pass on the tested build. Report the raw comparison, including failures. No change to results, stats, save content or RNG. No commentary requests when off.
3. Record a **keep, trim or stop** verdict with Leon’s listening feedback and physical phone results. Passing a desktop check alone leaves the pilot open. Public settings, larger packs, coverage and defaults remain open until that verdict.

**Related work.** Builds on [#981](https://github.com/ch-leon/nrl-sim/issues/981) and [#982](https://github.com/ch-leon/nrl-sim/pull/982). Uses [#1772](https://github.com/ch-leon/nrl-sim/pull/1772) for the mix and [#1708](https://github.com/ch-leon/nrl-sim/issues/1708) for performance context. [#446](https://github.com/ch-leon/nrl-sim/issues/446) mentions voice preferences. This proposal leaves that broader question open.
