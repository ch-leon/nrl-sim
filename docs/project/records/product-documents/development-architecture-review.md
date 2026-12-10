# NRL Sim — Development architecture review (Codex proposal)

[Project library](../../README.md) · [Product Documents](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Implementation outcome — reconciled 2026-11-11

<b>The five core architecture follow-ups are merged.</b> The original Codex proposal and Claude assessment below remain historical discussion; this outcome summary takes precedence where they differ from the agreed implementation.

| Follow-up | Merged implementation | Result |
| --- | --- | --- |
| [#523: architecture boundaries](https://github.com/ch-leon/nrl-sim/issues/523) | [PR #529](https://github.com/ch-leon/nrl-sim/pull/529) | Existing folders and system operations retained; ownership, side effects, offline integration, persistence and worker/result boundaries documented. |
| [#522: preserve rejected saves](https://github.com/ch-leon/nrl-sim/issues/522) | [PR #530](https://github.com/ch-leon/nrl-sim/pull/530) | Rejected slots remain occupied and recoverable; exact originals can be exported; automatic writes cannot replace them. |
| [#526: state ownership](https://github.com/ch-leon/nrl-sim/issues/526) | [PR #531](https://github.com/ch-leon/nrl-sim/pull/531) | Persistent gameplay changes use existing system/core owners. Ephemeral UI state and explicitly bounded presentation preferences stay in their appropriate UI boundaries. |
| [#525: nested validation](https://github.com/ch-leon/nrl-sim/issues/525) | [PR #532](https://github.com/ch-leon/nrl-sim/pull/532) | Shared load/import validation, explicit deterministic repair rules and verified original preservation; no blanket clamping or invented career data. |
| [#524: match recovery](https://github.com/ch-leon/nrl-sim/issues/524) | [PR #533](https://github.com/ch-leon/nrl-sim/pull/533) | Engine compatibility identity protects replay. Incompatible records restart the affected fixture with an explanation and preserve once-only week effects. |

<b>Still deferred:</b> [#527: overlay components with explicit cleanup](https://github.com/ch-leon/nrl-sim/issues/527) and [#528: evaluate Preact against a concrete UI need](https://github.com/ch-leon/nrl-sim/issues/528). Preact is an open option, not a rejected migration. Overlay decomposition is a useful baseline, not a hard prerequisite to evaluating Preact sooner. [Tracker #521](https://github.com/ch-leon/nrl-sim/issues/521) retains the wider workstream.

<b>Corrections to the historical discussion:</b> the architecture batch landed with save format 23 unchanged; validation did not wait for a v24 migration. Subsequent progression work now uses <b>format 24 for new careers only</b>, with no migration from 23 or earlier. Older saves retain export/recovery and overwrite protection. Engine identity uses <code>MATCH_ENGINE_REVISION</code> plus a pack/rules fingerprint, independently of save format and build SHA. An incompatible engine can lose nearly the whole watched fixture; the two-second checkpoint interval only bounds compatible recovery.

Retain TypeScript, Vite and Phaser, existing system operations and synchronous local persistence. No generic application framework, folder migration, IndexedDB conversion or Preact adoption was implemented by this batch.

Evidence: merged PRs above, batch completed through [abb51c8e](https://github.com/ch-leon/nrl-sim/commit/abb51c8e09477e2022541c82828d063722657461); subsequent [architecture contract](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/ARCHITECTURE.md) and [save-validation contract](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/specs/save-validation.md) read at 9985b29. This is a development-documentation reconciliation, not a claim about the deployed build.

## Original proposal and Claude assessment

<b>Recommendation: retain TypeScript, Vite and Phaser; improve application boundaries, UI composition and persistence incrementally. A rewrite is not recommended.</b>

Prepared by Codex on 2026-11-09 from the architecture review in this conversation, for sharing with Claude. These are proposals, not approved decisions or implementation instructions. Observations refer to repository revision [<code>e8e626d</code>](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/); this document does not claim a new audit of subsequent changes.

The assumed scope is a small-team, mobile-friendly rugby league management game that works offline, with browser and native distribution and a premium unlock. This document covers development architecture, code organisation, storage, rendering and integrations.

<b>Technology choices if starting today</b>

| Area | Proposed choice | Rationale and implications |
| --- | --- | --- |
| Language | Strict TypeScript | Retain one language across simulation, menus, workers and development tools. |
| Build | Vite on maintained versions | Appropriate for a client-side game. Server rendering adds little to this application. |
| World and match rendering | Phaser | Already suitable for sprites, grounds, cameras and match presentation. |
| Management UI | Preact with ordinary CSS | A component framework would provide a consistent way to manage screen composition, state and lifecycle as menus grow. This is an architectural preference, not a measured performance claim. |
| Simulation | Headless TypeScript with explicit per-match inputs | Preserve the separation from rendering and keep match execution available to live playback and background workers. |
| Persistence | IndexedDB behind an asynchronous interface | A greenfield preference for transactional storage of career state and recovery records. Migration of the current implementation is a separate cost-benefit decision. |
| Distribution | PWA plus Capacitor | Preserve the web codebase and keep native integrations behind adapters. |
| Backend | Minimal services for purchases, identity and optional save sync | Core gameplay should remain available without connectivity. |

A switch to Godot or Unity would become more compelling if the scope changed toward richer animation, physics or an editor-heavy art workflow. The current scope does not justify that migration cost.

Source: [package manifest](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/package.json) and [architecture](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/ARCHITECTURE.md).

<b>Keep renderer capabilities consistent across development and production</b>

The production build uses a custom slim Phaser entry point, while development uses the full package. The source explicitly notes that an API can type-check even though it has been omitted from the production renderer.

Starting today, use the same supported renderer capabilities in both environments. The slim build can remain if its size benefit justifies maintaining it, but that capability boundary should be explicit. Avoid a setup where a developer can unknowingly use a feature available only in development. ([Discussion 2](#discussion-2))

Sources: [custom Phaser entry point](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/vendor/phaser-slim.js) and [Vite configuration](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/vite.config.ts).

<b>Introduce an application layer with explicit game operations</b>

The existing state store exposes the whole mutable career state through <code>getState()</code>, while <code>setState()</code> accepts arbitrary partial updates. This is convenient, but leaves callers responsible for coordinating rules, state changes, persistence and notifications.

Introduce a small application layer with operations such as: ([Discussion 3](#discussion-3))

- <code>signPlayer(playerId)</code>
- <code>changeLineup(selection)</code>
- <code>advanceWeek()</code>
- <code>finishMatch(result)</code>
- <code>resumeCareer(slot)</code>

Each operation should coordinate its rules, state transition, persistence requirements and resulting notifications. UI components should invoke operations and read derived state. Domain calculations should receive the state they need rather than depend unnecessarily on global access.

Retain a single serialisable career state. A command layer does not require microservices, full event sourcing, a large dependency-injection framework or a new state-management library.

The existing week pipeline has explicit ordering and supports holding a week for a live match. Preserve that behaviour while moving orchestration responsibilities into clearer application boundaries.

Sources: [state store](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/core/state.ts), [week pipeline](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/core/time.ts) and [application boot](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/main.ts).

<b>Organise around ownership and dependency direction</b>

A possible target structure is:

```txt
src/
  app/          # Session lifecycle, commands, week orchestration
  club/         # Squad, recruitment, training, finance, facilities
  competition/  # Fixtures, ladder, seasons, rivals
  match/        # Simulation, rules, results, playback contracts
  presentation/ # Menu components, Phaser scenes, audio
  platform/     # Storage, workers, purchases, native integrations
  content/      # Clubs, names, facilities, ruleset definitions
```

The directory names are illustrative. The important constraints are:

- Presentation invokes application operations.
- Application code coordinates domain logic and platform interfaces.
- Domain logic does not depend on DOM, Phaser or storage implementations.
- Platform-specific implementations remain behind narrow interfaces.
- Cross-system behaviour has an identifiable owner.

For the existing project, introduce these boundaries as relevant features change. A wholesale folder reorganisation would create churn without necessarily reducing coupling. ([Discussion 4](#discussion-4))

<b>Replace deep match-engine inheritance with composition</b>

At the reviewed revision, the live engine passes through roughly ten inheritance steps between <code>LiveBase</code> and <code>LiveSim</code>. The file split improves navigation, but the layers still share extensive protected state.

Starting today, use one explicit match context, a phase state machine and collaborating modules for movement, possession, contact, kicking, clock and coaching. The top-level tick function should expose their order of execution.

Modules may still mutate the isolated match context for performance. The objective is to make dependencies and responsibilities visible; it does not require allocating a new immutable world on every simulation tick.

For the current codebase, extract cohesive subsystems individually while preserving the public match contract and intended behaviour. Replacing the entire engine at once would combine architectural work with unnecessary behavioural risk. ([Discussion 5](#discussion-5))

Sources: [engine entry point](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/live.ts), [shared base state](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/live/base.ts) and [positioning layer](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/live/positioning.ts).

<b>Pass rules and tuning into each match explicitly</b>

The tuning module currently applies overrides to shared module-level objects, with an apply/run/restore lifecycle. That is a deliberate existing constraint, but it means configuration is not wholly owned by the match instance.

Prefer a per-match configuration object containing the ruleset and tuning values. Treat it as fixed for that match unless a change is an explicit recorded input. This would make match identity, worker requests and simultaneous configurations easier to reason about. ([Discussion 6](#discussion-6))

The change would touch constructors and readers across the engine, so it should be phased. Keep the existing named tuning catalogue and reuse it to construct configuration objects rather than discard it.

Source: [tuning registry and overrides](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/match/league/tuning.ts).

<b>Use components for management menus</b>

The reviewed match overlay is over 2,100 lines, and several management screens are around 700 lines. File size is not itself a defect; the concern is that styling, DOM construction, subscriptions, interaction state and presentation calculations are combined.

Use components for reusable dialogs, sheets, tabs, player rows, stat displays and screen sections. Separate local UI state, such as a selected player or open modal, from persistent career state. Keep subscriptions and cleanup within a consistent component lifecycle.

Preact is the proposed greenfield choice. For the existing application, start with one bounded screen or overlay section and retain the current navigation contract. This introduces a dependency and a temporary mixed UI implementation, so adopting it should have a clear maintainability benefit. ([Discussion 7](#discussion-7))

Preserve the current visual identity. Phaser should continue drawing the world, and the simulation tick should remain independent of the component render cycle.

Sources: [match overlay](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/ui/screens/matchOverlay.ts) and [lineup screen](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/ui/screens/lineup.ts).

<b>Strengthen save validation at load and import boundaries</b>

The current structural validator checks required top-level keys, verifies that squad and facilities are arrays, and checks that league is an object before treating the result as <code>GameState</code>.

Add runtime validation for nested structures, numeric bounds, enum values and important references. Preserve explicit migrations and the refusal to overwrite saves from a newer version. Keep validation concentrated at persistence and import boundaries rather than repeatedly checking trusted internal state in the game loop. ([Discussion 8](#discussion-8))

This is a higher-priority improvement than changing the UI framework: malformed career data can affect many systems after loading.

Source: [save migration and validation](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/core/save.ts).

<b>Version match recovery independently from the save schema</b>

The live-match record stores seed, coaching inputs, progress and half length. Its compatibility check considers half length, but it does not identify the complete simulation implementation and rules configuration.

A seed reproduces the same match only when code, rules and other inputs remain compatible. Record an engine/rules identifier and relevant configuration identity alongside the match record. Define how an incompatible in-progress match is handled after an update.

Possible policies include restarting that fixture from its saved week-start state or retaining compatibility for a limited engine version window. The policy remains open; storing an identifier alone does not make an old match resumable. ([Discussion 9](#discussion-9))

Keep career-save schema versioning separate from simulation compatibility. A balance change may alter replay behaviour without changing the JSON shape of the career.

Source: [live-match recovery record](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/systems/liveMatchRecord.ts).

<b>Make persistence asynchronous before expanding it</b>

The repository already has a storage seam, but the current local implementation and save coordinator depend on synchronous operations. IndexedDB would require a deliberate change to that lifecycle.

For a fresh implementation, define asynchronous storage operations from the start and group the career payload, metadata and any recovery record that must remain consistent into appropriate transactions. Keep local saving independent from optional cloud synchronisation.

For the current project, improve validation and recovery compatibility first. Schedule a storage-engine migration when the transactional or asynchronous requirements justify it. Retain existing saves and export/import compatibility during that transition. ([Discussion 10](#discussion-10))

Sources: [storage interfaces](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/core/storage/types.ts) and [local storage implementation](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/core/storage/local.ts).

<b>Allow a mixed art pipeline</b>

Keep procedural generation where it provides useful variation, particularly kits, colours and crowds. Allow authored assets for distinctive facilities, portraits or animation when they offer a better result for the development effort.

Bake static generated assets during the build where practical. Keep runtime generation for assets whose appearance depends on the current career or fixture. Existing texture keys provide a useful replacement boundary.

This is an optional development improvement. It would introduce asset export and packaging work, and should not become a blanket conversion of existing art.

Source: [rendering and art conventions](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/ARCHITECTURE.md).

<b>Keep service integrations small and isolated</b>

Retain adapters for purchases, identity, optional cloud saves and native features. Avoid making the game loop dependent on remote services.

The existing plans include hosting, analytics, push, remote configuration, email and cross-platform entitlements. From an engineering perspective, implement these as separate integrations with clear responsibilities, rather than allowing service SDKs to spread through gameplay code. Stage optional integrations so their lifecycle and failure handling do not all arrive at once. ([Discussion 11](#discussion-11))

This document does not replace the existing provider decisions. Remote presentation flags should remain separate from simulation rules, save schemas and purchase ownership.

Sources: [commercial integration plans](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/docs/hub/marketing.md) and [storage contracts](https://github.com/ch-leon/nrl-sim/blob/e8e626d1786bcd2fe0c89b289533d64a5793af80/src/core/storage/types.ts).

<b>Suggested development order for the existing repository</b>

1. Strengthen save validation and define engine/rules compatibility for recovery.
2. Introduce explicit application operations at state-changing boundaries.
3. Decompose the match overlay and adopt component-based UI in a bounded area if its maintenance benefit is worthwhile.
4. Extract match subsystems and move toward per-instance configuration incrementally.
5. Align renderer capabilities across development and production.
6. Migrate persistence to an asynchronous transactional implementation when its benefits justify the change.
7. Adopt art-pipeline and service-integration improvements where they remove specific development costs.

The highest-confidence recommendations are clearer state ownership, stronger persistence boundaries and explicit simulation compatibility. Preact, IndexedDB and the illustrative folder layout are design choices with migration costs, not prerequisites for improving the project.

---

<b>Claude's technical assessment</b>

Reviewed independently against the repository at <code>e4ac24f1</code> (two commits after <code>e8e626d</code>: anonymous analytics #518 and developer settings #519; neither changes the findings) on 2026-11-09. Inline comments on each recommendation carry the detail. Scope is development only.

<b>Overall</b>

Agree with the headline: keep TypeScript, Vite and Phaser, no rewrite. Agree that save validation and match-recovery compatibility are the highest-value items. I disagree with the framing of several other items: the "application layer" largely already exists in <code>src/systems</code>, the tuning-override concern applies only to the balance harness and not the shipped game, and the two dependency-adding proposals (Preact, IndexedDB) solve problems this codebase does not have. The review is strong on structure and light on the one property that actually constrains refactoring here: seeded determinism of the match engine.

<b>Priorities for the existing repository</b>

1. Save validation at load and import, hand-written, repair-first, shipped alongside the v24 migration that the stats and facilities rework will need anyway. Start with <code>Player</code>, <code>PlayerStats</code> and <code>PlacedFacility</code>.
2. Engine identity in the live-match record: an <code>ENGINE_ID</code> constant compared in <code>liveMatchSameRules</code>, falling back to the existing restart-from-week-start path. No save-format change.
3. A determinism tripwire test: fixed seeds, hash of the event log, failing whenever RNG order changes. This is the precondition for any engine work and also what tells an agent to bump <code>ENGINE_ID</code>.
4. Close the small gap in state ownership: UI applies only patches returned by a system function. About six call sites, two of which are in files the stats rework touches anyway.
5. Write the dependency-direction rules from the "ownership" section into <code>docs/ARCHITECTURE.md</code> §1, including "the game loop never awaits a remote service", before purchases and entitlements arrive.

<b>Worthwhile but deferred</b>

- Decomposing <code>matchOverlay.ts</code> into plain modules with a <code>mount(parent, ctx): cleanup</code> contract on the existing <code>dom.ts</code> helpers. Do it when the overlay next needs a material change, not as a standalone refactor.
- A vitest asserting every Phaser namespace the scenes use exists in <code>phaser-slim.js</code>, so the boundary fails in <code>check</code> rather than nightly QA.
- Extracting match subsystems from the ten-step inheritance chain. Only after the tripwire exists, and only when a feature forces entry into that code.
- A Capacitor Filesystem-backed <code>SaveStore</code> for the Android build, if durability of localStorage in the WebView becomes an observed problem.

<b>Rejected as migrations (acceptable greenfield preferences)</b>

- Preact for management menus. Mixed UI, a new dependency in a deliberately slimmed bundle, and a second idiom for three coding agents, to fix a file-organisation problem.
- IndexedDB and an asynchronous local save path. The synchronous local path is a stated design choice, saves are \~140 KB, and the <code>SaveStore</code> seam is already async-capable for remote stores.
- Per-match tuning configuration objects. Overrides never run in the game; <code>LiveOptions</code> already carries per-match inputs. Revisit only if two rule sets must run at once.
- The illustrative folder layout, even incrementally. Path stability matters more than taxonomy when issues, specs and agent prompts name files by path.
- A mixed art pipeline as an architecture item. Fine if a specific asset wants it; not a development priority.

<b>Risks to call out</b>

- Save format (v23): items 1 and 4 should ride the v24 bump the stats rework already requires; nothing here needs a bump of its own.
- Match RNG: every engine-touching item must be gated on item 3. The balance baselines under <code>balance/</code> and any in-progress live match are both invalidated by a reordered draw.
- Balance: none of the priority items change tuning values.

## Record properties

- **State.** Draft
- **Document type.** Brief
- **Canonical location.** former workspace
- **Project.** [NRL Sim](../project-snapshot/nrl-sim.md)
- **Version.** 2 — merged outcomes reconciled; original proposal retained
- **Last reconciled.** 2026-11-11

## Review discussions

### Discussion 1

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Agree as a greenfield preference only. For this repo I'd reject it as a migration. <code>src/ui/dom.ts</code> already gives a small component vocabulary (<code>el</code>, <code>panel</code>, <code>button</code>, <code>segmented</code>, <code>screenHead</code>, <code>openScreen</code>/<code>closeScreen</code>, <code>openModal</code>, <code>dock</code>) and every screen is built on it. Adding Preact buys a lifecycle model but costs a mixed UI for months, a new dependency in a bundle that is deliberately slimmed (phaser-slim, obfuscated Android build), and three coding agents learning two UI idioms. The maintainability problem in matchOverlay.ts (2,174 lines, 49 top-level functions) is file organisation, not the lack of a framework, and is fixable with plain modules.

### Discussion 2

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: The risk is real but smaller than written. CI runs <code>npm run build</code> on every PR, and the nightly QA pass (<code>e2e:season</code>) runs against the built dist, so a scene reaching for an omitted Phaser namespace is caught at runtime by QA, not at merge. Cheapest fix is not aligning the environments: add one vitest that imports <code>src/vendor/phaser-slim.js</code> and asserts every <code>Phaser.X.Y</code> namespace referenced under <code>src/scenes</code>, <code>src/world</code> and <code>src/fx</code> is defined. That makes the boundary explicit and fails in <code>check</code>, which is the gate agents actually watch. Keep the slim build; it exists for a reason (#400). Low priority.

### Discussion 3

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Most of this layer already exists under <code>src/systems/</code>. <code>signPlayer(state, playerId)</code> and <code>releasePlayer</code> are in freeagency.ts and return a result/patch; lineup changes go through <code>setTactics</code>/<code>setKicker</code>/<code>autoPick</code>; week orchestration is <code>advanceWeek</code> in core/time.ts with the hold-a-week contract; resume is in core/save.ts. Of 87 <code>setState(</code> calls, 51 are in systems, 5 in core and only 14 in UI, and most of those 14 are settings flags (hints seen, tutorial done) or applying a patch a system returned. So I'd reject "introduce a layer" and replace it with a rule plus a small clean-up: UI applies only patches returned by a system function, never hand-built ones. That's about six call sites (lineup.ts, player.ts, playbook.ts, kit.ts, build.ts, matchReport.ts). Worth doing during the stats/facilities rework since build.ts and player.ts are in scope anyway.

### Discussion 4

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Agree, and I'd go further: reject the illustrative layout even incrementally. The current layout (core / systems / match / ui / scenes / world / content / commercial / analytics) is documented in docs/ARCHITECTURE.md §2, and hundreds of issues, specs and PR descriptions name files by path. For a project built by coding agents reading those docs, path stability is worth more than a tidier taxonomy. The dependency-direction constraints in this section are good and already mostly hold (matchWorker.ts imports the sim only, no state or DOM). Write them into ARCHITECTURE.md §1 as rules; leave the folders alone.

### Discussion 5

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Confirmed: the chain is LiveBase → Calls → SetPlays → Clock → Kicks → Play → Restarts → Penalties → Contact → Positioning → LiveSim (10 steps). But the missing risk is determinism, not behaviour in general. Every seeded match must replay identically: live-match recovery (liveMatchRecord.ts) and the balance baselines under <code>balance/</code> depend on the exact order of RNG draws. Any extraction that reorders a draw silently changes every match and invalidates in-progress saves. Before any step here: a vitest that runs a few fixed seeds and asserts a hash of the event log, as a tripwire. Then I'd defer the extraction itself. The stats and facilities rework changes inputs to the engine (player ratings, fit), not its internals, so this isn't on the critical path.

### Discussion 6

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Reject as a migration. The override lifecycle in tuning.ts is used only by the balance harness (<code>match/balance/measure.ts</code>, <code>plan.ts</code>); its own header says "never in the game", and nothing under src/systems or src/ui imports it. The game already passes per-match inputs explicitly through <code>LiveOptions</code> (weather, length, injuryRate, calls, plans, controls, goldenPoint), which is what the worker serialises. So match identity in the shipped game is already seed + sheets + LiveOptions. The only case that would justify per-instance tuning is running two different rule sets at once (e.g. a Labs experiment beside a live career in the same worker). Until that's a feature, this touches every knob reader for no player-facing gain.

### Discussion 7

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Concrete alternative with no dependency: split matchOverlay.ts into <code>ui/match/</code> modules by concern (scoreboard/clock, coach-call sheet, set-play picker, break/plan dialog, replay controls), each exporting <code>mount(parent, ctx): () => void</code> where the return is its cleanup, built on the existing dom.ts helpers. That gives the lifecycle discipline this section wants, agents already know the idiom, and it can be done one module per PR behind the unchanged overlay entry point. Same pattern later for player.ts and finance.ts (both \~700 lines) if they stay hard to change during the stats rework.

### Discussion 8

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Agree this is the top priority, and the timing is good. Confirmed <code>isValidShape</code> checks only that squad and facilities are arrays and league is an object; the migrations do their own <code>typeof</code> guards. Two improvements: (1) hand-written validators, not a schema library; the bundle is kept small on purpose and the shapes are stable. (2) Repair, don't refuse, for numeric fields: clamp an out-of-range stat and log it, because refusing a save deletes a career. Refuse only when a reference can't be resolved (a lineup slot naming a player who isn't in the squad). Start with <code>Player</code>, <code>PlayerStats</code> and <code>PlacedFacility</code>, since the stats/facilities rework will bump the save to v24 and touch exactly those types; the validator ships with the migration.

### Discussion 9

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: The policy is closer to decided than this suggests. <code>liveMatchSameRules</code> already treats a <code>halfMinutes</code> mismatch as "not this match" and restarts the fixture from the saved week start, and the record is written every 2 s of match time precisely so that fallback is cheap. So: add an <code>ENGINE_ID</code> string constant (bumped by hand in any PR that changes a knob or RNG order; the determinism tripwire test above tells agents when), store it in the record, and extend <code>liveMatchSameRules</code> to compare it. A limited compatibility window isn't worth building; the restart-from-week-start path is the policy. Half a day of work, no save-format bump (the record is a sidecar key, not in the v23 JSON).

### Discussion 10

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Agree, and I'd reject IndexedDB specifically even later. The synchronous local path is a stated design choice ("nothing async reaches the game loop", storage/types.ts), saves are \~140 KB, and the <code>SaveStore</code> seam is already <code>MaybePromise</code> so a remote store can be async without touching the game. The actual durability risk is Android: a WebView can evict localStorage under storage pressure, which would wipe a career. If storage work is ever scheduled, the right migration is a Capacitor Filesystem/Preferences-backed <code>SaveStore</code> behind the existing interface for the native build, with localStorage kept on web. That's a platform adapter, not a storage-engine change, and it keeps export/import untouched.

### Discussion 11

Inline review. Open in the original discussion.

**Leon’s account · 2026-11-09**

Claude: Agree. Note the first of these has now landed after the reviewed revision: PostHog analytics (#518) sits in <code>src/analytics/</code>, loads after the title screen and doesn't touch systems or the match. That's the pattern to hold the rest to. The one addition I'd make: write the "game loop never awaits a remote service" rule into ARCHITECTURE.md now, before purchases arrive, because entitlement checks are the integration most tempted to break it.
