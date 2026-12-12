# A second look at one recruit

**12 December 2026 · Optional prototype · [#1277](https://github.com/ch-leon/nrl-sim/issues/1277)**

Leave this disabled during the [winger test](../status/2026-12-winger-playtest.md).
Try it if coaches can name the partner they want and struggle to find one.

## Playtest

Open a development build with `?labs=1&scoutTrial=1` before earning a match
pick. Start an Australian Local or Academy Roguelite club. From an eligible
recruit, open **Scout**, choose **Keep position** or **Keep rarity**, then
confirm or cancel. The cost uses club funds. A fresh week starts at $1,500
and the next reroll costs $3,000. A scout replaces one card. You still
need a keep to sign him.

Only fresh ordinary match picks earned in the first five regular League
fixtures qualify. The fifth grant is still the existing Decree. Forfeits,
unearned grants, staff gifts, duplicates, legacy starts, ordinary Card
Week, shared challenges and authored scenarios stay out. The trial link
must be present when the pick is earned and when scouting. A release build
does not offer scouting.

The offer records the qualifying fixture. The first successful use saves
its receipt, cash, hand, reservations and RNG before the screen publishes
the result. The charge and use survive reload, including without the link.
Cancellation, stale screens, no eligible alternative or a failed write
leave the original pick and allowance intact.

## Evidence

[System tests](../../tests/systems/rogueliteScouting.test.ts) check grants,
filters, excluded saves and failed writes. [Screen tests](../../tests/ui/rogueliteScouting.test.ts)
and the [phone check](../../scripts/e2e-webkit/screens/rogueliteScouting.mjs)
exercise the preview and successful redraw. The price and the one-use limit
remain trial settings.
