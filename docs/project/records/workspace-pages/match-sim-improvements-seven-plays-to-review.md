# Match sim improvements · seven plays to review

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

These seven first versions are approved for development. Each entry describes what we want to see at normal speed and has a place for ideas to expand it after watching the clip. Leon reviews the open PRs before merge.

## 1. Corner try-saving tackles

<b>How it works.</b> An available, onside fullback can start covering from 28 m out when a winger has a clear approach within 15 m of touch. The dive itself requires the runner to be inside the last 10 m and within 2.7 m of the fullback. Their relative speed and the distance of the stretch affect the result.

<b>Recorded at 1×.</b> Thunder v Cyclones, both using Expansive. Seed 28, tick 4536: Macca Ballantry stops Kobi Radbourne 8.6 m short. Seed 5, ticks 5202–5221: Bodhi Ballantry misses and Kade Draymore grounds the ball. [Draft PR #789 and Match Lab fixture](https://github.com/ch-leon/nrl-sim/pull/789)

<b>First version.</b> A covering fullback takes an angle on a winger close to the corner. Reach and timing determine whether the dive stops the runner or the winger grounds the ball. Film both outcomes. [Issue #652](https://github.com/ch-leon/nrl-sim/issues/652)

<b>Expansion ideas.</b> A defender who gets alongside the winger could drive him into touch. Add other finishes here after reviewing the chase.

## 2. Playing the score and clock

<b>How it works.</b> In the final minute, a side one to six points behind inside the opposition 40 puts more weight on running and passing. A lead of one or two with at least 30 m to the try line increases the preference for a long kick. Coach calls take priority.

<b>Recorded at 1×.</b> Reapers v Crocs. Dane Addison keeps the ball in hand in seed 139 with 25 seconds left, down 0–4. He passes toward the nearer touchline and Ryder Thornwell catches 4.3 m in from touch. This fixture shows a blind-side pass. He punts in seed 226 with 9.5 seconds left, up 6–4. The decisions are 31 and 33 m out. Both scorelines arose naturally. [Draft PR #786 and Match Lab fixture](https://github.com/ch-leon/nrl-sim/pull/786)

<b>First version.</b> Watch the final tackle from a comparable field position. A side protecting a narrow lead kicks deep. A side chasing a try can keep the ball alive and shift it wide. The score, time and choice should be legible together. [Issue #651](https://github.com/ch-leon/nrl-sim/issues/651)

<b>Expansion ideas.</b> Apply the same thinking to earlier tackles, short kick-offs, taking two and setting up a field goal.

## 3. Dummy and go

<b>How it works.</b> Before the last-tackle sequence, the carrier needs a genuine outside passing option. His Handling and Footy IQ against the defender’s Footy IQ influence whether the defender follows the show. The carrier keeps possession and regular contact decides what happens next.

<b>Recorded at 1×.</b> Reapers v Crocs. In seed 2, tick 2607, Fletcher Kickworth sells the dummy to Levi Fonoti and breaks the line. In seed 1, tick 4695, Xavier Stampton stays square and wraps Angus Binnington up. [Draft PR #790 and Match Lab fixture](https://github.com/ch-leon/nrl-sim/pull/790)

<b>First version.</b> The carrier shows the ball with a real passing option outside. A defender who follows the support opens a lane. A defender who stays square can stop the runner. The ball stays in the carrier’s hands through the dummy. [Issue #653](https://github.com/ch-leon/nrl-sim/issues/653)

<b>Expansion ideas.</b> Watch both reads before adding more variations.

## 4. Wrecking Ball signature

<b>How it works.</b> The play-the-ball must be 3–14 m out in a central channel, with a healthy, available prop behind dummy-half for a legal short pass. Ordinary eligible set plays and explicit coach calls have priority. Either side can use the signature.

<b>Recorded at 1×.</b> Reapers v Ballarat Bushrangers, seed 2, Lab Skills set to Stars. Jaxon Whitbread calls at tick 1722, breaks a tackle at 1752 and scores at 1767. A qualifying prop can launch one signature per side per half. [Draft PR #788 and Match Lab fixture](https://github.com/ch-leon/nrl-sim/pull/788)

<b>First version.</b> A prop with the Wrecking Ball trait at level II or above calls for a short pass near the posts. His name, run and low drive make the move recognisable, and the tackle still matters. Rivals with the trait can use it too. [Issue #663](https://github.com/ch-leon/nrl-sim/issues/663)

<b>Expansion ideas.</b> A Playmaker’s cross-field shape, a Jets winger’s short-side run, or a Big Boot 40/20 attempt. A specialist winger’s high-ball catching perk is a separate parked idea.

## 5. Penalty advantage

<b>How it works.</b> The referee holds ordinary offside advantage for up to 3.5 seconds. An 8 m gain or a clean break can earn play on. Failure brings play back to the original mark, where the normal penalty choice takes over.

<b>Recorded at 1×.</b> Reapers v Crocs. Seed 103: an offside at tick 1503 leads to play on and a try at 1600. Seed 14: the attack falls short and the referee returns to the original mark at 3989. The first version covers ordinary offside at the ruck. High shots and bin-worthy fouls still draw the immediate whistle. [Draft PR #791 and Match Lab fixture](https://github.com/ch-leon/nrl-sim/pull/791)

<b>First version.</b> After a qualifying offence the referee extends an arm. A clean gain lets play continue. A failed advantage brings the whistle and the ball back to the original mark. Show both decisions. [Issue #659](https://github.com/ch-leon/nrl-sim/issues/659)

<b>Expansion ideas.</b> Record situations where a player watching cannot tell whether advantage still applies or where the mark was.

## 6. Directional wind

<b>How it works.</b> The match seed fixes a field direction. Relative to a neutral punt, a tailwind adds 14% to carry and reduces the flight-time multiplier by 12%. A headwind reverses those adjustments. The ordinary kick and gust variation still apply.

<b>Recorded at 1×.</b> Reapers v Crocs, seed 19, both teams using Kick-chase, traits off. Kane Vaitohi kicks 29.2 m into the wind in the first half and 40.9 m with it in the second. The same halfway flag shows the wind direction. The two punts have slightly different launch positions and gusts. [Draft PR #787 and Match Lab fixture](https://github.com/ch-leon/nrl-sim/pull/787)

<b>First version.</b> The flags show which way the wind blows. A comparable long kick carries with it and holds up against it. Sides change ends at halftime while the wind keeps its direction on the ground. [Issue #661](https://github.com/ch-leon/nrl-sim/issues/661)

<b>Expansion ideas.</b> Crosswinds on goal kicks, bomb placement, wet-weather grubbers, and how a side varies its kick choices.

## 7. Individual duels

<b>How it works.</b> Distinct one-on-one wins accrue to the named players for that match. A step, fend, bust, run-down or solo held-up tackle can qualify. The live ticker and Lab remember the pair on replay. The tally has no effect on the next contest.

<b>Recorded at 1×.</b> Reapers v Crocs, seed 2. Deakin Stampton steps Hunter Wardrop at tick 3775, then busts through him at 4323. The second call names both players again and a brief line picks them out on the pitch. [Draft PR #792 and Match Lab fixture](https://github.com/ch-leon/nrl-sim/pull/792)

<b>First version.</b> Remember who beat whom in this match. When the same runner and defender meet again, commentary can name them and recall the earlier result. Follow an actual pair through two encounters in the clip. [Issue #662](https://github.com/ch-leon/nrl-sim/issues/662)

<b>Expansion ideas.</b> A halftime or full-time duel recap, acknowledgement when the defender gets one back, and eventually a small change to how a repeatedly beaten defender approaches the runner.

## Parked from earlier reviews

Revisit the fullback’s sweep and the defence’s read of the lead runner. The specialist high-ball catching perk also remains available for a later pass.

## Playing all seven together

A defender who followed the dummy recovered to make the low cover tackle. In a different passage the fullback made a cover tackle during penalty advantage and the referee returned play to the original mark. Two trials and round one produced identical watched and headless results. The 75-step phone-sized career walkthrough completed with zero failures, layout issues or browser errors.

Across 1,340 five-minute matches, the six tactical preset comparisons all landed within the 42–58% target band. A win counts as one point and a draw as half. The combined results ranged from 46.25% for Kick-chase to 54.50% for All-out. [Balance reports and combined review](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261123-120842-standard/acceptance.md)

- <b>Corner cover</b> averaged 0.21 saves and 0.23 missed dives per equal-strength match. Revisit the frequency once other types of try-saving tackle are in.
- <b>Dummy and go</b> averaged 4.91 attempts and 2.18 bites per game across 160 fresh equal-strength fixtures. Across 200 ability-mismatched games per setting, the stronger side earned 61.75% of the available result points with the dummy on and 65.50% with it off. Track the size of that gap as the play expands.
- <b>Landing the drafts</b> requires a fresh match-recovery revision for the combined gameplay rules. The private rehearsal used revision 26 and rechecked the seeded moments against that engine. The seven individual review clips use the replay seeds documented above.

<b>Ready for Leon’s review.</b> All seven draft PRs passed their current-head CI checks, including WebKit, and produced Android test builds. All seven remain open for review. The separate nightly QA workflow requires GitHub dispatch permission. The mobile career walkthrough described above ran locally against the combined production build.

## Review follow-up · open-side attack and the carrier’s dummy

<b>Playing across the field.</b> From an outer-third ruck, the attack can line up support on the long side and pass through the hands to the far winger. Pressure, a poor passing lane, an unavailable runner or a handling error can end the move. An equipped set play can still take priority. On the last tackle the score and clock decide whether to run, pass or kick. A side choosing to pass looks for an available runner on the open side and can still use a genuine short-side option. [Open-side draft PR #799](https://github.com/ch-leon/nrl-sim/pull/799)

In 16 paired Balanced matches, the old build had 368 outer-third rucks and no uninterrupted passing move that reached a winger in the opposite third. The new build had 26 across 395 such rucks, in 14 of the 16 matches. Same-edge passes caught by a winger at least four metres toward touch went from 23 to 25. Both halves and both directions produced switches. The 1,340-match standard balance run also kept all six tactical comparisons inside the 42–58% reference range. [Measurements, raw match traces and replay fixtures](https://github.com/ch-leon/nrl-sim/blob/balance-log/runs/20261124-012100-standard/wide-passing.md)

<b>Watch at 1×.</b> In Match Lab, set both attacks to Balanced and both defences to Slide. Mackay Marlins v Ballarat Bushrangers, seed 2, tick 2209: Mackay completes six passes across 59.6 m to Sully Leggett. Launceston Larrikins v Wagga Swagmen, seed 42, tick 6585: Launceston completes four passes the other way across 41.8 m to Rafe Haumate. The referee stands 8 m off play, 75 cm farther back, to keep space around the carrier. The final production build completed the 74-step phone career walkthrough with zero failed steps, layout issues or browser errors.

<b>Dummy and go.</b> The carrier now turns his head and shoulders toward the actual outside runner, extends the ball in both hands, pulls it to his chest and carries on. The boots continue on the carrier’s running line. Reapers v Crocs, seeds 2 and 1, show the same break and tackle as the original fixtures. Watch the ball carrier at normal speed in both versions. In a combined test, a defender arrived on the same simulation tick as one dummy decision. Contact took over the picture immediately, even though the commentary logged the attempt. This is a follow-up for dummy commentary under immediate contact. [Dummy-and-go draft PR #790](https://github.com/ch-leon/nrl-sim/pull/790)
