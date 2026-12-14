# Knights’ Tourney

Brackenford Fair is a local playtest for the first year of House Lastlight. It covers the opening fair and the next invitation. The first question to test is whether a viewer cares enough to make a call after seeing the opening pass.

## First run

1. Select the house name at the gate to change it or the crest colour. Tap a name to meet the household.
2. Open the invitation. Send Bramble to the orchard for five gold and a place in the Blossom Run, or keep her for the joust so another knight can teach Pip and earn a Squires’ Cup letter.
3. Pick a champion and a standing plan. Entry and stabling cost eight of the opening twelve gold.
4. Start the Star Joust and leave it alone. All three passes play out in 39 seconds. Two stars take the cup. Each star earns three gold and the cup earns three more.
5. See the result, visit the winter ledger and open next spring’s invitation. Trying another path leaves the original year in place.

At the turn you can tap **Shine now** to favour pass two, or **Save magic** to favour the last pass. Either spends some of the other pass’s magic. One call is enough. Sim rest honours a call you already made. The result explains which stars the call changed by comparing the same draw with the original plan.

The guide opens from **?**. It offers reduced motion and a longer turn. The speaker starts muted. Escape toggles pause during a joust. On the turn, the 1 and 2 keys make the two calls. Options opened during the event pause play. Press play to resume.

## A repeatable coaching test

Open **?** at the gate to choose **Cael’s return** or **Iri’s reply**. Keep Cael on Pudding with the Even plan. Try each final without a call. Then choose **Try a different call in practice** and tap **Shine now** on the turn.

| Practice final | No call | Shine now |
| --- | --- | --- |
| Cael’s return | 1–2 | 2–1 |
| Iri’s reply | 2–1 | 1–2 |

The **Replay** button replays the original decisions. Practice allows changes and remains in memory. Exit practice to return to your house. A normal fair draws a fresh seed on house creation. The two practice draws are fixed.

## State and code

- `domain/fair.ts` owns roster, booking and navigation. The spare champion, mare assignment, lesson and letter are derived from the same booking.
- `events/joust.ts` uses only the shared `src/utils/rng.ts` helper. Each pass always takes its own indexed roll. The view never rolls for a result.
- `events/playback.ts` projects the clock across full speed and slow turns. `view/rail.ts` reads the state and presents the broadcast.
- `domain/ledger.ts` derives a single receipt. `storage/slot.ts` checks version, generation, prior checkpoint, roll history and receipt before writing one local slot. The key is `knights-tourney.v1.slot.1`.
- `main.ts` handles user input, retries, practice and replay. A failure preserves the last good save and offers an unsaved visit. Old or unreadable saves are left alone. Avoid playing one save in two tabs simultaneously.
- `view/art.ts` loads the approved catalog. The UI can run with just rider names, crests and a score. See `art/README.md` for the sheet geometry and build boundary.

## From the repository root

Use the repository’s existing dependency lockfile. Run `npm ci` once, then use these commands.

| Command | Purpose |
| --- | --- |
| `npm run dev:knights` | Start the separate app on local port 5174 |
| `npm run test:knights` | Run the Knights Vitest suite |
| `npm run build:knights` | Type-check and build the browser version in `dist-knights/` |
| `npm run build:knights:offline` | Build one self-contained `dist-knights-offline/knights-tourney.html` |
| `npm run e2e:knights` | Exercise both builds in fresh WebKit and Chromium profiles after building |
| `npm run e2e:knights -- --quick` | Check storage, safety on failure, score legibility and offline opening |
| `npm run e2e:knights -- --comparisons` | Try the two calls and rotate a simulated phone |

The two-game checks only apply inside the NRL-Sim checkout. For an empty illustration catalog run `npm run prebuild && node scripts/verify-knights-build.mjs --before-art && node scripts/e2e-knights.mjs --sentinel`. With approved art present, run `npm run verify:knights`. The latter requires an imported PNG, verifies its hash, and checks the offline copy. The pre-art path fails if an image has been included.

The source distribution contains the app and a copy of the seed helper so it can build independently. The game has no network dependency or account. Browser saves are local to the copy and browser used. A downloaded HTML file is best opened in a full browser. Browser privacy settings can prevent local storage, especially for files opened directly.

This playtest has no second-year contest, racing, team melee, playable puzzle or long-term campaign. Phone-sized browser checks do not establish that a physical phone has been tested.

