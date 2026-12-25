# Caller C · The stories your club earns

[Voice pilot](caller-c-commentary.md) · [Build and test plan](../superpowers/plans/2026-12-25-caller-c-career-stories.md) · [Phone evidence](../status/2026-12-24-caller-c-sizing.md#sound-check-before-the-scoring-play)

**25 December 2026 · Direction endorsed by Leon. Proposed rules for a private trial.** Leon liked the former-club, drought, rivalry, record, Academy and premiership ideas after hearing the reusable Caller C pilot. The examples below are scripts for audition. Thresholds, order, new save fields, recordings and public release remain open.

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

The multi-season example is fictional. Never attach Academy or transfer history to a catalogue name. A changed name keeps the same player history. It loses the spoken surname if its new pronunciation is unavailable or ambiguous.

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

## First listening session

Use the same seeded play, crowd, mix, speed and camera for each take. Keep the existing three names. Compare the ordinary try, the unnamed old-club phrase and the joined “Barrow!” version. Then play the identical finish with no former spell. It must sound ordinary. Ask Leon which take he’d keep and whether he could hear the name over the roar. Finish with a whole match to judge repetition.

Add **one shared phrase** for this comparison. No per-player sentences, generated speech during play, uploaded saves or new public downloads. The [nine existing clips](../status/2026-12-24-caller-c-sizing.md#private-playback-pilot) total 111,278 encoded bytes. Measure the tenth before committing to more. Keep the [phone and memory limits](../superpowers/plans/2026-12-24-caller-c.md#acceptance-and-performance). Trim routine variations and preloaded names first. Preserve the earned phrase even when the name has to go.

## Decisions before expanding

- **Drought** — trial 12 scoreless starts, following the existing game-credit rule. Listen for whether “starts” feels natural. No number bank needed.
- **Record** — start with the Trophies season record once its club attribution is reliable. A career record across all spells needs a separate ledger covering departures, returns and retirees. Keep the lifetime line on hold.
- **Derby** — agree which standard League Career pairings qualify. An authored pairing is the smallest trial. A rivalry built over repeated finals can follow with separate rules.
- **Rollout** — the iPhone sound check worked. Full-match sound, title-screen returns and lag remain unverified. Expansion depends on the [test plan](../superpowers/plans/2026-12-25-caller-c-career-stories.md), listening feedback and clearance for the intended use of the recordings.
