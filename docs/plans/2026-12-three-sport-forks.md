# Rugby union, Aussie rules and gridiron: the fork plan

**Updated 26 December 2026 · Planning only until rugby league launches.** Follow-up to [#1903](https://github.com/ch-leon/nrl-sim/issues/1903) and [PR #1905](https://github.com/ch-leon/nrl-sim/pull/1905). The three games are in scope. No new build has been authorised by this plan.

| Order | Whole game | Decision to prove on a phone | Match |
|---|---|---|---|
| 1 | [Rugby Union](union-whole-game.md) | Break up a settled pack for a stronger newcomer? | [U1–U9](../specs/union-live-match.md) |
| 2 | [Aussie Rules](aussie-rules-whole-game.md) | Swing the intercept defender forward and leave their star loose? | [A1–A9](../specs/aussie-rules-live-match.md) |
| 3 | [Gridiron](gridiron-whole-game.md) | Use the tired receiver who has to defend the next drive? | [G1–G8](../specs/gridiron-live-match.md) |

Each whole-game plan owns its club design, first ten minutes and ordered backlog through release. Its match spec owns contests and play flow. Apply the [career, balance and launch tests](2026-12-three-sport-careers.md) to all three. These plans supersede the initial stage order and recurring base merges proposed on 25 December.

## What Leon decided

| Date | Decision |
|---|---|
| 16 December | Other sports are forks of this repository, not one shared codebase ([record](../project/records/decision-log/other-sports-are-forks-rugby-league-imports-are-pinned.md)) |
| 25 December | Union is **ten a side** |
| 25 December | Aussie rules is **twelve a side** |
| 25 December | Gridiron is **eight a side, with most players playing both attack and defence** |
| 25 December | **Plan only** until rugby league has launched |
| 26 December | [Direction endorsed for planning](../project/records/decision-log/three-more-sports-formats-and-timing.md): finish all three, prove the club decision early and play a season before advancing to the next sport |

The order above follows that direction. Numerical settings, working names and release choices remain proposals. See
[Questions for Leon](#questions-for-leon).

## What already exists

- **The basketball fork,** [ch-leon/big-coach-basketball](https://github.com/ch-leon/big-coach-basketball).
  It is the worked example for all of this.
- **Knights of Brackenford** took the other route: a new game built beside the rugby one, with rugby
  to be removed once it takes over. That is right for a tournament of single riders. These three are all
  two teams playing a fixture, so basketball's route fits.
- **A rugby union test build from 2 December.** A Codex session made one playable week: train a
  jumper, read which end of the lineout the defence has loaded, and choose the throw. It is commit
  `404ff70d4` on the branch `codex/union-lineout-build-test`, on Leon's Mac only. The union design
  uses its lineout idea and starting numbers, so nothing depends on the branch surviving.
- **Nothing** for Aussie rules or gridiron.

## What basketball cost up to its first playable season

Measured from its repository on 25 December, at `5b0d5b81`.

| | |
|---|---|
| Forked | 17 December |
| First playable passage in the lab | 17 December |
| Club switched over, a season playable start to finish | 24 December |
| Match code written (sim, view, words, sound, lab) | 19,390 lines, plus 685 joining it to the club |
| Everything else in `src/` | 495 files changed: about 7,000 lines added, 45,800 removed |
| The ten shared match files | Six untouched, three with edits of a few lines (`engine.ts`, `flag.ts`, `runControl.ts`), and `ball.ts` replaced by basketball's own |

Three lessons:

- **The match was the biggest addition in this diff.** The club switch-over deleted substantial code. Follow the [whole-game backlog](https://github.com/ch-leon/big-coach-basketball/issues/129) and [economy retest](https://github.com/ch-leon/big-coach-basketball/issues/161) for what came afterwards. In one test 104 of 150 clubs ended season five below twelve players without space under the cap for another. Test roster depth again after changes to match outcomes.
- **The shared match code held.** The engine, bodies, knobs and balance loop, separated out in
  December, needed almost nothing. Only the ball had to be written again, because a basketball bounces
  and shoots and does not get kicked.
- **Much of the switch-over had nothing to do with basketball.** Its
  [map](https://github.com/ch-leon/big-coach-basketball/blob/main/docs/plans/2026-12-basketball-stage-2-map.md)
  had 18 steps. Six would be the same for any sport: reset saves, remove the old 16-club season, the
  UK pack, the one-on-one challenges, Grand Final Week and BIFF, and Roguelite and Card Week.

## How the three compare

These counts describe the original sources, before mode removals. Match-day numbers are full selections. Each whole-game plan gives a separate rule for starting short.

| | Rugby union | Aussie rules | Gridiron |
|---|---|---|---|
| On screen (league: 18) | 20 | 24 | 16 |
| Match day squad (league: 9 + 4) | 10 + 5 | 12 + 4 | 8 + 2 specialists + 5 |
| Squad cap (league: 30) | 30 | 32 | 20 |
| Match sim | New flow, on league's tackles, kicks and set plays | New, on basketball's structure | New, on basketball's structure plus league's tackle |
| Match view | About half may carry over | Mostly new | Mostly new |
| Positions | Nine, each a rename of a league one | Seven, new | Seven, new |
| The 816 fixed profiles before removals | Renamed by a script, with some stats rolled again | Rebuilt by a script | Rebuilt, with American names |
| Stats | Same six | Same six, plus height | Same six, with one label changed and two ratings a player |
| Ground art | New markings | New oval, stands and posts | New field and markings |
| Setting and jokes | Mostly carry over | Mostly carry over | All new |
| Draws, weather, ladder | Kept; new ladder points | Kept; percentage added | Draws go; weather kept |
| Biggest risk | Looks like league with extra steps | Losing the ball on a big ground | The setting, and helmets hiding the players |
| Match code to write (estimate) | 11,500 to 13,500 lines | 17,000 to 20,000 | 17,000 to 20,000 |

The last row is an estimate. Aussie rules and gridiron are set beside basketball's measured 19,390.
Union starts from the same figure and takes off about 1,550 lines of league rules that copy nearly
whole and up to 4,364 lines of view that may carry over, which leaves about 13,500. If half of the
3,650 lines of league rules that need reworking also survive, it is about 11,700. If the view does not
carry over, it is nearer 16,000 to 18,000, so slice U1 checks that first.

**Why gridiron is last,** although its match is the easiest to structure:

- Its proposed American setting requires new towns, names, jokes and event cards. Demand is unverified.
- The lineup screen, squad size and player card all change shape.
- Budget separately for specialist testing of the two-way lineup and the American voice.

## The approach

### Options

| | How | For | Against |
|---|---|---|---|
| A | Fork each sport straight from this repository | What basketball did; nothing new to look after | The same six removal steps three times |
| **B** | **Pin one league revision and its tested removal commits** | Removals done and tested once; each sport starts clean | Must track fixes explicitly |
| C | Fork from basketball | Already stripped | Its positions, stats, squads, weather, draws, grass and posts have been changed or removed. Union would have to put most of that back |
| D | One shared codebase with sport settings | Fixes land everywhere | Turned down on 16 December, and nothing since has changed the reasons |

**Working approach B.** After the launch hold, pin the exact league revision. Keep the league remote and separate game repositories. Disable copied deployments, store access and analytics first. Use private test identities before any save. Apply B1–B7 once as small reusable commits in an isolated fork. Record the resulting starting revision before adding the first sport. No continuously merged base repository. Reapply reviewed fixes by patch with a per-game record of what landed or was deliberately skipped.

### The base

Serialise the removals and lab entry. Both touch [main.ts](../../src/main.ts). After each removal, check imports, menus, old links, settings, reward sources, saves, tests and a smoke career. Keep the post-removal game playable for comparison. Avoid building a shared sport abstraction.

| Step | Removes | Size today | Done when |
|---|---|---|---|
| B1 | Old saves: version 1, no upgrade steps | 45 upgrade steps; 20 MB of saved test careers | A new career saves, reloads and recovers |
| B2 | The old 16-club season | About half of `src/systems/fixtures.ts`, by basketball's count | A League career plays two seasons |
| B3 | The UK pack | 17 files mention it | A new career starts |
| B4 | One-on-one challenges | 14 files, mentioned in 38 | No challenge is offered, saved or drawn |
| B5 | Grand Final Week and BIFF | 27 files | Reach and resolve a final without a deleted route, reward or button |
| B6 | Roguelite, then Card Week | 25 files, mentioned in over 100 | Neither is offered, saved or drawn |
| B7 | Audit the isolated identity before cutting the reusable starting point | Brand, storage, workflows, native projects, worker and Flag | Two games coexist at one origin. A name change preserves existing slots. Neither can deploy into the other. |

Recheck the list against the chosen league revision. Basketball commit `696d061c` is a deletion checklist only. Hold the resulting revision fixed. Record new critical fixes for each active fork.

**What stays that basketball removed:** the club's playbook, the coach-call screen and specials. All
three went at its switch-over, though its match has plays and calls of its own. Union can use the
club's versions, so the base keeps them.

## Stages, for each sport

| Stage | Deliverable | Exit evidence |
|---|---|---|
| 0 · Wait | Planning only. Track [web #1679](https://github.com/ch-leon/nrl-sim/issues/1679), [iPhone #1678](https://github.com/ch-leon/nrl-sim/issues/1678) and [Android #1677](https://github.com/ch-leon/nrl-sim/issues/1677). | Confirm launch definition with Leon and verify that launch. A test site alone does not qualify. |
| 1 · First passage | Isolate the fork, finish the base checklist if needed, preset teams and a coaching choice. | Ten readable situations plus a visible cost. Rework a failed prototype before continuing. A format change needs Leon. |
| 2 · The match | Deliver the match slices with representative career inputs and the saved result contract. | Pass the balance, replay, automation and phone tests with real choices. |
| 3 · One week | Convert the club in the order below. Connect the defining feature before bulk content. | Both user and rival fixtures settle once through save, interrupt, reload and recovery. |
| 4 · One season | Complete facilities, rivals, progression, stories and onboarding. | Leon signs off a phone season and wants to start another. Only now can the next lab begin, provided the remaining career testing has an owner. |
| 5 · A career | Recheck money, progression, AI, longevity and previous saves. | Pass the multi-season tests and manual return into season three. |
| 6 · Launch | Complete independent identity, storefront, purchase, support, release and rollback checks. | Separate approval with tested release evidence. |

For each stage estimate work only after inspecting the pinned revision. Track engine, art and sound, club systems, writing, device tests and release separately. Reforecast after the first passage and after a complete week. The line estimates above are a way to size the match investigation. They cannot predict release dates.

## The club switch-over

Follow these steps in order from the isolated starting point. Each sport needs its own bridge, screen tests and evidence.

| Step | Union | Aussie rules | Gridiron |
|---|---|---|---|
| **1. Identity** | Name, app id, icon | Same work | Same work |
| **2. Players** | Rename positions in one pass; new shown stat for props and locks, and higher hidden stats | Seven positions, height, new catalogue | Seven positions, two ratings, new catalogue |
| **3. Squad sizes** | 10 on, 5 on the bench, full group 15 | 12 on, 4 on the bench, full group 16, cap 32 | 8 on plus 2 specialists, 5 on the bench, full group 15, cap 20 |
| **4. Join the match to the club** | Sheets in; result, events and tallies out | Same work | Same work |
| **5. Match, lineup and tactics screens** | Same shape; the pack grows; one new setting | Oval lineup, and the magnet board | A two-sided lineup and the play book |
| **6. Season and ladder** | Win 4, draw 2, bonus points | Win 4, draw 2, percentage | Win and loss record, overtime |
| **7. Money** | Check the cap for one more on the field and one more on the bench | Re-tune for 32 | Re-tune for 20 |
| **8. Words, drills, facilities, sound** | Light edit | Medium: new drills and match calls | Everything |
| **9. Delete rugby league's match** | After steps 1–8 | After steps 1–8 | After steps 1–8 |

For steps 1–3 prove coexistence, legal stats and opening squads on every difficulty. For 4–5 reconcile a full fixture and interrupted save from the actual screens. For 6–7 replay a finals cutoff and balance the week ledger. For 8–9 run a terminology sweep and retire all league-specific imports, fixtures and unsupported rewards. Replace the sport boundary test with the new dependency rule.

What that touched at the original count, outside `src/match/`:

| | Files |
|---|---|
| Name a position | 44, or 31 once the base has removed the side modes |
| Use the squad-size settings | 27, or 25 |
| Say "footy" or "rugby" | 73 |
| Import the league rules directly | 128 file-and-module pairs, all listed in `tests/qa/sportBoundary.pinned.json` |

**Order matters in two places.** Union's position rename must change second-row to lock and lock to
flanker in the same pass ([why](../specs/union-live-match.md#31-positions-a-rename-not-a-redesign)). And
the rugby league match is deleted last, because the screens and words import it.

**Facilities** that show rugby league: the training paddock, the video room and the sponsor board, by
basketball's count, plus the club pitch. Union needs almost nothing there. Aussie rules needs an
oval and four posts. Gridiron needs its own field.

## Names and brand

"AFL" and "NFL" are the names of leagues and are likely to be protected as trade marks. They should
not be in a title, an icon or an app id. This is a caution, not legal advice, and a name check
belongs before any shared installation.

| Game | Working name | App id, following [the family rule](../design/big-coach/family.md#naming) |
|---|---|---|
| Rugby union | Big Coach: Rugby Union | `au.straightcooked.bigunioncoach` |
| Aussie rules | Big Coach: Aussie Rules | `au.straightcooked.bigfootycoach` |
| Gridiron | Big Coach: Gridiron | `au.straightcooked.biggridironcoach` |

Rugby league already holds `bigrugbycoach`, so union cannot use it.

**One brand problem to solve.** The family rule is that each sport's surface colour can be told apart
at the size of an app icon. These are three more games on grass, and union has the same H posts as
league. Their icons need something else to separate them: the oval and four posts for Aussie rules,
yard lines for gridiron, and probably a scrum or a lineout lift for union.

## Risks

| Risk | What we do about it |
|---|---|
| **Attention.** Rugby league, basketball and Knights are all being built now, and each needs Leon's eye | Stage 0, and one new sport at a time |
| **Union feels like league** | Slice U1's test is that it does not. If it fails, union should not go on |
| **Aussie rules cannot be followed on a phone** at twelve a side | Slice A1 is go or no-go, followed by camera, contrast and landing-cue tests. Keep twelve unless Leon reopens the format |
| **Union and league compete for the same buyers** | Not known. Ask rugby league's players after launch before stage 2 |
| **Frame rate with 24 players** | Simpler far-off players; measured in A1, not at the end |
| **Fixes stop crossing between games** once each has switched over | Log critical save, accessibility and platform fixes against each repository and verify the applicable patches |
| **The base drifts into a shared codebase** | Use the fixed starting revision and document each subsequent patch |

## Questions for Leon

These decisions have working defaults so the documents can be completed now.

| Question | Recommendation | Needed by |
|---|---|---|
| What counts as launched? | Paid league game verified live on one approved platform | End of stage 0 |
| Which gridiron setting? | Small American town, tested with a local reader before bulk writing | Before G1 |
| Names and IDs | Use the working names for planning. Check identity, domains and icons before any shared installation | Before preview |
| Save support | Preserve every career from season sign-off onwards | Before stage 4 sign-off |
| Demo and payment | Trials plus three league rounds, one unlock per game. Decide cross-platform scope and cloud saves | Before commercial integration |

Each match design has its own short list of open questions.

## Not known

- How long any of this takes. Basketball went from fork to a playable season in a week, with many
  sessions running at once. That is one example, not a rate.
- Whether half of the league's match view really carries over to union. It is judged from imports.
- Whether there are enough buyers for any of the three. No market research has been done.
- The real-game figures behind the balance bands. They are from general knowledge and each sport's
  second slice tests pacing. Simulation cannot validate real-world figures. Check authoritative rules where needed and label house rules.

## Where the numbers come from

Counts are from `main` at `e8cc17554` and basketball at `5b0d5b81`, both on 25 December 2026.

```bash
# in this repository
find src/match/league -name '*.ts' | xargs cat | wc -l        # 14,575
cat src/match/league/live.ts src/match/league/live/*.ts | wc -l   # 8,838
grep -LE "from '\.\./league/" src/match/view/*.ts | xargs cat | wc -l   # 4,364 of 8,633
grep -oE '"position":"[a-z-]+"' src/content/career/players.v1.ts | sort | uniq -c   # 814 inline, plus two imports. See tests/content/playerCatalogue.test.ts
grep -rlE '[Ff]ooty|[Rr]ugby' src --include='*.ts' | grep -v '^src/match/' | wc -l
grep -c -- '->' tests/qa/sportBoundary.pinned.json             # 128

# in big-coach-basketball; e70e39ae is the last commit it shares with this repository
git diff --shortstat e70e39ae origin/main -- src ':!src/match'
git diff --stat e70e39ae origin/main -- src/match/core src/match/lab src/match/balance
```
