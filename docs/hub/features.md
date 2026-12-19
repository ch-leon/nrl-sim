# Features

Last updated: 2026-12-19

What's in the game, with the PR that added each.

## Match

- Live Nines match the screen draws ([PR](https://github.com/ch-leon/nrl-sim/pull/162))
- Kick contests ([PR](https://github.com/ch-leon/nrl-sim/pull/430)); Short and Long kick-offs ([PR](https://github.com/ch-leon/nrl-sim/pull/403))
- Bench of four ([PR](https://github.com/ch-leon/nrl-sim/pull/118)); traits on screen ([PR](https://github.com/ch-leon/nrl-sim/pull/105))
- Momentum line, auto-slow key moments ([PR](https://github.com/ch-leon/nrl-sim/pull/376))
- Steady tackle count ([PR](https://github.com/ch-leon/nrl-sim/pull/440))

## Coach calls

- **Long names fit on the half-time tactics card.** Player names and ratings wrap on small phones rather than getting cut off.

- Hit-up, shifts, kicks, Rush, Hold ([PR](https://github.com/ch-leon/nrl-sim/pull/159))
- Offload, Gang tackle, Grubber, 40/20, penalty choice ([PR](https://github.com/ch-leon/nrl-sim/pull/405)); Fresh legs ([PR](https://github.com/ch-leon/nrl-sim/pull/379))
- Unlocks explained, Coach calls page ([PR](https://github.com/ch-leon/nrl-sim/pull/441))

## Club and grounds

- Eleven facilities, one of each, on sixteen fixed plots. The stadium grows beside the training pitch.
- Choose a plot from Club or use the Build menu to pick a facility first. Drag or pinch to move around the grounds.
- Finance screen, season P&L ([PR](https://github.com/ch-leon/nrl-sim/pull/175))
- Weekly summary, "Why did I lose?" ([PR](https://github.com/ch-leon/nrl-sim/pull/377))

## Squad and recruitment

- **Stars mean more.** The star scale is stretched, so 5 stars is a genuine star (82+ overall, about 1–3% of the league by seasons 5–10), the league average reads 3 stars and a new Local squad about 2. A new club's recruits read about 3 stars and rise to 4½ with the Scout Office and Academy. Potential and "Grows to" use the same scale. Display only: no player changes and no new save format. Card Week Gold cards now read about 3½ stars in Local, on purpose. Spec: `docs/specs/star-bands.md`. [PR](https://github.com/ch-leon/nrl-sim/pull/1093)

- Free agents; stars cost a fee ([PR](https://github.com/ch-leon/nrl-sim/pull/147))
- Player page ([PR](https://github.com/ch-leon/nrl-sim/pull/378))
- Lineup: the nine and bench ([PR](https://github.com/ch-leon/nrl-sim/pull/186))
- Staff (`src/systems/staff.ts`): Assistant Coach, Analyst, Welfare Manager

## League and season

- League career is the only mode. New clubs all start in the Australian Local League, with eight clubs each in Local, Championship and Premier League. A finals title unlocks the next league (`src/content/career/`). An old Classic save is no longer loadable; it is overwritten when you start a League career in that slot.
- Rivals sign ([PR](https://github.com/ch-leon/nrl-sim/pull/386)) and switch plans ([PR](https://github.com/ch-leon/nrl-sim/pull/319))
- Fictional names, rename in-game ([PR](https://github.com/ch-leon/nrl-sim/pull/401))
- Easy, Normal, Hard ([PR](https://github.com/ch-leon/nrl-sim/pull/153))

## Events

- Events deck ([PR](https://github.com/ch-leon/nrl-sim/pull/117)); wildcards, Bali trip ([PR](https://github.com/ch-leon/nrl-sim/pull/332))
- The club decision deck has 27 cards. The current rules cover choice effects, deadlines and saved follow-ups. [Club decisions spec](../specs/club-decisions.md)

## UI and accessibility

- The right edge of lineup cards responds to taps on small landscape phones without losing the pitch’s scroll cue ([#746](https://github.com/ch-leon/nrl-sim/issues/746)).

- Broadcast Quiet look ([PR](https://github.com/ch-leon/nrl-sim/pull/381))
- 5-tab bar ([PR](https://github.com/ch-leon/nrl-sim/pull/436)). On a phone, the game plays in landscape: holding it upright shows “Turn your phone sideways” with a Cards shortcut in Card week careers, and the Android app locks to landscape.
- Three-tap onboarding, Undo ([PR](https://github.com/ch-leon/nrl-sim/pull/380))
- Text size, non-colour cues ([PR](https://github.com/ch-leon/nrl-sim/pull/385))
- Touch polish: press feedback, motion tokens, mis-tap guards, scroll cues ([PR](https://github.com/ch-leon/nrl-sim/pull/617))

## Labs

- In Settings on current builds (`VITE_DEV_SETTINGS`, on until launch); `?labs=1` still works; every experiment off by default ([PR](https://github.com/ch-leon/nrl-sim/pull/438))

## Under the hood

- Content packs ([PR](https://github.com/ch-leon/nrl-sim/pull/375)); storage adapter ([PR](https://github.com/ch-leon/nrl-sim/pull/374))
- Demo gate ([PR](https://github.com/ch-leon/nrl-sim/pull/373)), paywall ([PR](https://github.com/ch-leon/nrl-sim/pull/384)), behind the flag
- Brand config ([PR](https://github.com/ch-leon/nrl-sim/pull/382))
- Android test APK ([PR](https://github.com/ch-leon/nrl-sim/pull/394)); CI ([PR](https://github.com/ch-leon/nrl-sim/pull/442))

## Recently added

- At ×1 you can watch the whole play-the-ball at normal speed. The quick play-the-ball call describes the carrier getting up without guessing how many defenders are back ([#1630](https://github.com/ch-leon/nrl-sim/issues/1630)).
- **BIFF!** A high tackle, a big hit or a messy ruck can stop play once a match. Control your own player for up to ten seconds. Swipe down to pull their jumper, tap Punch for a jab, hold for a heavy or block late to counter. Both players go to the bin. The winning side gets a lift for its next set. Skipped fights settle automatically. [#329](https://github.com/ch-leon/nrl-sim/issues/329)
- **Goal-line defence.** When the ball is played inside the last 10 m, the defensive line now sets up on its own try line. The fullback can still cover a kick in the in-goal. [#1629](https://github.com/ch-leon/nrl-sim/issues/1629)
- **Toasts say a thing once.** A toast whose news has already shown, or is already waiting, doesn't pop again (a lapsed mission offer, an event's outcome, a decision), and one about something already settled goes unseen: "Decision needed" once the card is answered or has taken its default, "will sit out a week" once the ban is served. A fresh offer that lapses is still its own toast. The inbox keeps every line as before. [#1645](https://github.com/ch-leon/nrl-sim/issues/1645)
- **Fix: a lost team sheet no longer stalls a League mini mission.** If your League game is played but its team sheet isn't kept for the mission, "Earn the jumper back", "Two weeks on the stairs", "Give me three games" and "Make me a prop" now log the week as paused ("No team sheet was kept for the game.") and the week settles and saves. Before, the week failed with "The settled interval is invalid" on every reload. No save holds the gap, because the week never settled; reloading the week before now plays through. No new save version. [#1535](https://github.com/ch-leon/nrl-sim/issues/1535)
- **Coach calls pause the match.** Tap COACH to take your time choosing a call. Make a call or tap COACH again to resume at the speed you selected. [#1631](https://github.com/ch-leon/nrl-sim/issues/1631)
- **Wages and awards say what they mean.** Squad's summary no longer reads "wages $x/wk", which looked like a weekly bill: it shows the salary cap used against the cap, as Finance does, and its tooltip adds that wages sit on the cap, not your cash. The season review's Player of the match line counts "awards this season": every club match gives one, watched or simulated, so "in matches you watched" was wrong when matches were skipped. [#1647](https://github.com/ch-leon/nrl-sim/issues/1647)
- **Decisions don't repeat a season later.** A decision card drawn this season or last now waits while one you haven't seen lately can be drawn, so "Curfew went missing … The raffle was Tuesday" no longer comes back word for word the next season about another player. If every card that fits the week is that recent the draw still goes ahead, so decisions turn up as often as before. Older saves start with no memory of past draws. No new save version. [#1646](https://github.com/ch-leon/nrl-sim/issues/1646)
- **A tidier Season sheet.** SEASON ▸ Fixtures and Ladder open with one line over the ladder: the league's name, then a chip for the board ("On track" and patience pips), the career path, and the season's cups and camps. Tap a chip to open that block, tap again to close it. The ladder shows straight away, even on a phone on its side. The next-match card names the club as the ladder does ("@ Cutters"), and the repeated week line under it is gone. [#1651](https://github.com/ch-leon/nrl-sim/issues/1651)

- **A signing's Undo stays readable.** After SIGN on Recruit the card still stamps SIGNED and flies to the Squad tab, but now under the toast, so the "Signed … UNDO" line is never covered by the card on a phone on its side. The Undo is unchanged: 5 seconds, the same as a build's. [#1656](https://github.com/ch-leon/nrl-sim/issues/1656)
- **Room to see on a phone on its side.** On a landscape phone under 430px tall and at least 740 wide, the dock now stands down the left as a rail: the week, the five tabs, then PLAY WEEK at the foot. A sheet runs from under the resource strip to the bottom of the screen beside it. On a Galaxy A54 with its bars up, a player's page went from about 32px of stats to about 150, and Training shows whole drill cards. The Club pop-up, dialogs and toasts sit beside the rail. On Android the status and nav bars now stay hidden: a swipe from the edge shows them for a moment, and they hide again whenever the game gets the screen back. Taller screens, tablets, narrower phones (an iPhone SE) and the Large and Larger text sizes keep the bottom dock. [#1633](https://github.com/ch-leon/nrl-sim/issues/1633)

- **Reviewing contracts keeps your league choice.** At a League season's end, Confirm league warns when players' deals are about to end. Taking Review contracts now opens Contracts with "◂ League" as the way back. Renew who you want, go back, and the league sheet still has your league selected, with a line saying who is still leaving. One more tap on Confirm starts the next season, without the same warning again; the warning only returns for a player you haven't seen on it. Reopening the sheet from the dock keeps the choice too, until you confirm or load another career. While the league is still to be chosen, the inbox's decision cards are greyed out and say "Choose a league first" on the card. [#1644](https://github.com/ch-leon/nrl-sim/issues/1644)
- **Training says who spends your stat points.** In a League career you spend stat points yourself by default, but TRAINING's weekly focus still claimed it auto-spent them. Now, while Spend points myself is on, the focus says you spend points on each player's Stats tab, counts the points waiting across your squad and links straight to Settings. The auto-spend wording shows only when points really do spend themselves ([#1642](https://github.com/ch-leon/nrl-sim/issues/1642)).

- **[Grounds, match entry and Play Week](https://github.com/ch-leon/nrl-sim/issues/1626).** The grounds reuse matching player poses and paint the pitch in one pass across each row. Touch judges only draw backup artwork if needed. Play Week gives the phone a chance to handle input before settling the week. SEASON ▸ Events combines intermediate updates and shows the result when the week settles. The inbox keeps its count current while notices share a layout update.

- **Back can't skip the demo's paywall.** On Android, the system Back button closed your first day at your new club, the free build and signing and the offer after them, and dropped a locked demo into the full club, where it could sign more players for free. Back now steps out of a list of choices to the ground, and otherwise does what "‹ Careers" or "Later" does: back to the title. Anything else that closes that screen before the game is unlocked also goes back to the title. Buying the game still opens the club straight away.
- **Finance counts your match payments.** Finance → This week has a Match payments line in place of the old Grant: what every match left this season pays you, home or away, spread over the weeks left like the home gates. Net, and the "/ week" figure on the Finance button, include it, so in a League season Net now lands within a few per cent of what the bank actually gains over two rounds and the quiet week after them, where before it showed the home gates alone, about a sixth of it. The Season P&L calls the same money Match payments too; the Ledger's Income column is still match payments plus sponsors. Sponsor money, win bonuses and the boot deal are still left out of Net. [#1643](https://github.com/ch-leon/nrl-sim/issues/1643)

- **Rivals protect a big lead again.** A rival 12 or more points up now tightens its plan (Grind, Compressed) at a try in the last 15% of the match, as the break rule intended. The rule counted match minutes and waited for minute 12, which a 2 × 2:30 match never reaches, so it had been switched off since halves went to 2:30. The threshold is now a share of regulation time (`breaks.tightenFromShare`, 0.85), so it holds at any match length. Matches where no rival leads by 12 late are unchanged. [#1634](https://github.com/ch-leon/nrl-sim/issues/1634)

- **New app icon and splash, and the paywall in the test APK.** The icon is now Leon's isometric pitch with goalposts, on the app's ink colour: the home-screen and browser icons, the Android launcher icons and splash, and the iPhone icon and launch screen. The Android test APK now plays as a player's install will: Grand Final Week, the demo and the paywall, buying through the local test store at no charge. The iPhone build does the same when built with `VITE_COMMERCIAL=1`. The Play bundle, the production site and GitHub Pages are unchanged.

- **The anthem.** Music is back, for the big moments only. The title screen plays the vocal anthem, "Big Coach". The teams run out to about 15 seconds of its riff at your kick-off, a win ends on the song's final hit instead of the synth sting, and a Grand Final win gets the sung final chorus. Nothing plays under the footy itself or around the club. The music follows the Sound volume and Mute, and a muted game stays quiet on the title too. [#977](https://github.com/ch-leon/nrl-sim/issues/977)

- **Kev's Last Pair: gear that reaches the match.** Kev's Specialist Session now turns up now and then from Round 1 on the Missions list (one of your best nine, one week, 60 Snags) until you have his boots. Back home he brings Kev's Last Pair, a Rare pair of boots that lends their wearer Big Boot II, or one level above his own Big Boot if that is higher, never above III. Put them on a player in the Kit bag and, once they have worn in a week, his next match sheet carries the trait for real: its longer, truer kick, its cue and its label. Take them off and the next sheet is as it was. The Kit bag card and the change-gear confirm say what the boots lend and what that opens. The player page shows the lent trait on a card with the gear icon and "Lent", and the Lineup shows it as a small gear-marked tag on his card. The other nine items, free swaps, one item a player and the week to wear in are unchanged, and a match with no lending gear worn is the same match as before. The special it opens, The big one, arrives with #1582; until then the boots lend the trait alone. The gear never enters the match: the boots lend a trait when the coach's sheet is built, and nothing under `src/match` imports gear. No new save version. [#1583](https://github.com/ch-leon/nrl-sim/issues/1583)

- **Quicker club screen.** The grounds reuse the same floor until a path changes. Buildings, players and markers still move independently. Advancing several weeks updates the dock badges together.

- **[Exceptional match moments](../plans/2026-12-chibi-art-and-animation.md#exceptional-match-moments).** A big hit can bring down lightning. A prop can knock a tackler out of both boots. Sell a dummy and the defender might tackle a training bag. Watch for wings at a high catch, birds circling a beaten tackler and a fiery dive over the line. Turning on Reduce Motion skips these effects from the next frame, even during a replay.

- **Big hits, bumps and breaks.** Watch a runner fold backwards, a prop knock a defender clear of his stride or a carrier drag a tackler until his grip slips and he drops to his knees. A defender who buys a dummy can wrap both arms around thin air. High catches now have a bigger leap, and scorers stretch out and slide before getting up. [Match animation notes](../plans/2026-12-chibi-art-and-animation.md#contact-deception-and-finishing)

- **Sidesteps and fends.** A beaten defender can skid, drop to a knee, dive through empty space or hit the grass twice. Look for a flying boot, a glass shatter or a crater on a standout play. The [animation plan](../plans/2026-12-chibi-art-and-animation.md#sidesteps-and-fends) covers how the game chooses a reaction and how reduced motion works.

- **New player artwork throughout the game.** Players use the 88 px artwork in matches, the kit designer, training, honours and Individual Challenge. The same profiles carry through recruitment, team selection and the club grounds. [Art and animation plan](../plans/2026-12-chibi-art-and-animation.md)

- **Recognise a runner.** Players carry their squad portrait expression onto the pitch. A call, celebration or tackle changes it for the moment. Watch for the different scrum-cap panels, swinging ponytails and broader shoulders of stocky forwards. When a runner turns upfield, watch his studs lift off the turf and his carrying elbow swing back as the opposite hand rises. The ball stays tucked against his chest and comes back into view when he turns. [#1401](https://github.com/ch-leon/nrl-sim/issues/1401)

- **See both sides of a kit.** New Club shows the opening captain in your colours. Kit & colours shows the home and alternate strips on a player from your team sheet, including his number. On narrow screens, tap Front or Back to turn both figures together ([#1415](https://github.com/ch-leon/nrl-sim/issues/1415)).

- **Match atmosphere.** Look for worn grass in front of the posts, long shadows at dusk and pools of floodlight at night. Rain splashes under the players and leaves turn in the wind. Reduced motion removes the splashes and leaf spin. [Match atmosphere #1613](https://github.com/ch-leon/nrl-sim/issues/1613)

- **The big one and Line him up.** A kicker with Big Boot II or III brings The big one: with the ball from tackle 4 and from 40 m out or further, tap his face in the Specials row and the last-tackle kick is his, with his Big Boot counting double. A 40/20 call goes with it and reaches from deeper. It comes off on touch inside their 20, 45 m gained, a 40/20, a drop-out or the ball regathered. A player with Hitman II or III brings Line him up, the first special you call in defence: while they have the ball the Specials row shows his face, and from their next set to the end of the half his Hitman bonus to the chance of a big hit counts double on his own square tackles, at Hitman II or III. It comes off when he makes a big hit. [#1582](https://github.com/ch-leon/nrl-sim/issues/1582)

- **Flat chat.** A player with Jets II or III brings a special too. With the ball on any tackle but the last, tap his face in the Specials row: at the next play-the-ball his tank fills, a blown tank clears, and for the rest of the set he can sprint twice as long. The dummy-half throws the next pass straight to him, and he busts tackles more often for the rest of the set: his first tackle with Jets II, every tackle with Jets III. It comes off on his line break, his try or 20 m on one carry ("Flat chat: gone, 42 m"). Rivals' flyers go flat chat when they have room. [#1581](https://github.com/ch-leon/nrl-sim/issues/1581)

- **Call Posts charge.** A prop with Wrecking Ball II or III brings a special into the match. With the ball near the posts, the COACH tray shows his face in a Specials row: tap it and the short ball goes to him at the next play-the-ball, once a half. Leave it and he calls it himself late in the half. Rivals' props call theirs too. Whenever one fires his card slides in from the side with one of Mick's lines, and the tag over COACH says how it went. [#1580](https://github.com/ch-leon/nrl-sim/issues/1580)

- **What won it.** The match report now says what a special or a trait did. After the lessons and before the two sides, up to three rows, each a small card, a verdict and a line from Mick: a special that came off (your own call first), then the trait credited most often. A rival's special that came off comes up as What cost it. A match with neither shows no section. The lent-gear row waits for its own follow-up now that gear reaches the match. [#1585](https://github.com/ch-leon/nrl-sim/issues/1585)

- **The board wants.** The top of SEASON ▸ Ladder lists every board goal from round 1, each On track, At risk or Off track; tap one to see where you stand ("You're 11th on 14 pts; 8th has 20. 4 rounds left."). Board patience, Card Week strikes and, in Roguelite, the academy goal sit in the same block. The same block is Staff & Board's Board segment once it opens at round 4, and the Staff & Board tile now names the worst goal ("Top 4 · at risk") instead of board patience. [#1379](https://github.com/ch-leon/nrl-sim/issues/1379)

- **Club honours.** See your captain celebrate a minor premiership beside the shield. History shows the trophies, the season you won them and the Gold Laces when you earned them. The Champions Series has its own banner. ([#1431](https://github.com/ch-leon/nrl-sim/issues/1431))

- **Scrums and restarts.** The pack binds low, the hooker sweeps a boot back and a quick tap goes from boot to hands into the first stride. On kick-offs and goal-line drop-outs the kicker faces downfield, drops the ball to the grass and strikes it on the bounce. On long punts the ball goes straight to the boot. [#1422](https://github.com/ch-leon/nrl-sim/issues/1422)

- **Keep the ball in sight.** Match calls, names and skills move together into open space around the play. On an interception, sparks appear on either side of the catcher so you can see the take. [#1574](https://github.com/ch-leon/nrl-sim/issues/1574)

- **Field equipment.** Team colours wrap the post pads and corner flags. Green ends and a pair of white panels make the ball easier to spot as it leaves the hands or the orange tee. [#1430](https://github.com/ch-leon/nrl-sim/issues/1430)

- **Different running styles.** Stockier runners drive forward with a tighter arm swing. Lean runners reach farther and lift the trailing boot higher. [#1408](https://github.com/ch-leon/nrl-sim/issues/1408)

- **Calling for the ball.** The intended receiver turns towards the dummy half and shows an open hand beside his head. As the pass arrives he brings both hands together for the catch. [#1419](https://github.com/ch-leon/nrl-sim/issues/1419)

- **Club grounds.** Look for the coach’s clipboard, the physio’s bag and the groundskeeper’s tools. Spot the gym and canteen by their new signs. Watch the squad board the bus in club colours, or zoom in on the flags by the grandstand. Reduced motion stills the flags, leaves and people. Tap to move the manager. ([#1429](https://github.com/ch-leon/nrl-sim/issues/1429))

- **Clear grounds and the ✉ inbox.** Nothing sits on the grounds now. The ✉ beside ⚙ opens News with "Needs you" on top, and turns into a red "✉ 1 TO ANSWER" pill while a decision waits; News is no longer a CLUB tile. When a decision would default on this week's advance, PLAY WEEK turns red ("ANSWER 1 FIRST ▸", with the decision's title) and one tap opens it, where "Take the default and advance" still plays the week. Events, missions, the mini mission on the go and finals are on SEASON, which wears a dot when one wants a look; the board and academy goals are at the top of SEASON ▸ Ladder. [#1378](https://github.com/ch-leon/nrl-sim/issues/1378)

- **Clearer player portraits.** Coach’s Pick sits beside Player on Recruit cards. Captain, kicker and unspent points sit beside the portrait in Lineup. The level-up stamp lands below the surname. Rival details follow changes to club colours. The developer preview keeps the same face through a signing or transfer while the shirt changes. [#1414](https://github.com/ch-leon/nrl-sim/issues/1414)

- **Compare squad portraits in a developer build.** Use `?portraitTrial=game` for the earlier portraits. Remove it to see the match faces in the squad list, cards and player details. Names, stats and card sizes stay in place. [#1413](https://github.com/ch-leon/nrl-sim/issues/1413)