# Career state, save migration and week progression

[Project library](../../README.md) · [Game Systems](README.md)

> Project record imported on 10 December 2026. See the [current League calendar and rollover contract](../../../specs/career-competitions.md). [Phone week advance and save encoding](https://github.com/ch-leon/nrl-sim/pull/1157) followed this snapshot.

## Purpose and current behaviour

Purpose: keep all durable career data serializable and make system ordering predictable. The store publishes state changes; storage adapters handle slots and metadata. Current SAVE\_VERSION is 24. New careers only; there is no migration from 23 or earlier. Older or unreadable careers stay visible, with Export original / recovery, and are not overwritten by automatic saves. Nested career data is validated with explicit repair rules. The week pipeline runs registered hooks in fixed order, can pause at a player/rival match, then resumes ladder and later work after completion; multi-week advance checks stop rules between weeks. Dependencies include nearly every system and the typed event bus. A held week intentionally avoids saving half-applied state; live-match recovery data is stored beside the save. Rechecked at [9985b29](https://github.com/ch-leon/nrl-sim/commit/9985b290181bbff2080305638963a3b1dfda72a3) on 2026-11-11.

## Save validation and live-match recovery contract

Reconciled 2026-11-11 from the [save-validation contract](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/specs/save-validation.md) and [architecture](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/ARCHITECTURE.md) at 9985b29, following merged [#530](https://github.com/ch-leon/nrl-sim/pull/530), [#532](https://github.com/ch-leon/nrl-sim/pull/532) and [#533](https://github.com/ch-leon/nrl-sim/pull/533).

- Rejected or unsupported saves remain occupied and recoverable. Boot does not silently replace them with a default career, and ordinary saves/imports cannot overwrite them. Original bytes and associated live-match data remain available; replacing/deleting a rejected career requires an explicit user action.
- Load and import share nested validation. The boundary distinguishes valid, safely repaired, unrecoverable and unsupported-future data. Repairs retain and verify originals before installation; importing also preserves an occupied destination. Failed preservation refuses installation. Current format 24 refuses pre-v24 careers before migration; historical migration code is not an upgrade path into v24.
- Only documented selection repairs are permitted: missing starters/bench use existing lineup resolution, missing captain/kicker become null, and duplicate selections use existing cleanup. Malformed identities, rosters, finances or unknown catalogue values are refused rather than fabricated or clamped. Deliberate empty selections and legitimate departed-player references remain saved coach intent. Compatible format-24 defaults, such as absent potential ceilings, follow the separate versioned contract.
- Live-match records carry engine compatibility identity: explicit <code>MATCH_ENGINE_REVISION</code> plus a pack/rules fingerprint. Compatible identity, fixture, seed and half length are required before replaying saved inputs. Missing or incompatible identity restarts only the affected fixture with an explanation; it can discard nearly the whole watched match.
- Reload reconstructs from saved week start. Save & exit resumes the held week with existing sheets/options, so wages, training and results are not applied twice. Replacement recovery data is written only after a continuation exists. Normal/developer namespaces and active-slot isolation remain intact.
- Local saves stay synchronous and respect held-week/write locks. A promise-capable storage interface alone does not make current callers safe for asynchronous native or remote storage.

## Implementation and verification

Implemented; storage is behind an adapter seam and match holds/parked matches are supported.

Source revision: <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Checked on 2026-11-11 by source review. Runtime behaviour on the deployed build was not tested in this pass.

[Primary code source](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/core/state.ts)

## Code map

- [src/core/state.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/state.ts)
- [src/core/save.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/save.ts)
- [src/core/storage/](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/storage/)
- [src/core/time.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/time.ts)
- [src/core/advance.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/advance.ts)
- [src/core/advanceRules.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/advanceRules.ts)
- [src/systems/liveMatchRecord.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/systems/liveMatchRecord.ts)
- [src/core/events.ts](https://github.com/ch-leon/nrl-sim/blob/90f70967dfd65ede53d51f604e2c3153d233156a/src/core/events.ts)

## Related knowledge

[Game Design Bible](../workspace-pages/game-design-bible.md) · [QA & Playtesting](../workspace-pages/qa-playtesting.md)

Add tuning/content/work-item relations as actual work needs them.

## Record properties

- **Summary.** Owns serializable career state, storage slots and migrations, and coordinates deterministic week/season processing.
- **Decisions.** [Progression rework supports new careers only (save format 24, no migration)](../decision-log/progression-rework-supports-new-careers-only-save-format-24-no-migration.md)
- **Status.** Live
- **Source.** https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/core/state.ts
- **Code paths.** src/core/state.ts<br />src/core/save.ts<br />src/core/storage/<br />src/core/time.ts<br />src/core/advance.ts<br />src/core/advanceRules.ts<br />src/systems/liveMatchRecord.ts<br />src/core/events.ts
- **Area.** Platform
- **System.** Career state, save migration and week progression
- **Last verified.** 2026-11-11
