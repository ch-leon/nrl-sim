# Shipped (changelog)

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

> Last synced: 2026-12-10 07:35 (Etc/GMT-10) AEST from GitHub main [d3341f9](https://github.com/ch-leon/nrl-sim/commit/d3341f9). One plain-language line per merged PR, newest day first. The 7:15am daily sweep adds new days at the top. GitHub is the source of truth; this is a reading summary.

The live build at [ch-leon.github.io/nrl-sim](https://ch-leon.github.io/nrl-sim/) was serving dd288b9 when this was synced. Earlier history (before 7 Nov) is in the [features list](https://github.com/ch-leon/nrl-sim/blob/main/docs/hub/features.md) and the Roadmap's Recently completed notes.

This imported changelog records the earlier deliveries. See [Features → Recently added](../../../hub/features.md#recently-added) and the [current League Career rules](../../../specs/one-league-world-and-fixed-players.md) for subsequent changes and recruitment evidence.

## Wednesday 9 December 2026

- Docs: the release process is written up: the dev site gets every change, the prod site only a tagged release, how to check a deploy worked, and agents never tag a release unless Leon says that build is the one ([PR #1184](https://github.com/ch-leon/nrl-sim/pull/1184)).
- Player looks: fixed League Career players get permanent faces (seven hair colours, six jaw shapes) and cosmetic scrum caps, ear tape and headbands that follow them onto the pitch; all 816 opening players look different, and older saves keep their portraits ([PR #1183](https://github.com/ch-leon/nrl-sim/pull/1183)).
- Match view: the scoreboard, clock and tackle count move to the top left, the commentary strip and match log are gone, matches start at 1×, and the floodlight beams are removed ([PR #1188](https://github.com/ch-leon/nrl-sim/pull/1188)).
- League Career: title rewards now have names (Old Bluey’s Scrum Cap, the Milk-Crate Pennant and the Big Tin Lid); the pennant and trophy show at your home ground and in History. Cosmetic only, no save change ([PR #1192](https://github.com/ch-leon/nrl-sim/pull/1192)).
- Match: on an ordinary scrum feed the halfback passes as the ball comes out whenever a back can take it; over 400 even matches the balance barely moved ([PR #1195](https://github.com/ch-leon/nrl-sim/pull/1195)).
- Full time: after a regular-season League match the ladder slides in beside the result and shows your club moving, with up/down tags and a mark when a club crosses the finals cut ([PR #1196](https://github.com/ch-leon/nrl-sim/pull/1196)).
- Development: the Stats tab shows each player’s level, XP progress and the stat-point rule, the weekly summary shows new levels, and the Guide explains automatic and manual spending ([PR #1191](https://github.com/ch-leon/nrl-sim/pull/1191)).
- Club grounds on match weeks: home rounds show warm-ups, a gate queue and a filling stand; away rounds show the squad boarding the bus; home finals turn the floodlights on. A plus pin opens Build on an empty plot and the grandstand pin opens stadium upgrades ([PR #1181](https://github.com/ch-leon/nrl-sim/pull/1181)).
- Big Mick’s Break the Line is now a head-to-head mini-game: pick each move by hand, see the rival’s choice before the replay and how the clash scored; Auto-coach and the odds readouts are gone from the live contest. Save format 62 ([PR #1189](https://github.com/ch-leon/nrl-sim/pull/1189)).
- Week start: standard League shows the weekly payout on the grounds, with cash, facility income and level-ups counting into a resource strip; standard League now banks level points for you to spend by default, while Card Week still spends them automatically ([PR #1190](https://github.com/ch-leon/nrl-sim/pull/1190)).

## Tuesday 8 December 2026

- Club grounds: the Club tab has a training pitch, sixteen fixed facility plots and a home stadium that upgrades from a Hill (2,000) through Bleachers and a Covered Stand to a Club Grandstand (6,500); older saves move buildings onto plots and refund duplicates. Save format 61 ([PR #1161](https://github.com/ch-leon/nrl-sim/pull/1161)).
- League Career: Academy intakes, unsigned additions, Send the Scouts and Bush Bus recruits now come from the fixed player catalogue, with the same costs and odds as before ([PR #1162](https://github.com/ch-leon/nrl-sim/pull/1162)).
- Tidy-up: all money on screen goes through the one money formatter (fixes “\$-5” on the challenge screens), with a check that stops new copies ([PR #1164](https://github.com/ch-leon/nrl-sim/pull/1164)).
- Tidy-up: Build, Recruit and Squad share one helper for remembering the Cards/List choice, with a check against a fourth copy ([PR #1163](https://github.com/ch-leon/nrl-sim/pull/1163)).
- Tidy-up: one 1st/2nd/3rd helper replaces seven separate copies, with a check that stops a second copy growing back ([PR #1098](https://github.com/ch-leon/nrl-sim/pull/1098)).
- Drills: tap Run drill and all seven Training Drills play a short scene with the players you picked; Skip and reduced motion show the results straight away ([PR #1145](https://github.com/ch-leon/nrl-sim/pull/1145)).
- Settings: Developer settings are hidden until you tap the BIG COACH title logo five times quickly; they stay unlocked on that device until hidden again ([PR #1167](https://github.com/ch-leon/nrl-sim/pull/1167)).
- League Career: emergency scholarships, Card Week offers and rival backfills now use fixed player profiles too, checked for continuity across seasons ([PR #1170](https://github.com/ch-leon/nrl-sim/pull/1170)).
- Tests: Card Week halfback-signing previews are covered when a Playmaker is already on the bench ([PR #1171](https://github.com/ch-leon/nrl-sim/pull/1171)).
- Hosting: a dev site (every change on main, [nrl-sim-dev.pages.dev](https://nrl-sim-dev.pages.dev)) and a prod site (only tagged releases, [nrl-sim.pages.dev](https://nrl-sim.pages.dev), with Developer settings off) on Cloudflare Pages ([PR #1174](https://github.com/ch-leon/nrl-sim/pull/1174)).
- Club: the floating Fit grounds button is removed; pan and pinch still work ([PR #1166](https://github.com/ch-leon/nrl-sim/pull/1166)).
- Player cards: use the same face as in matches, with new jaw shapes, stubble and moustaches ([PR #1173](https://github.com/ch-leon/nrl-sim/pull/1173)).
- Match: the pitch marks set-play runners and decoys, the pass trail, fends, sidesteps and clean line breaks, in live matches, replays and Match Lab; match results are unchanged ([PR #1176](https://github.com/ch-leon/nrl-sim/pull/1176)).
- Career History: each season shows the league you played and any title prize money ([PR #1177](https://github.com/ch-leon/nrl-sim/pull/1177)).
- Portraits: more facial detail, with mouths, warmer eyes and rounder hair styles ([PR #1179](https://github.com/ch-leon/nrl-sim/pull/1179)).
- Match: out of Nines scrums the halfback now usually passes to a back instead of getting tackled straight away; balance held over 400 even matches ([PR #1169](https://github.com/ch-leon/nrl-sim/pull/1169)).

## Monday 7 December 2026

- Card Week: picks, held cards, active cards and the opening list use the shared card faces; player cards now show the player's name ([PR #1120](https://github.com/ch-leon/nrl-sim/pull/1120)).
- Recruit: a Cards view of the free agents, switchable with List and remembered on the device ([PR #1124](https://github.com/ch-leon/nrl-sim/pull/1124)).
- Tests: the Missions browser check now starts the send flow with a fit squad ([PR #1126](https://github.com/ch-leon/nrl-sim/pull/1126)).
- Card Week: picks now fill the screen; tap a card, then Take, Upgrade, Adopt or Play now from the bottom bar ([PR #1127](https://github.com/ch-leon/nrl-sim/pull/1127)).
- Drills and the Kit bag are now shown as cards ([PR #1123](https://github.com/ch-leon/nrl-sim/pull/1123)).
- Decisions and player traits are now shown as cards ([PR #1122](https://github.com/ch-leon/nrl-sim/pull/1122)).
- Sponsors: all eight sponsors on Office ▸ Sponsors are now cards ([PR #1119](https://github.com/ch-leon/nrl-sim/pull/1119)).
- Staff and the Playbook are now shown as cards ([PR #1121](https://github.com/ch-leon/nrl-sim/pull/1121)).
- Missions and outreach days are now shown as cards ([PR #1130](https://github.com/ch-leon/nrl-sim/pull/1130)).
- Card Week: after full time, Pick cards first shows the last match's player stats, fatigue, cards in play and strikes ([PR #1132](https://github.com/ch-leon/nrl-sim/pull/1132)).
- Card Week: a hand tray above the dock on Club and Squad, plus the In play sheet ([PR #1133](https://github.com/ch-leon/nrl-sim/pull/1133)).
- Build: a Cards view of the facilities, switchable with List ([PR #1134](https://github.com/ch-leon/nrl-sim/pull/1134)).
- Card Week: the founding pack can be turned one card at a time or all at once, and the library lets you bring up to three cards ([PR #1131](https://github.com/ch-leon/nrl-sim/pull/1131)).
- Card Week: a card that needs a player opens the Squad pitch, rings the eligible players and previews the effect before you play it ([PR #1136](https://github.com/ch-leon/nrl-sim/pull/1136)).
- Tests: the Flow check carries on past the Open Cup entry reminder after Keep advancing ([PR #1137](https://github.com/ch-leon/nrl-sim/pull/1137)).
- Card Week: motion for picks, the founding pack reveal, takes, plays, upgrades and weekly recovery, with fades under reduced motion ([PR #1138](https://github.com/ch-leon/nrl-sim/pull/1138)).
- Build: opens in Cards by default ([PR #1142](https://github.com/ch-leon/nrl-sim/pull/1142)).
- Squad: players shown as cards ([PR #1143](https://github.com/ch-leon/nrl-sim/pull/1143)).
- Sound: the background music is removed ([PR #1146](https://github.com/ch-leon/nrl-sim/pull/1146)).
- Tests: the portrait dock check no longer stalls on slow test machines ([PR #1154](https://github.com/ch-leon/nrl-sim/pull/1154)).
- Match: the field is 80 m by default ([PR #1147](https://github.com/ch-leon/nrl-sim/pull/1147)).
- League Career: fast-forwarding several weeks stays responsive on phones ([PR #1157](https://github.com/ch-leon/nrl-sim/pull/1157)).
- League Career: new careers go straight to Club setup in one Australian competition, with no town, region or proximity derbies ([PR #1156](https://github.com/ch-leon/nrl-sim/pull/1156)).
- League Career: a fixed catalogue of 816 players, so the same person always has the same age, ratings and traits ([PR #1158](https://github.com/ch-leon/nrl-sim/pull/1158)).
- League Career: opening squads and free agents are dealt from the fixed players ([PR #1159](https://github.com/ch-leon/nrl-sim/pull/1159)).

## Sunday 6 December 2026

- QA: the Mick derby check now looks at the match-day players actually available, now that squads can be smaller ([PR #1081](https://github.com/ch-leon/nrl-sim/pull/1081)).
- Player ratings: the star bands are stretched so 5 stars (82 and up) means a genuine star, as approved on 6 Dec ([PR #1093](https://github.com/ch-leon/nrl-sim/pull/1093)).
- Office: Finance and Contracts open from Office in Week 1 instead of showing as closed ([PR #1087](https://github.com/ch-leon/nrl-sim/pull/1087)).
- Pitch: an empty Reserves tab now explains why it's empty ([PR #1079](https://github.com/ch-leon/nrl-sim/pull/1079)).
- Pitch: captain and goal-kicker roles are easy to find on the Pitch, not hidden under a player's Deal tab ([PR #1089](https://github.com/ch-leon/nrl-sim/pull/1089)).
- Saves: a changed save reuses the career it already wrote, so saving is quicker ([PR #1082](https://github.com/ch-leon/nrl-sim/pull/1082)).
- Missions: Show and Tell shows its cost and timing before you book outreach ([PR #1083](https://github.com/ch-leon/nrl-sim/pull/1083)).
- Sponsors: The Long Lunch shows on the sponsor who is inviting you ([PR #1085](https://github.com/ch-leon/nrl-sim/pull/1085)).
- Tests: the Mick derby phone check is steadier when a pick or contest entry opens by itself ([PR #1096](https://github.com/ch-leon/nrl-sim/pull/1096)).
- Sponsors: the Sponsor Board and the Sponsors screen now link to each other ([PR #1086](https://github.com/ch-leon/nrl-sim/pull/1086)).
- Recruit: the full pool and the Scout Office unlock are now visible ([PR #1091](https://github.com/ch-leon/nrl-sim/pull/1091)).
- Outreach: the receipt stays visible during the cooldown instead of a new spend preview ([PR #1092](https://github.com/ch-leon/nrl-sim/pull/1092)).
- Training: Squad shows Training, and the Training Paddock links to its first drill ([PR #1084](https://github.com/ch-leon/nrl-sim/pull/1084)).
- Missions: mission offers now open from News and Club Events ([PR #1090](https://github.com/ch-leon/nrl-sim/pull/1090)).
- Gear: Nan's Scarf can be put on straight from the Show and Tell receipt ([PR #1088](https://github.com/ch-leon/nrl-sim/pull/1088)).
- Cards UI: the approved spec, its 16 issues and 39 mockups are now in the repo (docs only) ([PR #1116](https://github.com/ch-leon/nrl-sim/pull/1116)).
- Cards UI: shared card parts (faces, mini cards, backs, price badges and tiers) for both Card Week and the management sim ([PR #1118](https://github.com/ch-leon/nrl-sim/pull/1118)).

## Friday 4 December 2026

- Sponsors: you can now take a sponsor's sign down ([PR #1063](https://github.com/ch-leon/nrl-sim/pull/1063)).
- Squad: new careers start with 10 players and there's no minimum squad; clubs short of players play with an empty bench or a man down instead of being blocked. Existing saves keep their players ([PR #1065](https://github.com/ch-leon/nrl-sim/pull/1065)).
- Missions: Show and Tell, the school visit, can now be sent ([PR #1064](https://github.com/ch-leon/nrl-sim/pull/1064)).
- Gear: Nan's Scarf comes back from the first Show and Tell and pays +2 Snags a week while the wearer is fit and at the club. This finishes club loop gear ([PR #1066](https://github.com/ch-leon/nrl-sim/pull/1066)).

## Thursday 3 December 2026

- Gear: injuries, bans and drills while injured now take gear effects into account ([PR #1046](https://github.com/ch-leon/nrl-sim/pull/1046)).
- Gear: the new Kit bag screen, with gear shown on Squad, the player card and Lineup ([PR #1047](https://github.com/ch-leon/nrl-sim/pull/1047)).
- Gear: the boot deal and White Boots ([PR #1048](https://github.com/ch-leon/nrl-sim/pull/1048)).
- Gear: events already in the game now hand out club gear when they settle ([PR #1054](https://github.com/ch-leon/nrl-sim/pull/1054)).
- Sponsors: sponsor quests are counted and completed ([PR #1053](https://github.com/ch-leon/nrl-sim/pull/1053)).
- Sponsors: preview and run a sponsor sit-down ([PR #1055](https://github.com/ch-leon/nrl-sim/pull/1055)).
- Sponsors: sponsor perks now work inside the club loop ([PR #1056](https://github.com/ch-leon/nrl-sim/pull/1056)).
- Sponsors: a new Office ▸ Sponsors screen ([PR #1057](https://github.com/ch-leon/nrl-sim/pull/1057)).
- News: the three sponsor offer cards leave the deck in club loop careers ([PR #1058](https://github.com/ch-leon/nrl-sim/pull/1058)).
- Tests: QA coaches court sponsors and the sponsor season table is checked. This finishes club loop Stage 3b ([PR #1059](https://github.com/ch-leon/nrl-sim/pull/1059)).
- Missions: The Long Lunch, the sponsor lunch mission ([PR #1060](https://github.com/ch-leon/nrl-sim/pull/1060)).
- Gear: Studs & Duds and Crackin' Backs hand over gear when signed ([PR #1061](https://github.com/ch-leon/nrl-sim/pull/1061)).
- Supporters (club loop Stage 2): the club now saves supporter milestones and outreach markers. Save format 59 ([PR #1039](https://github.com/ch-leon/nrl-sim/pull/1039)).
- Supporters: the outreach day rules, five days that cost Snags and bring in supporters, with a preview and confirm; no screen in this one ([PR #1041](https://github.com/ch-leon/nrl-sim/pull/1041)).
- Supporters: Snags are now paid each week in club loop careers, and supporter milestones settle with their gifts ([PR #1042](https://github.com/ch-leon/nrl-sim/pull/1042)).
- Supporters: a new Office ▸ Supporters screen with the head count, the change this season, the next milestone and the outreach days to book ([PR #1044](https://github.com/ch-leon/nrl-sim/pull/1044)).
- News: the fan day and junior clinics cards leave the deck in club loop careers and become outreach days ([PR #1050](https://github.com/ch-leon/nrl-sim/pull/1050)).
- Tests: QA coaches book outreach and the season table is measured. This finishes club loop Stage 2 ([PR #1051](https://github.com/ch-leon/nrl-sim/pull/1051)).
- Missions: Two Weeks on the Bush Bus can now be sent, and the player comes back with a new recruit in the position group you asked for ([PR #1036](https://github.com/ch-leon/nrl-sim/pull/1036)).
- Missions: the new Missions screen (Squad ▸ ⋯ ▸ Missions), the first place a coach can see and send missions ([PR #1043](https://github.com/ch-leon/nrl-sim/pull/1043)), with QA coaches taking missions and the season table checked ([PR #1049](https://github.com/ch-leon/nrl-sim/pull/1049)). Club loop Stage 3a is built apart from Show and Tell and The Long Lunch; the roadmap doc says so ([PR #1052](https://github.com/ch-leon/nrl-sim/pull/1052)).
- Sponsors: once signed, Bolts & All Hardware takes 10% off building prices, and the Build screen shows the usual price struck through ([PR #1038](https://github.com/ch-leon/nrl-sim/pull/1038)).
- Gear: wear, swap and take off kit-bag items; an item wears in when the next League week settles and goes back in the bag when the player leaves ([PR #1037](https://github.com/ch-leon/nrl-sim/pull/1037)).
- Gear: Old Bluey’s Scrum Cap keeps a player aged 34 to 37 from retiring at season rollover; at 38 he retires and the cap goes back in the bag ([PR #1045](https://github.com/ch-leon/nrl-sim/pull/1045)).

## Wednesday 2 December 2026

- Sponsors (club loop Stage 3b): the club now saves sponsor data and has the sponsor list ([PR #1033](https://github.com/ch-leon/nrl-sim/pull/1033)), and signed sponsors pay at each match ([PR #1035](https://github.com/ch-leon/nrl-sim/pull/1035)).
- Missions (club loop Stage 3a): missions and the scouts’ count are saved ([PR #1005](https://github.com/ch-leon/nrl-sim/pull/1005)); the mission catalogue, who can go and the preview ([PR #1029](https://github.com/ch-leon/nrl-sim/pull/1029)); offers turn up on their own and lapse ([PR #1030](https://github.com/ch-leon/nrl-sim/pull/1030)); and send and return, starting with Open the New Roundabout (one player, one week, free, brings back \$3,000) ([PR #1034](https://github.com/ch-leon/nrl-sim/pull/1034)).
- Recruit: the scouts can be sent mid-season for 40 Smarts the first time each season, then 80, then 120 ([PR #1028](https://github.com/ch-leon/nrl-sim/pull/1028)), now from a Send the scouts button on the Recruit screen ([PR #1031](https://github.com/ch-leon/nrl-sim/pull/1031)).
- Gear (club loop Stage 4): the eight-item gear catalogue and the saved kit bag; nothing hands gear out yet ([PR #1032](https://github.com/ch-leon/nrl-sim/pull/1032)).
- Nines: three-player scrums and set plays after a handling error ([PR #1004](https://github.com/ch-leon/nrl-sim/pull/1004)).
- Docs: the club loop Stage 3a spec, missions and the scouts ([PR #1003](https://github.com/ch-leon/nrl-sim/pull/1003)), the Stage 4 gear spec ([PR #1015](https://github.com/ch-leon/nrl-sim/pull/1015)) and the Stage 3b named sponsors spec ([PR #1026](https://github.com/ch-leon/nrl-sim/pull/1026)); plus tidy-ups to the supporters spec table and lower-league title text ([PR #1027](https://github.com/ch-leon/nrl-sim/pull/1027)).
- Tests: the unit tests now run in three parts, with the edge race sample in its own part, so they stop hitting the time limit ([PR #1016](https://github.com/ch-leon/nrl-sim/pull/1016)).
- Roguelite (Labs): the Academy Club, a second starting club with an Assistant Coach, a 19-year-old halfback, a 20-year-old centre and a 17-player squad. Unlock it by qualifying for Local League finals with two players aged 21 or under who each start six regular-season matches; pin the goal on the new-club screen and follow it on Club home. Save format 55 ([PR #956](https://github.com/ch-leon/nrl-sim/pull/956)).
- Supporters: the game now shows a head count of supporters wherever it used to show reputation ([PR #991](https://github.com/ch-leon/nrl-sim/pull/991)).
- Speed: a settled career that has not changed is no longer written to storage twice ([PR #968](https://github.com/ch-leon/nrl-sim/pull/968)).
- Docs: the club loop Stage 2 spec, supporters and outreach ([PR #990](https://github.com/ch-leon/nrl-sim/pull/990)), and the season gear spec with Kev’s Club Story ([PR #948](https://github.com/ch-leon/nrl-sim/pull/948)).
- Tests: season QA now checks replay frame progress ([PR #947](https://github.com/ch-leon/nrl-sim/pull/947)) and phone performance QA reads only the career fields it needs ([PR #950](https://github.com/ch-leon/nrl-sim/pull/950)).
- Club loop: buildings now pay Electrolytes and Smarts each settled League week, and a new Drills screen (Squad ▸ ⋯ ▸ Drills) spends them to lift one stat for up to three players. The shared training XP boost is gone in League careers with Card Week off. This finishes club loop Stage 1 ([PR #972](https://github.com/ch-leon/nrl-sim/pull/972)).
- Club loop: the drill rules. Seven drills, each unlocked by its building, cost 8 for +0.50 to one stat, scaled by age and by room under the ceiling; Ice baths brings injured players back a week sooner. No screen in this one ([PR #971](https://github.com/ch-leon/nrl-sim/pull/971)).
- Voice: Mick’s weekly remarks, hints and unlock announcements ([PR #978](https://github.com/ch-leon/nrl-sim/pull/978)) and all 28 event cards plus the end-of-season trips ([PR #980](https://github.com/ch-leon/nrl-sim/pull/980)) are rewritten in the new cheeky footy voice. Amounts and effects are unchanged.
- Docs: the game tone guide (cheeky footy humour, gambling as flavour text only, no paid random rewards) ([PR #973](https://github.com/ch-leon/nrl-sim/pull/973)), with an automated check against paid random rewards and betting actions ([PR #979](https://github.com/ch-leon/nrl-sim/pull/979)).
- Experiment (Developer settings, off by default): spoken match commentary, with placeholder stock clips or the phone’s own voice ([PR #982](https://github.com/ch-leon/nrl-sim/pull/982)).
- Club loop: each club now saves its three building currencies and works out what each building makes a week; nothing pays out or shows on screen yet. Save format 53 ([PR #970](https://github.com/ch-leon/nrl-sim/pull/970)).
- Roguelite (Labs): two Silver City starts get Big Mick’s offer to send a young half to his camp or keep him for the derby, with a library card to earn. Save format 54 ([PR #960](https://github.com/ch-leon/nrl-sim/pull/960)).
- Card Week (Labs): partnerships, so a playmaker half and his winger, or an offload prop and a fullback, run a called play together ([PR #957](https://github.com/ch-leon/nrl-sim/pull/957)).

## Tuesday 1 December 2026

- League career: a title now pays prize money once at season close (Local \$40,000, Championship \$80,000, Premier \$150,000; a repeat title pays 25%). Save format 50 ([PR #939](https://github.com/ch-leon/nrl-sim/pull/939)). A first Local or Championship title then shows a one-time invitation to the next league, with its prize, rival strength, cap and match pay ([PR #969](https://github.com/ch-leon/nrl-sim/pull/969)).
- Roguelite (Labs): a new Roguelite start with a saved eight-card opening pack and a permanent card library you pick from. Save format 51 ([PR #955](https://github.com/ch-leon/nrl-sim/pull/955)).
- Match: a player taking a high kick looks up and meets the ball at his hands, and contested kicks rise off the turf ([PR #934](https://github.com/ch-leon/nrl-sim/pull/934)).
- Weekly summary: shows Training’s top XP earner with the XP earned and the stats that rose ([PR #966](https://github.com/ch-leon/nrl-sim/pull/966)).
- Recruit: the “next discovery” wording now fits a League career and shows the cash shortfall when a fee blocks a signing ([PR #967](https://github.com/ch-leon/nrl-sim/pull/967)).
- Clean-up: unused economy settings removed and legacy figures labelled, no gameplay change ([PR #962](https://github.com/ch-leon/nrl-sim/pull/962)).
- Docs: the League career club loop is recorded in four stages, with the gear specs cross-linked ([PR #961](https://github.com/ch-leon/nrl-sim/pull/961)).
- Tests and reports: a three-season player progression report for tuning ([PR #937](https://github.com/ch-leon/nrl-sim/pull/937)) and persona QA now plays League careers by default ([PR #938](https://github.com/ch-leon/nrl-sim/pull/938)).

## Monday 30 November 2026

- Competitions: Open Cup and other competition cap rewards are now recorded and paid exactly once, so reopening a final report can't pay twice. Save format 49 ([PR #936](https://github.com/ch-leon/nrl-sim/pull/936)).
- Retired Classic saves: every old Classic save is kept and listed in Settings, where you can export or delete it ([PR #928](https://github.com/ch-leon/nrl-sim/pull/928)), and the iPhone app now confirms the Classic archive is safely written before a League career takes over its slot ([PR #930](https://github.com/ch-leon/nrl-sim/pull/930)).
- Developer career: a toast now tells you when your match result failed to register and was recorded as a forfeit ([PR #929](https://github.com/ch-leon/nrl-sim/pull/929)).
- Guide: the Money and Grounds lines now match the current rules, including Grandstand prices and finals match income ([PR #927](https://github.com/ch-leon/nrl-sim/pull/927)).
- Card week (Labs): rare signing cards get a plain title like the common cards ([PR #926](https://github.com/ch-leon/nrl-sim/pull/926)), and an unused match booster is cleared at season close or when its fixture is withdrawn ([PR #925](https://github.com/ch-leon/nrl-sim/pull/925)).
- Build: the cash shortfall for a new facility now counts a negative bank balance, so it shows what you actually need ([PR #914](https://github.com/ch-leon/nrl-sim/pull/914)).
- Phones: dock tabs and long player names stay readable at Larger text ([PR #935](https://github.com/ch-leon/nrl-sim/pull/935)), and right-to-left names (such as Arabic or Hebrew) stay separate from try minutes and counts in match reports and the season review ([PR #922](https://github.com/ch-leon/nrl-sim/pull/922)).
- Match: a player fielding a grubber off its last bounce now scoops it cleanly into his carry ([PR #933](https://github.com/ch-leon/nrl-sim/pull/933)).
- Speed: the animated Grounds backdrop slows down behind first-club setup, so the first club screens open faster ([PR #907](https://github.com/ch-leon/nrl-sim/pull/907)).
- Pop-up messages: the offline announcement dialog is ready, presentation only, with nothing live yet ([PR #912](https://github.com/ch-leon/nrl-sim/pull/912)).
- Tests and reports: seeded phone match playback profiles at both speeds ([PR #910](https://github.com/ch-leon/nrl-sim/pull/910)) and a full check of the match footer on narrow phones ([PR #916](https://github.com/ch-leon/nrl-sim/pull/916)).

## Sunday 29 November 2026

- Coach calls: regular Coach calls now stay in fixed places within a set instead of shuffling ([PR #921](https://github.com/ch-leon/nrl-sim/pull/921)).
- Card week (Labs): a Match Booster preview now shows the real gain, using the player's headroom at kick-off ([PR #919](https://github.com/ch-leon/nrl-sim/pull/919)).
- Card week (Labs): sponsor deal cards — three free deals (Winning run, Cup night and Young guns), one running at a time; a deal still running at season close ends unpaid. Save format 48 ([PR #920](https://github.com/ch-leon/nrl-sim/pull/920)).
- Card week (Labs): balance run with player-card fees switched on ([PR #917](https://github.com/ch-leon/nrl-sim/pull/917)).
- Card week (Labs): one-match boosters give one player a big lift to one stat for one match. Save format 47 ([PR #915](https://github.com/ch-leon/nrl-sim/pull/915)).
- Card week (Labs): training cards give one player +2 to one stat. Save format 46 ([PR #913](https://github.com/ch-leon/nrl-sim/pull/913)).
- Card week (Labs): player cards now cost a flat fee by tier ([PR #911](https://github.com/ch-leon/nrl-sim/pull/911)).
- Card week (Labs): a Cap boost card adds one permanent level of salary cap. Save format 45 ([PR #909](https://github.com/ch-leon/nrl-sim/pull/909)).
- Card week (Labs): card faces show family, type, tier and a price badge ([PR #908](https://github.com/ch-leon/nrl-sim/pull/908)).
- Card week (Labs): facilities now need a blueprint card before they can be built. Save format 44 ([PR #905](https://github.com/ch-leon/nrl-sim/pull/905)).
- Docs: the Card week comparison of keeping one match card against two ([PR #906](https://github.com/ch-leon/nrl-sim/pull/906)) and the four-copy Level III experiment ([PR #904](https://github.com/ch-leon/nrl-sim/pull/904)) are recorded.
- Card week (Labs): Slice 1a balance run with Card week on and off ([PR #903](https://github.com/ch-leon/nrl-sim/pull/903)), with the report across 768 matched careers ([PR #901](https://github.com/ch-leon/nrl-sim/pull/901)).
- Card week (Labs): staff can now supply eligible cards. Save format 43 ([PR #897](https://github.com/ch-leon/nrl-sim/pull/897)).
- Card week (Labs): one-shot recovery cards. Save format 42 ([PR #896](https://github.com/ch-leon/nrl-sim/pull/896)).
- Match: the tactics read now finishes before repeat duel commentary, so the counter line no longer flashes past ([PR #892](https://github.com/ch-leon/nrl-sim/pull/892)).
- Match: long player names stay readable on the half-time tactics card ([PR #894](https://github.com/ch-leon/nrl-sim/pull/894)).
- Lineup: taps near the edge no longer land on the touch scrollbar ([PR #889](https://github.com/ch-leon/nrl-sim/pull/889)).
- Speed: match art is prewarmed from the saved League schedule ([PR #886](https://github.com/ch-leon/nrl-sim/pull/886)), and a League week walks the save once per state and once per rival round ([PR #884](https://github.com/ch-leon/nrl-sim/pull/884)).
- Tests: deterministic Card week personas in League QA ([PR #898](https://github.com/ch-leon/nrl-sim/pull/898)), the Cash shortcut to reach Finance and Contracts in season QA ([PR #890](https://github.com/ch-leon/nrl-sim/pull/890), [PR #899](https://github.com/ch-leon/nrl-sim/pull/899)), the Hard set-play replay pinned with only the open-side shift off ([PR #891](https://github.com/ch-leon/nrl-sim/pull/891)), a reproducible affordable Recruit prospect in WebKit QA ([PR #893](https://github.com/ch-leon/nrl-sim/pull/893)) and Chromium QA following the saved League calendar ([PR #881](https://github.com/ch-leon/nrl-sim/pull/881)).
- Card week (Labs): Squad and Lineup show each player's weekly fatigue and injury risk in words, Lineup projects kick-off energy for the next League fixture, and Skills Camp and the player challenges show the fatigue cost before you enter ([PR #883](https://github.com/ch-leon/nrl-sim/pull/883)).
- Tests: the nightly QA run no longer trips when a story card skips the booked entrant in paired challenge careers ([PR #882](https://github.com/ch-leon/nrl-sim/pull/882)).
- Tests: the iPhone-size WebKit checks now cover Office unlocks after the first home match in a League career ([PR #879](https://github.com/ch-leon/nrl-sim/pull/879)).
- Tests: the match dock is checked with a long opponent name and Staff & Board open at Larger text ([PR #878](https://github.com/ch-leon/nrl-sim/pull/878)).

## Saturday 28 November 2026

- Settings now sits on the title screen and in new-club setup, so Developer settings (and the Card week switch) can be turned on before a new career starts ([PR #895](https://github.com/ch-leon/nrl-sim/pull/895)).
- Card week (Labs): each card face now says what it would give your club, on the pick screen and the Cards screen, from your play-test feedback ([PR #887](https://github.com/ch-leon/nrl-sim/pull/887)).
- Card week (Labs): players now carry weekly fatigue between matches (a League starter adds 30, a used interchange 15, bonus events add 20, recovery is 20 a week); tired players start with less energy and a higher injury risk, and resting a regular clears it. Careers without Card week play exactly as before; save format 41 ([PR #877](https://github.com/ch-leon/nrl-sim/pull/877)).
- Docs: the Card week spec's status now lists what is filed, parked and pinned, and Card week is on the repo roadmap under Now ([PR #880](https://github.com/ch-leon/nrl-sim/pull/880)).

## Friday 27 November 2026

- Card week (Labs): a match pick now shows 5 cards and you keep 2; each starter pick shows 5 and you keep 1; the Decree pick is unchanged ([PR #861](https://github.com/ch-leon/nrl-sim/pull/861)).
- Card week (Labs): offers no longer include a card stolen from the club you beat; saves already holding a stolen card still load and play it ([PR #860](https://github.com/ch-leon/nrl-sim/pull/860)).
- Card week (Labs): heavy losses and every third loss in a row earn a strike that costs board patience; the fifth League match offers three Decrees that last the season; team-sheet bonuses are capped at +8 per player ([PR #850](https://github.com/ch-leon/nrl-sim/pull/850)).
- Card week (Labs): reroll a pick for a rising fee, a League win can add a card from the beaten club, and duplicate cards combine or level up ([PR #849](https://github.com/ch-leon/nrl-sim/pull/849)).
- iPhone: the tutorial ring now follows scrolling and fits its target, finishing the tutorial is saved, and match HUD text can't be accidentally selected ([PR #839](https://github.com/ch-leon/nrl-sim/pull/839)).
- Docs: the Card week specs draft, with Slice 1a approved ([PR #859](https://github.com/ch-leon/nrl-sim/pull/859)), then your 27 Nov decisions recorded: D10 to D24 ([PR #863](https://github.com/ch-leon/nrl-sim/pull/863)), D25 to D29 card types ([PR #864](https://github.com/ch-leon/nrl-sim/pull/864)), weekly recovery of 20 with the real calendar ([PR #865](https://github.com/ch-leon/nrl-sim/pull/865)), blueprints first with the stadium parked ([PR #867](https://github.com/ch-leon/nrl-sim/pull/867)), filed issues linked and the cap upgrade claim corrected ([PR #873](https://github.com/ch-leon/nrl-sim/pull/873)), and boosters, sponsor deals and gear ([PR #876](https://github.com/ch-leon/nrl-sim/pull/876)).
- Card week (Labs): every League match now deals a fresh pick, and a new Cards screen shows waiting picks, a five-card hand, card recruits, traits, staff and history; you can keep a card for later or play it at once. Still off by default; save format 37 ([PR #848](https://github.com/ch-leon/nrl-sim/pull/848)).

## Thursday 26 November 2026

- Card week (Labs): a first test of picking 1 of 3 cards before round 1 and after each League match, with 16 cards. Off by default behind a Labs switch; careers without it play as before ([PR #847](https://github.com/ch-leon/nrl-sim/pull/847)).
- League career only: a new club always starts a League career in Local. Classic saves are retired and no longer load, but nothing is deleted ([PR #829](https://github.com/ch-leon/nrl-sim/pull/829)).
- League career: a title won in a league below your highest unlocked league gives half the usual reputation (7 instead of 15) ([PR #845](https://github.com/ch-leon/nrl-sim/pull/845)).
- Guide: facility prices and income now come straight from the game (the Grandstand shows \$30,000), and the League career Events page says story cards are on ([PR #843](https://github.com/ch-leon/nrl-sim/pull/843)).
- League career: the Premier League gets a Big Three, three clubs kept well above everyone else so the top of the ladder has a wall ([PR #841](https://github.com/ch-leon/nrl-sim/pull/841)).
- League career: a story card still open when the season closes (like the Bali trip) now waits until next season's league is confirmed, so it can't break the save ([PR #842](https://github.com/ch-leon/nrl-sim/pull/842)).
- League career: season-one unlocks (Coach's Office, Finance, Staff, Grandstand and the rest) now open from the career's own results and league rounds ([PR #844](https://github.com/ch-leon/nrl-sim/pull/844)).

## Wednesday 25 November 2026

- Live calling: tapping a set play in the match tray now feels instant, with a CALLED banner, a sting sound, a buzz where the browser allows it and a camera pull-in when the play comes off; the match itself is unchanged ([PR #828](https://github.com/ch-leon/nrl-sim/pull/828)).
- League career: the story deck, wildcards and the Bali trip now run in a League career at the same rates as before ([PR #830](https://github.com/ch-leon/nrl-sim/pull/830)).
- Match day: the home ground grows with what the club has built (hill, then bigger stands, sponsor signage and a canteen), and the crowd fills it in line with the gate ([PR #827](https://github.com/ch-leon/nrl-sim/pull/827)).
- Board: a club that wins the title is no longer sacked that season, and reaching the grand final meets the ladder goal ([PR #826](https://github.com/ch-leon/nrl-sim/pull/826)).
- Match sim: an ordinary ruck near one touchline can now shift the ball to the far winger through the hands; match engine moves to revision 24 ([PR #816](https://github.com/ch-leon/nrl-sim/pull/816)).
- Match playback: a repeat one-on-one win between the same pair now names both players ([PR #814](https://github.com/ch-leon/nrl-sim/pull/814)).
- Match sim: the referee now plays advantage after an ordinary offside at the ruck, then comes back for the penalty if nothing comes of it ([PR #813](https://github.com/ch-leon/nrl-sim/pull/813)).
- Match sim: a carrier with a runner outside can dummy the pass and go himself in open play ([PR #812](https://github.com/ch-leon/nrl-sim/pull/812)).
- Match sim: the fullback can come across and dive for a corner try-saver ([PR #811](https://github.com/ch-leon/nrl-sim/pull/811)).
- Match sim: a prop with Wrecking Ball can call for a short ball and charge at the posts, once a half ([PR #810](https://github.com/ch-leon/nrl-sim/pull/810)).
- Match sim: each match has a wind direction that carries long punts further one way ([PR #809](https://github.com/ch-leon/nrl-sim/pull/809)).

## Tuesday 24 November 2026

- Match sim: on the final tackle late in a match, a side reads the score and clock before choosing to run, pass or kick ([PR #808](https://github.com/ch-leon/nrl-sim/pull/808)).
- Match sim: a substitute's first two involvements carry extra pace and grip ([PR #807](https://github.com/ch-leon/nrl-sim/pull/807)).
- Match sim: repeat sets on the goal line build pressure, and the defence compresses toward the ruck ([PR #805](https://github.com/ch-leon/nrl-sim/pull/805)).
- Match sim: captains can take a quick tap when the defence is still retreating ([PR #803](https://github.com/ch-leon/nrl-sim/pull/803)).
- Match view: both touch judges now run the sidelines in open play ([PR #802](https://github.com/ch-leon/nrl-sim/pull/802)).
- Match sim: kick returns get a running lane and two supporting team-mates ([PR #801](https://github.com/ch-leon/nrl-sim/pull/801)).
- Match sim: the dummy-half can run at tired markers at the play-the-ball ([PR #800](https://github.com/ch-leon/nrl-sim/pull/800)).
- SuperCOOKED follow-ups: Undo countdown bar, title messages as toasts, ladder place on each save slot, and when a contract ends ([PR #796](https://github.com/ch-leon/nrl-sim/pull/796)).
- Tests: the 400-seed edge race is split so the unit test shards fit the CI time limit ([PR #797](https://github.com/ch-leon/nrl-sim/pull/797)). Testing only.
- Match animation: grubbers tumble end over end ([PR #795](https://github.com/ch-leon/nrl-sim/pull/795)).
- Match animation: an intercepting defender reaches, gathers and turns upfield ([PR #794](https://github.com/ch-leon/nrl-sim/pull/794)).
- Match animation: the referee signals six again with a circling arm ([PR #793](https://github.com/ch-leon/nrl-sim/pull/793)).

## Monday 23 November 2026

- Match sim: long kicks that aren't a last-tackle option now aim away from a fullback who is shading ([PR #773](https://github.com/ch-leon/nrl-sim/pull/773)).
- Match animation: a successful sidestep now shows the defender reaching past ([PR #772](https://github.com/ch-leon/nrl-sim/pull/772)).
- Match animation: a loose ball now shows a player picking it up off the ground ([PR #771](https://github.com/ch-leon/nrl-sim/pull/771)).

## Sunday 22 November 2026

- Match sim: centres choose which defender's shoulder to run at on edge catches ([PR #770](https://github.com/ch-leon/nrl-sim/pull/770)).
- Match animation: both players now reach for a contested bomb ([PR #768](https://github.com/ch-leon/nrl-sim/pull/768)).
- SuperCOOKED UI Phase 6: the screens that had no mockup ([PR #759](https://github.com/ch-leon/nrl-sim/pull/759)).
- SuperCOOKED UI Phase 5: the App screens ([PR #758](https://github.com/ch-leon/nrl-sim/pull/758)).
- Tests: the phone-browser check now fails when any of a section's checks fail ([PR #763](https://github.com/ch-leon/nrl-sim/pull/763)). Testing only.
- Match sim: the nearby defender now honours the back-door lead ([PR #762](https://github.com/ch-leon/nrl-sim/pull/762)).

## Friday 20 November 2026

- Match engine: ordinary attacking sets now get back-door support runners, so a ball-carrier on the edge has a trailing option ([PR #722](https://github.com/ch-leon/nrl-sim/pull/722)).
- Tests: saved-match replay checks are only byte-exact on the recorded engine revision ([PR #754](https://github.com/ch-leon/nrl-sim/pull/754)). Testing only.
- Tests: the edge-race balance check now runs 400 seeds a side with the same margin ([PR #753](https://github.com/ch-leon/nrl-sim/pull/753)). Testing only.
- Docs: replay fixture note, keep the original bytes only on engine revision 6 ([PR #748](https://github.com/ch-leon/nrl-sim/pull/748)). Docs only.
- Optional events (like the Open Cup) now show on the club home with the nearest deadline, and Play Week asks before you skip past an entry that is about to close ([PR #752](https://github.com/ch-leon/nrl-sim/pull/752)).

## Thursday 19 November 2026

- Tests: saved-season replay checks are only exact on the engine the saves were recorded with, so match-engine changes stop breaking them ([PR #747](https://github.com/ch-leon/nrl-sim/pull/747)).
- Player challenges stay put: the buttons no longer shift between booking and results, so taps don't miss ([PR #750](https://github.com/ch-leon/nrl-sim/pull/750)).
- Player challenges: send a squad player to Big Mick's Break the Line, watched or coached ([PR #745](https://github.com/ch-leon/nrl-sim/pull/745)).
- Tests: the Open Cup check now measures touch targets after the dialog pops in ([PR #743](https://github.com/ch-leon/nrl-sim/pull/743)). Testing only.
- iPhone app Phase 5: club widgets for the lock screen and home screen ([PR #735](https://github.com/ch-leon/nrl-sim/pull/735)).
- iPhone app Phase 4: captain icon poses in the Live Activity ([PR #734](https://github.com/ch-leon/nrl-sim/pull/734)).
- iPhone app Phase 3: widget extension and the match Live Activity ([PR #733](https://github.com/ch-leon/nrl-sim/pull/733)).
- iPhone app Phase 2: durable saves (a native copy plus share-sheet export) ([PR #732](https://github.com/ch-leon/nrl-sim/pull/732)).
- iPhone app Phase 1: the iPhone shell ([PR #730](https://github.com/ch-leon/nrl-sim/pull/730)).
- SuperCOOKED UI Phase 4: the new Office screens ([PR #741](https://github.com/ch-leon/nrl-sim/pull/741)).
- SuperCOOKED UI Phase 3: the new Club screens ([PR #740](https://github.com/ch-leon/nrl-sim/pull/740)).
- SuperCOOKED UI Phase 2: the new Match screens ([PR #737](https://github.com/ch-leon/nrl-sim/pull/737)).
- SuperCOOKED UI Phase 1: the new Squad and player screens ([PR #731](https://github.com/ch-leon/nrl-sim/pull/731)).
- Skills Camp: book a squad player into an early-season camp that returns them with a development report ([PR #742](https://github.com/ch-leon/nrl-sim/pull/742)).

## Wednesday 18 November 2026

- The Open Cup is now an optional yearly entry with prizes and squad trophies ([PR #736](https://github.com/ch-leon/nrl-sim/pull/736)).
- Docs: build plan for the SuperCOOKED match screens ([PR #729](https://github.com/ch-leon/nrl-sim/pull/729)). Docs only.
- Level-up points can now be spent by hand, as an opt-in setting ([PR #728](https://github.com/ch-leon/nrl-sim/pull/728)).
- Docs: spec for the iPhone app and Live Activities ([PR #727](https://github.com/ch-leon/nrl-sim/pull/727)). Docs only.
- Docs: league careers and remaining competition work brought up to date ([PR #726](https://github.com/ch-leon/nrl-sim/pull/726)). Docs only.
- Tests: WebKit test shards run faster ([PR #725](https://github.com/ch-leon/nrl-sim/pull/725)). Testing only.
- SuperCOOKED UI Phase 0: the new look's foundations (fonts, colours, base styles) ([PR #724](https://github.com/ch-leon/nrl-sim/pull/724)).
- Docs: the SuperCOOKED design handoff, spec and 37 mockups ([PR #723](https://github.com/ch-leon/nrl-sim/pull/723)). Docs only.
- Career: choose leagues each season and earn permanent access to them ([PR #719](https://github.com/ch-leon/nrl-sim/pull/719)).

## Tuesday 17 November 2026

- Match sim: forward pods and edge shifts are prepared during contact, so attacks no longer fan out the same way every tackle ([PR #715](https://github.com/ch-leon/nrl-sim/pull/715)).
- Tests: the Labs hint check waits for playable possession before asserting ([PR #721](https://github.com/ch-leon/nrl-sim/pull/721)). Testing only.
- Tests: whistle rendering evidence stays stable across sim changes ([PR #714](https://github.com/ch-leon/nrl-sim/pull/714)). Testing only.
- Tests: WebKit set-play checks resume through half-time ([PR #718](https://github.com/ch-leon/nrl-sim/pull/718)). Testing only.
- Careers keep their real players, and selling a player now needs a real funded buyer club; unsigned players persist and retirees are archived. Save format is now 30 ([PR #716](https://github.com/ch-leon/nrl-sim/pull/716)).
- Docs: selectable leagues and playful career opportunities are written down as the approved career design ([PR #709](https://github.com/ch-leon/nrl-sim/pull/709)).
- Match income is settled once per played match, and staff and Grandstand investments are charged upfront. Save format is now 29 ([PR #695](https://github.com/ch-leon/nrl-sim/pull/695)).
- Tests: the final-whistle regression witness is refreshed ([PR #713](https://github.com/ch-leon/nrl-sim/pull/713)). Testing only.
- Match sim: the committed receiver can now call for the ball before the pass ([PR #707](https://github.com/ch-leon/nrl-sim/pull/707)).
- Match view: players and overlays finish properly at the whistle ([PR #706](https://github.com/ch-leon/nrl-sim/pull/706)).
- Match art and animation: clearer players and connected motion in contact, handling, kicks and tries ([PR #705](https://github.com/ch-leon/nrl-sim/pull/705)).
- Match visuals: clearer player silhouettes, side views and pitch ([PR #697](https://github.com/ch-leon/nrl-sim/pull/697)).

## Monday 16 November 2026

- Match sim: a carrier at the try line can now be held up over the line, so a player a metre short no longer always scores ([PR #686](https://github.com/ch-leon/nrl-sim/pull/686)).
- Match sim: the referee now glides through the play-the-ball instead of jumping ([PR #685](https://github.com/ch-leon/nrl-sim/pull/685)).
- Match sim: more options on the last tackle, so teams can kick, run it or shift it wide instead of nearly always kicking to the fullback ([PR #687](https://github.com/ch-leon/nrl-sim/pull/687)).
- Match sim: the passer now finds one of the near-best receivers instead of always the single best one ([PR #684](https://github.com/ch-leon/nrl-sim/pull/684)).

## Sunday 15 November 2026

- Signing fees and the salary cap now apply to new deals: signings and renewals are cap-checked, renewals only open in a player's final season, and releasing a player pays out ([PR #694](https://github.com/ch-leon/nrl-sim/pull/694)). New careers only.
- Club cash is separated from the annual salary cap, so wages come out of the cap and weekly cash in and out no longer touches them; weekly upkeep and running costs are gone. Save format is now 28 ([PR #693](https://github.com/ch-leon/nrl-sim/pull/693)). New careers only.

## Saturday 14 November 2026

- Persona playtesters updated for the progression and finance changes, with 5-minute matches and an 80m field; the 14 Nov balance run report is in ([PR #691](https://github.com/ch-leon/nrl-sim/pull/691)). Testing tool only.
- Portrait is blocked on phones and touch devices (a rotate card on every screen) and the Android app locks to landscape ([PR #690](https://github.com/ch-leon/nrl-sim/pull/690)). The three old portrait layout bugs were closed as moot.

## Friday 13 November 2026

- Developer settings now show in every build until launch (switch off with VITE\_DEV\_SETTINGS=0 before release) ([PR #683](https://github.com/ch-leon/nrl-sim/pull/683)).
- Match watchability, wave 4: more variety in contact, the kicker's routine, walk-offs, eyes on the bomb and the referee dart ([PR #681](https://github.com/ch-leon/nrl-sim/pull/681)). Also pins the WebKit test shards to Ubuntu 24.04.
- Career QA: manager budgets and agency comparison are now representative ([PR #679](https://github.com/ch-leon/nrl-sim/pull/679)). Testing only.
- Shorter matches: 2:30 halves and a 100m default field, with 80m and 60m field choices in Developer settings → Experiments ([PR #678](https://github.com/ch-leon/nrl-sim/pull/678)).
- Defensive retreat fix: defenders retreat properly before rejoining play ([PR #677](https://github.com/ch-leon/nrl-sim/pull/677)).
- Match watchability, waves 1 to 3: phone view, pacing, motion, sound, commentary, players, camera, stadium and body language ([PR #676](https://github.com/ch-leon/nrl-sim/pull/676)).
- Finance testing contract: the executable pricing rules and tests for the salary cap and club cash work ([PR #595](https://github.com/ch-leon/nrl-sim/pull/595)).
- UI/UX polish pass: touch feel, motion and mis-tap fixes ([PR #617](https://github.com/ch-leon/nrl-sim/pull/617)).

## Thursday 12 November 2026

- Match fix: ruck markers now line up one behind the other at the play-the-ball ([PR #621](https://github.com/ch-leon/nrl-sim/pull/621)).
- Match commentary fix: a loose-ball pickup after a kick is no longer called as a catch ([PR #620](https://github.com/ch-leon/nrl-sim/pull/620)).

## Wednesday 11 November 2026

- Agents get shared UI and motion skills to follow when building screens ([PR #594](https://github.com/ch-leon/nrl-sim/pull/594)). Docs/tooling only.
- The Open Cup runs across all divisions on the shared calendar, with a saved draw, byes and a neutral final, in the developer regional career only ([PR #591](https://github.com/ch-leon/nrl-sim/pull/591)).
- Configurable Australian and UK regional divisions with persistent clubs and squads, in the developer career only. Save format 27 ([PR #590](https://github.com/ch-leon/nrl-sim/pull/590)).
- A separate competition calendar that can't double-count results and still moves the week on if something fails, in the developer career only. Save format 26 ([PR #587](https://github.com/ch-leon/nrl-sim/pull/587)).
- Saves can now hold versioned competitions and stable fixture IDs, checked on import; supported format-24 careers upgrade automatically. Save format 25 ([PR #586](https://github.com/ch-leon/nrl-sim/pull/586)).
- Docs: the PM bot may merge PRs that have green CI and a checker approval ([PR #592](https://github.com/ch-leon/nrl-sim/pull/592)).
- Match animations: catches, play-the-ball and passes flow more naturally, kicks have their own motion, high takes land properly and tries get celebrations ([PR #589](https://github.com/ch-leon/nrl-sim/pull/589)).
- The career competitions technical contract and prototype season numbers are written down ([PR #585](https://github.com/ch-leon/nrl-sim/pull/585)).
- Approved new match player art and fixed tackle animation (no more stretched legs) in career matches and the match lab ([PR #584](https://github.com/ch-leon/nrl-sim/pull/584)).
- Progression: players earn XP from matches and training and level up; training buildings give a capped XP boost ([PR #568](https://github.com/ch-leon/nrl-sim/pull/568)).
- Progression: rival players grow toward their ceilings, veterans still decline ([PR #567](https://github.com/ch-leon/nrl-sim/pull/567)).
- Progression: the Academy raises junior players' potential ([PR #566](https://github.com/ch-leon/nrl-sim/pull/566)).
- Progression: offloads lean on Strength, and each player shows one headline trait ([PR #564](https://github.com/ch-leon/nrl-sim/pull/564)).
- Progression: every player has a visible potential ceiling ([PR #565](https://github.com/ch-leon/nrl-sim/pull/565)).
- Progression: four stats per position, an overall rating and plain star ratings ([PR #563](https://github.com/ch-leon/nrl-sim/pull/563)).

## Tuesday 10 November 2026

- Handling and Kicking are now separate skills for new careers. Save format 24; older saves show a start-a-new-career message ([PR #554](https://github.com/ch-leon/nrl-sim/pull/554)).
- PostHog now records JavaScript errors on web and Android ([PR #553](https://github.com/ch-leon/nrl-sim/pull/553)). Not delivering yet: the Pages build still needs the public project token.
- AI persona playtesters: simulated careers that measure difficulty, progression and balance ([PR #549](https://github.com/ch-leon/nrl-sim/pull/549)). Testing tool only.
- A match that's interrupted now recovers safely, and the game explains when a fixture has to restart ([PR #533](https://github.com/ch-leon/nrl-sim/pull/533)).
- Saves check nested career data and repair it with clear rules ([PR #532](https://github.com/ch-leon/nrl-sim/pull/532)).
- Behind the scenes: all lasting game changes go through the systems that own them ([PR #531](https://github.com/ch-leon/nrl-sim/pull/531)).

## Monday 9 November 2026

- Rejected careers are kept safe before any stricter save checks run ([PR #530](https://github.com/ch-leon/nrl-sim/pull/530)).
- Docs: who owns which game state, and the boundaries for offline features ([PR #529](https://github.com/ch-leon/nrl-sim/pull/529)).

## Sunday 8 November 2026

- Developer settings (formerly Labs): unlock all screens and play an isolated test career without touching your real one ([PR #520](https://github.com/ch-leon/nrl-sim/pull/520)).
- Anonymous PostHog analytics: EU, no cookies, loaded after the title screen ([PR #518](https://github.com/ch-leon/nrl-sim/pull/518)). Waiting on the public token to start sending.

## Saturday 7 November 2026

- Call a set play from the COACH tray during a match ([PR #517](https://github.com/ch-leon/nrl-sim/pull/517)).
- Docs: project overview and roadmap refresh ([PR #474](https://github.com/ch-leon/nrl-sim/pull/474)).
- Attack coaches, the Office Playbook and a Plays picker on Lineup. Save format 23 ([PR #516](https://github.com/ch-leon/nrl-sim/pull/516)).
- Set plays in the match engine, off unless a side has learned plays ([PR #515](https://github.com/ch-leon/nrl-sim/pull/515)).
- Expansive attack diagnostic, with four Speed levers named but switched off, so no match changed ([PR #514](https://github.com/ch-leon/nrl-sim/pull/514)).
