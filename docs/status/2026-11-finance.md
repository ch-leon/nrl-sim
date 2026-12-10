# Simplified finance delivery

Product: [Finance design record](../project/records/product-documents/simplified-finances-and-salary-cap-progression.md).
Tracker: [#555](https://github.com/ch-leon/nrl-sim/issues/555).

## #556 — prototype contract and executable quotes

Leon accepted the starting model for testing on 11 November 2026: fresh careers,
club-cash cap upgrades, no weekly cash bills, fixed annual salaries and bounded
purchased/earned capacity. The [contract](../specs/finance-prototype.md) records
D1–D5, the current-source impact map, exact implementation coefficients, state/
transaction/rollover ownership and measurable targets. Finance runtime and UI
remain with #557–#562; this slice changes no live career's money or contracts.

[PR #595](https://github.com/ch-leon/nrl-sim/pull/595) publishes headless quotes with meaningful money/cap/eligibility
checks and the [static inventory](2026-11-finance-inventory.json). Across 20 seeds,
both packs and three difficulties, 120 worlds yielded 2,880 club market bills.
Every starting player roster fits Local's proposed cap in this sample. The AU
Premier Reapers roster at seed 17 quotes 607,200, repeated across the three
difficulty rows; a bounded opening offer fits it. This is one roster repeated,
not three independent failures. #557 must integrate construction admission.

Fifteen dedicated checks cover losing-season ordinary income, neutral shares,
unplayed/trial exclusions, bounded cap composition, salary/fee/release quotes,
ordinary resale margin and bounded opening offers. No matches or multi-season
balance were run by the inventory; no live finance playtest is claimed.

TypeScript, the production build and all 3,771 tests across 277 files passed.
The later documentation commits do not change those pricing functions. PR CI/
WebKit, separate QA and review in a different tool remain gates. No merge or
final numerical balance is claimed.

## #572 integration — actual funded transfers

[PR #716](https://github.com/ch-leon/nrl-sim/pull/716) builds on #695's reviewed
`c2202c12` money-event contract. A sale commits both wallets, ownership, history,
lineup and the player ledger atomically, then emits an already-booked `sell:<id>`
event. Rival event recruitment preserves the exact contract, credits its real
seller and uses already-booked `sign:<id>` on the transfers line. The QA manager
projects and tallies that fee once. Current and queued commitments must fit
every covered buyer season; seller protection never travels with the player.
The continuity evidence is [recorded separately](2026-11-player-continuity.md);
this does not close #562's wider balance acceptance.
