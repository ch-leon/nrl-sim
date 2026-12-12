# Does the winger change the signing?

**12 December 2026 · [#1276](https://github.com/ch-leon/nrl-sim/issues/1276) · Matched Local saves ready · Human test pending**

Run this after the [Silver City comparison](2026-12-silver-city-trials.md). The two files stop at the same ordinary Card Week offer in a standard Local Roguelite career. The coach picks freely. There is no saved call or predetermined match result.

## Prepare the two slots

Run `npx vite-node scripts/qa-winger-fixture.ts`. On the title screen use **Import save** for `Local-A.json` and `Local-B.json` from `e2e-output/recruitment-reports/`. Use two empty slots in a separate browser profile. Both saves say Harbour, Week 6. Track which file went into which slot, and vary which one each coach sees first.

Ask “Who would you take, what move do you expect, and what would you give up?” Record the answer before playing either result. To see the recap, open **Report → Card Week plays** at full time. A launch can fail. Record the receiver separately from the intended target.

| Anonymous coach, order and build | Pick in A and why | Pick in B and why | Predicted move and cost | Actual starters, edge, call or automatic | Target, receiver, metres, breakdown or turnover | Recognised the result? |
| --- | --- | --- | --- | --- | --- | --- |
| | | | | | | |

## Facilitator notes

Keep this section out of sight until the coach has answered. Seed 8, Normal, original 55-card catalogue, empty library. Harbour hired the Width attack coach, bought and equipped Cut-out I, and played through the first league round. The ordinary five-card offer was rerolled twice for $4,500 total. Wrecking Ball is in hand. One keep and $43,300 remain. The other two options are the Strength booster and Last Line. Both recruits can legally be taken or played.

| Recruit | Rating | Fee | Salary |
| --- | ---: | ---: | ---: |
| Common halfback Dane Fenceline, Playmaker | 46 | $8,000 | $16,500 |
| Rare lock Flynn Tryhorn | 48 | $16,000 | $15,600 |

The only fixture edit is **Finisher I on right winger Nash Binnington in A**. B uses the same player without it. Name, ID, ratings, selected side, cash, prices, opponent and random streams otherwise match. This controls player recognition. Finisher can affect ordinary play as well, so differing metres cannot isolate the partnership’s effect. The projected IQ check shows the caller, decoy and winger all below the play’s targets.

## Recorded example

The automation played copies of both saves on local gameplay revision `9a5b12286d5c41c2a8bd0f1227749fb0e9e842cc`. It signed Fenceline in each and made one Cut-out call at the first legal opportunity, tick 44. Harbour hosted Dubbo Diggers, fixture `au-career-3x8:au-local:s1:i0:f6`, match seed 1487123091.

Harbour’s starting nine in slot order were Kane Ashgrove, Tama Yeomans, Nash Binnington, Jett Bumpus, Zeke Yeomans, Dane Fenceline, Nate Tavaleosa, Mick Barrow and Isaac Trylingham.

| Save | Called move | Actual receiver | Gain | Turnover |
| --- | --- | --- | ---: | --- |
| A | Right edge, paired | Binnington from Fenceline | 7 m | No |
| B | Right edge, unpaired | Binnington from Fenceline | 16 m | No |

Later automatic attempts in A included Taj Scrumworth intercepting a pass intended for Binnington and a breakdown on the same edge. In B, two automatic attempts found Yeomans out of range on the left. The examples show which participants the report must identify. They say nothing about coach preferences or balance.

## Phone check

Run `npx vite-node scripts/qa-silver-city.ts` and `npx vite-node scripts/qa-winger-fixture.ts` first. Then run `CHROMIUM_PATH=/path/to/chromium node scripts/qa-recruitment-reports.mjs`. This uses a temporary browser profile and the real import, slot, offer, confirmation and report screens. Screenshots stay in `e2e-output/recruitment-reports/`.

In Chromium phone emulation, both Local imports needed zero repairs. Switching from A to B and back preserved the right offer. Only A showed the Finisher connection. Confirming Dane in both saved him at halfback and left $35,300. The report reproduced the actual participants and gains at 375×667 and 667×375. The held Silver City examples named Hayden Paewai and Finn Marlow. The report heading initially clipped the round at 375 pixels. With larger text on a short phone, a long Player of the Match award left as little as four pixels for the recap. The Roguelite report now wraps the result and scrolls the award with the match details. The phone check covers all four reports at 375×667 and 667×375, plus 320×568 and 568×320 with larger text. It checks the complete result, the recap and the fixed exit. A control with regular Card Week keeps the existing header. Physical device and coach observations remain open.

## Decision still open

Record choices and whether coaches recognised the move independently of its success. If the trade-off is clear to coaches, repeat with an Offload King prop and Jets fullback. If coaches miss the connection, test a clearer cue first. Leave the existing combinations, fallback and spills unchanged pending that evidence.
