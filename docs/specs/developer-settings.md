# Developer settings (#519)

Labs is now **Developer settings**. Leon uses it to try a merged feature straight
away without advancing or damaging his normal career. It is browser-local and is
never part of a save.

## Finding it

Open **Settings** from the title screen's save slots or new-club setup, or from
Office during a career. Developer settings is available on GitHub Pages, the
Android test APK and local dev. The build switch is `VITE_DEV_SETTINGS`, on unless it is `0` (`false`,
`off` and `no` count as off too). **Before launch, set `VITE_DEV_SETTINGS=0` or
remove Developer settings.** The switch is not saved on the browser, so turning
it off hides the entry again for anyone who never opened `?labs=1`.

**Release builds (`VITE_RELEASE`).** `VITE_DEV_SETTINGS=0` only hides the logo-tap
entry: `?labs=1`, a stored page and a playtest career still open it. The production
site sets `VITE_RELEASE=1` (`true`, `on` and `yes` count too; unset is a testing
build, exactly as above). A release build has no way in at all
(`releaseBuild()` in `src/labs/flags.ts`, the one rule):

- the entry is never listed and the page never opens; `?labs=1` is ignored and not
  written to storage; a stored page, playtest marker or logo unlock is ignored (and
  left as stored); the logo taps do nothing;
- every experiment, override, field length (`src/match/fieldSettings.ts` too) and
  commentary choice reads as its default, and the setters refuse; only the hints
  seen still apply;
- `#lab` and `#artlab` boot the normal game, and `?e2e` installs no `window.__nrl*`
  hooks (`devBootTarget` and `e2eHooksOn`, read by `src/main.ts` and `src/fx/pwa.ts`).

