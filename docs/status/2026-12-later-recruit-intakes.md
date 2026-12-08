# Later League Career recruit intake

[#1151](https://github.com/ch-leon/nrl-sim/issues/1151) compares the fixed intake with the AU rules at `49c0eb2f`, the last build before the intake change. The [frozen AU recruitment reference](2026-12-au-league-baseline.md) records the four default, Scout Office L3, both facilities L3 and mature-reputation baselines.

## Acceptance limits

- Pair 3,000 ordinary draws per stage and 3,000 Academy prospects per level with the existing source rolls. Ordinary and Academy intakes must match the rolled position and quarter-point overall exactly. The ordinary star distribution must match. Mean signing quotes may move by at most $100 and each quote by at most $500 as fixed potential affects the fee. Use the same age for the ordinary and Academy rows, allowing a named free agent at the same position, overall and potential age band. Keep no five-star births in the default stage and the existing five-star frequencies at later stages.
- Compare potential by age and Academy level. Mean ceiling overall may move by at most 0.75 points per stage or level, with at most 3 percentage points of movement in any half-star potential band. Check the unchanged injury risk band, Academy youngGun trait and Academy age and intake counts. Compare affordability using the actual signing quote and cap room.
- Run the existing controlled League Career harness on the baseline and the fixed intake through entry to Season 10, using the same seed and league choices. Compare ordinary unsigned count, visible positions, rating ranges, fee and affordable depth at every entry. Each version must fill the same deficit without replacing saved players. Allow up to 3 overall points of difference in the market mean at each entry, because existing players can move or age along different career paths. Investigate any change outside those limits.
- A successful Scouts refresh keeps its price and 4/6/8 new faces. Cancelling, retrying and reloading preserve an unchanged preview. A Bush Bus return satisfies the accepted age, rating and position promise. Existing unsigned players and in-flight trips continue from their saves.

## Fixed profiles and saved careers

Each original roll supplies a position, entry age and overall. The intake
catalogue uses those values with the Academy level or market trait band to find
eligible profiles. It starts with four variants for each combination and extends
the stock by index when those people have already entered the career. The
profile's name, attributes, traits, injury risk and ceilings depend only on its
version-one key. A fixture pins the profile fingerprint. Later editions must
keep existing keys readable and add new stock separately.

The calendar, Scouts and Bush Bus retain their existing random streams. A new
Bush Bus trip records the rating target and age cap it showed when you sent it.
Trips already away in older saves keep their original result rule. Existing
Australian saves start logging fixed identities when their first fixed intake
succeeds. Existing people, offers and their history continue from the saved
values. Legacy UK careers keep their own intake stock.

## Measured recruitment

Run `NRL_PRINT_RECRUIT_BALANCE=1 npx vitest run tests/systems/canonicalRecruitBalance.test.ts`
to print all comparisons. Each row compares 3,000 matched rolls.

| Club setup | Mean overall | Rating range | Five-star players in each sample | Change in mean fee | Change in affordable offers |
| --- | ---: | --- | ---: | ---: | ---: |
| New club | 52.03 | 32.75–71.25 | 0 | +$1.90 | −1 |
| Scout Office L3 | 61.04 | 43.25–79.5 | 0 | −$0.12 | 0 |
| Both facilities L3 | 69.12 | 50.75–87.5 | 106 | −$4.81 | +2 |
| Mature reputation | 76.10 | 56.25–95.5 | 669 | −$3.83 | +1 |

The affordability sample used $20,000 in cash and $30,000 of cap room.
All nine positions and every entry rating matched. The largest fee difference
for one player was $420. Mean Academy overall matched at every level, at
34.01, 38.51, 43.01 and 47.50. The largest change in average ceiling across
all eight comparisons was 0.12 overall. The biggest shift in a potential
star band was 1.2 percentage points. Every prospect was individually
affordable under those sample limits.

## Ten-season market

Use the fixed-intake checkout at [`d0eee769`](https://github.com/ch-leon/nrl-sim/commit/d0eee76984005d0bf9c387d9a16fbea949b4b346).
In a separate baseline checkout at `49c0eb2f`, copy only the two QA harness
files from that fixed-intake commit. The older harness always ran four seasons
in controlled mode.

```sh
# In the baseline checkout only.
git fetch origin refs/pull/1162/head
git restore --source=d0eee769 -- scripts/qa-league-career.ts src/qa/leagueCareer.ts
# In each checkout.
npx vite-node scripts/qa-league-career.ts --pack au --seed 573 --seasons 9 --controlled-only
```

The careers played 225 intervals and round-tripped 21
saves apiece. Sporting results were controlled to keep the league choices
comparable. The ordinary market held 12 people at all ten entries in both
versions. Each offer met the club's actual cash and cap limits individually.
The number of positions, average overall and rating ranges matched at every
entry. The fixed career recorded 135 new identities by Season 10.

| Season | Mean overall in both | Overall range in both | Positions in both | Baseline fee range | Fixed fee range |
| --- | ---: | --- | ---: | --- | --- |
| 1 | 50.69 | 40.5–61.5 | 8 | $14,300–$21,700 | $14,300–$21,700 |
| 2 | 56.88 | 41.75–67 | 7 | $13,800–$29,200 | $13,800–$29,200 |
| 3 | 56.38 | 41.25–71.25 | 7 | $15,100–$33,300 | $15,100–$33,300 |
| 4 | 54.06 | 44.5–66.25 | 6 | $15,500–$28,200 | $15,600–$28,200 |
| 5 | 60.46 | 51.25–70 | 6 | $17,400–$33,500 | $17,400–$33,500 |
| 6 | 56.79 | 44.5–64.25 | 5 | $16,100–$25,000 | $16,100–$24,900 |
| 7 | 59.96 | 50.75–71.25 | 8 | $17,200–$33,300 | $17,200–$33,300 |
| 8 | 56.71 | 49–66.5 | 6 | $16,800–$27,400 | $16,800–$27,600 |
| 9 | 61.60 | 50.75–68.75 | 7 | $17,200–$30,500 | $17,200–$30,500 |
| 10 | 57.48 | 44.5–65 | 8 | $14,600–$26,000 | $14,600–$25,900 |
