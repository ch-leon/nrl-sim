# Returning recruits trial (#1279)

**12 December 2026 · Opt-in experiment · Human evaluation pending**

Open a development build with `?labs=1&memoryTrial=1`. In an ordinary versioned Local or
Academy Roguelite career, start a fixed recruit in a League final and save the
result. Look for the same catalogue player on a recruit card or the Stats tab of
a free agent’s player page in a different career. The one possible line reads
“Started a League final for you in a previous career.”

## What counts

- Use the frozen starting nine and the completed knockout fixture from the
  club’s League. A bench selection, cup tie or walkover cannot qualify.
- Check the version-one opening or fixed card recruit identifier against the
  career’s player register and portrait key. For a specialist, require the
  exact fixed profile and a matching card in this career’s deck. Names and in-career IDs alone
  cannot match. Other sources and uncertain identities are skipped.
- The active slot must store the exact settled career first. Only the original
  in-memory result can supply the starters. Loading a score or importing it
  cannot create a memory. A failed career write must succeed before anything
  can appear. If the optional local write fails, gameplay continues.
- Keep up to 64 distinct catalogue and career-seed pairs in
  `nrl-sim-roguelite-memories-v1` on this device. Reusing a seed is treated
  conservatively as the same career. The record contains no entered names,
  scores, skills, contracts or rewards. It stays separate from saves and the
  card library.

To delete these facts, open **In play → History → Clear recruit memories**
and confirm. Loading or importing the previous score cannot restore them.
The trial requires both URL switches each time and stays off in release builds. Regular Card Week,
management, Classic, unversioned runs, Silver City, authored playtests and
weekly challenges stay outside it.

## Evidence

[The focused checks](../../tests/core/rogueliteMemories.test.ts) sign a market
player in a Local career with seed 574 and play the semi-final from a prepared
season. The same player appears in the Academy market with seed 575. They also
cover a returning stock recruit, the same Sweeper across careers, a namesake, unresolved identity,
a new profile, failed storage, retry, duplicate imports, history limits,
clearing and stale slot actions. Compare the unchanged card signing result
and save bytes with history present and absent.

Run `CHROMIUM_PATH=/path/to/chromium node scripts/qa-recruit-memories.mjs`
to check one specialist card, the two-step confirmation and erasure in
a clean browser. The phone test supplies the earlier fact in an isolated
profile. The system test verifies how a final appearance earns it.

These checks establish when the fact is true and visible. Whether coaches
value it and how long to retain it remain open playtest questions.
