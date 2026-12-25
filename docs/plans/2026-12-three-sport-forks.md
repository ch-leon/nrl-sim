# Rugby union, Aussie rules and gridiron: the fork plan

**25 December 2026 · Plan only. Nothing here is built, and none of it starts until rugby league has
launched** (Leon, 25 December). Issue [#1903](https://github.com/ch-leon/nrl-sim/issues/1903).

Match designs: [Rugby union](../specs/union-live-match.md) ·
[Aussie rules](../specs/aussie-rules-live-match.md) ·
[Gridiron](../specs/gridiron-live-match.md)

## The short version

1. **Make them in this order: rugby union, Aussie rules, gridiron.** Union is the cheapest,
   in the match and even more in the club. Gridiron is a real project of its own.
2. **Strip the club game once, not three times.** Make a clean base with the side modes and old saves
   removed, and fork each sport from it.
3. **Build each match in a lab first,** as basketball did. If it is not worth watching on a phone,
   stop there, with nothing spent on the club.
4. **One new sport at a time.** The next one starts after the last one's match is signed off.

## What Leon decided

| Date | Decision |
|---|---|
| 16 December | Other sports are forks of this repository, not one shared codebase ([record](../project/records/decision-log/other-sports-are-forks-rugby-league-imports-are-pinned.md)) |
| 25 December | Union is **ten a side** |
| 25 December | Aussie rules is **twelve a side** |
| 25 December | Gridiron is **eight a side, with most players playing both attack and defence** |
| 25 December | **Plan only** until rugby league has launched |

Everything else on this page is a recommendation. The ones that need Leon are in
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

## What basketball really cost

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

- **The match is the work.** The club switch-over was mostly deleting.
- **The shared match code held.** The engine, bodies, knobs and balance loop, separated out in
  December, needed almost nothing. Only the ball had to be written again, because a basketball bounces
  and shoots and does not get kicked.
- **Much of the switch-over had nothing to do with basketball.** Its
  [map](https://github.com/ch-leon/big-coach-basketball/blob/main/docs/plans/2026-12-basketball-stage-2-map.md)
  had 18 steps. Six would be the same for any sport: reset saves, remove the old 16-club season, the
  UK pack, the one-on-one challenges, Grand Final Week and BIFF, and Roguelite and Card Week.

## How the three compare

| | Rugby union | Aussie rules | Gridiron |
|---|---|---|---|
| On screen (league: 18) | 20 | 24 | 16 |
| Match day squad (league: 9 + 4) | 10 + 5 | 12 + 4 | 10 + 5 |
| Squad cap (league: 30) | 30 | 32 | 20 |
| Match sim | New flow, on league's tackles, kicks and set plays | New, on basketball's structure | New, on basketball's structure plus league's tackle |
| Match view | About half may carry over | Mostly new | Mostly new |
| Positions | Nine, each a rename of a league one | Seven, new | Seven, new |
| The 814 fixed players | Renamed by a script, with some stats rolled again | Rebuilt by a script | Rebuilt, with American names |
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

- Its reason to exist is American players, so every town, name, joke and event card is new.
- The lineup screen, squad size and player card all change shape.
- None of that work helps another Big Coach game.

## The approach

### Options

| | How | For | Against |
|---|---|---|---|
| A | Fork each sport straight from this repository | What basketball did; nothing new to look after | The same six removal steps three times |
| **B** | **Make one stripped base, then fork each sport from it** | Removals done and tested once; each sport starts clean | One more repository |
| C | Fork from basketball | Already stripped | Its positions, stats, squads, weather, draws, grass and posts have been changed or removed. Union would have to put most of that back |
| D | One shared codebase with sport settings | Fixes land everywhere | Turned down on 16 December, and nothing since has changed the reasons |

**Recommendation: B.** It keeps the 16 December decision: each sport is still its own fork.

### The base

A new repository, `big-coach-base`, cloned from this one with its history.

**The rule: it only removes.** No sport settings, no new layers, no renaming for some future sport.
The moment it starts to generalise it has become option D. B7 is the one exception, and it only moves
names and keys into one place.

| Step | Removes | Size today | Done when |
|---|---|---|---|
| B1 | Old saves: version 1, no upgrade steps | 45 upgrade steps; 20 MB of saved test careers | A new career saves, reloads and recovers |
| B2 | The old 16-club season | About half of `src/systems/fixtures.ts`, by basketball's count | A League career plays two seasons |
| B3 | The UK pack | 17 files mention it | A new career starts |
| B4 | One-on-one challenges | 14 files, mentioned in 38 | No challenge is offered, saved or drawn |
| B5 | Grand Final Week and BIFF | 27 files | The title opens a League career |
| B6 | Roguelite, then Card Week | 25 files, mentioned in over 100 | Neither is offered, saved or drawn |
| B7 | Nothing. Gathers the name, app id, save key prefix and Flag prefix so a fork changes them in one place | `src/brand.ts` holds the name and `src/core/storageKeys.ts` the save keys; the app id and Flag prefix sit elsewhere | Changing one file renames the game, and its saves are not seen by another game on the same web address |

After B7 the base is still rugby league and still plays. That is the test that nothing was broken.

Basketball did all this in one commit, `696d061c`. Use it as the checklist for what to delete.

**Keeping it fresh.** The base merges this repository's `main` regularly. A file the base has deleted
stays deleted, which a script can settle. Each sport merges the base until its own switch-over, and
after that takes fixes one at a time by patch, as basketball does.

**What stays that basketball removed:** the club's playbook, the coach-call screen and specials. All
three went at its switch-over, though its match has plays and calls of its own. Union can use the
club's versions, so the base keeps them.

## Stages, for each sport

| Stage | What happens | Gate to pass |
|---|---|---|
| **0. Wait** | Nothing | Rugby league has launched: the paid game is live on the web, iPhone or Android ([#1679](https://github.com/ch-leon/nrl-sim/issues/1679), [#1678](https://github.com/ch-leon/nrl-sim/issues/1678), [#1677](https://github.com/ch-leon/nrl-sim/issues/1677)) |
| **1. First passage** | Fork. One passage of play in the lab, with today's player art | Leon follows ten in a row on a phone. **If not, stop or change the format** |
| **2. The match** | The other slices in that sport's design | Every balance band holds, and Leon watches a full match and signs it off |
| **3. The club** | The switch-over below | A season plays start to finish on a phone |
| **4. The game** | What the sport adds to the club, play-testing, five seasons that hold up | Leon plays a season and wants another |
| **5. Launch** | Name, app ids, stores | Its own decision |

**The base (B1 to B7) can be built beside union's stage 1.** They do not touch the same files: a
sport's first two stages only add a new folder, plus one line in `src/main.ts` for its lab.

**Stage 1 is cheap on purpose.** Basketball's took a day. It is worth running union's as soon as
stage 0 passes, even if stage 2 has to wait for attention.

## The club switch-over

The same nine steps for each sport, starting from the base. "Same" means no change beyond words.

| Step | Union | Aussie rules | Gridiron |
|---|---|---|---|
| **1. Identity** | Name, app id, icon | Same work | Same work |
| **2. Players** | Rename positions in one pass; new shown stat for props and locks, and higher hidden stats | Seven positions, height, new catalogue | Seven positions, two ratings, new catalogue |
| **3. Squad sizes** | 10 on, 5 on the bench, minimum 15 | 12 on, 4 on the bench, minimum 16, cap 32 | 8 on plus 2 specialists, 5 on the bench, minimum 15, cap 20 |
| **4. Join the match to the club** | Sheets in; result, events and tallies out | Same work | Same work |
| **5. Match, lineup and tactics screens** | Same shape; the pack grows; one new setting | Oval lineup, and the magnet board | A two-sided lineup and the play book |
| **6. Season and ladder** | Win 4, draw 2, bonus points | Win 4, draw 2, percentage | Win and loss record, overtime |
| **7. Money** | Check the cap for one more on the field and one more on the bench | Re-tune for 32 | Re-tune for 20 |
| **8. Words, drills, facilities, sound** | Light edit | Medium: new drills and match calls | Everything |
| **9. Delete rugby league's match** | After step 5 | After step 5 | After step 5 |

What that touches in this repository today, outside `src/match/`:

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

## What each game adds to the club

A re-skin is not enough to sell a second game to somebody who owns the first. Each sport gets one
club feature that only makes sense there.

| Game | The feature | Why it fits |
|---|---|---|
| Union | **The pack.** Front row, lock and flanker build a shared rating from weeks played together, seen in every scrum | Partner drills already pair players; this makes the pair matter |
| Aussie rules | **The magnet board.** Swap any two players' spots, in the week or mid-match | It is the picture of a footy coach, and it suits a touch screen |
| Gridiron | **The play book.** Buy, practise and call plays; rivals learn the ones you overuse | Set plays already exist and gridiron is built out of them |

These are proposals for stage 4. None is designed in detail yet.

## Names and brand

"AFL" and "NFL" are the names of leagues and are likely to be protected as trade marks. They should
not be in a title, an icon or an app id. This is a caution, not legal advice, and a name check
belongs in stage 5.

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
| **Aussie rules cannot be followed on a phone** at twelve a side | Slice A1 is go or no-go, with nine a side as the fallback |
| **Union and league compete for the same buyers** | Not known. Ask rugby league's players after launch before stage 2 |
| **Frame rate with 24 players** | Simpler far-off players; measured in A1, not at the end |
| **Fixes stop crossing between games** once each has switched over | Accepted. It is the price of forks, and basketball pays it now |
| **The base drifts into a shared codebase** | The "only removes" rule, and a review that rejects anything else past B7 |

## Questions for Leon

None of these holds anything up today.

| # | Question | Recommendation | Needed by |
|---|---|---|---|
| Q1 | Does the stripped base go ahead (option B)? | Yes | End of stage 0 |
| Q2 | Does "launched" mean live on any one of web, iPhone or Android? | Yes, any one | End of stage 0 |
| Q3 | Is gridiron worth it, given an American setting and all-new writing? | Decide after Aussie rules' match is signed off. Do not start it before then | Before slice G1 |
| Q4 | Free and paid: is each game its own purchase? | Yes, its own one-off unlock, the same model as rugby league | Stage 5 |
| Q5 | The three names | Use the working names until stage 5, except the app ids, which must be right before the first tester build | Stage 3 |

Each match design has its own short list of open questions.

## Not known

- How long any of this takes. Basketball went from fork to a playable season in a week, with many
  sessions running at once. That is one example, not a rate.
- Whether half of the league's match view really carries over to union. It is judged from imports.
- Whether there are enough buyers for any of the three. No market research has been done.
- The real-game figures behind the balance bands. They are from general knowledge and each sport's
  second slice checks them.

## Where the numbers come from

Counts are from `main` at `e8cc17554` and basketball at `5b0d5b81`, both on 25 December 2026.

```bash
# in this repository
find src/match/league -name '*.ts' | xargs cat | wc -l        # 14,575
cat src/match/league/live.ts src/match/league/live/*.ts | wc -l   # 8,838
grep -LE "from '\.\./league/" src/match/view/*.ts | xargs cat | wc -l   # 4,364 of 8,633
grep -oE '"position":"[a-z-]+"' src/content/career/players.v1.ts | sort | uniq -c   # 814 in all
grep -rlE '[Ff]ooty|[Rr]ugby' src --include='*.ts' | grep -v '^src/match/' | wc -l
grep -c -- '->' tests/qa/sportBoundary.pinned.json             # 128

# in big-coach-basketball; e70e39ae is the last commit it shares with this repository
git diff --shortstat e70e39ae origin/main -- src ':!src/match'
git diff --stat e70e39ae origin/main -- src/match/core src/match/lab src/match/balance
```
