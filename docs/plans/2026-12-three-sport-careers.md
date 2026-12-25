# Big Coach · The first week through release

26 December 2026 · Common requirements for [Union](union-whole-game.md), [Aussie Rules](aussie-rules-whole-game.md) and [Gridiron](gridiron-whole-game.md). Read this alongside one sport's plan and its linked match design. The [fork plan](2026-12-three-sport-forks.md) sets the order and launch hold. These are proposed defaults and acceptance tests, with no measured results for the new games. Each repository owns its implementation.

## The promise to a returning coach

Build a place, develop people and see the consequences on Saturday. A coach can watch without acting. A coach who intervenes sees the player, the trade and the consequence, even in a losing match. The first meaningful decision costs no real money and needs no building unlock.

| Moment | What is visible | Acceptance test |
|---|---|---|
| Arrive | Choose town, name and colours, preview the local rival, captain and a serviceable side. Auto-pick and a short trial are ready. | Reach the grounds with one highlighted action. Skip advice without losing a reward or blocking the trial. |
| Prepare | One opponent tendency, one suggested change and what it costs. Training preview names who improves and what they miss. | A first-timer makes a choice in under three minutes. Declining leaves a legal team. |
| Watch | Highlights by default. Full and Result Only sit beside it. Remember the setting. Pause or give control back at any time. | The selected players in club kit carry out the instruction. Show the consequence before skipping ahead. A coach can finish without tapping. |
| Reflect | Final score, a turning point and one relevant next action above the detailed stats. | Within ten minutes a first-timer can describe the choice, identify a downside and act on next week's suggestion. No forced win. |
| Return | Money, resource and level changes appear in order. News groups optional messages. | A time-critical renewal can interrupt once. An injury, promotion and level-up arriving together remain accessible after reload. |

## What to carry across

Use the existing grounds, roster, training, matchday, season and club navigation, local career slots, appearance editor, accessibility settings and offline play. Keep the 12+ [tone rules](../hub/tone.md), including no paid chance or wagering. One shape or word must accompany colour. Every drag needs a tap alternative. Keep interactive targets at least 44 by 44 CSS pixels in the small layout. Reduced motion removes camera swoops and slow motion while preserving the decision, result and replay label.

Use permanent shirt numbers unique within the club, stored against player IDs. Verify two opponents wearing the same number, a changed starting side and a trophy photo after transfers. Keep a short record of calls, participants and actual outcomes for the next meeting. Replays cannot award anything.

Start with the [existing facility catalogue](../../src/data/facility.ts). Training ground, weights, canteen and sponsor board are available at the start. The first two produce physical training resources, the canteen supports community events, and the board earns cash. Video unlocks tactical preparation, physio shortens recovery, the gym trains endurance, the office teaches skills, the stand adds gate capacity, scouting narrows potential ranges and the academy supplies juniors. Redraw the training surface and each visible activity. Explicitly audit unused facilities before porting.

Keep six attributes, visible growth ceilings after scouting, XP, level choices and ageing. A session previews cost and gain after fatigue and ceiling limits. Block a paid session with no eligible benefit. Save first, then show a skippable two-to-three-second drill with the actual participants. One team specialist session per week with training available, alongside ordinary drills. Starting proposal for specialist sessions is eight physical units or eight skill units as specified per sport. Grant one free introductory session. Retain the community resource for sponsor and supporter choices. Use localised names and test [the existing keys](../../src/data/facility.ts) against labels, especially Protein and Electrolytes.

