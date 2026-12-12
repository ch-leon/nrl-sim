# Nested career validation (#525)

The synchronous save boundary in `core/save.ts` uses the hand-written validators
in `core/saveValidation.ts`. It checks save-version compatibility before
validating the current nested shape.
Load and import use the same boundary. Save format 24 is new careers only
(Leon, 10 Nov 2026, 5:17pm AEST; #536). Versions 23 and earlier are refused
before nested validation or migration, with a friendly “start a new career”
message. No 23→24 migration exists. The existing rejected-save path retains
source bytes and live-match records, offers original export/recovery, and blocks
autosave replacement in both normal and developer namespaces. Future-version
handling and storage keys are unchanged.

## Outcomes

| Outcome | Handling |
| --- | --- |
| `valid` | `migrateState`/`importSave` return current state with no repairs (with compatible ceiling defaults where absent). `loadSlot` approves exact source bytes for subsequent synchronous writes. |
| `repaired` | The same boundary returns a new state and structured `SaveRepair[]`. `loadSlot` verifies retention of its original before returning trusted state; `writeSlot` retains it before replacement. `installImportedSave` retains the complete incoming file and any existing destination before installation. |
| `unrecoverable` | Migration/validation returns a structured failure. Slot bytes and its live-match record remain in place; existing #522 recovery exports bypass validation. Invalid imported files remain untouched and cannot replace the destination. `load()` also uses #522's recovery-copy path. |
| `unsupported` | Future versions are refused before inspecting nested fields. Original slot/import bytes remain untouched; the title offers original export and the update explanation. |

## Permitted repair table

Every row returns its field, problem, repair, rationale and notification. These
are the only current-shape repairs. A malformed value of a different type is
refused; an absent property is distinct from `null` and from a deliberately empty
selection. No number is clamped by validation.

| Field/problem | Permitted repair | Rationale | Notification |
| --- | --- | --- | --- |
| `lineup.starters` absent | Start with nine empty selections, then use `resolveLineup` against the existing squad, keeping valid bench/rotation/tactics/leadership/plays. | Missing selection has no coach intent to preserve; the existing rules choose replacements deterministically. | Career lineup repaired. The original save has been kept in recovery. |
| `lineup.bench` absent | Start with an empty bench and use `resolveLineup`, keeping existing starter intent. | The existing rules top up from eligible existing players. | Same concise repair warning. |
| `lineup.kicker` absent | Clear to `null`. | Match sheets already use the default kicker for an absent selection. | Same concise repair warning. |
| `lineup.captain` absent | Clear to `null`. | Match sheets already use the default captain for an absent selection. | Same concise repair warning. |
| Duplicate player selections across starters/bench | Use `resolveLineup`: retain the first selection and resolve remaining places. | One player cannot occupy two places; the existing rules provide deterministic replacements. | Same concise repair warning. |

Title cards display the repair warning before Continue; title import shows it
after installation, and `load()`/`importIntoSlot()` return/emit the same warning.
Structured details remain available on the successful migration/load/import
result. If retaining an original fails (including readback failure), a repaired
state is not returned or installed. Repaired loads leave the source in place
until an ordinary save succeeds. Recovery exports expose every retained original.

## Valid references and numeric meanings

Players, stats and their optional flags/tallies are checked in the squad,
free-agent pool and every present rival roster. IDs are unique across those
rosters. Current rivals must have a roster; the player club's league entry need
not have one. Empty/short squads remain possible (forfeit rules still own them).
Player identity, wages, contracts and rosters are never inferred from ratings.
Stats are speed, strength, stamina, handling, kicking and footyIQ. A current
player carrying `skill` or missing either new stat is refused. Stats and morale
are 1–100; fractional training stats and injury recovery are
valid, injury risk includes zero, ages include academy players and are not
restricted to the generator's starting band. Contract weeks and bans are whole,
nonnegative counts. Money and finance movements may be negative; non-finite
values are refused. No economy, RNG, tuning or match code changes.

Finance rows require their positive whole season and every ledger line, including
signed finite amounts. Every present value, including extra ledger keys, must
also be finite because totals consume all lines. Only saves before v17 may omit `overhead`; the existing
v16→v17 migration supplies zero. A missing current ledger value is refused rather
than invented. Active modifiers require their id, card id, label, trigger,
positive whole weeks left, effect array, and correctly typed optional frozen
subject fields. Each persisted `ImmediateEffect` payload is checked by kind,
including numeric amounts, wage fractions, trait catalogue membership, flag ids,
and suspension weeks/ranges/sources. Nested chance/modifier declarations are not
persisted immediate effects. Trait membership uses the explicit catalogue IDs,
so inherited object names such as `toString` cannot pass as traits.

Facility definitions/unlock references must exist in the catalogue; instance IDs
must be unique, levels 1–3, origins whole and footprints within the grid, without
overlap or duplicate unique buildings. Unknown definitions cannot be guessed or
deleted. Positions, traits/levels, tactics, rotation, plays and pack IDs use their
catalogues. Fixtures and ladder rows reference actual saved clubs; no outcomes
are fabricated. AU and UK season bounds follow the save's pack (absent = AU),
including legitimate trial rounds -1/0, without selecting a pack or loading the
lazy UK chunk. Boot still prepares content before `loadState`.

A departed-player lineup ID is **valid saved coach intent**, not proof of a
corrupt roster: departure/retirement can leave it behind, and matchday's existing
`resolveLineup` owns its resolution. Injured/banned selections and deliberate
null/empty selections also remain byte-for-byte unchanged. Event subjects may
refer to departed players because their frozen narrative/name survives departure.
This is why validation does not reject or rewrite every missing reference.

## Historical rules and persistence

Historical `MIGRATIONS` remain as records of earlier schema transitions through
v23. They are not run for v24 loads or imports; all pre-v24 careers are refused
without changing their data. Current malformed traits, money, contracts or
missing rival rosters cannot use an old migration to manufacture replacements.

Validation runs when a career is loaded, listed or imported. Classifying a slot
leaves its write permissions unchanged. Title summaries, slot capture, import
preflight, and profile-reward retry cannot rebind a running career to bytes they
inspect. The career loader grants authority to the exact source bytes when the
game deliberately opens a career. Successful writes grant authority to the
payload they stored. Import and new-career replacement may use only the destination
bytes captured for that operation. A failed or cancelled replacement grants
nothing. Preserve the exact original before exposing a repaired career or
overwriting a migrated save.

Ordinary saves compare the active slot with its approved bytes. If an occupied slot
changes or disappears, the old session cannot save over the new owner or recreate
the slot. A successful local delete blocks stale saves until a deliberate create or
replacement succeeds. A first save to an unused slot remains allowed. Authority is
scoped to the namespaced store and exact slot bytes. The #519 keys, isolation,
save locks, normal checkpoint saves and held-week protection stay intact.

## Format-24 potential compatibility (#538)

Format stays 24. A player with no `ceilings` field is a supported pre-change
format-24 player, in the squad, free-agent pool (including juniors) or a rival
roster. Validation copies that player and fills only the four shown stat keys.
It uses the saved age/current stats as the creation snapshot: ages <=21 get
18–30 points of headroom, 22–27 get 10–20, 28–30 get 4–12, and 31+ get 0–4.
Each gap is the band's minimum plus unsigned FNV-1a(`id:stat`) modulo the
inclusive band width. Each ceiling is current stat + gap, capped at 100.
Fractional saved stats are preserved. No career or match RNG is consumed.

This is a compatible default, not a lineup repair: it has no repair warning,
does not mutate the source, and leaves version, RNG seed, selections and current
stats unchanged. Ordinary saving persists the defaults. Present ceilings must
contain all four shown keys, with finite numbers in 1–100; malformed present
fields are rejected. Existing ceilings are never recalculated, including after
ageing or if legacy training/rival growth exceeds them before #539/#542 land.
