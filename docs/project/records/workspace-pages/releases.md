# Releases

[Project library](../../README.md) · [Workspace pages](README.md)

> Project record imported on 10 December 2026. See the project hub for current scope and the relevant spec for current rules.

## Release process

> <b>Where it stands (</b><b>2026-12-09</b><b>):</b> the dev site is live and updates with every merge. Nothing has been released to prod yet, so the prod site is still empty. The first release, v1.0.0, goes out when Leon says a build is locked in. Full steps, checks and rollback: [docs/deployment.md](https://github.com/ch-leon/nrl-sim/blob/main/docs/deployment.md) in the repo.

### The two sites

|  | Dev | Prod |
| --- | --- | --- |
| Address | [nrl-sim-dev.pages.dev](https://nrl-sim-dev.pages.dev) | [nrl-sim.pages.dev](https://nrl-sim.pages.dev) |
| Updates when | every merged PR, automatically | only when a release version (like v1.0.0) is tagged |
| Developer settings | five quick taps on the title logo | switched off completely |
| Who it's for | day-to-day play-testing | real players |

Both are hosted on Cloudflare Pages and published by GitHub Actions. Each site keeps its own saves, so a tester's dev career never touches a player's prod career. To move a career, use Settings > Export save on one site and Import save on the other.

### Cutting a release

1. Play the dev site and decide it's the build to ship. Whatever is on main at that moment is what goes out.
2. Tag main with the version number and push the tag (v1.0.0 for launch; v1.0.1 for a fix; v1.1.0 for new features). Only plain numbers count: a tag like v1.1.0-rc.1 is refused and never reaches prod.
3. GitHub Actions builds that exact version with Developer settings switched off, publishes it to the prod site, and writes a GitHub Release listing the PRs since the last one.
4. Check it worked: the "Deploy prod" run is green, the GitHub Release exists, the prod site loads the new build, and five logo taps do nothing.

Agents never tag a release on their own; it only happens when Leon says a build is the release.

### Rolling back

- Re-run the prod deploy with the older version (Actions > Deploy prod > Run workflow > pick the good tag), or roll back instantly in the Cloudflare dashboard (nrl-sim > Deployments > Rollback).
- Then fix on main, check it on dev, and release a new version. A version that has shipped is never moved or reused.
- Players with the installed app get the change through the update bar, which waits for them to tap Reload, so nobody is swapped mid-match.

### Still published from main (unchanged)

- The original play-test site, [ch-leon.github.io/nrl-sim](https://ch-leon.github.io/nrl-sim/).
- The Android test app, "NRL Sim (Test)", which testers sideload.

### Not done yet

- <b>Store apps for launch:</b> need the final app name and id, an Android release signing key, a paid Apple Developer account, and a Google Play developer account on a non-personal Google account, ideally under Leon's ABN.
- <b>Release notes (coming):</b> one changelog, written in plain words for fans, will feed the in-game "What's new" card, the App Store and Google Play notes, and possibly the GitHub Release (that part changes the workflow files, so it needs Leon's OK). Once it exists, the release steps gain one more: add this version's changelog entry on main before tagging. Leon approved it on 9 Dec 2026 ([issue](https://github.com/ch-leon/nrl-sim/issues/1185)).
- <b>Tooling update:</b> GitHub warned that three of the building blocks the deploys use run on a Node version it is retiring. Updating them changes the workflow files, so it waits for Leon's OK.
- <b>Secrets:</b> the deploys use two repo secrets, CLOUDFLARE\_API\_TOKEN (a token that can only publish Pages sites) and CLOUDFLARE\_ACCOUNT\_ID. Both are set.

---

Use when a build is deliberately recorded for testing or release; a full backfill of every deployment is deferred.

Record version/build label, exact commit, platform, source/deployment evidence, save version, notes, rollback instructions and linked playtests. Verify the title-screen SHA before claiming a build is live. A main commit alone is not proof of deployment.

No release or playtest was fabricated during the documentation import. See [QA & Playtesting](qa-playtesting.md) for the checks to execute.

[Releases](../releases/README.md)

## Reviewed source baseline

| Field | Evidence |
| --- | --- |
| Reviewed commit | [dd288b9 — Add UI and motion skills for agents](https://github.com/ch-leon/nrl-sim/commit/dd288b9f) (synced 2026-11-12). Previously [9985b29](https://github.com/ch-leon/nrl-sim/commit/9985b290181bbff2080305638963a3b1dfda72a3). |
| Save format | 27, from [state.ts](https://github.com/ch-leon/nrl-sim/blob/dd288b9f/src/core/state.ts). 25 added competition data, 26 the competition calendar, 27 regional divisions; supported format-24 careers upgrade automatically, keeping the original. <s>24, new careers only</s> <i>(superseded 12 Nov)</i>. |
| Source package version | 0.0.0; no public release version is inferred from it. |
| Web delivery | <i>Update 9 Dec 2026:</i> see Release process above (dev and prod on Cloudflare Pages). The Pages workflow still builds on main pushes or manual dispatch for [the original play-test site](https://ch-leon.github.io/nrl-sim/). |
| Deployment verification | 2026-11-12: the Pages deploy for dd288b9 succeeded and the live bundle contains dd288b9. Title-screen SHA not read on a device. <s>Not performed.</s> <i>(superseded 12 Nov)</i> |
| Reviewed | 2026-11-11 |

### Record the next tested build

Copy the title-screen UTC build label and SHA; link its workflow/artifact; record platform and save version; then link the actual playtest and result. Call a build tested only after that evidence exists. Do not treat the 0.0.0 package field as a release announcement.

### Recovery notes

Export the career before installing a build under test. Prefer a clean test slot for risky checks. Older app code cannot load a format-24 career, and format-23 careers cannot be opened in the current game (start a new career; originals stay in recovery). <i>Update 12 Nov:</i> the current game is format 27; supported format-24 careers upgrade on load and keep their original, and older app code cannot load format 25–27 careers. Rolling back code is not proof that a newer career can be downgraded. Record the compatible build and backup used. Deployment of this SHA to the live site was not verified in this pass.

Sources: [Pages workflow](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/.github/workflows/pages.yml) · [save implementation](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/src/core/save.ts) · [package metadata](https://github.com/ch-leon/nrl-sim/blob/9985b290181bbff2080305638963a3b1dfda72a3/package.json).