For the first release, remove side modes in the [base checklist](2026-12-three-sport-forks.md#the-base). Leave the Open Cup, Champions Series, camps, sport-inappropriate gear, scripted missions and prologue out until separately designed. Audit every linked reward, badge, demand, notification, optional route and save reference. Keep the event system with new content. Each sport needs 23 fictional rivals, a distinctive nearest derby, three recognisable top clubs, six repeatable news situations, twelve original decisions including three delayed consequences, two sponsor offers and position-specific tutorial text before a complete season test. Never retire a storyline by silently dropping a promised consequence.

## Season and succession

Use the [25-week calendar](../../src/content/career/calendar.ts). Trials in 1 and 4, preparation in 2 and 3, 14 home-and-away rounds in 5–6, 8–9, 11–12, 14–15, 17–18 and 20–23. Weeks 7, 10, 13, 16 and 19 are recovery or development blocks. Offer to advance quiet weeks together. Stop for expiring offers, injuries that change selection or story deadlines. Do not pass a decision silently. Weeks 24–25 are first versus fourth and second versus third at the higher seed, then a neutral final. Non-qualifiers see results and progress without two empty screens.

Start in the lowest of three divisions of eight. A finals title unlocks the next division. At rollover, allow any unlocked level, swap the displaced club consistently and retain 24 unique memberships. Freeze standings, awards and board outcome before ageing, expiry, intake, rival moves and calendar regeneration. Show the ladder target before round one. Meeting it protects the job even if a side objective fails. On failure use the existing board patience system, show the reason and permit a new start from the career summary. Trial results never change standings. In a final use each sport's decider.

Track first appearance, first decisive contribution, derby, departure, return and record against stable player IDs. The first top title gets a lasting honours display. Continue through a title defence with rivals recruiting against weaknesses and retiring veterans creating vacancies. Keep strength gains bounded by salary, available recruits and visible rules. Test both promotion and staying down, missing the finals, dismissal and a second top title.

## Money, rosters and growth

Set the initial salary budget by role and age in each division. Verify it can fund every required rival at launch and after rollover, including elite teams. Adjust the price curve or cap first if the deal fails. Never fund the gap by silently deleting a required job.

Start experiments with [league's finance rules](../../src/data/financeRules.ts) unless a sport overrides them. Cash of $90k, $60k or $45k by difficulty pays fees, staff and building. Annual salaries occupy $350k, $450k or $600k by tier. Played league fixtures start at $8k, $12k or $18k before gate, sponsors and expenses. Trial and walkover income is zero in these plans. Expose current and next year's cap impact, renewal cost, remaining cash and displaced players before confirming. Purchases use earned resources. A player with two jobs has one contract.

Every new club must have a complete match group within budget. Build starters by required role and reserve coverage. Calculate wages after attributes and ceilings. Check [opening allocation](../../src/content/career/openingAllocation.ts), pinned scenarios, captain, free agents, scouting, academy, annual intakes and elite rival budgets. The original catalogue has [816 profiles](../../tests/content/playerCatalogue.test.ts#L23-L26), including two imported rows. Retain identities selectively and document exclusions. Give rivals a full group plus two affordable reserves at creation. Never count the same person twice.

Apply the sport's short-side rules equally to coaches and rivals. Before a forced walkover, try a fit reserve, cross-trained cover, then a one-fixture academy loan for an uncovered required role. Loans expire immediately, use an explicitly lower local rating, cannot be sold or banked and give no permanent club XP. Limit to two per club per fixture. Show eligibility before advance. If still short, enforce the declared forfeit. A double absence closes a league fixture with no table points or scores, a final advances the higher seed. No unplayed appearance, XP, match income or bonus. Test this in the competition validator. Never generate a phantom full-strength opponent.

Scouting must explain two gaps using recent opportunities and the proposed lineup. A signing preview compares improvement, lost minutes, depth and future commitments. Preserve player identity through sales to actual funded buyers. At renewal show the cost of keeping a veteran versus giving the junior a job. Run rivals through the same salary, injury and availability rules. Easier opponents adapt less often. Hard opponents use recent observable evidence, never an uncommitted user choice.

## Match and save contract

Before writing the club bridge, author a valid sheet, result and interrupted save per sport. Use immutable competition, season, fixture, player, team and rules-version IDs. Include tactics, assignments, fit, fitness, seed and every persistent sport-specific modifier. Each result contains its scoring breakdown, period scores, decider, participants, playing time, actions, injuries, decisions and report events. Validate totals and legal roles at input. A higher seed advancing on a tie preserves the tied score.

Update [competition definitions](../../src/data/competition.ts), [runtime admission and standings](../../src/systems/competitionCalendar.ts), qualification, simulator, reports, worker, challenge codes, match recovery and save validation together. Recompute table and award from the same accepted fixture. Save the pre-match checkpoint plus timed input log. Resume by replaying accepted choices once. Ignore duplicate worker replies. A failure commits neither a partial result nor partial spending. Close after a choice and again during rewards. The subsequent week, cash, XP, bans, standings, trophy and story must match uninterrupted play.

Use one simulation for Full, Highlights and Result Only of the user's fixture. Same seed and choices must give identical events at all speeds, after resuming, on the supported phone browsers and in the worker. Automatic choices use the same logic in every mode. A fast rival model must emit the same legal facts. Compare win rate, margins, injuries, scoring breakdown and finals qualification against full simulation. Keep the full engine if a model fails.

### Contests and balance

Start with the table in each match design. Apply context, skills, fatigue and named traits in that order. For a named transfer move at most the donor's remaining probability. For an unspecified donor take proportionally from the other eligible outcomes. Give reductions back proportionally. Protect illegal outcomes at zero, cap a binary chance at 0–100%, and reject missing or negative starting weights. Normalise rounding once before a seeded draw. Test extreme stats, tired players, ties and every combination of modifiers. Sum must be one with no negative weights. Distinguish a percentage-point change from a multiplier.

Use the [balance harness](../../balance/README.md) in the fork. Log build, rules, seeds, sample sizes, denominators and reports. Treat published match bands as hypotheses for regulation averages unless a rate or share is named. Compare the standard even sides, ±20 rating gaps, each legal tactic pair, injuries and real generated squads. Mirror home and away. Use 1,000 seed pairs to screen, then 5,000 fresh pairs for disputed matchups. Report 95% intervals using the pair as the unit. Count draws as half a win in tactical comparisons. Measure a counter against the same attack facing the neutral alternative, holding both opposite plans constant. A result straddling a limit needs more evidence. Report exceptions and revise an infeasible target explicitly.

## Evidence before moving on

| Gate | Proposed pass condition |
|---|---|
| Phone passage | Ten consecutive readable sequences on a small landscape phone with sound off. Test with Leon, a fan and a newcomer. Record what each misunderstood. Rework the picture before revisiting the format. |
| Match | Meets its spec, including the special moments and a full unattended match. Measure a crowded replay on a named lower-end phone. Target 95% of frames within 33 ms and zero lost inputs. Check touch, pause, reduced motion and muted play at 667×375 and 844×390. |
| Week | 100 starting seeds per difficulty, no invalid allocations. Complete the trial, a league match and a rival round. Pass interruption, duplicate, absent specialist, invalid import and two-tab recovery tests. |
| Season | Independent phone season. Report median routine Highlights week against three minutes, total season against one hour and the slowest three waits. Identify an effective strategy change and a reason to return. Leon signs off before the next sport begins. |
| Career | Five [spending strategies](../specs/ai-persona-playtesters.md) × 30 shared, unseen seeds × five seasons on Normal with real drills. Also run 30 ten-season endurance careers, ten per difficulty. Zero stuck weeks, duplicate people, invalid tables, unopenable saves or unexplained salary breaches. Review every forced walkover and insolvency. |
| Economy | Log opening cash, income and expenses, every currency source and sink, first affordable versus actual purchase dates, levels, XP, recruit quality and price, depth, cap utilisation, promotion, titles and dismissals. Compare paired outcomes. Investigate a dominant strategy, a facility with no return or a healthy club unable to replace a starter. Retest after match tuning. |
| Long-term appeal | Play into season three. Show a junior earning a place, a sale or retirement changing selection, a rival countering an old tactic and at least two worthwhile uses of surplus money. Archive findings with build and seeds. |

## Launch and support

1. **Before any shared build**, disable inherited deployment jobs and replace destinations, analytics projects, crash reporting, save keys, service worker scope, device caches, app group, widgets, links, bundle IDs and purchase products. A display rename never changes storage. Test simultaneous slot one careers and wrong-game import rejection alongside league.
2. **Before season sign-off**, agree when wipes cease. Default to preserving everything from that milestone. Keep a fixture from every supported version, upgrade and roll back on a copy, test offline and recovery, and ensure a failed migration cannot overwrite the last good save.
3. **Commercial proposal**, pending approval. Try the trials and first three league rounds free. A single unlock per game continues that save. Keep the demo playable after cancellation. Verify purchase, restore, lost connectivity, reinstall, refund, entitlement refresh and no cross-game unlock. Confirm platform scope and cloud-save policy before sale.
4. **Before release**, approve name, original assets, voice rights, credits, listing, privacy, consent, support address and pricing. Run install, upgrade, backgrounding, audio, performance and purchase checks for each intended platform. Release builds must hide labs. Verify opt-in telemetry contains no names or save payloads.
5. **Release evidence** belongs with the exact revision. Require independent review, CI, WebKit, QA, phone evidence and Leon's release approval. Keep a compatible last-good build, rehearse rollback and verify the hosted revision and a recovered career after deployment. If migration or ownership breaks, halt rollout and preserve saves. Follow the fork's own adapted [release guide](../deployment.md).
