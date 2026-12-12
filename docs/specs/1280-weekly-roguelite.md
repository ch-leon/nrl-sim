# Weekly Local challenge trial

12 December 2026 · [#1280](https://github.com/ch-leon/nrl-sim/issues/1280) · Local Roguelite only

## Start together

Use the same testing build and append `?labs=1&weeklyTrial=1`. Choose an empty slot, New club, Start, Roguelite and tap Local, even if Local is already selected. Use **Start weekly challenge**. The regular Start button always makes a personal career. An occupied slot cannot be reused for a challenge, even if the destination changes during setup or a coach tries to import a challenge over it.

Monday at 00:00 UTC begins a new opening. The week selects the same Australian squad, calendar, Normal difficulty, money, cap and eight founding cards. The pilot uses rules 1, player catalogue 1, the original 55 definitions and an empty library. A short code identifies the opening. Identical actions lead to identical offers. A signing or a discard can make different options eligible.

## Resume and compare

The week belongs to the save. It survives a reload, the next Monday and removal of the trial link. A challenge cannot take personal unlocks, expand its deck, earn collection cards or Academy progress, use a scout redraw or write recruit memories. A different rules, catalogue or deck version disables comparison and explains why. Local play continues.

After five completed regular League fixtures, compare only matching week and opening codes. **Preview** shows the record and each actual signing by week and position, including recruits who left. Taking a card is insufficient. **Copy result** explicitly copies the displayed text. If clipboard access is unavailable, select the text manually. Cancelling or switching careers invalidates the action. The game sends nothing, includes no names or save data, and offers no ranking or prize.

## Checks

Run `npx vitest run tests/systems/weeklyChallenge.test.ts`. The WebKit Roguelite journey also starts a third slot alongside two personal careers, reloads it and cancels the preview. Check the ordinary Start button, Monday rollover, offline copy and the two original slots. Retain the pilot gate pending coach feedback.
