# Agent Ops

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

Read the issue, current repository instructions and relevant source before acting. This page summarises the workflow; Git owns its versioned instructions.

Source review: 2026-11-11 at <code>9985b29</code>. [AGENTS.md](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/AGENTS.md) · [CLAUDE.md](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/CLAUDE.md).

## Rules for autonomous sessions

1. <b>Take a scoped issue.</b> Work from a GitHub issue with a plain “done when” condition. Treat issues created during planning like any other issue. Read the relevant spec and current docs first.
2. <b>Make one change per PR.</b> Use Cursor cloud, Claude Code, or Codex according to available usage. Run large refactors alone. Keep game changes reflected in <code>docs/hub/features.md</code> (“Recently added”) and <code>roadmap.md</code> if relevant.
3. <b>Use a different tool for review.</b> Have a different tool check the diff against the issue’s done-when statement. The checker reports issues; it does not rewrite the implementation.
4. <b>Prove with CI evidence.</b> Required PR evidence is green <code>check</code>, every <code>webkit (<group>)</code> shard, and aggregate <code>webkit</code>. Also require QA workflow evidence, nightly or on demand, before treating the work as done. Agents’ verbal claims are not proof. Put screenshots in the PR description or CI artifact, never commit them (except the documented reference screenshot sets).
5. <b>Hand off for play-test.</b> Give Leon the live build link (<code>https://ch-leon.github.io/nrl-sim/</code>) and one concise line describing what to try. Batch play-test bugs into one fix-up PR.
6. <b>Merge gate.</b> The PM merges checker-approved green PRs without waiting for Leon. Do not force-push, rebase pushed commits, edit .github workflows, or trigger the Android workflow by hand. Then post one short update; stay quiet when there is no change.
7. <b>Respect publishing boundaries.</b> The Android workflow publishes/replaces a release only on main pushes or manual dispatch; PR runs produce artifacts only. Balance-log publishing pushes to the <code>balance-log</code> branch and requires repository push access. Preserve those workflow boundaries and do not represent a local draft/run as published evidence.

## Needs Leon

- Only Leon moves a shared Work Item to <b>Ready</b>. Preserve the database’s authorisation rules; an idea or draft is not dispatch permission.
- Repository merge: the PM merges checker-approved green PRs without waiting for Leon. The repo’s [AGENTS.md](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/AGENTS.md) still says “thumbs up” and should be updated in a later docs change if Git and former workspace are to match.
- Unresolved product, naming, price and launch-account decisions stay open until decided.
- Draft social/marketing posts for Leon to publish, following the documented marketing process.

## GitHub runbook and evidence

Link the exact issue, PR, base revision, changed behaviour and checks. Keep screenshots in PRs/artifacts, not routine code commits. Match a release’s title-screen SHA to the intended commit before using it as playtest evidence.

## Handoff template

- Objective / done when:
- Issue, Work Item and milestone:
- Base revision and PR:
- What changed:
- Checks actually run and results:
- Checks not run / reason:
- Evidence links:
- Known caveats and next action:
- What Leon should try:

## Using cheaper sub-sessions

Use a cheaper model for bounded source discovery, inventory and first drafts. Supply the exact source scope and output format. Have the primary session verify claims, revisions and proposals before saving canonical knowledge. Delegate independent tasks; keep one writer per page or file.

## Sprint plans and prompts

Use the shared Work Items and milestones instead of another backlog here. Suggested prompt: “Read the linked source at the stated revision, report what it implements and what remains uncertain, and cite each important claim. Do not treat plans as completed work.”

## Start a development session

Read the current checkout's [AGENTS.md](../../../../AGENTS.md) and [CLAUDE.md](../../../../CLAUDE.md), then docs/hub and the linked issue. The following commands are documented by the project:

```bash
npm install
npm run dev
npm test
npm run build
```

The default dev address is <code>http://localhost:5173</code>. Add <code>-- --host</code> to the dev command to reach it from a phone on the same network. Required PR checks also include <code>npx tsc --noEmit</code>, Vitest and production build; WebKit and QA evidence are separate process gates. These commands were not run for this documentation import.

## Architecture route

Development contract reconciled 2026-11-11 from [ARCHITECTURE.md at 9985b29](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/ARCHITECTURE.md), following merged [#529](https://github.com/ch-leon/nrl-sim/pull/529) and [#531](https://github.com/ch-leon/nrl-sim/pull/531):

- Use existing system/core operations for persistent gameplay changes. An operation may commit itself or return a patch for its caller to apply; preserve its assigned validation, save, notification, finance and Undo ownership. Do not duplicate effects in UI or introduce a parallel application framework.
- Keep temporary selections, drafts and open-sheet state in UI. Persistent presentation preferences have a bounded exception; match-affecting settings still belong to their gameplay owner.
- Keep network waits outside week hooks, simulation steps and render updates. Remote presentation flags must not become authority for outcomes, RNG, save contracts or entitlements.
- Preserve synchronous local saves, held-week guards, raw-save recovery and namespace isolation. Follow the [save-validation contract](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/specs/save-validation.md); async native/remote storage needs an explicit caller lifecycle.
- Keep simulation/result authority independent of rendering. Engine reconstruction changes require the explicit engine revision rule; visual-only changes do not.
- [Overlay decomposition #527](https://github.com/ch-leon/nrl-sim/issues/527) and [Preact evaluation #528](https://github.com/ch-leon/nrl-sim/issues/528) remain deferred. Preact is an option, not a mandated prerequisite for UI work or a permanent rejection.

Existing stack and system route:

- Phaser 3 draws generated grounds/match art; DOM screens and overlays provide menus and controls.
- Durable career state is defined in src/core/state.ts; storage sits behind adapters. Current checked-out save format is <b>24</b> for new careers; older formats are not migrated.
- Deterministic week/season hooks coordinate the club systems; live match holds resume later work after a match.
- Content packs provide league format, fictional clubs, names and vocabulary; AU and UK differ.
- Seeded Nines simulation feeds playback and headless evidence tools. Keep presentation experiments away from match RNG and save contracts.

[README setup](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/README.md) · [Architecture](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/docs/ARCHITECTURE.md) · [Current state](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/core/state.ts) · [Repo process](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/AGENTS.md), reviewed 2026-11-11 at <code>9985b290181bbff2080305638963a3b1dfda72a3</code>. Older architecture examples may lag current code.
