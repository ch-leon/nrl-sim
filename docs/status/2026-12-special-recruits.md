# Special recruits in League Career

[#1152](https://github.com/ch-leon/nrl-sim/issues/1152) uses fixed players for Australian League emergency scholarships, generated player and dilemma cards, and Card Week rival replacements. Scholarship, card offer and replacement stock use separate catalogue keys. The existing roll supplies position, quality and starting traits. Entry age, rating, Footy IQ and potential help select eligible stock. A close match can reuse the same profile across different playthroughs. The recorded quote uses the original salary rule. An offer still sits out when its position, rating, cash or cap rules call for it.

The saved pick, hand or active opening pack reserves its player. Declining or expiring a card frees its reservation. Signing records the player and fee together. A rival steal moves the real player along with his progress and adds a same-position replacement at his old club. Pre-existing offers continue from their saved players.

## Balance acceptance

Compare the exact same seed and career state at the opening, Season 5 and Season 10. The card IDs, position, salary and cash fee, refusal counts and RNG cursor must match the baseline. A proposed recruit must still beat the current positional floor, and keep both star bands unchanged. A stock match allows at most 0.5 overall, one year of age, two points of Footy IQ and potential, and $150 of uncontracted salary demand. The offer and contract use the original quote. Compare the ten annual market entries using the existing controlled harness at `2f9602ae` and the proposed change. Record rival turnover, ordinary rating and fees, available positions and affordability, and Academy intake supply.

The long-career check exercises both management and Card Week through Season 25. Admissions never repeat across rounds, and discarded names remain available when the same conditions recur. A save/reload must preserve the same offers and the identities and progression of people already admitted.

## Card Week comparison

Use the same saved snapshots for both versions. The Season 5 and 10 offer
probes use the opening lineup with stronger attributes and current-season
contracts, since the controlled rollover witness is an idle coach who may end
up with an empty squad. The probes keep the saved tier, fees and reputation.
Create the snapshots in a checkout of the baseline at `2f9602ae`. Copy only
`scripts/qa-special-recruits.ts` into that checkout. Run the comparison script
in both checkouts and pass the same absolute snapshot directory each time.

```sh
# Baseline checkout.
npx vite-node scripts/qa-league-career.ts --pack au --seed 573 --seasons 9 --controlled-only --out /tmp/special-recruit-baseline
# Both checkouts.
npx vite-node scripts/qa-special-recruits.ts /tmp/special-recruit-baseline
```

Each row covers 96 Card Week streams, five weighted cards per draw where
available, and forced halfback, prop and dilemma attempts. Starting traits,
salary, fee, replacement choice, both star bands and refusals matched. The
Card Week random stream matched every paired draw. The largest changes in
any season's sample mean were 0.006 overall, 0.022 Footy IQ and 0.020
potential. A separate test of 12 career seeds and 128 card streams per seed
found 64 profiles that appeared in multiple careers with identical entry
stats, traits and ceilings.

| Season | Recruit offers in each sample | Refused recruit cases in each sample | Five stars in each sample |
| --- | ---: | ---: | ---: |
| 1 | 491 | 0 | 8 |
| 5 | 535 | 0 | 11 |
| 10 | 437 | 96 | 25 |

A separate regression verifies 250 offers rolled at the capped 99 target
without a duplicate identity or a changed salary, and that the card faces
continue to identify the actual players after reload, signing and retirement.

## Annual markets

The baseline at `2f9602ae` and the special-recruit branch reach Season 10 with
the same controlled sporting results and with 21 normal save round-trips
each. Every ordinary list has 12 players, all individually affordable. The
mean, rating ranges, number of positions and five-star counts match at each
entry. Both runs have zero ordinary five-stars in this particular career.
The mature scouting stars remain covered by the separate matched market draws
in [the later intake report](2026-12-later-recruit-intakes.md).

New rival ownership counts and the year's Academy and emergency-supply
counts match at each entry. All 50 new emergency scholarships in Seasons
4–10 used fixed identities. The average rival rating differed by at most
0.038 overall. Academy added three prospects per rollover in this default
setup. The managed supply witness separately used both facilities at level 3.

## Season 25 supply

```sh
npx vite-node scripts/qa-league-career.ts --pack au --seed 573 --seasons 24 --controlled-only --recruitment-stress scouts --out e2e-output/scout-supply
npx vite-node scripts/qa-league-career.ts --pack au --seed 573 --seasons 24 --controlled-only --recruitment-stress cards --out e2e-output/card-supply
```

These are two separate careers. The controlled harness holds the board's
patience up so it can measure long-run supply. The scouting witness provides
level-three facilities and a reserve of Smarts. The Card Week coach accepts
affordable player cards and passes other picks. Both use the normal save,
payment and signing paths. The checks compare the durable admission ledger
after each round and round-trip the saves at league choice.
