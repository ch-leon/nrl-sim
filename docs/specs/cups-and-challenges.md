# Cups and Challenges

Design draft · 8 December 2026 (Australia/Brisbane)

Give a League career more events than it can see in one season. Keep the Open Cup as the annual club knockout. Draw a changing slate of optional team events and player challenges around it, with a different calendar in a new career. Every competitive event gives the coach something to play.

This builds on [Career opportunities](career-opportunities.md) and the [One League World and Familiar Players design](one-league-world-and-fixed-players.md). The [private Big Mick playtest](https://big-mick-week-6-playtest.code-heroes-3364.chatgpt.site) is the interaction reference. Its manual choices reveal what both sides picked, animate the clash and explain what decided it. Carry that clarity into each format and give it a decision that suits the sport. The event rules, target counts and rewards below are proposals for playtesting.

## What the coach sees

1. After league entry, **Club → Events** shows this season’s announced events, booking windows, event dates and any named invitation requirements. A short entry card explains the controls, stakes and rewards.
2. For an event that takes players away, pick from the actual squad. Show their relevant attributes, who will miss which fixture, who can cover and any places that would be empty. Recheck availability at confirmation and departure. A short side can play short under the current match rules.
3. At the event, make the decisions and see the action. For Mick this means choosing a move, seeing the opponent’s pick and watching the clash. For a kick or catch it means seeing the ball, the conditions and what the chosen action did. Show the running score and the next decision in the same view. Skipping an animation takes the coach to the next decision.
4. At the result, show what the player or club earned and when it pays. Keep the result and past winners in History. A player returns at the advertised boundary, even if the event ends early, unless that event explicitly offers an earlier return.

Recognisable hosts and rivals keep their identities across careers. Entrants from league clubs use the players currently in that career’s squads. Where a contest uses an authored host or rival, their event abilities and tendencies have a stable rules version. A familiar player’s starting profile stays the same across careers under the fixed-player design, while their club, development and availability can differ. Use relevant attributes and explain their effects in ordinary footy terms.

## Event catalogue

### Club cups and team events

| Event | What you actually play | What makes it worth entering |
| --- | --- | --- |
| **Open Cup — Three Sets Each** | Proposed format for the annual cross-division knockout. Each side gets three attacking sets from 20 metres out, alternating possession. At the decisive play, choose a footy call such as a grubber behind the winger, a cut-out pass or a straight carry. When defending, call the way you want to cover the attack. Watch the play, then hand over possession. | Read patterns across sets and pick a lineup that can exploit them. A Local side can upset a familiar Premier club by using the right player in the right matchup. Retain the bracket, round prizes and squad trophy in the proposal. |
| **Floodlight Fives** | Bring five players and one spare to a short tournament on a narrow oval. Quick restarts and open corners keep play moving. At a restart, adjust the attacking or defensive shape, or make your one interchange of the match. Play the meet within one calendar week. Fatigue carries across its games. | Pick a group with enough speed and legs to last. A quick winger can win an early game and leave you needing the spare in the final. Winning can earn a named invitation to a later meet. |
| **The Old Boys Shield** | Send three young players against three veterans. The veterans show the same starting shape twice. On the second look, they can repeat the play or sell a decoy. Call the defence and watch whether your youngsters read it. | Give developing players a job that suits their footy IQ, pace or tackling. A recurring veteran crew gives the coach familiar tendencies to learn. |

The existing Open Cup uses full Nines ties. Start **Three Sets Each** as a standalone playtest before making it the career format. For that playtest, count tries across the six sets. If level, give both sides one extra set under the same rules. If still level, show the Cup’s saved draw-order decider. Test whether that ending feels fair before adopting the format. Existing career draws and historical results keep the rules and prizes they started with.

### Player and group challenges

| Event | What you actually play | What makes it worth entering |
| --- | --- | --- |
| **Big Mick’s Break the Line** | Send one player. Carry and defend once against each of Gaz, Danny and Mick. Pick the move, reveal both choices and watch the clash. A tied score gets the extra carry against Mick. | An approachable physical contest with familiar rivals. A title earns access to the harder Invitational. |
| **Mick’s Invitational** | Face stronger versions of the same rivals in the manual mini-game. Relevant ratings and energy matter when the two moves go even. | Earn the harder title or pursue Finn Marlow’s personal goal in the authored Silver City starts. |
| **The Shed Roof Shootout** | Take five goal kicks from awkward spots around the showground. Aim, pick the type of kick and watch the flight. Go for the safe line or take on a bend or angle for bonus points. | A big boot opens long attempts. An accurate kicker can win by banking the difficult but reachable kicks. |
| **Safe as Houses** | Field a series of high balls with a visible flight and a chaser. Choose **Claim it**, **Tap it back**, or **Let it bounce and race for it**. A clean catch is worth more and a drop scores for the chaser. | Height and pressure make hands matter. A lightning winger with suspect handling can still use his pace when the ball is awkward. |
| **The Pub Relay** | Send three players and assign the running order for a carry, a pass through a moving gate and a kick into a marked zone. Each leg offers a safe play and a higher-scoring risk. A good leg gives the next player a head start. | Find a job for three specialists who might never make the same league side. Picking the order matters as much as the individual calls. |
| **The 40/20 Derby** | Read a shifting fullback and pick the touchline and kick. A tight kick can land the 40/20 or go out on the full. A safer long kick scores territory. | A kicking contest about reading field position and the fullback’s movement. A good tactical kicker has a reason to enter even if someone else takes the goals. |
| **The Mud Mile** | Race around a soaked training paddock. At each fork, pick the firm outside line or cut through the bog. Shortcuts save distance and take more energy. | A quick starter can build a lead. An endurance runner can take it back when everyone else is stuck or spent. |

**Skills Camp** remains a training assignment. Keep **Sponsor Shield**, **Rising Stars**, **Champions Series** and a **beach or sand edition of the small-sided event** in the wider design pool. Give each a distinct playable decision before admitting it to the seasonal draw. [Wider career tracker](https://github.com/ch-leon/nrl-sim/issues/323) · [Small-sided event](https://github.com/ch-leon/nrl-sim/issues/711)

## How a season is drawn

### Annual events, open entry and invitations

- **Annual:** Every season has an optional Open Cup offer. Its registration and knockout dates come from the league calendar. The AI bracket still runs if the player club declines. The annual offer sits outside the rotation.
- **Open entry:** Start by drawing up to **two** optional events per standard season, with at most one rotating team cup. Draw from implemented events that suit that season’s calendar. Outdoor events and short tournaments can have their own allowed windows. Most ideas in the catalogue should eventually be available by open entry, including in the opening season when they fit.
- **Invitations:** Reserve room for up to **one** earned follow-up on top of the two open events. A qualification condition and its eligible window are visible before the coach needs to act. A right to enter sits with the club or player named by the event. If two invitations qualify for the same slot, let the coach choose and carry the other entitlement to its next legal window. A title can earn something extra while new events still come up in a losing career.
- **Authored starts:** Silver City keeps Finn, the authored derby, the Send or Keep decision and their published dates and rules. Its scheduled contest fills the corresponding rotation place in that season. Finn’s Invitational entry comes from completing Showground, and his card goal uses the existing title-or-four-carry-points rule. Pin the relevant event dates and definitions for developer playtests as well.

### Selection and scheduling

Generate the calendar once per season, after the league choice and fixture calendar are set. Keep the existing league and Cup slots fixed. Each draw candidate supplies an event ID, rules version, format, booking lead time, eligible dates, participant count, absence length and entry conditions. Compare candidates against the real calendar and existing reservations.

1. Reserve league, finals, Open Cup and pinned preset dates first. Use an exclusive free week for any additional full-club fixture. A solo or small-group event, including a Fives meet, can share a regular league week if its rules advertise the absence and use players outside that week's league side. Reserve a later opening for an earned invitation, or alongside any draw candidate that can unlock one in the same year. For Mick, start with Showground in Week 6 when drawn and the Invitational in Week 14 if reserved. An unearned reservation stays empty. Schedule at most one optional coached event for the user in any week and leave at least one intervening week between rotating events. A multi-round meet needs a legal schedule for its possible later rounds before it can be offered.
2. Build the pool of implemented, open-entry events with a legal date and at least two playable booking weeks before departure. Filter by supported season or league requirements. Judge player-by-player eligibility at booking, so a change to the squad can make a published event viable without changing the calendar. Each event ID is drawn at most once for that season.
3. Exclude repeats from the immediately previous season when there are enough legal alternatives to fill the slate. Give events that have gone at least three eligible seasons without an offer first consideration, longest wait first, as long as they fit alongside the rest of the slate. Count only seasons where the event has a legal entry and date, and reset the count when the event is offered. Break ties with the season’s event seed. This brings back favourites as well as giving new formats a turn.
4. Fill the remaining places by seeded weighted draw without replacement. Use initial weights of **4** for never offered, **2** for offered two or more seasons ago, and **1** for an allowed repeat from last season. Prefer a second event from a different format when a legal one fits. Choose its date by the same seeded process over legal dates, taking the remaining places into account so an early date choice cannot needlessly crowd out a second event. If the catalogue or calendar still cannot fill both places, offer the smaller slate.
5. Save and announce the slate, including exact dates, deadlines and rule versions. A declined or missed offer counts as offered and can come around again. The game keeps the remaining dates after a decline, cancellation, injury, departure or early exit. A genuinely blocking clash at booking is explained on the entry card, with a legal substitution if the event supports one. Play Week and fast-forward use the existing closing reminder pattern.

Use a dedicated event seed derived from the saved career seed, season number and draw-policy version. A standard New Game gets a fresh career seed. Sort candidates and dates by stable IDs before sampling. The same career seed, calendar, prior offers, qualifications and rule versions reproduce the same draw. Different career seeds vary the order and available dates across new playthroughs. Finite pools can produce some shared slates. Event draws use their own random stream, separate from player generation, recruitment, league scheduling, Open Cup brackets and play outcomes.

### Example careers

Examples show optional open events in addition to the annual Open Cup. Exact event dates are chosen from the legal windows.

| Season | Career A | Career B |
| --- | --- | --- |
| 1 | Big Mick and Shed Roof Shootout | Safe as Houses and Pub Relay |
| 2 | Floodlight Fives and Safe as Houses | Big Mick and Shed Roof Shootout |
| 3 | Pub Relay and the Mud Mile | Floodlight Fives and the 40/20 Derby |

A Showground title can add an Invitational in that same season if its later window is still available. A Floodlight win can add an invitation to a future meet. If an invitation can only fit in a later season, keep the entitlement visible until then.

## Save and reward rules

- Save the season’s event slate, seed and applicable versions at generation. Keep stable season and event IDs, offer status, dates, participant IDs, committed decisions and results, invitation rights, and settled reward receipts. Reload, export/import and fast-forward use that saved calendar. Adding events to the catalogue makes them eligible at a future season draw. Already announced events use the terms saved for them.
- Resolve and save the decision before showing its animation. Resume from the committed result or next decision after interruption. At a booked decision, fast-forward pauses for the coach. Backing out of an unfinished contest preserves its progress. Explicit withdrawal follows the published event terms. The season advances through the existing calendar and match settlement.
- Preserve historical rewards and qualifications. For older careers, finish the current season under its saved event rules and generate the rotation at the next compatible season entry. Bind absences, development and prizes to the same event record so a reload or reopened result cannot apply them twice.
- Start with the existing Cup and Mick reward structures. Playtest the new events for modest, disclosed rewards such as player development, a personal or club honour, or a named invitation. Use the established rules for assignments that replace a week’s training. Exact XP, purses, gear and invitation chains need event-specific tuning before career activation.

## Playtest and acceptance

1. **Prove the games.** Prototype **Safe as Houses** and **Three Sets Each** independently. A coach can explain why a catch worked or why a try was scored from what they saw. Test players with different strengths, an underdog against a favourite, ties, and a reload after a committed choice. Check the interaction on a phone at normal and larger text sizes.
2. **Prove the draw.** Use seeded careers across at least five seasons. Check that identical inputs reproduce exact offers and dates, different seeds produce a useful mix, and previously unseen events appear while favourites return. Exercise a small catalogue, a near-full calendar, two colliding invitations, a long-running losing club, and a Silver City preset. Check that the published dates allow the claimed booking time and that every possible team-cup round fits.
3. **Prove the career loop.** Walk through entering, declining, missing a deadline, injury before departure, a missed fixture with an empty lineup place, qualification in the same year, an entitlement carried into the next year, and a save carried forward from the old calendar. Verify the event state, player return and rewards after reload or import. Compare a career that takes most events with one that declines them for season length, development, money and fixture impact.
4. **Grow the pool one format at a time.** Enable the shared rotation with enough tested events to make the first seasons vary. Add further events as each earns a place. Decide whether to activate the Open Cup’s proposed short format after the separate playtest, including the effect on bracket pacing, fatigue, match reports and Cup Night rewards.
