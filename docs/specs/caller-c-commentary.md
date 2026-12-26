# Big Coach · Caller C remembers your players

[Roadmap](../hub/roadmap.md#designs-and-ideas) · [Implementation plan](../superpowers/plans/2026-12-24-caller-c.md) · [Existing voice experiment](voice-commentary-spike.md)

**Next proposal** — [Career stories](caller-c-career-stories.md) builds on the three pilot milestones after the full-match phone checks.

**Edited names · 25 December** — With Caller C enabled in a private build, use the [nickname picker](caller-c-career-stories.md#spoken-nicknames-in-the-player-editor) to select and preview a spoken name. Automatic keeps the original unnamed fallback for unrecognised names.

**24 December 2026 · Reusable names selected by Leon. Private developer pilot.** No change to the live game. Evidence comes from the three-way listening session and Leon's follow-up about player names, career history and performance. Code references use [main at ea346f8fd](https://github.com/ch-leon/nrl-sim/tree/ea346f8fdb2d6589378719f567168bb6c8fed322).

## What a coach should hear

Finn Marlow has played six games without scoring. On the last tackle he ducks through a gap. The crowd lifts. Only when the referee awards the try does the caller say **“Marlow! His first career try!”** If Finn scores again after half-time, the caller leaves the first-try line alone. On his third, the call changes again. The coach hears the career they’ve built.

Keep Caller C’s local footy delivery. Give the play room to breathe. Save the cheek for the moment after the score, and let the crowd take over when the picture moves on. Follow the [game tone](../hub/tone.md). The 20-second audition demonstrates delivery. In play each call must earn its place independently.

| Decision | Status and reason |
| --- | --- |
| Caller C, Straight Cooked | Selected after A, B and C called the same passage. Keep the lift on the break and the chuckle after the try. |
| **First career try only** | Leon’s explicit choice on 24 December. Use the player’s recorded career across clubs and seasons. Promotion, a new club or a new division never renews it. Drop “first in the top grade” entirely. |
| Names plus match and career history | Explore the three moments below. Reduce content if the game suffers. Keep the story in each call even if the surname has to go. |
| Reusable surname recordings | Selected on 24 December after Leon found all three comparisons acceptable and preferred the saving. Keep the pause after the name. |
| Wider coverage, volume, limits and rollout | Proposals for testing. No public default, download size, new setting or mass recording commitment has been approved. |

## The three calls to prove

All examples are new audition scripts. The pilot uses real catalogue identities in controlled fixtures. Any of the three can earn any of the three calls.

| Moment | Required evidence at the awarded try | Joined call | Short or unnamed fallback |
| --- | --- | --- | --- |
| First career try | Known pre-match career tries = 0 and scorer’s try count now = 1 | “Marlow! His first career try!” | “His first career try!” |
| Hundredth game | 99 credited games before kick-off, in the frozen starting nine, first try this match | “Barrow! A try in his hundredth game!” | “A try in his hundredth game!” |
| Hat-trick | Same scorer’s third awarded try this match, including bonus tries once each | “Sampson! That’s his hat-trick!” | “That’s his hat-trick!” |

The hundredth-game line here celebrates **scoring** on the occasion. No invented score or automatic announcement for a non-scoring starter. A future pre-match mention for a non-scorer is a separate choice.

### Facts before flair

- Start with watched Australian League Career fixtures, regular rounds and finals, at home and away. Use the coached club for career assertions. A rival may earn a match-only hat-trick. Leave trials, cups, Card Week, the prologue, standalone scenarios, simulations without a viewer and other packs outside this pilot. Keep existing modes intact. Earlier games still count exactly as the saved tally counts them.
- Freeze the pre-result facts for the fixture. [Career stats](../../src/systems/stats.ts) credit a game to a starter only. An interchange player can score, including a first try or hat-trick. A reserve on 99 games does not reach 100 by coming on. A bench try counts in career tries even if games is zero.
- Resolve the event against the [frozen sheet](../../src/sim/matchActors.ts), including the bench, using side and player ID. Never infer a scorer from the current slot occupant or split the commentary text. Without a valid ID, allow only a unique exact legacy match on that side. Reject an explicit ID absent from that side. An unresolved actor gets a generic try.
- Track match tries by side and ID. Use the existing [Commentator](../../src/match/view/commentary.ts) count after the event. Never count possession, replay frames, the conversion or the celebration a second time. A fourth try is not another hat-trick. Only a qualified try event can trigger these three lines.
- Missing history means unknown. Never use `?? 0` to assert a first. Use valid recorded game and try totals from [supported saves](../../src/core/save.ts). If a tally is missing or lower than the recorded season total, suppress the affected career claim. Do not change the existing save-version boundary. No alternative stat ledger or save migration in the pilot.
- Resolve speech separately from identity. When set to Automatic, match the current frozen name to an approved pronunciation. Use a full-name alias table for the three pilot players. For a renamed player with no match, use the unnamed line. If two active squad members share a surname, prefer an unambiguous approved full name or omit the name. Never pronounce a prior name, upload a save, or send typed names to a voice service.
- A valid fact survives missing audio. For an eligible ranked moment try its named recording, then its unnamed recording, then a generic current-event clip, then silence. Never append a late name. The existing on-screen information remains available.

### What wins the microphone

One voice, one winning call per frame. At a try choose hat-trick, first career try, hundredth-game try, confirmed coach payoff, then ordinary try, in that order. A first career try in game 100 gets one first-try call. A coach payoff requires the coached side’s confirmed `playHit === 'try'` for that play. A coach opening the tray or an AI move is insufficient. No commentary about the final result before confirmation.

| Playback | Proposed rule |
| --- | --- |
| ×1 and ×2 | Up to 4 s per call. Priority 1 for a clean break, 2 for scores, 3 for stoppages, 4 for results. Only a higher priority can interrupt. |
| ×4 and ×8 | Keep match speed. Drop priority 1. Limit scores to 3 s and 2.5 s respectively. Allow up to 4 s at breaks and results. Cancel a now-ineligible call on a speed change. |
| Repeats | Once per player per milestone per fixture. Leave at least 8 real seconds between routine break calls. The pilot has one take per key. Scores and rulings bypass the routine cooldown. Rulings still yield to scores. |
| Pause, replay, Skip, save and exit, hidden app, mute or audio stall | Cancel immediately, restore crowd and music gains, clear pending speech. No backlog. During resume rebuild counts silently up to the saved tick. Only fresh events speak. |

Preserve stock and phone voice behaviour. The pilot has its own Developer settings choice, **Caller C**, off on a fresh install and after Reset all. Select before watching. Use the existing master volume and mute. Never fall back to a different speaker mid-game. Dialogue must never delay the simulation, coach prompt, replay, results, save or exit.

## How much to record

**Listening decision.** Leon heard three blind comparisons with the same words, crowd and speech levels. All sounded fine to him. He chose one reusable recording per surname for the storage saving. Keep whole takes as an offline reference. Check each new pronunciation and compare on a phone before expanding.

**Playable pilot.** Thirty-three names, three milestones and twenty general calls and reactions make **56 files** in the [26 December private trial](caller-c-career-stories.md#an-ordinary-saturday). Schedule both parts on the same audio clock, leaving 130 ms before the first-try phrase, 190 ms before the hundredth-game phrase and 220 ms before the hat-trick. If only the milestone fits or the name is missing, play the milestone by itself. If the milestone is missing, skip the name too. Stop both sources together. Mix dry takes with the existing crowd during play. The [credits](../audio-credits.md) distinguish this private trial from CC0 effects. Distribution clearance remains open.

**Only after a successful pilot.** Consider one pronunciation per surname across the 91 surnames in the [opening catalogue](../../src/content/career/players.v1.ts), with intake, other regions and custom names audited separately. Extend to a break against a former club, a debut, a late change of lead or an academy player winning a premiership only when the game has reliable evidence for every part of the line. Keep a second caller and alternate dialects outside this decision.

## Size, memory and the order of cuts

[Measurements](../status/2026-12-24-caller-c-sizing.md) distinguish encoded storage from live memory. The **proposed** pilot budgets are 0.5 MB of additional encoded speech and 12 MB of decoded samples, including active and reserved buffers. For scale, aim for 20 MB of resident samples and a hard 24 MB allocation limit including in-flight reservations. These are decimal MB. Track whole-process memory separately.

| Option | Audio only | Decision |
| --- | ---: | --- |
| Nine original clips | 111,278 bytes measured | Original comparison. |
| Twelve trial clips | 139,105 bytes measured | Earlier comparison. |
| Sixteen trial clips | 167,952 bytes measured | Private open-play trial only. |
| Possession trial, 26 clips | 320,398 bytes measured | Includes eight explanations, two play-on cuts and an updated knock-on reaction. |
| Nickname trial, 56 clips | 498,031 bytes measured | Adds 30 spoken nicknames for 177,633 bytes. |
| 91 names plus three milestones | 0.81 MB estimated | Compare with 6.17 MB for 273 complete lines. Both exclude general calls. |
| 1,396 clips from the earlier broad concept | 25.9 MB | Comparison only. Loading every clip would require about 647 MB of decoded samples at 48 kHz. |

**Keep the initial game light.** The existing [web build](../../vite.config.ts) excludes commentary from initial offline caching. The [native build](../../capacitor.config.ts) copies bundled assets even if disabled. Stage pilot recordings in an explicitly enabled test build only. A large optional library would need its own versioned download, verified free space, progress, cancel, retry, offline reuse, removal and safe rollback after interrupted updates. Test both native storage and web cache eviction before offering it. No required network at kick-off. A switch that only silences bundled recordings saves no install space.

**Keep playback light.** Load eight core calls, then only eligible names from the two frozen sheets, then routine calls. Reserve each verified duration plus 80 ms for AAC padding and resampling, capped at four seconds. Keep the 12,000,000-byte pool limit even at higher device sample rates. Each name covers all milestones. Limit concurrent loads to two, reserve bytes first, skip any file that cannot fit and release the cache on teardown. Revisit eviction for larger sets. No blocking file work or network wait in the event loop. Skip an unready call. Cache failures must never prevent play.

**If the test fails**, first fix decode bursts, leakage or bad scheduling. Reduce preloaded sounds and move rare files out of the initial download. Then cut duplicate routine variants, long jokes and rarely heard names, retaining an unnamed version of all three milestones. If a name sounds stitched, cut the join. If the small pilot still hurts the game, keep it off. Re-run the same test after each change. A smaller download alone does not fix excess decoded memory.

## Done when

1. Leon can play the same fixture off and on, hear all three named moments in controlled examples and compare a full call with a joined call. The caller is understandable above the crowd and responds to the correct event. No routine joke obscures the next scoring play.
2. All [acceptance cases and paired performance checks](../superpowers/plans/2026-12-24-caller-c.md#acceptance-and-performance) pass on the tested build. Report the raw comparison, including failures. No change to results, stats, save content or RNG. No commentary requests when off.
3. Record a **keep, trim or stop** verdict with Leon’s listening feedback and physical phone results. Passing a desktop check alone leaves the pilot open. Public settings, larger packs, coverage and defaults remain open until that verdict.

**Related work.** Builds on [#981](https://github.com/ch-leon/nrl-sim/issues/981) and [#982](https://github.com/ch-leon/nrl-sim/pull/982). Uses [#1772](https://github.com/ch-leon/nrl-sim/pull/1772) for the mix and [#1708](https://github.com/ch-leon/nrl-sim/issues/1708) for performance context. [#446](https://github.com/ch-leon/nrl-sim/issues/446) mentions voice preferences. This proposal leaves that broader question open.
