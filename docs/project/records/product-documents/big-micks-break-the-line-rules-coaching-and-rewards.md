# Big Mick’s Break the Line — rules, coaching and rewards

[Project library](../../README.md) · [Product Documents](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

Approved on 2026-11-19. <b>Status: live and verified in web build 8f487ee, including main-screen Events and entry reminders.</b> Leon approved the combined carrying/defending gauntlet and the starting dates/rewards. The rules below describe the released implementation. Independent Claude review, required CI, full QA and all three deployed challenge journeys passed. [Play NRL Sim](https://ch-leon.github.io/nrl-sim/) and open <b>Club → Events · View all → Big Mick’s Break the Line</b>. The original League entry remains available. Release evidence is at the end of this page.

## Finding events and avoiding missed entries

<b>Live in build 8f487ee.</b> Requested on 2026-11-20 and delivered in [PR #752](https://github.com/ch-leon/nrl-sim/pull/752).

From the main <b>Club</b> screen, tap <b>Events · View all</b>, then the event’s <b>Entry details</b> button. The card names the events in your career and shows the nearest entry deadline or current status. The full list includes the Invitational and explains locked, booked, completed, cancelled and missed entries. The original cards remain under League.

| Opportunity | Last week to enter | When it happens |
| --- | --- | --- |
| Skills Camp | Week 4 | Away Week 5; back before Week 6 |
| Big Mick’s Showground | Week 5 | Away Week 6; back before Week 7 |
| Open Cup | Week 6 (entry closes before Week 7) | First tie Week 7 |
| Mick’s Invitational | Week 13; opens Week 9 after a Showground title | Away Week 14; back before Week 15 |

The card says <b>Closes this week</b> in the final entry week. If Play Week or fast-forward would close an open, unentered opportunity, a reminder offers <b>Review events</b> or <b>Continue without entering</b>. Review leaves the club clock unchanged and opens the event list. Continue knowingly skips entry for that advance/run; it does not permanently silence reminders or register anyone. A later-opening Invitational also stops fast-forward while entry is still possible.

Booked, declined and completed entries do not trigger registration reminders. Cancelling a booking before its deadline makes the opportunity available again where the event’s existing rules allow rebooking. On short phones, scroll the club updates area to reach Events, decisions and board warnings; it stays clear of the dock and install hint.

<b>If you already missed a window:</b> it remains closed this season. The list tells you when the next seasonal opportunity returns. These reminders do not rewind the save, reopen entries or change any rewards.

## Quick explanation

Open <b>Club → Events · View all → Big Mick’s Break the Line</b> (also available under League) and send one of your real squad players to a colourful showground event hosted by Big Mick. Face three opponents. Against each, your player runs once and defends once: six short animated clashes, with a coaching choice before every clash. Energy carries across the whole event.

A carry scores <b>0</b> if stopped short, <b>1</b> if the runner reaches the marker but is held, or <b>2</b> for a breakthrough. Your three carry scores compete with the rivals’ three carry scores. If totals tie, you get one bonus carry against Mick: break through to win; otherwise the host keeps the title.

Book the first edition through <b>Week 5</b>, compete in <b>Week 6</b>, and return before <b>Week 7</b>. Completing earns <b>60 base XP</b>, with another <b>60 XP</b>, <b>\$8,000</b> and a personal champion badge for winning. The title permanently qualifies your club for <b>Mick’s Invitational</b>: register in <b>Weeks 9–13</b>, compete in <b>Week 14</b>, return before <b>Week 15</b>. That pays <b>80 base XP</b>, another <b>80</b> and <b>\$16,000</b> for winning. Each edition is free and available once per season. A Week-6 win can unlock that same year's Invitational.

The player misses the club's fixture while a reserve covers. Event XP replaces ordinary training that week, uses existing age/XP-trait modifiers and development ceilings, and follows your point-spending setting and training focus at return. A young player usually receives 1.5× base XP. The badge belongs to the player; qualification belongs to the club, so another player can attend the Invitational.

### What the XP means for your player

These examples apply the existing age multiplier only, before XP traits or development ceilings. A win total includes the completion reward plus the winner bonus; it is not paid on top of another normal training week.

| Player age | Showground completion | Showground win total | Invitational completion | Invitational win total |
| --- | --- | --- | --- | --- |
| 21 or younger | 90 XP | 180 XP | 120 XP | 240 XP |
| 22–27 | 60 XP | 120 XP | 80 XP | 160 XP |
| 28–30 | 36 XP | 72 XP | 48 XP | 96 XP |
| 31 or older | 15 XP | 30 XP | 20 XP | 40 XP |

The settled report shows what your player actually received. Cash prizes are club rewards and do not shrink with the player's age.

## Coaching at a glance

| Role | Call | Why choose it? | Trade-off |
| --- | --- | --- | --- |
| Carry | Power through | Use strength against lighter coverage | Expensive; strong planted hits can stop it |
| Carry | Change the angle | Use speed and footy IQ against slow turns | Tracking defenders can contain it |
| Carry | Controlled carry | Preserve energy for later clashes | Gives up attacking power and some breakthrough chance |
| Defend | Shoot the hit | Gamble for a big stop | Expensive, with more risk of being beaten cleanly |
| Defend | Track the hips | Follow an angled run | Can give ground to power |
| Defend | Set and wrap | Protect a lead and preserve energy | Often concedes a point rather than gambling for a complete stop |

The next opponent's plan is visible before you choose. <b>Skip action</b> skips only the animation; it stops for the next decision. <b>Auto-coach</b> is an explicit saved choice. <b>Finish with auto-coach</b> confirms the remaining contest together. Watching earns no exclusive reward.

All positions can enter, but this physical event suits carriers and tacklers. The comparison shows all four abilities used—even abilities usually hidden on that position's normal page—and an honest title-chance estimate. Opponents do not scale down to the player.

## How to read this page

The full approved rules follow. The technical appendix records exact starting formulas, rival ratings, energy costs and test targets so no mechanics are lost. Combat numbers are <b>measured starting tuning</b>; the evidence and limitations below distinguish exact calculations, generated-player samples and real-career checks. Further play-testing can still lead to changes. Dates and reward values are approved starting values; any later change will be recorded here.

Related: [Career progression, competitions and rewards](career-progression-competitions-and-rewards.md) · [Delivery issue #710](https://github.com/ch-leon/nrl-sim/issues/710).

## Full product and recovery contract

Approved starting design for #710, 19 November 2026. Implementation baseline <code>008c7cee</code>.<br />The approved career-opportunities direction requires animated, watchable and<br />coachable individual contests. Leon selected a combination of the proposed<br />three-opponent gauntlet and alternating running/defending duels. Leon approved the dates and starting reward values below and instructed<br />implementation on 19 November. Numeric combat tuning remains subject to the<br />published proof gates; this document alone does not enable an event. Skills Camp remains governed by its existing specification.

## Player experience

Enter a real squad player into a playful showground contest. Face three distinct<br />rivals, carrying once and defending once against each. Coach before each of the<br />six short clashes; watch a recognisable approach, collision and escape or stop.<br />Everyone completes all three duels, so an early setback still leaves decisions.<br />The running score and shared energy create a reason to change tactics.

Use fictional rivals and the game's existing generated athletes, with a rope-lined<br />lane, scoring marker, bunting, spectators and Big Mick as host/final opponent.<br />No direct movement, aiming, reaction tapping or decision timer. Introductions and<br />presentation may be skipped. Preserve existing match presentation and saves.

## Approved entry, rewards and next goal

| Term | First edition | Mick's Invitational |
| --- | --- | --- |
| Eligibility | Active AU/UK League career, all positions, fit/unbanned real owned player and legal cover | Same, plus a permanently earned first-edition title |
| Registration | Weeks 1–5 inclusive | Weeks 9–13 inclusive |
| Away | Week 6; back before Week 7 | Week 14; back before Week 15 |
| Price/frequency | Free, one completed entry per club per season | Free, one completed entry per club per season |
| Development | 60 base XP for completion, another 60 for a title | 80 base XP for completion, another 80 for a title |
| Club purse | \$8,000 for a title; no loss prize | \$16,000 for a title; no loss prize |
| Personal honour | Cosmetic Break the Line Champion badge on a win | Cosmetic Mick's Invitational Champion badge on a win |
| Lasting goal | Winning permanently unlocks the playable Invitational, including that year's Week 14 window | Defend the title next season; retain repeat wins and personal best |

These are test values, not balance acceptance. Both dates are ordinary league<br />fixtures in the current 25-slot calendars. Purse values are fixed across game<br />difficulties and league tiers, not multiplied by the club's current division. One player can attend camp and later<br />contests when intervals do not overlap. All known reservations contribute to legal<br />cover and transfer checks. Preview the actual missed fixture and named cover.

Each event replaces that interval's normal weekly training XP, rather than adding<br />to it. Apply existing age/XP-trait modifiers, ceiling-aware spending and the club focus/manual-spending settings at return;<br />no home-facility XP boost. Do not grant direct stats. Title cash<br />uses a shared pure prize-credit helper extracted from the existing competition<br />reward owner: update cash and the matching season prize book together. Store the<br />receipt on the challenge, never fabricate a fixture or add an Open Cup ledger<br />entry. Any post-publish money notification carries <code>booked: true</code> to avoid booking<br />the finance delta twice. First and repeat annual titles have<br />the same advertised payout; first-time badge/unlock effects are idempotent. Qualification belongs permanently<br />to the club, so a different eligible player can represent it at the Invitational;<br />the personal badge stays with its winner. Replays<br />and reopened reports pay nothing. No salary-cap change, sponsor, gear or permanent<br />trait grant is included.

Cancel freely before departure, and rebook within the window. Recheck eligibility<br />and cover on departure; failure cancels with a reason and no reward. Once started,<br />finish manually or explicitly auto-coach. No ordinary recall or entry reroll. The<br />participant remains away until the single advertised club interval settles, even<br />if the contest has finished. At the due week a booked entry stops advance and offers Start contest or Withdraw.<br />Start rechecks fitness/cover and saves departure; Withdraw saves a terminal<br />cancellation with ordinary activity and no event reward. No silent auto-departure<br />or elapsed interval occurs at this decision. No new random injury/ban; event energy is local to the<br />contest. Ordinary weekly recovery, discipline, decline, contracts and economy run<br />once when the club week runs.

## Contest contract

The player carries first, then defends against the same rival; repeat for three<br />rivals. Every carry scores 0 for being stopped short, 1 for reaching the scoring<br />marker but being held, or 2 for a clean breakthrough. Sum the player's three carry<br />scores against the rivals' three carry scores. Higher total wins.

A tie has exactly one bonus player carry against Mick: a clean breakthrough wins;<br />otherwise the host retains the title. Publish this rule before entry. Maximum<br />seven clashes, no unbounded sudden death. The bonus uses remaining energy.<br />If the title is mathematically decided early, say so; remaining clashes still<br />count toward personal best scoring margin (player points minus crew points) for<br />that player and edition. Keep raw scores in each receipt for history; auto-coach<br />does not separately optimize raw player points. Offer the same explicit<br />Auto-coach control; never pretend a decided clash can reverse the title.

Attacking calls: Power through, Change the angle, Controlled carry. Defensive<br />calls: Shoot the hit, Track the hips, Set and wrap. Every call needs a useful<br />matchup or score/energy situation in measured tests. Risky contact may win a stop<br />but concede a break; wrapping may protect a lead by conceding ground rather than<br />a breakthrough. Conservation still attempts to score or defend.

Expose all four relevant abilities (strength, speed, stamina, footy IQ) in the<br />event comparison, including those usually hidden on a position's player screen.<br />Snapshot the same displayed values used by the engine. Admission is open to all<br />positions, not a promise of equal aptitude: clearly identify this as a physical<br />challenge that suits stronger carriers/tacklers, show every entrant's actual<br />ratings and the exact auto-coach title-chance estimate for those ratings, and<br />measure results for all position groups. Recompute the estimate from the frozen<br />actor snapshot at departure; never use the hidden seeded rolls in an estimate.<br />Do not boost hidden stats, scale opponents to the entrant or silently exclude a<br />position. Viable auto-coach means competitive decisions for that entrant, not a<br />guaranteed title for every athlete. Rival ratings are authored<br />per edition, never scaled to the selected player. Publish each rival's tendencies<br />and upcoming call before the coach commits; opponents cannot secretly counterpick<br />after a choice. Existing trait effects, if included, must be explicitly mapped and<br />shown; unrelated match traits must not acquire invented effects.

Use one pure, versioned seeded engine. Freeze player/opponent identities, abilities,<br />applicable traits, edition, rules, opponent plan and initial seed at departure.<br />Maintain event energy across all clashes with bounded fatigue effects. Explanation<br />text must describe actual inputs and consequences, never imply an unmodelled effect.<br />The pure-engine appendix below specifies the exact<br />integer formulas, authored opponents, trait mappings and policy tables. These<br />parameters must pass the comparison tests below before release.

## Watching, skipping and auto-coach

At a checkpoint, show next rival, role, score, energy, the last explanation and<br />three approach trade-offs. A selected call is explicitly committed with Watch clash.<br />Save the call and its deterministic outcome before starting animation. If saving<br />fails, stay on the same checkpoint with no committed choice or visible new result.

Watching uses a compact score/role header, readable central lane and pause/skip<br />controls. A short 4–6 second sequence shows approach, actual contact and outcome.<br />Skip action skips only presentation and stops at the next coaching checkpoint.<br />An explicitly selected, saved Auto-coach policy supplies subsequent choices, one<br />verified command per clash, with control available at the next checkpoint.<br />A separate Finish with auto-coach confirmation may resolve all remaining clashes<br />into one owned, verified candidate. It uses the same policy/resolver and cannot<br />silently happen through normal advancing. It<br />uses the same visible inputs and cannot inspect future RNG rolls. Auto-coach must<br />be viable; no exclusive watching prize. Allow return to manual at a saved checkpoint.

The scoped controls here clarify the broader career-opportunities wording: Skip<br />action never supplies a choice; Finish with auto-coach explicitly does.

Reloading during animation replays the same committed clash or resumes its next<br />checkpoint; it never rerolls. Pausing, coaching, presentation, reports and podiums<br />never advance the world, train players, apply money or change ownership. Scene<br />cleanup and old callbacks cannot affect a newly loaded career.

## Persistence, club play and settlement

Keep one GameState. Add a separate typed <code>individualChallenges</code> collection rather<br />than putting a new shape into camp-only <code>assignments</code>. Preserve camp's serialized<br />records and runtime-only away validation. Add a shared availability/reservation<br />facade to union absences and enforce interval overlap and aggregate cover.

Challenge phases are booked, coaching (with committed rounds), ready-for-interval,<br />completed, and cancelled/interrupted. Coaching and ready-for-interval are valid<br />saved week-boundary states. Departure and each choice use owned, verified writes<br />before installation, following the existing camp confirmation ownership pattern.

Between durable coaching checkpoints, ordinary club management can remain open:<br />lineup/tactics, facilities, recruiting, other-player development and training<br />preferences follow existing rules. Exclude the participant from selection, defer<br />his manual point spending until return, and block his disposal, retargeting and<br />cover-destroying moves. Recheck legal cover before the club interval starts.<br />Allow a saved return-to-club/resume route without treating that as cancellation.

Freeze only event inputs, not the whole career. Each round command rebuilds from<br />the current owned state and preserves permitted management edits; stale previews<br />refresh before another deliberate commit. Animation callbacks never reinstall a<br />captured career snapshot. Settings, export and changing careers stay available<br />with existing ownership protections.

The pre-advance decision gate stays separate from structural validation and<br />held-interval release checks. Fast-forward returns a dedicated decision stop with<br />a resume action; advancing never simulates clashes itself. Ready-for-interval<br />replay remains advanceable.

A required coaching decision blocks every advance path, including fast-forward<br />and raw advance helpers. Stopping must not falsely count an elapsed week. Once<br />all clashes are committed, normal advancement runs the advertised club interval<br />without the participant. Its atomic settlement returns the player and applies XP,<br />cash, personal honour and qualification exactly once. Rest/forfeit outcomes also<br />settle correctly. The podium labels rewards as earned but payable on return; the<br />receipt is final only after the club interval settles. Tear down the challenge<br />scene before the normal match scene starts. Final write failure retains the exact retryable candidate and<br />original checkpoint, with no partial award.

A parked club match preserves the exact ready-for-interval challenge checkpoint.<br />Extend parked-replay protection to refuse both gameplay writes and false success<br />side effects until the existing interval owner resumes. Once authenticated replay<br />owns the interval, retain normal held-match management semantics; challenge<br />commands remain closed, and the participant remains absent until settlement. A parked sidecar paired with a booked/coaching challenge on its due week is an<br />inconsistent import/recovery pair and must be refused without overwriting either.<br />Normal match<br />sidecars remain match-only; the challenge never fabricates a club fixture, emits<br />match result events or uses match playback as its simulation authority.

The local verified save remains the immediate commit authority. The native iPhone<br />mirror remains asynchronous best-effort storage, not an acknowledged second<br />transaction for existing game writes. For every newly committed challenge outcome (manual, individual auto-coached<br />clash, or Finish batch), require an acknowledged matching native slot payload<br />before revealing the outcome on iOS. A failure/timeout offers retry or leave/export while preserving<br />the locally committed result; reload resumes this unrevealed boundary and never<br />selects a replacement call. Merely waiting for <code>idle()</code> is insufficient because<br />it also resolves after failures. While that acknowledgement is pending, block<br />further challenge commands and club advance; reconstruct this gate on reload<br />before exposing a committed result or starting a ready interval. Keep every async<br />completion bound to the current slot, namespace, installation and saved revision.<br />Web/Android retain verified local writes.<br />A locally rejected/no-op checkpoint must never be queued as accepted<br />native recovery truth; correct the mirror acceptance seam and test failure then<br />restart. Preserve ordering and namespace/slot identity, and do not claim that a<br />local save proves the native write has completed.

Bump the save format from v34 without retroactive trips or rewards. Reject new<br />challenge fields claimed by older formats before legacy migration early returns.<br />Validate records, revisions, finite round count, phase/cursor, ownership history,<br />award basis, event seed and replay-consistent outcomes. Each stored clash includes<br />its index-derived roll, recomputed from event seed and clash number on validation;<br />there is no action-consumed RNG stream. Derive XP receipt limits from the edition<br />policy and existing progression modifiers, not camp's fixed maximum. Keep historical names/IDs and<br />awards after rename, sale, retirement and fixture pruning.

Personal badges derive from settled challenge receipts by stable player ID, not<br />a duplicate mutable player badge field. Historical fixture validation uses the<br />authored round for the event date (Week 6 round 2; Week 14 round 7), not camp's<br />round-1 assumption.

Version the event engine separately, with an explicit active/retired registry.<br />A newly introduced engine version also bumps the save format so older builds<br />refuse it safely. Store structured explanations with committed outcomes. Retain the first pure engine for compatible<br />old checkpoints. Unknown future save/engine formats are refused without replacing<br />the destination career. If a known engine can no longer execute new clashes but its validator is retained,<br />provide an owned Resolve interruption command at a loaded coaching boundary: retain committed history/effects, return<br />the player once, cancel unearned awards and explain the interruption. Ready-for-interval records settle their already validated committed result, even<br />if gameplay for that known engine was retired. Retain known-version validators;<br />retirement is not permission to trust unverifiable receipts. Never accept<br />malformed state by labelling it an engine mismatch, and never strand an away player.

Derive the event seed from career seed and stable annual event identity, never<br />mutable world RNG or booking revision. Each clash uses an index-derived roll,<br />independent of call/policy. Previews enumerate public probability distributions;<br />they do not consume or inspect the seeded result stream. Importing a deliberately<br />older exported career remains an intentional rollback, not an anti-cheat boundary;<br />ordinary reload of the latest committed slot cannot reroll a clash.

## Implementation boundaries

- Pure contest/rules and deterministic auto-coach policy are independent of Phaser,<br />storage and the global clock.
- Lifecycle/validation owns booking, snapshots, committed rounds, absence,<br />settlement, honour and qualification. Presentation is read-only apart from<br />invoking guarded commands.
- A dedicated ChallengeScene reuses PlayerFrameCache, MatchActor, MatchContactLayer<br />and MatchArtRegistry, with a small pure committed-round animation adapter. Do not<br />subclass MatchScene or construct a LiveSim. Properly release actors, timers,<br />DOM overlays and scene-owned textures.
- Existing League cards, player pages, lineup labels and history expose the trip,<br />award and invitation. No new top-level navigation system.
- Repository issue #710 owns this slice; broader #582 balance remains open. Existing<br />reward and presentation prerequisites are reused where actually implemented;<br />a sponsor/cap/gear framework is not silently added.

## Required proof

1. Same seed, snapshots and choices produce the same outcome when watched, skipped,<br />auto-coached under the same policy or reloaded at every boundary.
2. All six role choices are meaningful across published opponent/stat/energy<br />scenarios. Compare fixed-call policies and auto-coach over a reusable seeded<br />runner; measure title/tie rates, energy, duration and progression against staying.<br />Also report exact auto-coach title chances for real generated players in every<br />position group, retaining their actual off-role stats, in both editions. No<br />equal-win-rate target or artificial position normalization is implied.
3. Exactly six clashes plus at most one bonus; no early elimination or silent<br />decision under normal fast-forward. Coaching does not tick the world.
4. Stale previews, duplicate taps, prior installations, different slots/namespaces,<br />read-only/no-op/failed storage and native mirroring never duplicate effects.
5. One real player remains owned, legally absent from all club selection/stat/XP<br />paths, then returns once. Cover preferences, deliberate edits, transfer/Undo<br />guards, trial injury cancellation and camp/contest combinations remain lawful.
6. First/repeat wins, lost events, unlocked Invitational entry, manual XP spending,<br />ceilings, retirement history and incompatible-engine recovery are exercised.
7. Real animated action and explanation are readable at 568×320, 667×375 and<br />844×390, including Larger text, keyboard and portrait rotation. Phone evidence<br />includes actual coaching differences, refresh during action, club cover, return<br />and the playable next goal. Screenshots belong in artifacts, not commits.
8. Independent Claude design and implementation reviews; required typecheck,<br />Vitest/build, all WebKit groups/aggregates and full QA; verify the deployed<br />commit and live journey before claiming release.

### Technical appendix — exact starting engine mechanics

Implementation contract for issue #710. Leon approved the combined carry/defend format, dates and rewards. The combat parameters below were tuned against the permanent exact-probability and seeded balance runner; the feature is released; current public-build verification and follow-ups are recorded below.

### Contest and actor data

Three ordered opponents; player carries then defends against each. Both actors score on their own carry: 0 stopped before the marker; 1 reaches the marker but is held; 2 clear breakthrough. Complete all six clashes. Aggregate player points greater than crew points wins; lower loses. On equality, run exactly one bonus player carry against Mick: score 2 wins, 0 or 1 loses. Explain this host-advantage tie rule before entry. The bonus has a normal attack coaching checkpoint.

All actors expose Strength, Speed, Stamina and Footy IQ, even when one is normally hidden on the squad player page. Freeze the actual participant ID, name, relevant stats and traits at departure. The player's real abilities affect the contest; no generated stand-in. These opponents are dedicated named event characters, not fabricated members of real club rosters. One actor snapshot drives UI and engine. No opponent scaling to player strength.

| Opponent | Edition | Strength | Speed | Stamina | Footy IQ | Defends with | Carries with | Traits |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Gaz “The Gate” | Showground | 53 | 34 | 48 | 40 | Set and wrap | Power through | none |
| Danny “Quickstep” | Showground | 35 | 55 | 44 | 43 | Track the hips | Change the angle | none |
| Big Mick | Showground | 51 | 46 | 56 | 49 | Shoot the hit | Power through | none |
| Gaz “The Gate” | Invitational | 67 | 43 | 61 | 51 | Set and wrap | Power through | none |
| Danny “Quickstep” | Invitational | 44 | 69 | 57 | 55 | Track the hips | Change the angle | none |
| Big Mick | Invitational | 65 | 58 | 70 | 63 | Shoot the hit | Power through | Hitman I |

Publish all stats and fixed patterns before entry; preview the exact next pattern at each checkpoint. The same Mick actor and remaining energy defend the bonus carry, using his listed defensive pattern. No counter-picking, generated trait rolls or random opponent actions. Rival stats/patterns belong to a versioned edition definition, not duplicated presentation constants.

### Energy

Use integer energy units 0–100. Every actor starts with <code>min(100, 60 + floor(3 * stamina / 10))</code>.

Player action costs: Power 18, Angle 14, Controlled 7; Shoot 18, Track 14, Wrap 7. Apply the same costs to rival actions. Resolve the clash using both actors' energy before the clash; then subtract each actor's corresponding action cost, clamped at zero. Both participating actors pay once per clash. The player recovers 4, capped at their starting energy, after clash 2 and clash 4; opponents do not recover. Each new opponent starts fresh. There is no recovery before the bonus.

Energy effectiveness is <code>F(E) = (70 + min(30, E)) / 100</code>: full effect at 30+, declining linearly to 70% at zero. Every action remains selectable. Show before/after energy and fatigue effect in the option preview. Event energy is local to this event; persistent player condition/fitness is not invented. Injury/suspension/assignment eligibility is evaluated separately against actual existing state.

### Action ability and matchup

Freeze integer challenge ratings as <code>max(1, min(100, floor(rawStat + 0.5)))</code> from each real player stat; existing training/decline can leave fractional raw stats. Display these exact rounded challenge ratings and identify them as event ratings. Reject non-finite source values rather than substituting a fictional ability. Inputs below are these integers 1–100. The following formulas yield an integer in tenths without floating-point operations:

- Power attack: <code>A10 = 8 * strength + 2 * footyIQ</code>.
- Angle attack: <code>A10 = 7 * speed + 3 * footyIQ</code>.
- Controlled attack: <code>A10 = 6 * strength + 4 * footyIQ - 50</code>.
- Shoot defence: <code>D10 = 7 * strength + 3 * speed</code>.
- Track defence: <code>D10 = 7 * speed + 3 * footyIQ</code>.
- Wrap defence: <code>D10 = 6 * strength + 4 * footyIQ</code>.

Apply fatigue independently: <code>AF10 = floor(A10 * (70 + min(30, attackerEnergy)) / 100)</code> and likewise <code>DF10</code>. Clamp the unfatigued attack ability at zero before applying fatigue. Matchup values below are whole rating points added to the attacker’s margin; multiply by 10 in computation.

| Attack / defence | Shoot | Track | Wrap |
| --- | --- | --- | --- |
| Power | -4 | +5 | +4 |
| Angle | +6 | -5 | -2 |
| Controlled | -4 | +1 | 0 |

This is a matchup modifier, never a guaranteed counter. Power exploits light/mobile coverage but invites a strong committed hit. Angle punishes the hit but meets tracking coverage. Controlled sacrifices 5 rating points for lower cost and lower variance; it can still break through when substantially better than the defender.

### Traits

Verified existing IDs: <code>wreckingBall</code> (Wrecking Ball), <code>dontArgue</code> (Don't Argue), <code>dancingFeet</code> (Dancing Feet), <code>hitman</code> (Hitman). The measured event bonus is <code>level</code> whole rating points (1/2/3 at I/II/III): Power receives the strongest of Wrecking Ball or Don't Argue; Angle receives Dancing Feet; Shoot receives Hitman on defence. Do not stack the two Power traits. Traits add after fatigue. Equal Power bonuses credit Wrecking Ball first, a stable declared tie rule. Explain these event-specific magnitudes in the preview; do not claim they are the live match modifiers. All other traits have no clash effect; normal XP traits remain handled by progression settlement. Brick Wall is excluded because its existing meaning requires two tacklers.

### Random distribution and scoring

One integer random sample <code>j</code> uniformly distributed over <code>{-12, -11, ..., 12}</code> per resolved clash. Exactly 25 equally likely outcomes. The effective jitter scale in tenths is <code>q = 40</code> for Shoot, <code>q = 32</code> for Track, and <code>q = 22</code> for Wrap. Controlled further uses <code>q = floor(3*q/4)</code>, yielding 30, 24, or 16. Thus a committed hit creates more clean stops AND breaks; wrapping narrows outcomes toward held carries; Controlled further narrows outcomes.

Compute:

<code>M10 = AF10 - DF10 + 10*matchup + 10*attackTraitBonus - 10*defenceTraitBonus + q*j</code>.

Score 2 if <code>M10 >= 90</code>; score 1 if <code>-90 <= M10 < 90</code>; otherwise score 0. These exact boundaries, including equality, are tested. <code>P(score=k)</code> is the number of the 25 <code>j</code> values producing k divided by 25. No separate contact, injury, trait-trigger or animation dice. Extreme ability differences can make an outcome certain; do not secretly clamp probabilities to create upsets.

A stable outcome record includes pre/post energies, both actions, unfatigued/fatigued ratings, matchup, credited traits, random sample, margin and score. The UI gets structured reasons, not an invented causal story: e.g. fatigue penalty, successful matchup, trait bonus and final outcome. Animation must represent 0/1/2 honestly.

Derive a stable event seed from career seed and annual event ID, then derive each<br />clash sample from that seed and clash index, independent of call or policy. Keep<br />this RNG isolated from the league RNG. Sampling <code>j</code> must be uniform; use the repository RNG's documented bounded-integer behavior or rejection sampling. Persist the event seed and each clash's index-derived roll/result atomically before<br />presenting the animation; validation recomputes the roll from event seed and<br />clash number. There is no consumed RNG stream. The pure resolver accepts an explicit j for tests and enumeration. Viewing, replaying or skipping consumes no RNG. Fixed plans consume none.

### Exact, finite auto-coach

The objective is title probability, not immediate expected points. At a coaching checkpoint, evaluate the three legal actions using the same 25-outcome distribution the resolver uses. Auto never reads the saved future RNG state/samples. The public distributions, edition, actor snapshots, known opponent actions, score difference and remaining energy are sufficient.

Memoized value function state: <code>(clashIndex, playerEnergy, currentRivalEnergy, scoreDifference)</code>. Actor/edition snapshots are fixed inputs outside the key. Remaining sequence determines the relevant opponent and their fixed action. Enumerate each candidate action's 25 j values, transition energy/score, add the between-opponent recovery where relevant, and select the largest mean continuation value. Fold duplicate resulting scores into multiplicities for efficiency. After clash 6: positive difference has value 1; negative 0; zero enters the bonus state. At bonus, value is probability of score 2 with each attack action against Mick's remaining energy. No continuation after bonus.

Performance bound: for one frozen contest, opponent energy is determined entirely by the clash index because every rival action and its energy cost are fixed; it need not be an independent memo dimension. Use <code>(clashIndex, playerEnergy, scoreDifference)</code> as the compact key, deriving rival energy from the fixed sequence. There are at most 8 stages (including terminal), 101 integer player energies, and 13 reachable score differences (-6 through +6), hence fewer than 10,504 conservative state slots; stage-specific reachable bounds make the actual count much smaller. Each nonterminal state considers at most 3 actions and 25 j values (75 classifications), then folds them into at most 3 distinct score transitions. This is under 787,800 classifications for even the deliberately loose bound, not 25\^7 path enumeration. Cache the three score multiplicities by <code>(clashIndex, playerEnergy, action)</code> because score difference does not affect a clash distribution. The bonus can be evaluated only at scoreDifference=0. A memo/counter test should assert fewer than 10,504 value states and 787,800 classifications for each fixed-input initial solve; report actual counts and measured UI computation time on the supported runtime, rather than claiming an unmeasured millisecond budget. Invalidate the cache whenever the frozen actor snapshot, rule version or edition changes. Manual coaching can query from the current state using the same cache.

For equal title probability, maximize expected final regular-clash score margin<br />(player points minus crew points), so already-decided clashes still pursue a<br />personal best. Carry both expected values through the same DP; the bonus changes<br />title probability but does not add to the regular six-clash score. Then tie-break<br />equally good policies by lower energy cost, then fixed action order Power/Angle/Controlled or Shoot/Track/Wrap. Persist the policy version and the selected actions. Manual and automatic choices enter the identical resolver. Probability arithmetic may use doubles for value calculation with an explicit equality tolerance <code>1e-12</code>; outcome computation is integer-only. A future proof-friendly implementation can compare rational/count values since the horizon is at most seven.

Do not precompute the entire random result path when enabling auto: each action/result commits through the normal boundary. Checkpoints pause clock progression. Skip animation advances only presentation; continuing decisions requires an explicitly enabled auto-coach policy.

### Approved entry, scheduling and starting rewards

Leon approved the following starting terms on 19 November, separately from numerical combat tuning: free entry in weeks 1–5, Showground departure/event week 6 and return week 7; Invitational registration in weeks 9–13 and event week 14 unlocked by first title; each edition can be entered once per season (both editions may be entered in the same season); Showground 60 base completion XP plus 60 winner XP and \$8,000 winner cash; Invitational 80 plus 80 and \$16,000. Rewards are defined per edition and settled once through explicit receipts, existing XP progression preferences and cash/finance prize accounting. Personal honour and earned invitation require real persisted state, not just celebration text.

A week-6 Showground first title unlocks that same season's Invitational registration in weeks 9–13 for the week-14 event. The once-per-season restriction is per edition, not one event total. Terminal recovery returns the player and preserves settled rewards. Training overlap and whether completion XP substitutes for weekly training must be explicitly defined outside this pure engine.

### Verification and proposed balance gates

No balance result is claimed. These ranges are initial acceptance hypotheses to measure before treating these parameters as settled. They may expose a rule problem rather than justify tuning toward a predetermined result.

1. Deterministic correctness: exact same actor snapshots, j sequence and action sequence produce byte-equivalent outcome records through watched/skipped/reloaded paths. Finite maximum seven clashes. Replaying a committed clash never consumes RNG or settles rewards again.
2. Distribution correctness: enumerating all 25 j values exactly matches the resolver; probabilities sum to one; integer energy never goes negative or exceeds starting energy. Test threshold equalities and all trait levels.
3. Coaching correctness: auto uses no RNG input and agrees with brute-force enumeration on shortened horizons. Provide concrete fixtures in which each of the six choices is uniquely optimal (for at least one current score/energy/opponent state); otherwise redesign/remove the dominated option. The initial six choices must not be defended solely by theoretical plausibility.
4. Position reporting: for both editions, report exact auto-coach title probabilities<br />for real generated players from every position group, preserving actual hidden<br />stats in the 10–25 band. This is report-only, with no equal-position target. Entry<br />previews use this same exact calculation for current ratings and recompute it from<br />the frozen snapshot at departure.
5. Edition difficulty: neutral no-trait balanced players with all four stats 45 should have an exact auto-coach Showground title probability provisionally 30–65%; balanced 60 players 60–90%. A balanced 45 player's Invitational chance should provisionally be below 30%, and balanced 60 Invitational 30–65%. Raising only relevant abilities must not systematically reduce win probability; speed/strength/IQ improvements cannot reduce the optimal value, with fatigue held consistent. Higher stamina cannot worsen the optimal value either.
6. Approach value: compare always-Power/always-Shoot, always-Angle/always-Track, always-Controlled/always-Wrap, a myopic best-next-score policy and full auto across balanced/power/speed/endurance archetypes (e.g. emphasis 60, others 40). Auto must never underperform any tested fixed policy under exact distributions. Proposed practical target: at least 5 percentage points advantage over one plausible naive policy in at least half the measured near-peer cases. No single fixed policy should win every archetype comparison.
7. Pacing: measure tie-break frequency (initial target 10–35% for near-peer actors), frequency of fatigue before Mick, and action selections by clash. If all sensible policies preserve >30 energy throughout, conserving is not earning its place. If nearly all arrive empty, costs are too punitive. Proposed near-peer auto target: 20–50% of runs use at least one low-cost choice; treat as diagnostic, not artificial quota.
8. Trait bound: measure I and III uplift per fitting trait versus identical no-trait actors. Initial target is positive benefit below 10 percentage points per trait at III for near-peer cases; no stacked Power exploit. XP/traits for rewards are outside clash RNG.
9. Reusable runner: add a permanent challenge-engine test/analysis harness that can enumerate exact auto values and simulate reproducible seed sets for competing policies, with actor matrices, edition, policy version and parameter version in its report. Do not use the full-match balance harness as if this is a league match; reuse its reporting conventions where practical. Report seed count/confidence intervals for sampling, and label exact DP results separately. No throwaway balancing scripts.

These gates include intentionally falsifiable requirements: if Controlled or Wrap is dominated, or the fixed patterns make coaching rote, revise the formulas before implementation is considered designed or balanced.

## Measured starting balance

Measured on 2026-11-19. Your approved dates and rewards are unchanged. The first combat numbers made the opening event too hard for an average entrant and almost automatic for a stronger one. Wider contact variation and smaller trait bonuses corrected that cliff.

| All four event abilities | Showground title chance with Auto | Invitational title chance with Auto |
| --- | --- | --- |
| 45 | 35.32% | 7.64% |
| 60 | 83.76% | 40.75% |

These are exact probabilities for example players, not promises for a particular squad member. Entry will show each player's own odds using their actual abilities and traits. All six calls have reachable situations where they give the best title chance. In a 4,096 paired-seed comparison, the strict difficulty, action usefulness, coaching value, tie and trait checks passed. Every level III trait gain stayed below ten percentage points in the twenty near-peer comparisons.

Conserving energy remains a diagnostic: one of five near-peer examples used a low-cost call in the provisional 20–50% band. The balanced-45 entrant conserved in about 37% of runs; speed-heavy players tended to attack aggressively, while several other builds always used at least one conserving call. We do not force a quota of particular choices.

A small sample of 18 generated players retained all real abilities, including hidden ratings. Mean Showground/Invitational odds: outside backs 79.72%/42.75%, halves 59.94%/23.42%, hookers 66.15%/27.01%, forwards 73.72%/33.90%. This is descriptive, not a position-equality target or population estimate.

The permanent report runner is <code>npx vite-node scripts/qa-individual-challenges.ts -- --strict-balance</code>. It records full comparisons and reachable examples. The largest initial solve used 497 decision states and 5,775 classifications, taking 0.35–4.95 ms in Node. Mobile performance, full career integration and recovery were checked separately; see the release evidence below.

### Independent review and integration checks

Claude approved the native checkpoint safeguard. Its engine review found no maths defects but requested stronger proof against biased or correlated rolls. Those tests now check all seven roll distributions, all 21 pairs of clash indices and pooled exact-versus-sampled results across separate actor/edition seed blocks. Deliberately removing one roll outcome or reusing the first roll now fails the strict runner. All six useful-call witnesses must improve title chances; margin-only examples are reported separately. Auto's advantage over a sensible short-sighted coach is 0.19–2.34 percentage points in the near-peer examples, so we do not claim a five-point benefit from lookahead alone.

Six paired real-career scenarios passed across AU/UK, both editions, all three difficulties, different squad roles and spending/coaching modes. The tests play actual club fixtures, preserve cover and verify one return and one reward. Three phone WebKit journeys passed at 568×320, 667×375 and 844×390, covering reload, portrait rotation, keyboard use, Larger text, auto/manual switching and same-season qualification. Independent review and required release checks passed. The feature is deployed; current public verification and follow-ups are recorded below.

### Release verification

<b>Current live build: 8f487ee.</b> [PR #752](https://github.com/ch-leon/nrl-sim/pull/752) added main-screen event discovery and closing reminders. [Deployment succeeded](https://github.com/ch-leon/nrl-sim/actions/runs/44614360854) at commit 8f487ee5ecba854a058fe6cce11c827fcf204e18. Three fresh browser checks, before and after the public journeys, confirmed the title label “Build 2026-11-19 8f487ee”.

<b>All nine deployed journeys passed:</b> six event-reminder journeys and three genuine challenge journeys, with zero failed checks or browser errors. Coverage includes 568×320 at Larger text, crowded cards with the install hint, booking/cancellation/rebooking, deliberate skip, Review without advancing, placement visibility, keyboard focus, a real title/qualification and the Invitational stop at Week 13.

[Independent Claude approval and completed release conditions](https://github.com/ch-leon/nrl-sim/pull/752#issuecomment-7022080481) are bound to the approved source and final tested candidate. [Required CI](https://github.com/ch-leon/nrl-sim/actions/runs/44610260527) passed all ten jobs: 5,445 tests across 414 files, all WebKit shards and aggregates, and 264 screens checks. [Full QA](https://github.com/ch-leon/nrl-sim/actions/runs/44610248101) passed all three jobs, including 74 phone and 74 desktop steps with zero failures/layout problems/browser errors, challenge/camp pairs, soak and career agency. Every enforced performance budget passed; the existing bundle warning was 832 KB against 590 KB. Issue #751 is closed. Repository specifications, implementation plan, hub and this guide are reconciled.

#### Original challenge release and retained evidence

<b>Original release build: 2026-11-19 feb1534.</b> [Play NRL Sim](https://ch-leon.github.io/nrl-sim/). The public title-screen build label was checked in a fresh browser session, and all three challenge journeys passed against the deployed site with zero browser errors.

[PR #745](https://github.com/ch-leon/nrl-sim/pull/745) delivered the feature, repository rules, competition plan and evidence. [PR #750](https://github.com/ch-leon/nrl-sim/pull/750) completed the public-layout follow-up: every challenge phase keeps its controls anchored while long details scroll inside the card. Booking, confirmation and result buttons stay at their original aimed position when notification spacing changes. Both PRs are merged; issues #710 and #749 are closed. [Final deployment succeeded](https://github.com/ch-leon/nrl-sim/actions/runs/44517264934) at commit feb1534899c8177bb9ba40fb34e4279507e94362.

Independent Claude reviews covered native checkpoint acknowledgement, engine maths, full-feature integration, migration, QA and layout. [Final source approval and release-condition verification](https://github.com/ch-leon/nrl-sim/pull/750#issuecomment-7008090079) are bound to the tested follow-up head b64c178708a628b42d176459135b1dd16e865039. [Automatic PR CI](https://github.com/ch-leon/nrl-sim/actions/runs/44513890397) passed all 10 jobs, including check, every WebKit shard and the aggregate. [Full QA](https://github.com/ch-leon/nrl-sim/actions/runs/44513890967) passed all three jobs. The feature suite contains 5,428 tests across 411 files; TypeScript/build, strict balance/mutation checks, six paired challenge careers, twenty Skills Camp pairs, career agency and the multi-season soak passed.

Final QA passed <b>72 phone steps and 71 desktop steps</b>, with no failures, layout problems or browser errors. Desktop QA exercised an actual replay and coaching call. The screens suite passed <b>258/258 checks</b>. A fresh local build also passed all three challenge journeys with clean Git receipts tied to the reviewed head.

<b>Deployed verification passed all three journeys:</b> AU manual coaching at 568×320 with saved-clash reload and portrait rotation; UK auto/manual/Finish at 667×375; and 844×390 Larger text with keyboard access, stable control targets, a genuine Showground title, permanent Invitational qualification, both annual events, both player returns and saved reward receipts after reload. These checks used genuine older-career fixtures migrated by the deployed game and its real club-match simulation.

<b>Retained limitations:</b> the first follow-up performance sample measured a 305 ms advance block against the unchanged 300 ms gate. One unchanged failed-job retry passed at 238 ms, with all ten enforced timing budgets met. The first sample remains recorded in [#739](https://github.com/ch-leon/nrl-sim/issues/739); its cause is not claimed resolved. The existing Mac WebKit lineup-edge discrepancy remains [#746](https://github.com/ch-leon/nrl-sim/issues/746). Total bundle size is about 830 KB gzipped against the existing non-blocking 590 KB warning threshold. Native filesystem tests use fakes; physical-iPhone verification is not claimed.

The broader competition catalogue, sponsors, gear, group events and overall progression balancing remain separate planned work. This release does not change the club’s salary-cap capacity.
