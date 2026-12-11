# Player feedback & competitor reviews (8 Nov 2026)

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

> Source research for NRL Sim priorities. Working Page (full write-up): [NRL Sim — player feedback and priorities](https://cursor.com/canvas/store-662948fb-d311-47c6-8c56-c4412ef06387/cacfa561-a26f-4239-96a5-035e5d26eb97). Corpus: 4,130 unique store/Steam reviews attached below as <code>corpus.csv</code>. Captured 2026-11-08.

## Findings

Players across rugby league, rugby union and other sports managers punish <b>results they can’t explain</b> and <b>relief they have to pay for</b>. Rugby league Steam reviews also complain about <b>clunky menus</b> and <b>match viewing that doesn’t work</b>. Those priorities didn’t change when the sample grew from a rough “about 50” hand-read to a row-level corpus.

Two items moved up with the larger sample:

- Explaining <b>why a result happened</b>
- Protecting a <b>long save</b> (never losing progress; keeping club history)

### Sample

| Group | Games | Unique reviews |
| --- | --- | --- |
| Rugby league | Rugby League Team Manager 2015, 2018, 3, 4 (Steam) | 73 |
| Rugby union | Sweet Nitro Rugby Manager | 864 |
| Rugby union | Rugby Manager 25 / 26 | 125 |
| Other sports | Football Chairman Pro 2 | 519 |
| Other sports | Pocket GM 3 + Basketball | 309 |
| Other sports | Retro Bowl | 2,240 |
| <b>Total</b> |  | <b>4,130</b> |

About 160 reviews were read in full by hand; the rest were keyword-themed only. 2,066 reviews are over 100 characters.

### Themes that matter for NRL Sim

- <b>Unexplained results</b> — high confidence across groups. Weaker sides beating stronger ones without a readable reason.
- <b>Clunky menus</b> — high for rugby league Steam; rare elsewhere. Pocket GM’s menus are praised.
- <b>Watching / taking part in matches</b> — medium–high. RLTM players want to watch every match; Retro Bowl’s quick playable matches are loved.
- <b>Paying or waiting to progress</b> — high for free-to-play union and adjacent sports (ads, gold, timers, investors, coaching credits). RLTM is one-off purchase, so price comes up instead.
- <b>Lost saves / long-save trust</b> — medium. Disappearing careers and irreversible mistakes.
- <b>Records, awards and history</b> — medium, adjacent sports only (dominant seasons with no awards; thin Hall of Fame).
- <b>Sequel with little change</b> — high where raised (RLTM4, RM26, Football Chairman Pro 2).

Sweet Nitro is a different business model (online F2P). Its complaints warn against <b>paywalled relief</b>, not against charging once.

## Priorities for NRL Sim

Agreed with Leon (2026-11-07): first make <b>tactics visibly matter</b> in matches and make short matches fun. Then make “why did that happen / what next” clearer, and check records and awards before adding more.

| Change | Status |
| --- | --- |
| Visible tactical impact first | Agreed — unchanged |
| Clear reasons for results | Hypothesis — moved up |
| Protect long saves | Hypothesis — new candidate |
| Audit records and awards (don’t expand yet) | Hypothesis |
| Avoid menu sprawl, paid relief, reskin sequels | Guardrail |

## Ordered work

1. <b>Expansive in band</b> (#322) — open; settings off. Done when Expansive wins 42–58% in the 10-seed soak.
2. <b>Set plays balance and rivals</b> (#326, phases 4–5) — phases 1–3 merged, off by default. Done when plan targets are met and Leon has played a season with plays.
3. <b>Shorter matches in Labs</b> (#513) — planned. Done when fun at ×1 and ×2 in Leon’s playtest.
4. <b>Feedback audit</b> — proposed. Each loss and money drop has a readable reason, or gaps are listed.
5. <b>Records, awards and save-trust audit</b> — proposed. Seeded strong seasons get their records/awards; no lost-progress paths.

## Audit scopes (proposed — not filed bugs)

1. <b>Why and what next</b> — two weeks on Normal: do #368’s reasons, Finance and the full-time report explain each result?
2. <b>Failed set plays</b> — does the log say why a play broke down or was intercepted?
3. <b>Records and awards</b> — seeded dominant seasons vs awards and club records.
4. <b>Save trust</b> — any path that loses progress, or that a single mis-tap can’t undo?

## Guardrails

- No menu sprawl — new features go into existing screens and stay hidden when unused.
- No unexplained swings — every big result or money change has a readable reason.
- No paid relief — fair and offline; no ads, timers or paid heals.
- Stay a management sim — arcade-style manual controls are out of scope.

## Method and caveats

Sources: Apple’s public App Store review feeds (most recent and most helpful, up to 500 per country: GB, AU, NZ, US, IE, ZA, FR) and Steam public review pages. Google Play has no documented public feed — only the 3 visible Sweet Nitro reviews are included. Reddit was blocked from the box network. Steam volume is low (\~15–20 reviews per RLTM title).

Biases: mostly App Store; large French share for Sweet Nitro; older Sweet Nitro and Retro Bowl reviews; feed sorting favours recent/highly rated; Retro Bowl alone is about half the sample. Keyword matching was English-only and misses sarcasm and French text, so theme percentages are rough. Fixes may have shipped since older reviews. <b>Not a representative sample of players.</b>

Files on the box: <code>/workspace/nrl-research/corpus.csv</code>, <code>corpus.json</code>, <code>collect.py</code>.

## Competitors

One row per game in the corpus. Counts are exact from <code>corpus.csv</code>. Praise, complaints and takeaways summarise the hand-read themes and canvas write-up — not invented figures.

## Spreadsheet

Full review corpus attached as <code>corpus.csv</code> (one row per review: id, game, platform, rating, date, text, themes, source URL).

[Competitors](../competitors/README.md)

[View of Competitors](../competitors/README.md)

## Spreadsheet attachment

Full review corpus (4,130 rows):

**Attachment: corpus.csv.** The connector did not supply the file bytes.
