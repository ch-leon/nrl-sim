# NRL Sim — Simplified finances and salary-cap progression

[Project library](../../README.md) · [Product Documents](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## League-entry finance reconciliation — 2026-11-18

Leon confirmed that league choice does not reduce the club’s salary-cap capacity. This rule shipped in [PR #719](https://github.com/ch-leon/nrl-sim/pull/719): retain the highest attained base-cap tier for player and AI clubs, preserve purchased/earned additions and lawful exact-term protection, and grant no new protection simply for moving down. Higher entry can raise capacity; new contracts must still fit ordinary room. Ordinary match income follows the selected sporting division. The shipped league-choice slice introduces no title cash/cap prize.

The [Career progression, competitions and rewards](career-progression-competitions-and-rewards.md) records the final Claude review, green CI/full QA, deployment and live confirmation/reload evidence. This resolves the League-entry policy; wider finance balance and optional-event reward integration remain separate work.

## Purpose and status

Keep meaningful club-building and squad decisions without a detailed weekly budget.

<b>Core loop:</b> play games → earn cash → choose where to invest → build a squad that fits the cap.

Product direction agreed in conversation on 2026-11-10. Leon accepted the starting finance model for initial testing on 2026-11-11. These are adjustable prototype rules, not validated final balance. [PR #595](https://github.com/ch-leon/nrl-sim/pull/595) publishes the versioned contract, executable pricing quotes and opening inventory; runtime accounting and presentation remain #557–#562.

Project: [NRL Sim HQ](../project-snapshot/nrl-sim-hq.md). Intended filing location: [Specs & Decisions](../workspace-pages/specs-decisions.md).

## Agreed requirements

### FIN-01 — Separate salary cap and club cash

Annual squad salaries consume cap space, never club cash. Club cash funds one-off purchases. Ordinary income and spending do not change the salary cap; the explicitly purchased cap upgrade is an exception.

Show a cap progress bar labelled “Squad salaries per season” and a separate cash balance labelled “Available to spend”. Show next season’s committed salaries when signing and renewing.

Acceptance: spending cash leaves the cap unchanged unless buying a cap upgrade; salary commitments do not cause recurring cash deductions; current and next-season commitments reconcile with contracts.

### FIN-02 — Signings and renewals

A new signing requires both a one-off signing fee from cash and sufficient annual cap space. Salary is fixed for the contract term. Renewal has no re-signing fee; the new salary demand primarily reflects current ability, with smaller age/potential adjustments. Developing prospects should retain meaningful bargain years. Explain changed demands in plain language.

Acceptance: insufficient cash or cap blocks signing with a specific explanation and no partial transaction; a valid signing deducts its fee once and adds the agreed commitment; development does not reprice an active contract; renewal changes salary only when the new agreement starts and charges no signing fee.

### FIN-03 — Releasing players

Release frees cap space, costs a clearly displayed one-off cash payout and does not automatically refund the original signing fee. Show payout and cap consequences before confirmation. This makes long contracts a commitment.

Acceptance: cancellation changes nothing; successful release charges once and removes the applicable commitments. Initial testing uses 25% of the unexpired salary commitment, capped at one annual salary; insufficient cash refuses release without mutation. The exact quote and minimum-squad constraints are in FIN v1.

### FIN-04 — Match income

Every eligible match provides a predictable base payment representing sponsors/league distributions. Home matches add gate and merchandise income. Performance contributes a modest bonus. Losing clubs must still have a viable path to improvement.

Show a short post-match breakdown and total cash earned. Do not require players to read a detailed ledger.

Acceptance: home and away breakdowns match awarded cash; reopening a report, reloading or resuming does not award income twice. FIN v1 defines played/trial/unplayed eligibility, neutral sharing, frozen tier payment and distinct ordinary/prize receipts for initial testing.

### FIN-05 — Club investment

Club cash competes between recruitment now and facilities, scouting or academy investment for longer-term benefits. Present clear benefits and a small number of upgrade levels. Reconcile this direction with the existing facility catalogue instead of assuming it should be deleted or replaced.

Acceptance: each purchasable upgrade shows price, benefit and level; insufficient cash blocks it; purchase applies its cost and benefit once. Balance should preserve credible choices between recruitment and development.

### FIN-06 — Purchasable salary-cap upgrade before launch

The ability to purchase an upgrade that increases salary-cap capacity is required before launch. This explicitly replaces the earlier recommendation of a permanently fixed cap shared by all clubs.

<b>Purchase currency agreed on </b><b>2026-11-11</b><b>:</b> ordinary in-game club cash. The FIN v1 bounded-increase model is accepted for initial testing; its prices and coefficients remain adjustable from validation. Preserve cap pressure after the final upgrade.

Initial testing uses three permanent +5% purchased levels, priced at 5M/10M/20M of the current division, with one purchase per season after one completed season. Purchased capacity applies immediately. The planned Shield reward would start the following season when that event and its reward integration are enabled; League selection does not activate it. FIN v1 records rival eligibility, cash-budget checks and shared difficulty-neutral prices. Club cash is the currency; balance remains to be tested. Real-money monetisation is not authorised or specified by this requirement.

Acceptance after those decisions: preview shows cost and effective cap; purchase checks eligibility and funds; capacity increases exactly once; reload preserves entitlement; buying the upgrade does not alter existing salaries or automatically recruit anyone.

### FIN-07 — Safe transition and readable guidance

Audit existing weekly economy effects, staff costs, facility upkeep, overhead, board solvency, bankruptcy/forced sales, sponsorship, events, difficulty modifiers and onboarding/runway advice against the new loop. Decide explicitly which remain, change or retire. Removing player wage deductions alone is not a complete transition.

<b>Fresh-career decision agreed on </b><b>2026-11-11</b><b>:</b> Leon is the current tester and wants to start fresh. The new finance system does not convert or continue existing test careers. Reuse the repository's restart/export handling and retain original files for export; legacy salary/cash/contract/facility conversion is outside this delivery. Choose the actual save-version boundary against the implementation head. For selectable League careers, the later 18 November decision resolves downward entry by retaining attained club capacity; existing lawful protection remains attached to exact signed terms.

Acceptance: the chosen old-save policy is documented and covered by representative fixtures; season rollover, load/import and recovery preserve the new invariants; player-facing advice describes the new economy.

### FIN-08 — Balance and validation

Validate losing, average and winning clubs across supported difficulties and multiple seasons. Compare recruitment-first, development-first and cap-upgrade-first choices. Measure cash progression, ability to field a legal squad, time to upgrades, cap pressure and whether an upgrade becomes a mandatory first purchase.

Acceptance: publish results against agreed numerical targets; demonstrate no duplicated cash awards, salary cash drain or unbounded cap-upgrade loop; retain the repository’s deterministic simulation and required CI checks. No balance results are claimed by this spec.

## Prototype decisions and remaining validation

| Decision | Initial testing contract |
| --- | --- |
| D1 — Economy and transition | FIN v1 caps/start cash and annual salary quotes; no weekly cash drain or finance-driven bankruptcy; fresh careers only. Selectable League careers retain attained capacity on downward entry and preserve existing lawful exact-term protection. |
| D2 — Contracts | FIN v1 salary/fee/release quotes; one-to-three-season fixed deals, fee-free queued renewals, explicit expiry and atomic affordability/minimum-squad checks |
| D3 — Income | Frozen tier M; played-fixture base/home/performance/facility income, reduced trials, no unplayed/idle income and saved once-only receipts |
| D4 — Investment | Upfront facility/staff prices; retain the catalogue and three levels, with explicit Sponsor Board/Grandstand returns and actual-spend refunds; strategy balance remains #562 |
| D5 — Cap upgrade | Three permanent +5% purchases using club cash, one per season after the first; shared tier base for purchased/earned allowances and explicit funded AI eligibility |

These define the first testing profile. Runtime issues consume the same versioned contract. Calibration may change its values explicitly; no balance or release result is implied by accepting the model.

## Deferred scope

Club businesses, pubs/leagues clubs and pokies are deferred from the initial finance implementation. No business-management subsystem is specified. Detailed weekly accounting is not a player requirement. No unrelated match-engine redesign, new monetisation system or automatic league-wide annual cap growth is included.

## Existing system and related work

[Club finance and board objectives](../game-systems/club-finance-and-board-objectives.md) documents weekly wages, upkeep, overhead, gates, solvency and board review at revision 90f70967. That is historical source-review evidence, not a fresh runtime audit. Re-read current main before implementation.

Repository: [ch-leon/nrl-sim](https://github.com/ch-leon/nrl-sim).

- [#551 — clipped Finance P&L](https://github.com/ch-leon/nrl-sim/issues/551): coordinate replacement UI and retain its portrait acceptance case.
- [#489 — new-game experience](https://github.com/ch-leon/nrl-sim/issues/489): reconcile finance unlocking and runway guidance.
- [#483 — parked establishment grants](https://github.com/ch-leon/nrl-sim/issues/483): remains parked; this spec does not activate it.
- [#521 — architecture tracker](https://github.com/ch-leon/nrl-sim/issues/521): follow current state ownership and save-recovery contracts.

## Delivery breakdown

1. Resolve D1–D5 and audit the current implementation; publish a versioned technical contract.
2. Implement independent cash/cap accounting and the fresh-career restart/export boundary (FIN-01, FIN-07).
3. Implement signings, renewals and releases (FIN-02, FIN-03).
4. Implement match income and investment mapping (FIN-04, FIN-05).
5. Implement the launch cap upgrade (FIN-06).
6. Deliver readable finance/contract/post-match UI and updated guidance (FIN-01–FIN-07).
7. Run economy balance and end-to-end acceptance (FIN-08).

GitHub issues should link here, list dependencies and include a plain “Done when” statement. One focused change per PR, current [AGENTS.md/CLAUDE.md](http://AGENTS.md/CLAUDE.md) checks, independent review and normal merge approval still apply.

## GitHub delivery issues

[Finance tracker #555](https://github.com/ch-leon/nrl-sim/issues/555)

- [#556 — Finance: settle economy rules and the fresh-career boundary](https://github.com/ch-leon/nrl-sim/issues/556)
- [#557 — Finance: separate club cash from annual cap for new careers](https://github.com/ch-leon/nrl-sim/issues/557)
- [#558 — Finance: implement signing fees, fee-free renewals and release payouts](https://github.com/ch-leon/nrl-sim/issues/558)
- [#559 — Finance: award match income and reconcile club investments](https://github.com/ch-leon/nrl-sim/issues/559)
- [#560 — Finance: add purchasable salary-cap upgrades for launch](https://github.com/ch-leon/nrl-sim/issues/560)
- [#561 — Finance: simplify cash, cap, contract and post-match presentation](https://github.com/ch-leon/nrl-sim/issues/561)
- [#562 — Finance: validate multi-season balance and complete launch acceptance](https://github.com/ch-leon/nrl-sim/issues/562)

Created as planned work, not implemented features. Start with #556 to settle the remaining decisions; #557 follows, then #558/#559/#560, then #561 and #562. Each issue includes source requirements, prerequisites and a “Done when” statement. The spec is currently a private draft; it has not been moved into the shared Product Documents database.

## Integration with career competitions

Recorded 2026-11-11: [Career progression, competitions and rewards](career-progression-competitions-and-rewards.md) is filed in the shared NRL Sim Specs & Decisions area and tracked by [#323](https://github.com/ch-leon/nrl-sim/issues/323). It adopts this spec's separate cash and annual-cap rules; earlier weekly salary examples in the career concept are historical.

[#577 — earned cap allowances](https://github.com/ch-leon/nrl-sim/issues/577) depends on #557/#560 and must use the same cap calculation, next-season commitments and transition rules. Finance decision D5 needs to reconcile purchased and earned capacity, their combined ceiling, AI treatment and effective season before cap prizes ship. First-Shield +5% is accepted for initial testing. FIN v1 reserves a future 10% earned ceiling, with the second 5% requiring a separately designed achievement; it is not an additional launch award. Competition match eligibility and neutral/byes income must use FIN-04/#559; rewards cannot create a salary cash drain or a second cap system.

## Finance decision workshop — 2026-11-11

<b>Confirmed by Leon in this discussion:</b> cap upgrades use ordinary in-game club cash. The new finance system requires a fresh career; existing test saves do not need conversion or continued compatibility. Use the existing restart/export handling for rejected saves. These choices supersede the earlier proposed legacy conversion.

<b>Starting model accepted for initial testing on </b><b>2026-11-11</b><b>; numerical balance remains unvalidated.</b> [PR #595](https://github.com/ch-leon/nrl-sim/pull/595) gives D1–D5 a versioned contract and executable quotes. Its detailed coefficients are explicit implementation defaults for testing. This does not activate the new economy or establish multi-season balance; #556 remains in review.

### D1/D3 — Starting budget and reliable income

| Tier | Annual base cap | Base payment M per played eligible match | Base home extra |
| --- | --- | --- | --- |
| Local | \$350,000 | \$8,000 | \$4,000 |
| Championship | \$450,000 | \$12,000 | \$6,000 |
| Premier | \$600,000 | \$18,000 | \$9,000 |

- Normal starting cash: \$60,000; retain the existing starting-cash difficulty factors for an initial Easy \$90,000 and Hard \$45,000. Published caps and price formulas stay the same across difficulties.
- Annual salary prices use a fixed curve independent of calendar length. As a scale illustration only, 20 times the current market-wage curve gives the two saved Normal prototype starting squads bills of \$303,700 (AU) and \$306,600 (UK), about 87% of the proposed Local cap before any new age/potential demand adjustments. This is a two-snapshot inventory check, not a multi-seed or multi-season balance experiment.
- Guaranteed income comes from playing, with a proposed additional 10% of M for a win and 5% for a draw. A 14-round all-loss Local league season with seven home dates therefore returns \$140,000 before purchases, facility effects or event prizes. Starting cash makes \$200,000 available over that season; it does not depend on winning a cup.
- Trials propose 25% of M, without a performance or home bonus. Played league/cup/final/series games receive their published ordinary income. Neutral games share the published gate pool equally; the proposed base share is 25% of M each. Byes, cancelled games, unplayed forfeits and idle slots create no ordinary match income, stats or XP. Sporting/title awards use their separate published eligibility rules.
- Freeze the applicable M with the fixture/event. Use the host tier for a hosted cross-tier tie and the lower entrant tier for a neutral tie, matching the career proposal.

### D2 — Contracts and player movement

- Offer one-, two- and three-season deals with an explicit expiry season. Keep the signed annual salary fixed; growth does not immediately reprice a prospect.
- Renewals have no fee and the new salary begins when the old agreement ends. Review expiring deals before the next season begins.
- Proposed signing price: approximately one annual market salary, with a cheaper Academy signing rate. Current ability drives demand; age/potential adjustments remain small and capped. FIN v1 sets explicit modest age/potential coefficients, a 25% Academy fee and a maximum 30% Scout fee discount for the first testing pass.
- Proposed release price: 25% of the unexpired salary commitment, capped at one annual salary. Insufficient cash blocks release; selling to a real buyer or waiting for expiry remain alternatives.
- A sale requires an actual club with transfer funds and registration capacity. Show the offer and destination before committing; keep the player's identity, development and history. The first executable offer quote is 60% of undiscounted market demand, below the ordinary fee even at maximum Scout discount. FIN v1 defines the minimal rival wallet and purchase policy; these remain adjustable testing coefficients.
- For selectable League careers, #574 is delivered: choosing or being allocated to an easier league does not reduce the club’s highest attained salary-cap capacity. This applies to player and AI clubs. Preserve purchased/earned additions and lawful protection attached to exact existing signed terms; downward movement creates no new protection. New signings and renewals still require ordinary room. Existing emergency/legacy protection remains term-bound and cannot be inherited by a renewal.

### D4 — Club spending

<b>Approved direction for initial testing:</b> remove automatic weekly cash deductions, including player wages, facility upkeep, overhead and staff wages. Charge for recruitment, facilities, upgrades and staff appointments upfront. Retain the existing facility catalogue and three levels; audit every income effect and staff salary discount before carrying it into the new economy.

Retire finance-driven forced sales, bankruptcy and emergency borrowing from the new career loop. Purchases cannot overspend cash. Board goals should drive football and club development. Numerical investment prices/returns remain subject to the existing harness, with meaningful recruitment/development choices and no mandatory first purchase.

### D5 — Bounded cap progression

Club cash and the bounded-growth model are accepted for initial testing. FIN v1 makes the remaining implementation defaults explicit:

- Three purchased levels, each +5% of the applicable club base, for a maximum purchased +15%. For selectable League careers this is the retained attained base-cap tier, not a reduced base when choosing an easier league. One purchase per season, starting after one completed season. Purchased capacity applies immediately and survives season and league changes.
- Proposed level prices: 5M, 10M and 20M at purchase. Local prices would be \$40k/\$80k/\$160k; Championship \$60k/\$120k/\$240k; Premier \$90k/\$180k/\$360k.
- First Sponsor Shield title: permanent +5% of the division base from the following season, once per club career. Repeat titles award cash/honours.
- Purchased and earned percentages add against the same base. The current earned proposal allows up to +10%, with the second +5% reserved for a later designed achievement. Initial available progression would therefore be +20%; the future combined ceiling would be +25%, not an extra award at launch.
- Rivals follow the same limits and earned-title rules. Purchased upgrades must consume an explicit finite investment budget; FIN v1 starts each rival wallet at 60k, credits actual income, carries unused cash, and permits an upgrade only at at least 85% cap usage with its price plus a 2M reserve.

### First executable checks

[PR #595](https://github.com/ch-leon/nrl-sim/pull/595) adds [FIN v1](https://github.com/ch-leon/nrl-sim/blob/codex/finance-556-contract/docs/specs/finance-prototype.md) and a reproducible static inventory. Twenty seeds across both packs and all three difficulties produce 120 opening worlds and 2,880 club quotes. All player starting rosters fit Local's cap in this sample. One AU Premier roster at seed 17 quotes 607,200 and repeats across the three difficulty rows; a bounded fresh-construction offer fits it. Existing signed contracts must never use that opening-offer function.

Fifteen dedicated checks and the full 3,771-test suite passed, together with TypeScript/build. PR CI, separate QA and review in a different tool remain gates. The inventory runs no matches and does not prove season cash flow or strategy balance. Live finance, its controls and multi-season testing are subsequent #557–#562 work.

The experience target is a club that can rebuild after losses, with cap space limiting squad strength and cash creating choices between recruitment, development and capacity. Validate these proposals through #562/#547 before claiming balance. Funded transfers and player continuity shipped in [#716](https://github.com/ch-leon/nrl-sim/pull/716), and selectable League entry/rollover shipped in [#719](https://github.com/ch-leon/nrl-sim/pull/719), using the existing finance owners. Optional rewards, additional competition views and wider balance acceptance remain separate work.
