# Big Coach: Rugby Union

**Build a pack you can trust when the whistle goes.** 26 December 2026 · Whole-game plan. Ten a side is agreed. Development waits for rugby league launch. The following settings are proposed for testing. Use the [match rules and U1–U9](../specs/union-live-match.md), [career and release requirements](2026-12-three-sport-careers.md) and [fork sequence](2026-12-three-sport-forks.md) with this plan.

## The first Saturday

The club has a crooked clubhouse, a new scrum machine and a veteran front row. The visitors have a stronger pack but defend narrowly. Select a quick new loosehead or keep the veteran next to his old hooker. The selection screen shows the change in shove, the familiar combinations that break and who would cover a knock. Practise the throw or spend the session on the breakdown.

In the first trial, offer a replayable coaching situation with the side two behind, 40 seconds left and a penalty near the touchline. The card shows the kicker's range, today's throws won from attempts, pack condition and a captain's recommendation. Back the kicker or aim for a five-metre lineout. A stuffed throw has to be as legible as a winning drive. Keep this teaching scenario outside the real table. Offer to skip it.

Afterwards, show the throw and where the support arrived. A coaching note might read “Won the throw. Lost the drive. Two of ours were still admiring the catch.” The next action opens the affected players in training. Let a coach keep the side and play straight on.

## The pack belongs to people

Show two props, hooker, lock and flanker as a five on the lineup screen. Tap a shirt to inspect the pairings. Two props keep separate slots. A replacement preview compares the whole five. Add the scrum-half as the receiver without giving him a forward's link.

| Rule | First playable version |
|---|---|
| Links | Use the two prop–hooker pairs, each prop with the second-line player behind him and the lock–flanker pair. Store by unordered player IDs within the club. Changing sides changes neighbours. |
| Learning | Each link starts at 0, maximum 6. A pair that spends half of regulation time bound to those lineup roles together gains one after a played fixture. Count shared time in the roles, including open play. A trial counts. Cap growth at one from play per pair per fixture. |
| Rotation | Recompute active links on every substitution, dismissal and return. Missing partners contribute zero. Rest and injury preserve existing links. Leaving the club archives its history and ends active links. At rollover subtract one from retained positive links. |
| Payoff | Average the five values, divide by six. At full familiarity transfer at most three percentage points from conceding a scrum penalty to clean ball. At a maul transfer at most two points from held up to ball released. Use the difference between packs so equal familiarity cancels. No free try or global stat increase. |
| Reserve path | A specialist session with two or three eligible forwards adds one to a selected legal link between participants. The preview shows the next useful partner. A capped pair cannot spend. |
| Proof | With four links at six and one at zero the meter reads 80%. Replace the hooker and two perfect links with new ones, leaving two perfect links and one empty. It reads 40%. Undo restores 80%. A stronger fresh pack must still be able to win. |

The report shows scrum outcomes with attempts, penalties, metres moved and maul results. Only name a familiarity effect when it applied. A full bar may have helped without deciding the roll. Do not credit the pack for the goal kicker's miss.

## Players, recruiting and development

Open with ten starters and five reserves. The bench includes one extra prop covering either side, a hooker, a lock/flanker, a half and an outside back. Start with three natural props total. Cap 30. Name a captain, kicker, hooker and two preferred jumpers, with automatic replacements. Auto-pick shows the best fit and an alternative retaining the pack. Give the coach the final say.

Run the position conversion in one pass. Second-row becomes lock and league lock becomes flanker. Rebuild Handling and potential for all 181 affected profiles before removing excluded cohorts. Recompute hidden skills and ceilings, retain authored strengths, validate all profiles, reprice offers and test positional supply by club. Expose Clear-out and Jackal on scouting cards even when a component is hidden. The weekly needs panel uses support arrivals, stolen throws, scrum penalties and goal range to suggest a signing or training. Show sample size. A single lost scrum should not condemn a player.

A back can cover a forward at reduced fit in this simplified game. Use the related-role mapping for prop/lock, lock/flanker, both halves and the outside backs. Unrelated cover gets the ordinary larger penalty. Fill the pack from fit players by role then shove, reserving a receiver. After loans, require eight fit players to start. Below eight award a 20–0 administrative result without tries or bonuses. During play, field fewer forwards when necessary, mirror pack size down to three and replace an impossible scrum with a tap to the feeding side. Keep a bin timer on the actual player.

## Growing the grounds