Leon, 8 Dec 2026 (a build testers can't fiddle with): even with the switch on, the
entry is **hidden by default**. To show it, tap the game's logo (the **BIG COACH**
wordmark, `h1.nrl-title-name`, on the title screen's save slots) **five times within
about 2 seconds** from the first tap to the fifth. A toast says **Developer settings
unlocked** and the entry is in Settings (title and Office) from then on, on this
device, across reloads. **Hide developer settings**, at the foot of the page, takes
it out again. The new-club setup and the loading screen have no gesture; the parent
line "A SUPERCOOKED GAME" is not the logo. The logo does not look or act like a
control: no cursor, role or tab stop, and no text selection, callout or double-tap
zoom (`user-select`, `-webkit-touch-callout`, `touch-action: manipulation`). Once
unlocked, further taps do nothing. With the switch off the taps do nothing at all.

The unlock is a device preference under its own key, `nrl-sim-dev-settings-unlocked`
(`DEV_SETTINGS_UNLOCK_KEY`, `'1'` or absent), never in a save and not inside
`nrl-sim-labs`, so Reset all never touches it. Showing or hiding the entry changes
no experiment, override, field length or commentary choice, and does not change
whether they apply: they still apply while the switch is on (or `?labs=1`/a
playtest career), hidden or not, as before, and the DEV tag still shows when one is
on. So the rule is: entry shown = (switch on **and** logo-unlocked) **or** `?labs=1`
remembered **or** a playtest career.

`?labs=1` still shows it, including when the switch is off, and that visit is
remembered on this browser. It does not set the logo unlock. It also shows while a
playtest career is on, because the way back lives here. With the switch off, that
is the only way in, as before. While one of those shows it, Hide developer settings
is offered only if the logo unlock is also set, and the entry stays.

It sits in Settings, which has a **Developer settings** button (class
`nrl-labs-open`, kept from Labs). Finding the page is not security. Nothing on
it unlocks paid content, entitlements or payments, and it is no game-state
editor. Showing the entry does not change a career: every override and
experiment stays off until it is switched on.

Everything is kept in the existing `nrl-sim-labs` key. Old values read as before,
and the newer fields (`overrides`, `testCareer`, `fieldLength`, `commentary`) are optional. A bad value in one
of them drops only that field, never the rest.

Leon, 7 Dec 2026: 80m is the default field (it was 100m). `fieldLength` is left
out for the default, so a value saved before the change with no `fieldLength`
(the old 100m default) now reads as 80m; a stored 80 reads as the default and a
stored 60 stays. Choosing 100m stores `fieldLength: 100`. Reset all returns to 80m.

Leon, 10 Dec 2026: 60m is the default field (it was 80m), with the marked lines
scaled to it so the 40/20 is on. A value with no `fieldLength` (never chose, or
chose 80m while it was the default, which stored nothing) now reads as 60m; a
stored 100 or 80 stays, and a stored 60 reads as the default. Choosing 80m now stores
`fieldLength: 80`. Reset all returns to 60m.

## The page

| Part | What it does | When it applies |
| --- | --- | --- |
| **Screens → Open every Office screen** | Staff & Board, Contracts and Finance show as open on the Office tiles and the Playbook's Staff link. It is UI-only (`src/labs/screenOverride.ts`): `GameState.unlocks` is never written, so turning it off locks them again, and the real openings (round 4, round 12, first home game) still land on time. Anything hired, signed or bought while it is on stays in the career, and the page says so. | Straight away, on this browser |
| **Screens → Render at the old resolution** | The canvas is drawn in CSS pixels as it was before #627 (`src/world/density.ts` reads the override): the match zooms back to ×2 and a phone shows fewer players. It exists to compare frame rate on a real phone against device-density rendering. Nothing is saved. | After a reload, on this browser |
| **Playtest career** | Set up playtest career, or Return to my career (below). | Refused during a live, parked or resumable match, on the Match scene, and during Advance Until |
| **Short Roguelite run** | Play the short run (below). Not shown in a playtest career. | As the playtest career |
| **Experiments → Match controls** | Unchanged from Labs. Off by default. | The next match |
| **Experiments → Spoken match commentary** | Off, Stock clips or Phone voice. Stock clips use placeholder recordings for the spike. [Voice commentary spike](voice-commentary-spike.md). | The next watched match |
| **Reset all** (class `nrl-labs-off`) | Turns the experiments and overrides off. The hints already seen stay. It hides the page only when `VITE_DEV_SETTINGS` is off; while the switch is on, the entry stays in Settings with everything off (the logo unlock is left as it is). In a playtest career it first leaves the way Return does; any playtest keys left behind are cleared. | Mid-match in a playtest career it is refused and changes nothing |

Every control is at least 44px tall and every section is labelled. The page scrolls
inside its frame at phone landscape (844×390, 667×375 and 568×320).

## The playtest career

- **Isolation.** Its whole career (slots, meta, live-match record and device id)
  lives under `nrl-sim-devtest:` (`DEV_TEST_PREFIX`). At boot, `main.ts` puts
  `save.ts` and the live-match record into that namespace before any save is read
  (`core/storage/local.ts` `inCareerNamespace`). A normal slot key never sees a
  test write.
- **Other tabs.** On browsers with Web Locks, ordinary play holds only the
  current career. A developer switch, return or reset briefly checks all normal
  and playtest slots because it can copy or restore all of them. If another tab
  has a career open, close that tab and retry. A second playtest tab shows Retry
  on the title and checks the current mode again when it reloads.
- **Setting up** (`enterTestCareer`):
  1. The career being played is saved only if it has an unsaved change: the same
     save Save & quit makes (`saveIfChanged`). An unchanged career is not written
     at all.
  2. Any save meta (and a first device id) still queued is written straight away
     (`flushSaveMeta`), so nothing lands on a normal key after the copy. Every
     normal career key is then copied byte for byte into `nrl-sim-devtest-backup`.
  3. This page stops saving (`lockSaves`), so the reload's `pagehide` can't write.
  4. The marker is set and the page reloads.
  If the backup or the marker doesn't land, nothing switches.
- **The preset** is built through the game's own routes on a new club, `Playtest
  XIII` (seed 519, Normal): the tutorial is marked done and the match speed is set
  to ×1, then `hireAttackCoach('direct')`, `buyPlay('block-play')` (the $200k
  starting bank covers the $8k) and `togglePlay` on the lineup. Nothing else is
  edited. There is no money top-up, no stat edit, and no set-play gate is added or
  removed (`PLAYS.on` stays the harness switch). The first Play Week is a trial
  match, watched at ×1, where Block play can be called from the coach tray. The
  usual hire, buy and select routes still work in both careers.
- **Reload** stays in the playtest career with its progress. Only Return or Reset
  all switch careers. If its save is lost (site data cleared), it is built again.
- **Return** (`returnToNormalCareer`):
  1. This page stops saving, and the playtest's own queued meta is written before
     its keys are cleared.
  2. Every normal key is checked against the backup. Any key that differs (for
     example, another tab wrote to it) is put back byte for byte, and what was
     found is kept under `nrl-sim-devtest-displaced`.
  3. The playtest keys and the backup are removed, and the page reloads to the
     title.
- **Not undone:** anything real bought in the playtest career stays there and is
  thrown away with it. Nothing reaches the normal career.
- **Commercial:** a playtest boot skips the title and does not record the first
  commercial run, so it can't grandfather or un-grandfather a real career. The
  demo gate applies to it as it does to any career.
- The save format is unchanged (`SAVE_VERSION` 23).

### The short Roguelite run

A rough trial of a nine-match Roguelite run ([spec](short-roguelite-run.md)). It is a
playtest career with its own preset (`short-run`), so it goes in and out the same way
and has the same isolation. It starts from an ordinary Local Roguelite club, `Short Run
XIII`, with a new seed each time, and boot opens the run's own screens
(`src/labs/shortRun/`) in place of the grounds. The run itself is kept in
`SHORT_RUN_KEY` inside the playtest namespace. **Leave** on its screens is Return.
The TEST CAREER tag is hidden on the run's own screens, where it would cover their
titles, and shows during matches. `<html data-nrl-dev>` is unchanged.

## Marker contract (analytics and anything else that must leave testing out)

- Analytics stays off when `?labs=1` is in the URL, or when a developer
  override, experiment, non-default field (100m or 80m) or playtest career is actually on
  (`labsBlocksAnalytics` in `src/labs/flags.ts`, read by `src/analytics/index.ts`,
  reason `labs`). A playtest career counts even after the page is hidden.
  Seeing Developer settings because the build switch is on does not turn
  analytics off, and a normal career still sends. When `VITE_DEV_SETTINGS=0`,
  the old rule is back: analytics stays off whenever `labsVisible()` is true,
  including a browser that only opened `?labs=1` and turned nothing on. If that
  rule ever changes to classify instead of drop, use the marker below.
  In a release build (`VITE_RELEASE`) nothing stored counts, so `labsBlocksAnalytics`
  is false and the player is a normal player; the analytics guard's own `?labs=1`
  and `#lab` URL checks still keep that one page load out.
- JavaScript error tracking (#548) uses the same off-switches, including test
  careers. DNT/GPC are also checked before SDK loading, because the SDK can
  otherwise send in cookieless-always mode despite `respect_dnt: true`. Guarded window error/rejection listeners keep at most ten sanitized
  exceptions in memory until post-title SDK startup (ten distinct errors/minute,
  deduped across both listeners). A boot that never reaches startup cannot flush;
  module-load failures before the listeners exist are also an intentional gap.
  Only the official PostHog error-tracking extension joins the lazy slim chunk.
  `capture_exceptions` stays false because these listeners own autocapture;
  `captureException` sends through the extension, and `before_send` allows only
  sanitized `$exception` alongside the existing curated events. No error messages,
  arbitrary rejection values, causes, function names, source context or user URLs
  survive. Stack frames keep only known production chunk names and line/column
  numbers (maximum 20 frames); hosts, queries and hashes are discarded. Development
  and unknown-script frames are dropped. This trades diagnostic detail for privacy;
  the app build identifies the minified bundle. No replay, logs or native crash path.
  Live ingestion still awaits the public project token from the accounts side.
- `developerSession()` in `src/labs/flags.ts` returns `null` on a normal career.
  With the build switch on, the page being listed is not a session: null until
  an override, experiment, non-default field or playtest career is on. With the switch
  off, it returns `{ testCareer, overrides, experiments }` whenever the page has
  been shown (`labsVisible()`), even if every control is off. Treat any non-null
  value as a developer session: either send nothing, or tag every event
  `dev_session: true` with `test_career`. It reads the same `nrl-sim-labs` key.
  Code that can't import it, and is checking the old unlock rather than the
  build switch, may read `localStorage['nrl-sim-labs']` and test
  `visible === true || testCareer`.
- `<html data-nrl-dev="developer|test-career">` is set at boot and whenever the page
  changes something.
- The visible tag (`.nrl-dev-marker`, top centre, no pointer events) reads **TEST
  CAREER** in a playtest career and **DEV** while an override or experiment is on.
  It is absent otherwise.

## Tests

- `tests/labs/devCareer.test.ts`: the namespace, setting up, refusals mid-match,
  the preset, reload, Return byte for byte (including keys changed elsewhere),
  Reset all, the screen override and the marker.
- `scripts/e2e-webkit/portrait/devSettings.mjs` (`--dev-settings-only`, portrait
  shard): the real route on WebKit as an iPhone, in landscape. It sets the logo
  unlock before load (`unlockDevSettings` in `scripts/e2e-webkit/common.mjs`).
- `tests/labs/logoUnlock.test.ts`: hidden by default, five taps within 2s unlock
  (fake clock), four taps or five over more than 2s don't, the build switch off,
  persistence, Hide, Reset all leaving the unlock, and no setting changed.
  `tests/labs/unlock.ts` is the unit helper that sets the unlock.
- `scripts/e2e-webkit/portrait/devUnlock.mjs` (`runDevUnlock`, portrait shard, also
  under `--dev-settings-only`): at 844×390 and 667×375, hidden by default, five quick
  taps on the logo show the toast and the entry with no selection, zoom or
  navigation, a reload keeps it, Hide removes it and a reload keeps that.
