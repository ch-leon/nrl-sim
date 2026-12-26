# Caller C · The stories your club earns

[Voice pilot](caller-c-commentary.md) · [Build and test plan](../superpowers/plans/2026-12-25-caller-c-career-stories.md) · [Phone evidence](../status/2026-12-24-caller-c-sizing.md#sound-check-before-the-scoring-play)

**25 December 2026 · Direction endorsed by Leon. Proposed rules for a private trial.** Leon liked the former-club, drought, rivalry, record, Academy and premiership ideas after hearing the reusable Caller C pilot. The examples below are scripts for audition. Thresholds, order, new save fields, recordings and public release remain open.

**Same-day addition from Leon** — General commentary and banter are part of the brief. A tight game with no tries and no famous names should still sound like Caller C is watching it.

**25 December baseline** — The [build report](../status/2026-12-25-caller-c-integration.md) distinguishes the nine available recordings from unrecorded scripts. New selection rules can be tested with simulated audio. No new story, joke or title recording is in this build.

## An ordinary Saturday

**26 December 2026 · Private experiment for [#1912](https://github.com/ch-leon/nrl-sim/issues/1912).** The [verified inventory](../../scripts/caller-c-lines.json) contains 56 edits from the chosen sessions totalling 498,031 bytes. These selection rules are for listening feedback.

**26 December 2026 · Trial decision.** Leon missed possession changes while watching and heard “One to beat!” without Rocket in the comparison. Explain the ruling as it happens. Make text-only names visible on the break and keep them out of the voice preview.

- At ×1 and ×2 the referee’s decision or a clean steal can cut in after a routine call. Give the award and show the benefiting side for 2.4 seconds when speech starts. The scrum side gets the feed, which the opposition can steal. The tackler takes the strip. The opponent of the held runner or penalised player gets the handover or penalty.
- Wait for the handling advantage to settle. If the game awards a scrum, call the feed. If play continues, use the short cause alone and show who has the ball. Remember the cause for tackle zero, including over a resume. Distinguish offside, a high tackle, a recalled penalty and a general whistle. Never treat the kick or tap choice as another penalty. Scores have priority. Drop explanations at ×4 and ×8.
- At ×1 or ×2, offer “Last tackle!” on entering the ruck with one tackle left and “Short ball!” on launch of a 1–4 metre pass to a teammate. Give each one opportunity per regulation half, including silent catch-up. The eight-second gap still applies. A coached set play that earns a full line break can use the existing coach joke. A score interrupts it.
- On a try that takes the lead after the opening score, offer “They’ve hit the front!” Keep milestones and the verified former-club story ahead of this call. The replay can show “Against his old club!” while the speaker uses the standard try fallback. The spoken old-club line remains outstanding.
- For a player with a unique, explicitly chosen nickname, try a 120 ms gap before “He’s in!” or 140 ms before the lead call. Omit this extra name at ×4 and ×8. Keep automatic names for personal milestones and stories.
- Offer “Two down!” once per half on a new ruck at two completed tackles after 30 seconds. Offer “Twenty out!” once per half within a metre of twenty physical metres from the attacking goal line. Allow for the change of ends. Last tackle takes priority, then field position, then tackle count. These calls share the eight-second gap with passes and breaks.
- On a clean break use “One to beat!” only when exactly one active defender is still ahead. Otherwise keep “Straight through!” A unique recorded choice can lead either call by 120 ms. If that name has just played on the break, omit it on an ordinary try within eight real seconds. Preserve personal milestones.
- When the existing knock-on joke is eligible and the chuckle actually starts, show one of three seeded captions for 2.4 seconds. A score, injury, pause, mute or exit can cut it short. No microphone, runtime voice generation or new save field.
- The kick, intercept, held-up, spoken scrum punchline and three text-only nicknames below still await recordings. Keep the trial private pending phone testing and clearance.

The bomb goes up. **“Who wants it?”** The fullback takes it cleanly. Let the crowd settle. A few sets later the defence gets underneath a runner. **“Held up! How’d they stop him?”** Then a knock-on brings both packs together. **“Knock-on. That’s going straight in the group chat.”** When the game’s on the line, lose the grin and call the footy.

Give both sides the same attention. Use the [live event keys](../../src/match/view/commentary.ts) so these calls work without a recognised name or a career record. The examples are alternatives. Pick one line for a moment.

| Moment | Straight call | Occasional banter | Trial |
| --- | --- | --- | --- |
| High kick in flight · `kick:bomb` | “Up it goes! Who wants it?” | | First |
| Intercept · `intercept` | “Picked off! Back the other way!” | | First |
| Held up over the line · `held-up` | “Held up! How’d they stop him?” | | First |
| Scrum awarded for a knock-on · `scrum:knock-on` | “Knock-on! Back for the scrum.” | “Knock-on!” and a chuckle with a written punchline | Private |
| Awarded 40/20 · `40-20` | “Forty-twenty! What a kick!” | “Forty-twenty! Give that boot a pay rise.” | Later |
| Try-saving tackle · `tackle:try-saver` | “He’s saved one there!” | “Someone owes him a lift home.” | Later |
| Level at the break · `half-time:level` | “All square at half-time.” | “All square. Might come down to who brought the better oranges.” | Later |
| Successful field goal · `field-goal:good` | “He’s slotted it!” | | Later |

### Leave room for the game

- **Call the action first.** At ×1 and ×2, trial one routine call at most every eight real seconds, shared with clean breaks. Leave ordinary carries and most tackles to the crowd. An intercept promises no try. A field goal promises no win. Drop a call if the next phase has already begun.
- **Keep the jokes scarce.** Trial at most one cheeky alternative per half, with no repeated punchline in a fixture. Count the existing coach joke towards that allowance. If the allowance is used, a later coach payoff gets a straight try call until there’s a straight payoff take. Rotate eligible lines by match seed and event, without touching simulation randomness. Never force a joke to fill a quota.
- **Read the room.** Follow the [club’s tone](../hub/tone.md). Keep it warm. Skip the joke during injuries, foul play, coach prompts, golden point and close finishes. No invented off-field stories. Avoid calling a spill and the resulting scrum twice. Let the whistle land.
- **Give way immediately.** A score or milestone can interrupt routine commentary or banter. A joke never uses the career-story slot. At ×4 and ×8 drop routine chatter and jokes. Keep eligible short scores and important confirmed outcomes. Use silence if the right clip is missing.

## Spoken nicknames in the player editor

**26 December 2026 · Leon approved a private trial of 30–50 spoken nicknames.** After the Rocket listening test, add 30 short reusable recordings alongside the three original surnames. See the [alphabetical list](../../src/data/recordedCommentaryNames.json). Keep automatic matching restricted to the original three identities. Check the selected name in the editor, on a line break and on an awarded try.

**25 December 2026 · Private implementation [#1912](https://github.com/ch-leon/nrl-sim/issues/1912).** Choose Caller C in the developer settings, then use Player → Rename. In the 26 December build Rocket, Chook and Big Red are labelled “text only”. They can appear with the break call and in an unambiguous scorer’s replay caption. Keep the old-club story ahead of the nickname. Disable the sample for these choices. The match keeps the phrase without speaking those names.

| Player → Rename | Example |
| --- | --- |
| Player name | Leon Baker |
| Commentary nickname | Turbo ▾ |
| Hear a sample | ▶ “Turbo! That’s his hat-trick!” |
| Actions | Save · Cancel |

The squad, scoreboard and reports use **Leon Baker** for new text. Caller C can say **Turbo** wherever a name already fits. The sample is a listening preview only. A real hat-trick still needs three awarded tries by that player. Existing reports keep their original wording.

- Offer **Automatic** (default), **No spoken name** and the recorded nicknames followed by the three text-only choices. Keep free typing for the written name. Never send typed names to a speech service.
- **Automatic** uses an approved, unambiguous pronunciation of the current name or just the phrase. A selected nickname takes precedence, even if a surname exists. **No spoken name** keeps the phrase. Never fall back to an old surname. If two players on either match sheet, including reserves, would sound the same, omit the ambiguous audio name for both.
- Preview only on tap and respect mute. Saving can change either field or both together. Cancel discards both drafts and stops the preview. A later rename shows the existing choice so the coach can keep, change or clear it. A names-file import changes written names only.
- Keep the choice with the player ID in this career through reloads and transfers. Old saves default to Automatic. Freeze choices with the match sheets. A missing, retired or overlong nickname clip leaves the earned phrase intact. Never infer a scorer from a nickname.
- Reuse one short recording per nickname across all players and phrases. Warm only selected clips for the current match, within the pilot limits. Keep ordinary renaming available with commentary off. Show the trial controls only in a build that supports them.

## Six seasons with one player

You sign a 17-year-old Academy kid. He drops the ball twice on debut. In week three he finally gets over. **“Marlow! His first career try!”** Six seasons later he scores in a Grand Final. The lead changes twice. Caller C waits for the result. **“Marlow! From the Academy to a premiership!”**

That last line needs three things to be true. Your club signed him from its Academy, he scored in this final and your club won the title. If the other mob pinch it on the bell, the crowd and the result tell that story instead.

## What we should hear

Start with watched Australian League Career regular rounds and finals. Use the coached club for career and club stories, home or away. Keep the [pilot’s player and fixture rules](caller-c-commentary.md#facts-before-flair), including match-only hat-tricks for either side. A simulated result can contribute to future facts without speaking. Replays, silent seeks, skipped endings, trials, cups, separate modes and prologues stay quiet.

| Story | Example audition | What earns it | When to stay quiet |
| --- | --- | --- | --- |
| Former club | “Barrow! That’s one against his old club!” | His first awarded try today against a club he previously represented on a recorded contract. Match the opponent ID to a completed spell before his current one. | A bid, shared name, unsigned spell or incomplete history. A transfer or expiry tells us nothing about who wanted him gone. Reserve “the club that let him go” for an explicit release. |
| Rivalry | “Oh, that’ll go down well at the local!” | First go-ahead try by our side in a recognised local derby. Compare the scores just before and after the try, before any kick. | A board target alone, a level score after the try, a conversion taking the lead or an ordinary fixture. Confirm the Brollys pairing applies to this career before using it. |
| Grand Final redemption | “Beaten last year. Premiers tonight!” | Same club lost the immediately preceding season’s Grand Final in this competition and wins the current one. | Last year’s semi-final, another division, a missing year, a late lead or an unsettled draw. Say “same opponents” only with both IDs matched. |
| Premiership history | “Back-to-back! They’ve done it again!” | Same club, consecutive seasons, same league, two confirmed premierships. | A minor premiership, a cup, a gap or a promotion. A player’s name in a title squad proves registration only. |
| Scoring drought | “Sampson! Twelve starts without a try. He’s in!” | First try today after exactly 12 consecutive scoreless League starts for this club following a previous League try here. For longer runs use “That’s the drought broken!” | First career try, merely being selected on the bench, a gap in evidence or a club change. A bench try breaks the run. |
| Club record | “A new club record for tries in a season!” | First try that takes this player strictly past the best complete prior season **and** the current club high, counting only tries for this club. | Equalled record, further tries extending his own new mark, imported tries, missing coverage or no prior benchmark. “Fifty for this club” needs a separate verified club career total. |
| Academy graduate | “Marlow! From the Academy to a premiership!” | Recorded graduate of this club, credited with a try in this Grand Final and confirmed a winner with this club. Pick the first qualifying scorer in event order. | Youth, a discount, a squad photo or a trophy earned elsewhere. A substitute who actually scored qualifies. |

The multi-season example is fictional. Never attach Academy or transfer history to a catalogue name. A changed name keeps the same player history. The [commentary nickname](#spoken-nicknames-in-the-player-editor) affects pronunciation only.

## Who gets the microphone

**At an awarded try**, keep the existing milestones and spend at most one extra story line per fixture. Use this proposed priority order.

1. Hat-trick on the third try, first career try across all clubs and divisions, then a try on the player’s hundredth credited game.
2. New season record, drought broken, former club.
3. Confirmed coach play payoff, derby go-ahead try, ordinary try.

Only the record, drought, former-club and derby lines use the extra slot. An ordinary score can still be followed by a milestone later in the match. A single try never gets two lines. If Barrow scores in game 100 against his old club, use the hundredth-game call once. No delayed old-club joke. Count bonus tries once. Keep the existing clean-break cooldown and speed limits.

**At the confirmed title**, pick one of Academy graduate, redemption, consecutive titles, in that order. Allow this moment even if a try story already played. Wait for the official winner and matching final fixture. Give the crowd room. If the result screen has closed, another call is still playing or the user skipped, drop it. Never delay a button, score, save or transition.

**On resume**, replay fact selection silently through the saved tick. A winning story consumes its slot even when muted, unavailable or too long. Selection must be identical with sound off. Use a ready surname plus phrase, then the same phrase alone, then a routine clip appropriate to this event, then silence. A title never falls back to a try. Cancel on pause, mute, replay, backgrounding or exit. Never queue an old call.

## What the save can prove

Checked against [main on 25 December](https://github.com/ch-leon/nrl-sim/tree/2da8d3387072adee9bfa14883052cafa777bfe6a). Resolve once before kick-off by fixture, side and player ID. Keep only the small facts needed for that fixture. Use an accepted result for the title. Never ask the commentary engine to write match stats.

| Evidence | Use now | Gap or safeguard |
| --- | --- | --- |
| [Club spells](../../src/data/playerCareer.ts) and [movements](../../src/systems/playerCareer.ts) | A dated closed spell with the opponent and current ownership by the coach’s club. | A contract proves membership. Avoid claiming appearances, a sacking or a reason for leaving. |
| [League history](../../src/data/leagueCareer.ts) and [season close](../../src/systems/leagueCareer.ts) | Previous season, league, final participants, champion and title. | Use official outcomes including deciders. Require a played final and consistent evidence. Older rows can lack title squads. If confirmation comes too late for playback, omit the line. |
| [Derby pairing](../../src/data/rogueliteSponsors.ts) and [board targets](../../src/systems/board.ts) | The Brollys have an authored derby in another mode. | Validate the standard career pairing separately. Leave this line off until confirmed. No invented rivalry from a tough opponent. |
| [Player stats](../../src/systems/stats.ts) and [Trophies](../../src/ui/screens/history.ts) | Game credit counts starts. Trophies shows a season record and career leaders among the current squad. | Totals cannot reconstruct the order of scoreless starts or attribute every try after transfers. Require a complete club-specific comparison, including departed players. |
| [Academy entry](../../src/data/academyProspect.ts) and [signing](../../src/systems/freeagency.ts) | A prospect has a junior flag before signing. | Signing removes the flag. Preserve proven Academy origin at intake and signing before promising this story. Never infer it from age, traits or a used discount. |

For the first trial, use existing data only. Later, if approved, record compact facts with the existing career transactions. Keep Academy origin through transfers, count consecutive scoreless starts since a known try during a continuous spell, and keep a club-season high even if the leader leaves. A scoreless bench appearance, injury or bye leaves the count alone. A new spell needs a new anchor try. Preserve runs across seasons with continuous coverage. Update each accepted fixture once, including simulations, independently of the audio setting. Reject duplicate applications and roll back with the fixture. Old saves start unknown. Never convert missing history to zero or backfill a record from the current squad.

## Two listening comparisons

Use the same seeded play, crowd, mix, speed and camera for each take. Keep the existing three names. Compare the ordinary try, the unnamed old-club phrase and the joined “Barrow!” version. Then play the identical finish with no former spell. It must sound ordinary. Ask Leon which take he’d keep and whether he could hear the name over the roar. Finish with a whole match to judge repetition.

Add **one shared phrase** for this comparison. No per-player sentences, generated speech during play, uploaded saves or new public downloads. The [nine existing clips](../status/2026-12-24-caller-c-sizing.md#private-playback-pilot) total 111,278 encoded bytes. Measure the tenth before committing to more. Keep the [phone and memory limits](../superpowers/plans/2026-12-24-caller-c.md#acceptance-and-performance). Trim routine variations and preloaded names first. Preserve the earned phrase even when the name has to go.

For an ordinary match, compare the **same scoreless passage** three ways. Play crowd and effects alone, then straight calls, then the same calls with the cheeky scrum alternative. Start with the five shared recordings marked First above. Keep the crowd level fixed. Listen for whether the action is clear, the joke lands and the caller knows when to stop. Then watch three different fixtures in a row, including one close finish, to catch repetition.

## Decisions before expanding

- **Drought** — trial 12 scoreless starts, following the existing game-credit rule. Listen for whether “starts” feels natural. No number bank needed.
- **Record** — start with the Trophies season record once its club attribution is reliable. A career record across all spells needs a separate ledger covering departures, returns and retirees. Keep the lifetime line on hold.
- **Derby** — agree which standard League Career pairings qualify. An authored pairing is the smallest trial. A rivalry built over repeated finals can follow with separate rules.
- **Rollout** — on 26 December 2026 Leon confirmed that the recorded play had sound and approved continuing the private trial. The live demo had also fallen silent. On each explicit sound check, retry or launch, the private preview requests the browser’s media playback session before resuming Web Audio. If the browser declines or lacks that option, still try the existing context. Ordinary game audio is unchanged. Full-match speaker output, title-screen returns and lag still need an iPhone check. Expansion depends on the [test plan](../superpowers/plans/2026-12-25-caller-c-career-stories.md), listening feedback and clearance for the intended use of the recordings.