Turn the training field into a strip with a wheel-mounted sled and lineout flags. A new grandstand fills behind the corner where attacking lineouts form. The office wall holds the old front-row photograph and eventually the title side. Use [the common building and resource rules](2026-12-three-sport-careers.md#what-to-carry-across).

| Investment | Weekly choice | Visible evidence |
|---|---|---|
| Training ground · Bind Up | Eight Protein for the reserve pairing session | The selected pair sets the sled moving in unison. Their new link lights up. |
| Weights · First There | Eight Protein for Strength training on up to three forwards using the ordinary gain and ceiling rules | A support runner beats a bag to the mark. Compare arrivals and clear-outs next match. |
| Video · Read the Lift | Eight Electrolytes for the hooker and two jumpers. Add one extra correct read in ten equally ambiguous automatic calls next fixture, capped at certainty. | The thrower checks both ends. The report counts clean takes and steals separately. |
| Office · Find Grass | Eight Electrolytes for the kicker's ordinary Kicking drill | The ball bounces inside the flag. The match card previews actual range. |

Choose one specialist focus, Bind Up or Read the Lift, per week. Ordinary drills remain available. Hire a forwards coach to train a second eligible link in Bind Up or a backs coach to show the rival's recent kick-return lanes. Only one specialist staff seat initially. Validate that a coach investing in the backs can win without maxing out pack cohesion.

Start with the shared annual caps and $60k Normal cash. A $15k weights room plus a $21k recruitment fee leaves $24k before other costs. Show the salary commitment separately. Compare the cost of an established prop against training an academy reserve and extending the hooker. Audit how many clubs can sign a third prop and an independent kicker without exhausting renewal room. Later spending should compete between a physio upgrade for the veterans, a replacement unit and a bigger stand.

## Rivals, seasons and stories

Local teaches protection at the breakdown. Championship punishes slow support and exposes a weak throw. Premier opponents attack the counter to last season's favourite approach. Use the shared 14 rounds and top-four finals. Sample fictional opponent briefs follow.

- **Gully Rams** chase scrum penalties and call corners. Attack the space they leave with their third forward committed. If beaten wide twice in a half they leave a defender out.
- **Harbour Kites** play from deep and punish overloaded breakdowns. Pin them with a touch-finder. If short on territory they box kick earlier.
- **Red Hill Foundry** contest the front, then vary the loaded end after repeated losses. Their bench contains a second thrower.

The local sponsor offers to fund a junior front-row clinic on derby week. Send the veteran to teach, use the specialist session and gain a reserve link and community goodwill, or keep the full preparation session and miss the sponsor visit. If that junior later covers an injury, the follow-up names both players. A second story lets the captain surrender the kicking role after a costly miss. Keep him and risk another attempt or hand over and manage morale. Honour either choice through substitutions, sale and reload.

Award 4 for a win, 2 for a draw, one for losing by 1–7 and trial one for at least three tries. Bonuses stack on played league fixtures only. Sort by points, wins, score difference, tries, then frozen preseason order. Test three versus four tries as the threshold after U2. Record tries, conversions, penalty goals and drops, both bonuses, disciplinary events, shared time, steals, lineout targets and attempts. Use the same facts for quick results, finals seeding, player history and the board.

**Regression fixture.** Four unconverted tries versus two converted tries and two penalties finishes 20–20. At the proposed threshold it earns 3 and 2 league points. Compare losses by seven and eight, a 20–0 walkover, and a tied knockout. Reload before finals and check the same qualifier. Record a club's first top title and longest-serving front row. In a title defence the retiring hooker should create a genuine succession decision.

## Picture, sound and controls

Use a lifted jumper as the icon study. Show the same selected hooker, lifters and jumper from weekly practice to the touchline. Their feet plant before the lift, the catcher peaks at the ball, the lifters bring him down before the drive. Make a support runner visibly leave the defensive line. From behind a ruck keep possession legible with a team marker and a short outcome word. At a scrum show five bindings and ground gained. Use studs, a short bind call, whistle and a rising crowd near the corner. Keep the clock, score and bin visible behind the penalty card. Use a static landing marker in reduced motion. In Highlights, cap optional interventions at two, prioritising late penalties and attacking throws. The captain takes unanswered calls.

## Build order and evidence

Each row depends on the previous one. Split its tasks into separate changes in the future fork. Apply the [shared gates](2026-12-three-sport-careers.md#evidence-before-moving-on) as well as these checks.

| Work | Done when |
|---|---|
| U1 · Two packs on a phone | Compare 60 and 80 m on the same passages. Ten breakdowns are readable muted. A scripted penalty and lineout show why the familiar pack might justify a corner. Record how much view code actually carries over. |
| U2–U5 · Rules | Finish regulation, cards, fatigue and tied finals unattended. Extreme probabilities stay valid. A fresh reserve changes arrival time. Set length and try bonus from measured distributions. |
| U6–U9 · Coaching | Test 45 plans, pressure and width, lineout reads, all four penalty options and preset cohesion differences. Prove each option is useful in a defined score and time situation. Capture a full phone match. |
| U10 · Club week | Convert players, resolve scarce roles, persist links and training. Interrupt a coached lineout. Replay, reload and reconcile payments and links exactly once. |
| U11 · Season | Build facilities, scouting, stories, renewals, rivals and ladder. Pass the 20–20 test and play through promotion. Show a reserve growing into the five. |
| U12 · Career | Run pack-first, backs-first and rotation scenarios alongside the common economy tests. Track selection concentration, replacement affordability, scoring source and late fatigue. A new combination must remain viable after sales. |
| U13 · Release | Pass the common launch checklist with a distinct app identity, tested import rejection, readable lineout icon and saved combinations surviving the upgrade. |

**Decision at the lab.** Prefer automatic throws with optional attacking-22 control. Keep height and open-play mauls out of v1. If the game still reads like league after the muted test, rework support movement, spacing and the set-piece camera before investing in the club.
