# Rep footy: Bush v Beach for the Hotplate

**26 December 2026. All three parts are playable behind the off-by-default switch.** Leon agreed on the
call-up rules and honours in the review of [#1923](https://github.com/ch-leon/nrl-sim/pull/1923).
Aim for the first update after launch, subject to [balance and branding checks](#open-choices).

Rough screens: [`docs/design/rep-footy/screens.html`](../design/rep-footy/screens.html)
(open it in a browser). They show layout and tone, not final art.

Builds on [career opportunities](career-opportunities.md), [player assignments](player-assignments.md)
and the [competition contract](career-competitions.md).

**Depends on:** nothing unmerged found on 26 December. **Blocked by:** none found.
**Overlaps:** [#578](https://github.com/ch-leon/nrl-sim/issues/578) (calendar and history views),
[#580](https://github.com/ch-leon/nrl-sim/issues/580) (another optional tournament) and
[#711](https://github.com/ch-leon/nrl-sim/issues/711) (small-sided events). None is a prerequisite.
Recheck all three before starting.

## What the coach gets

Three times a season the best players in your league leave for a rep match. You still have
a club game that week, and you play it without them. So does everyone else.

One rep week, as the coach sees it:

1. **The selectors ring.** You see who they want, which side he plays for and who covers him.
2. **You answer.** Let everyone go or keep one man home and wear the sulking.
3. **The rep match is played.** The score and your players' numbers come back.
4. **You play your club game** without them. Your opponent is missing its own rep players.
5. **They come back** the next week with experience, better morale and any injury they picked up.

A call-up should make you proud of the player you developed, even when you're worried about Saturday.
After a full series, ask coaches which selection they remember and whether cover changed who they signed or trained.

## Build in three parts

| Part | What it adds | Status |
| --- | --- | --- |
| 1. The call-up | Two sides, three matches, the selectors' call, absences at every club, results and history | Phone trial · [season proof](https://github.com/ch-leon/nrl-sim/issues/1935) next |
| 2. The big job | Watch rep matches, earn the rep coaching job, pick the side, coach it live | [Live phone trial](https://github.com/ch-leon/nrl-sim/issues/1938) |
| 3. The grudge | A rival rep coach who remembers you, plus records for most games and tries | [Private trial](https://github.com/ch-leon/nrl-sim/issues/1940) |

The small-phone trial of part 1 was completed on 26 December in [#1936](https://github.com/ch-leon/nrl-sim/pull/1936).
Career comparisons continue in [#1935](https://github.com/ch-leon/nrl-sim/issues/1935).
Leon asked to finish all three parts, test the balance and tune it before release.

## Part 1 rules

### Where it runs

- Standard AU League careers on the supported 25-slot calendar. Card Week, Roguelite, UK
  careers and the demo are out.
- From Season 2. A saved career joins at the start of its next season, never mid-season.
- Behind a new Labs experiment, `rep-footy`, off by default. Check it when a season starts and save
  the series into the career. Switching it off stops the next series, not one under way.
  Release builds ignore experiments, so this stays out of a launch build.

### Dates

Rep matches are in **Weeks 9, 12 and 15**. Each is an ordinary league week, so 3 of the 14 league
rounds are played short-handed. They don't clash with Skills Camp (Week 5), Break the Line
(Weeks 6 and 14), the Open Cup (Weeks 7, 10, 13, 16 and 19) or the finals (Weeks 24 and 25).

The rep match isn't a club fixture. It adds nothing to the ladder, gate income, board goals, club
stats, sponsor quests or the coach's record.

All three matches are always played, so the last one can be a dead rubber. The side with more wins
takes the Hotplate. A match level at full time goes to the engine's existing bounded golden point. If
it is still level, record a draw. A level series stays with the side that holds the Hotplate, or
is shared if nobody does.

### Bush or Beach

Every player is Bush or Beach for life. Work it out from his `id` with a fixed, versioned hash. Never use
the club, name or a dice roll, so transfers, renames and reloads can't change it. Show the side on the
player page.

Every player's key comes from the same rule: take his `id`, drop `twin:` if it starts with that, then drop
an `opening:<seed>:` prefix if there is one. A twin's ID is `twin:` plus his brother's ID, so the brothers
always share a key and a side, even after one leaves. Nothing extra is saved. Don't use `catalogueId`: a twin
doesn't have one, and a player who joins later has a different `id` (`career-person:20`, say). That `id` is
given when he's admitted to the career, so don't show a side on a recruit preview before then.

Give both sides a following from the first series. Use ochre and cream for Bush, blue and white for
Beach. Pair the colour with a side name and a distinct mark on every call and result. Give the supporters
their own lines, like “Bush brought half the town. The other half's on the gate.” and “Beach have
brought the towels. Reckon Bush are throwing one in.” Keep it friendly.

On the first call-up the coach says whether he's Bush or Beach. In part 1 this only sets who he
cheers for. Part 2 uses it for the job.

### Who gets picked

When the calendar enters a rep week, pick both sides once and save them.

1. Start with every player at the **eight clubs in the coach's league**, the coach's club included.
2. Drop anyone who can't play this week, is suspended, or is already reserved for a camp,
   challenge or mission. The two kinds of club need different fitness checks. The coach's club recovers
   before the match, so use `fitByKickoff`. Rivals recover after it, so use `isFieldable` on their squad
   as it stands. A rival with one week left is out. Count each club's 13 fit players the same way.
3. Rank by overall rating only. Don't add form in part 1: by default rivals have no season stats, so a
   form bonus would favour the coach's own players. Use the same position fit and overall tie-breaks
   in both simulation modes. Revisit form only with comparable stats and a picker that scores form too.
4. Each side takes the best nine by position through the existing auto-pick, then the next four as
   its bench.
5. Enforce the club limit across **both sides together**. A club loses at most **four**, and never so
   many that it drops below 13 fit players. While a club is over its limit, drop its
   lowest-ranked pick from consideration and choose both sides again. Protect a starting nine
   before filling benches. If a club can supply either side, favour a legal match over a higher rating.
6. If a side can't reach 13, it plays with a short bench. If it can't field nine, call that match off
   and release everyone.

Break ties by player ID. Resolving both sides together matters: choosing Bush first uses up club
places and leaves Beach short. A limit of three is too low, because eight clubs then supply 24 players for 26 places.

A pick for the coach's club shows his rating as the reason. The call, team and swap
list show whole numbers, like Contracts. Rank and save the original value. In the
[Championship phone check](https://github.com/ch-leon/nrl-sim/issues/1948) on 26 December
2026 a player rated 79.525 appeared with a string of extra decimal places. Show 80.
With five player lines at full time, keep Back to Club in view. Longer player lines can
scroll together under the score.

### The selectors' call

- Show each named player with his side, rating, position and Saturday cover.
- Each player starts on **Let him go**. The coach can keep **one player per round**, across both sides.
  Selecting another swaps the refusal. Show the exact morale cost, revised payment, cover and opposition
  absences before confirmation. Reject a second refusal in the rules and on save import too.
- Play Week is blocked until the coach confirms, and pressing it opens the call. A multi-week advance
  stops at an unanswered call. If nobody from the club is picked, there is nothing to answer.
- Confirming saves the answers and reserves the players who are going. The lineup shows them away at once,
  with cover, and keeps the coach's saved preferences as Skills Camp does.
- The answer is final once confirmed. A named player can't be sold, released or sent elsewhere until
  the week settles, unless he has been kept home. Say why when it is refused.
- If a player is kept home or can't travel at departure, replace him with the next-ranked eligible player
  **on the same side from another club**. Never call up another of the coach's players. Recheck
  eligibility, the combined four and the 13-fit floor at departure, including every replacement.
  Keep unaffected picks. Fill starting gaps before benches. Play short or call off under the same rules
  as the initial draw. The coach never gets a second call for the same match.
- Rival clubs always let their players go.

**Late cover · tested in the private trial, 26 December 2026.** The
[withdrawal check](https://github.com/ch-leon/nrl-sim/issues/1944) found that filling one
team's bench could cost the other its ninth starter. If several players withdraw, try a
different vacancy on the same side before calling off the game. Every replacement must
still come from a different club to the player whose place he takes. In the regression
fixtures, three injuries reduce a 22-player call to a legal nine against ten, and a club
with only one place left can cover another club's starter by leaving its two reserves
behind. The old picker cancelled in both directions. To check more fixtures against an independent
allocation, run `NRL_REP_COVER_CASES=3000 npx vitest run tests/systems/repFooty.test.ts`.

### What it costs and pays

These are starting values. Keep them together in one data file.

| Outcome | Starting value |
| --- | --- |
| Player goes | 50 base XP, replacing that week's ordinary training XP, with age and trait modifiers but no facility bonus |
| Player goes | +8 morale |
| Player kept home | −10 morale the first time, −20 the second, −30 the third for the same player this series. He can play on Saturday |
| Club payment, per player who goes | A quarter of the division's match base: $2,000 Local, $3,000 Championship, $4,500 Premier |
| Injury | The engine's ordinary rate, landing on the real player at any club |

50 XP is a normal week's 10 training XP plus a starter's 40. Bench players get it too. Add no XP for
tries or Player of the Match. Rival players get no XP, because their weekly development already covers it.

Payment, XP, morale and injury land once, when the week settles. A called-off match pays nothing,
costs no morale and leaves ordinary training in place. Count only settled refusals in played matches,
by player ID. Reset the count at the next series. A withdrawal through injury costs no refusal.

### Club games without them

- **Every** selected player is unavailable for his club that week, at rival clubs as well as the
  coach's. Rivals currently pick from everyone fit, so this is new work.
- One function must answer "who is away from this club this week". Use it for the rival's match sheet,
  background matches, every walkover check, scouting, lineup hints and the rival squad screen. The opponent
  previewed must be the opponent played.
- **Quick background scores need it too.** Most rival matches never build a sheet. "Play out rival matches"
  is off by default and fast-forward ignores it, so `cheapSimScore` scores them from the saved
  `club.strength` alone. When a club has players on rep duty, pass it `squadStrength` of the squad without them.
  Work that out for the week and never save it. A club with nobody away keeps its saved strength, so other
  matches don't change. Injured players still count, as they do today.
- Show an away rival as **Rep duty**, not injured.
- An away player hasn't been dropped. Promises, streaks and mini missions treat the week as an enforced
  absence. This includes *Give me three games* and *The fans pick*.

### The match

Play it headless through the existing `runMatch`, with two sheets built from the selected players.
Don't change the engine, its tuning or its rules. Both sides use balanced plans, no set plays, no AI coach and no
BIFFs, with that week's weather.

Give each match its own seed from the career's fixed schedule seed, season and game number. Never draw it
from `rngSeed`, so the rep match can't reshuffle the club games around it. Resuming a half-finished
week must give the same rep result.

### What the coach sees afterwards

- **First call-up.** Give a first-time representative his own news item when the final travelling side
  plays. Keep the permanent side badge on his profile, including after a transfer. A refusal or a
  cancellation earns no honours. An unused reserve gets the call-up badge but no appearance.
- **Weekly summary.** Show the score, series tally and one line for each club player who went.
  Acknowledge a returning representative in commentary at his next club appearance, once.
- **SEASON ▸ Events:** the series, three results, the next date and "Your blokes".
  The [club record without them](https://github.com/ch-leon/nrl-sim/issues/1946) shows the
  club score each Saturday someone travelled, plus wins, draws and losses. An unused
  reserve was still away. Count only played League games after settlement. No forfeits,
  called-off games or dates with nobody away. The private trial on 26 December 2026
  uses the saved League fixtures, so after those are pruned only the rep scores remain.
- **Player page:** lifetime side from admission, permanent honours, career rep appearances,
  tries and series wins, separate from club stats. Count starters and reserves who took the field.
  Award a series win once to each player who appeared for the outright winner. Retaining on a tie
  doesn't count as a win.
- **SEASON ▸ History:** the Hotplate engraving list, with season, score, winner, retention
  or share. Keep earlier seasons readable after promotion or retirement.
- **Guide:** a short section on dates, selection, both club limits and the escalating cost of the one refusal.

All of it works on a 667 × 375 landscape phone at Larger text, with 44px touch targets and no
hover-only information. Copy follows [tone](../hub/tone.md).

## Where it goes in the code

A starting point from main at `5c621de`, not a required structure.

| Job | Look at |
| --- | --- |
| Rules, dates and values | New `src/data/repFooty.ts`; compare `src/data/playerAssignmentRules.ts` |
| Selection and settlement | New `src/systems/repFooty.ts`; compare `src/systems/playerAssignments.ts` |
| Confirmed travellers | `repDuty` in `src/systems/repDuty.ts`. Step 2 uses a temporary week in tests. Step 3 reads the confirmed series here, including on reload. Keep the selectors on `nonRepReservations` so travellers can play the rep match |
| Coach's absences | `clubReservations` in `src/systems/playerAvailability.ts`; `campDisposalProblem` for sales |
| Rival absences, full matches | `rivalSheet`, `rivalJobs` in `src/systems/rivalRound.ts`; every other `rivalSheet` caller in `src/ui`, `src/systems` and `src/labs` |
| Rival absences, quick scores | `simulateRivalRound` and `cheapSimScore` in `src/systems/fixtures.ts`; `rivalForWeek` and `squadStrength` in `src/systems/league.ts` |
| Walkover checks (13 fit) | `fitRivalSquad` in `src/systems/lineup.ts` serves matchday; `resolveCalendarForfeits` in `src/systems/competitionCalendar.ts`; `rivalJobs`; `src/systems/miniMissions/headroom.ts` and `settle.ts`. `src/systems/matchBoosters.ts` has one too, but only Card Week reaches it |
| Fitness | Coach's club: `fitByKickoff` in `src/systems/kickoffFitness.ts`. Rivals: `isFieldable` in `src/systems/lineup.ts` |
| Twins | `src/systems/miniMissions/twinBond.ts` |
| Playing and saving the week | The League interval in `src/core/time.ts`; `completeCamp` shows the return step |
| Running the match | `playMatchesInWorker` and `playMatchFallback` in `src/systems/matchJobs.ts` |
| XP | `applyAssignmentAward` in `src/systems/assignmentTraining.ts`, whose base XP is a parameter |
| Injuries | Rivals: `injureRivalPlayers` in `src/systems/rivals.ts`. Coach's players: `applyMatchInjuries` in `src/systems/matchday.ts`, which is private to that file. Both match on **club ID**, but rep results carry the rep side's ID, so map each player back to his club first |
| Missions | `unavailable` in `src/systems/miniMissions/facts.ts`, which already reads the away list |
| Switch | `src/labs/experiments.ts` |

### Saves

- Keep the series beside the other seasonal records in `state.competitions`. Save the season, side
  hash version, picks with their club and reason, answers, status of each match, results and receipts.
- Save v67 reserves `competitions.repFooty` for this series ([#1932](https://github.com/ch-leon/nrl-sim/issues/1932)).
  The calendar adds a call on entry into the week. An answer replaces it with a booking.
  The interval keeps the match result until the club week settles and replaces the booking
  with one receipt. A cancelled game has no awards. A parked match replays from the saved
  booking using the same draw seed. Enable Rep footy in Developer settings before
  choosing a league. The first call records allegiance when the answer is saved.
- Old saves load with no series, and no backdated results or payments.
- Reject the new field in a save that claims an older version. Validate IDs, dates, the club limit,
  duplicate players, status order and one receipt per match.
- A failed save must not pay the club while leaving the player away, or the reverse. Follow the
  existing interval checkpoint and recovery path.
- Keep names in old records, so a retired or transferred player still reads correctly. Preserve
  honours across seasons for players at every club. Use the settled receipts for refusal history
  and one-time news, commentary and honours. Retry and reload must never double-count them.

## Build order for part 1

One PR each, in order. The experiment stays off in all of them.

1. **Selection and match.** Pure rules, sides, picks and a headless result, with tests. Nothing visible.
   *Done when* the same state always gives the same two legal sides and the same score.
2. **Absence at every club.** The shared away list, including rivals, previews and walkovers.
   *Done when* an away rival never appears in a preview or a match, a quick background score uses the
   weaker side, every walkover check agrees, and careers with no series play exactly the same matches as before.
3. **Saved series and settlement.** Save version, answers, interval, XP, morale, cash, injuries and missions.
   *Done when* reloading, retrying or importing at any point gives each outcome once.
4. **Screens.** The call, series, player page, summary, history and Guide.
   *Done when* a coach can play all three weeks on a small landscape phone at Larger text.
   Run `node scripts/e2e-rep-footy.mjs` with Playwright WebKit or set `CHROMIUM_PATH` to an
   installed Chromium. The walk uses an annual choice, real matches, reloads and the engraving list.
5. **Season proof.** Teach the QA coaches to answer the call, then compare careers with and without the series.
   *Done when* the report below is published in `docs/status/`.

## Checks before it is switched on

- Side hash: fixed examples, transfer, rename, retirement, generated players, a twin whose brother has left,
  and a twin whose brother joined after the career started.
- Selection: ties, short positions, injured and banned players, a rival with one week left, exactly 13 fit, a club over the limit
  on both sides, a called-off match.
- The answer: swap the one refusal, reject two, check repeat costs, reset, unanswered advances, sales
  and releases. Test replacements with four already away, exactly 13 left and no legal reserve.
- Identical selection with and without rival stats. Compare quick scores with temporary strengths,
  check saved strengths and verify that the coach's facilities never heal a rival.
- First call, unused reserve, return commentary, transfer, retirement, series tie and reload after honours.
- The week: watched, skipped, background and multi-week advance, with "Play out rival matches" on and off; walkover; failed save; reload mid-match.
- A player on rep duty with an active promise or mini mission.
- Existing seeds: identical club results when no series is saved.
- At least 40 paired careers over three seasons, using the same seeds with and without the series.
  Include established Season 2+ squads across divisions and both rival simulation settings. Report
  win rate in rep weeks and other weeks, players lost per club, injuries, cash, title rate and side wins.
  Compare releasing everyone with keeping a star, including repeat refusals. Report short benches,
  cancellations, walkovers and how often the four-player cap and 13-fit floor bind by club strength.

Watch two things in that report. Strong clubs lose the most players by design, so check that rep weeks
squeeze them without deciding the title. A fixed hash can also hand one side the better players
in the opening catalogue. If Bush or Beach wins more than 60% of matches, change the hash salt before release.

### What the trial showed

A throwaway trial on 24 December used ratings-only selection, with the limit of four but without the 13-fit
rule, on 24 fresh Local careers:

- The coach's club lost four players in 22 careers and three in the other two.
- Five of the seven rivals lost four every time. One averaged about two and the weakest almost none.
- Sixteen matches ran through the unchanged engine. Bush won 6, and the average margin was 8 points.
- Picking from all 24 clubs instead took almost only Premier players, so Local coaches would rarely be involved.

Keep the one-league pool. Four is provisional. Recheck it with the fit floor and established squads
before release. The fresh-career trial alone cannot establish balance.

## Later parts

**The big job.** Finish top of the ladder or win the grand final and next season's job with your side is
yours. Pick your thirteen from any club in the league, within the four-player limit, then coach the match
live before your club game. Win the series to keep the job. Lose it and you have to earn it again. The fun is
the conflict: pick your own star and you may lose on Saturday, or leave him out and he knows who did it. The
match screen, live record and resume path assume the coach's own club, so check them first.

**Appointment rules in the private trial, 26 December 2026** ([#1937](https://github.com/ch-leon/nrl-sim/issues/1937)).
Save v68 records the job on annual entry. The invitation appears in News and Season → Events.
An existing series keeps its original terms. A serving coach renews only with an outright
series win. A draw can retain the plate. A loss or draw means having to qualify in a later club
season, even with a simultaneous club title. A gap in the experiment ends automatic renewal.

The job applies even when no club players can travel. Pick your side on the first call if you
haven't already done so. Start with the selectors' list. Swap players within the same side,
up to the available thirteen. Positions and bench places use the regular auto-pick. The other
team can cover its lowest-rated pick at an overfull rival club if a legal replacement exists.
A swap cannot shrink the opposition or quietly remove another of your club players.
Leaving out a player the selectors named from your club uses Keep home and its usual cost.
Changing the refusal resets edits. A coached withdrawal saves the fit players and the
places used when the answer or departure was checked. Signing another player later
cannot undo a withdrawal or turn it into a second refusal. The phone check earned the job with a title, swapped a
Beach player, reloaded the week and checked the new team.

### Before Saturday · private trial, 26 December 2026

[Watch or coach](https://github.com/ch-leon/nrl-sim/issues/1938) straight from the selectors'
call, or confirm first and go to Season → Events. Anyone can watch from Events, even if
the club had no call. Play Week runs a match nobody has started. The appointed coach
can make calls, choose restarts and change plans for the supported side. A spectator can
pause, change speed, save or skip. Both sides start with the ordinary balanced plan.
The Hotplate uses no club set plays, AI coach, difficulty edge, cards, missions or BIFFs.

Save v69 puts the parked game inside its booking. Check availability at kick-off and freeze
both teams, the seed and any injury waiver. Keep the injury list separate from other
absences. A mission or ban alone never waives the cost. Record calls, plans, controls, clock and speed.
Calls, plan changes, settings, backgrounding and Save & exit use a verified career write.
Between those writes a small clock bookmark in the slot’s namespace advances only
unchanged inputs. Its revision and checksum must still match the saved career on reload
and export. A missing or stale bookmark leaves the last complete checkpoint alone.
The dock's Resume reps and the series lead back to the same game. If the engine rules
changed, show Restart match and reuse those teams without the incompatible inputs.

At full time replace the live record with the score and unpaid player lines. Show the score
and current tally at once. A failed write offers a retry of this result. Club Play Week uses
the stored result, even after a second Save & exit during the club game. Only the completed
club interval adds money, honours, morale, XP and injuries. No rep fixture can publish club
kick-off or full-time events. Export and import preserve both kinds of progress separately.

The 667 × 375 Larger-text phone walk saved, reloaded and finished a spectator game and a
coached Beach game with a defensive call. The club summary matched each score. Tests cover
both sides, incompatible rules, invalid imports, full storage, a change of save slot, the
second park and full-time agreement between watching, local Skip and worker Skip.

### The grudge · private trial, 26 December 2026

Once you pick a side, meet the [opposing coach](https://github.com/ch-leon/nrl-sim/issues/1940)
in the call and on the series page. Bush have Wal “Spud” Parry. Beach have Ray “Buckets”
Costa. Their expression and line come from the last settled score. They can remember a
one-point loss, a double, a player kept home or the game that sets up a decider. After a
break from coaching, see your last game against them. The coaching record counts only
games where you held the job, including a game you let Play Week run.

Season → History → Records lists most games and most tries across the career. Choose
Both, Bush or Beach and tap a row for the names of all joint leaders. Opening a season's
engraving shows the records as they stood then. A player keeps his appearances across
clubs, divisions, name changes and retirement. Use his name at his most recent appearance
by that season. The match sheets supply both the records and the coach's memory.
A cancellation, unused reserve or score awaiting club settlement adds no appearance.

The record and memory tests cover a job regained after a gap, a tied series, retirements,
club moves and repeat views after reload. The phone walk checks both portraits, the
remembered result, the coaching record and the filters on the record book.

## Open choices

Keep Bush v Beach and the Hotplate, a barbecue plate the winners scratch their name on, subject to
the name check below. Tune the four-player cap, refusal penalties, XP, morale and payments from
the season report and play-test. Hold public release until those checks pass.

Don't call it State of Origin or use Origin branding: the Australian Rugby League Commission
[protects that name](https://www.spruson.com/ip-law/australian-rugby-league-commission-protecting-its-brands-and-golden-history-through-ip/).
A local league near Port Macquarie has played a real
[Beach v Bush rep match](https://www.portnews.com.au/story/4732494/beach-looking-to-end-bush-winning-streak/),
so check the final names before release. Keep them in one place so they're easy to change.
