# Deployment: dev and prod

**Where it stands (9 Dec 2026):** dev is live. No release tag has been pushed yet, so prod
(https://nrl-sim.pages.dev) is still empty. The first release, `v1.0.0`, is cut when Leon
says a build is locked in; until then nobody tags.

The web game has two Cloudflare Pages sites, both fed from GitHub Actions by Direct Upload
(Cloudflare never reads the repo itself):

| | Dev | Prod |
|---|---|---|
| Address | https://nrl-sim-dev.pages.dev | https://nrl-sim.pages.dev |
| Cloudflare Pages project | `nrl-sim-dev` | `nrl-sim` |
| Updates when | every push to `main` (every merged PR) | a release tag `vX.Y.Z` is pushed, or Leon runs it by hand |
| Workflow | `.github/workflows/deploy-dev.yml` | `.github/workflows/deploy-prod.yml` |
| Developer settings | available: five quick taps on the title logo | **off**: switched off in the build, no way in |
| Who it's for | day-to-day play-testing | real players |

Both are built with base `/` (each site is served from the root of its own address).

The older deploys are unchanged for now, and a `vX.Y.Z` tag touches neither of them:

- `pages.yml` publishes `main` to https://ch-leon.github.io/nrl-sim/ (base `/nrl-sim/`),
  the original play-test address, on every push to `main` or a manual run.
- `android-apk.yml` builds the sideloadable Android test APK, "NRL Sim (Test)"
  (`au.supercooked.nrlsim.test`), debug-signed, and attaches it to the
  `android-test-latest` pre-release on every push to `main` or a manual run
  (docs/android-test-build.md).

## What a prod build switches off

`deploy-prod.yml` builds with `VITE_DEV_SETTINGS=0` and `VITE_RELEASE=1`
(src/labs/flags.ts). The code is still in the bundle, but nothing can reach it. In that build:

- Developer settings never appear: the logo taps do nothing, `?labs=1` is ignored, and a
  stored Developer settings value or playtest career on that browser is ignored.
- Experiments, overrides, the field length choice and spoken commentary all stay at their
  defaults.
- The developer pages `#lab` (match sim lab) and `#artlab` open the normal game instead,
  and `?e2e` installs none of the test hooks.

## Cutting a release

1. Make sure `main` is green and the dev site plays the way you want: the commit at the
   top of `main` is what the tag will ship.
   Add this version's [changelog entry](#release-notes) on `main` before tagging. Match
   the tag to the web, Android and iOS marketing versions and review the exported store text.
2. Tag it and push the tag:

   ```bash
   git checkout main && git pull
   git tag v1.0.0
   git push origin v1.0.0
   ```

   Or on GitHub: Releases > Draft a new release > choose a new tag `v1.0.0` on `main` >
   Publish. Publishing creates the tag, which starts the same workflow (the workflow then
   leaves that Release as it is).
3. Watch Actions > **Deploy prod (Cloudflare Pages)**. It builds that exact commit,
   deploys it to https://nrl-sim.pages.dev and creates the GitHub Release for the tag with
   auto-generated notes (the PRs merged since the last tag).

Version numbers: `v1.0.0` for the first launch; bump the last number for fixes (`v1.0.1`),
the middle one for new features (`v1.1.0`). Tags must be plain `vX.Y.Z`: a suffixed tag
such as `v1.1.0-rc.1` is refused and never reaches prod (try release candidates on dev).

Tagging the web release does not build or publish the store apps; those are their own
process (docs/android-test-build.md, docs/ios-test-build.md).

## Release notes

Write release notes once in [`src/content/changelog.json`](../src/content/changelog.json).
Entries are newest first. Each has a plain `version` (no `v` prefix), a release `date`
(`YYYY-MM-DD`), and `bullets` with three or four short lines written for players. Optional
`details` provide more context for the in-game history. The seeded `1.0.0` date is
provisional; confirm it and the feature wording before tagging the first release.

Keep `package.json`, the root package versions in `package-lock.json`, Android's
`versionName` and iOS's `MARKETING_VERSION` aligned with the newest entry. Build numbers
are tracked separately. The release tests check these versions and the entry format.

```bash
npm run --silent release-notes -- 1.0.0 --store play
npm run --silent release-notes -- 1.0.0 --store app-store
```

Each command prints paste-ready plain text and fails for an unknown version or text over
the relevant character limit (500 for Google Play, 4,000 for the App Store). Omit
`--store` to preview both. The optional in-game details do not go in the store text.

The What's New card (#1186) will use the same source. GitHub release notes are still
generated from merged PRs; this change does not touch the release workflow.

## Checking a deploy worked

Dev, after a merge to `main`:

- Actions > **Deploy dev (Cloudflare Pages)** has a green run for that commit
  (`gh run list --repo ch-leon/nrl-sim --workflow deploy-dev.yml --limit 3`). A newer push
  cancels an older dev deploy still running, so a cancelled run is normal.
- https://nrl-sim-dev.pages.dev loads, and five quick taps on the title logo show
  "Developer settings unlocked" (on a device that has already unlocked them, the taps do
  nothing and the Developer settings entry is already in Settings).

Prod, after pushing a tag:

- Actions > **Deploy prod (Cloudflare Pages)** has a green run for the tag
  (`gh run list --repo ch-leon/nrl-sim --workflow deploy-prod.yml --limit 3`). A red
  **Check the tag** step means the tag wasn't plain `vX.Y.Z` and nothing was deployed.
- The GitHub Release for the tag exists (`gh release view v1.0.0 --repo ch-leon/nrl-sim`).
- In Cloudflare (Workers & Pages > `nrl-sim` > Deployments) the newest deployment carries
  the tag as its message and the tag's commit.
- https://nrl-sim.pages.dev loads the new build (an installed copy shows the update bar
  first), and five taps on the title logo do nothing: Developer settings are off.
- Update the **Where it stands** line at the top of this page with the new version.

## Rolling back

Prod always shows the last tag that was deployed. To go back:

- **Redeploy an older tag:** Actions > Deploy prod (Cloudflare Pages) > Run workflow >
  tag `v1.0.0` (the good one). It rebuilds that tag and publishes it; its existing
  Release is left alone.
- **Or in Cloudflare:** dashboard > Workers & Pages > `nrl-sim` > Deployments > pick an
  older deployment > Rollback. This is instant (no rebuild).
- **Then fix forward:** fix on `main`, check it on dev, and tag a new version (`v1.0.1`).
  Don't move or reuse a tag that has already shipped.

Players with the installed web app get the new (or rolled-back) build through the update
bar: it waits for them to tap Reload, so nobody is swapped mid-match.

## Saves are tied to each address

The game saves in the browser's storage, which belongs to the web address. So
**github.io, dev and prod each have their own separate saves**: a career on
https://ch-leon.github.io/nrl-sim/ does not appear on the dev site or on prod, and the same
phone can have different careers on each. Testers' dev careers never touch players' prod
careers.

To move a career between them, use the game's own save file: **Settings > Export save** on
the old address downloads it, and **Import save** on the title screen of the new address
loads it into a free slot.

## Secrets and setup (one-off, already done)

- Cloudflare account (Leon's), projects `nrl-sim-dev` and `nrl-sim` (Direct Upload,
  production branch `main`).
- Repo secrets: `CLOUDFLARE_API_TOKEN` (a token limited to Account > Cloudflare Pages: Edit
  on that account) and `CLOUDFLARE_ACCOUNT_ID`. If the token is ever revoked or expires,
  make a new one with the same single permission and replace the secret
  (`gh secret set CLOUDFLARE_API_TOKEN --repo ch-leon/nrl-sim`).
- No custom domain yet. When there is one, add it to the `nrl-sim` project in Cloudflare
  (Custom domains); the workflows don't change. Note that a new address starts with empty
  saves, as above.

## Store apps for launch (not started)

Prod covers the web game only. Real Android and iOS apps need, first:

- the final app name and app id, settled for both platforms. The test builds stay as they
  are until then: Android is "NRL Sim (Test)" (`au.supercooked.nrlsim.test`), iOS is
  "Big Coach" (`au.com.supercooked.bigrugbycoach.dev`), and docs/ios-test-build.md already
  proposes `au.com.supercooked.bigrugbycoach` as the real iOS id;
- an Android release signing key, kept as repo secrets (the test APK uses the debug key);
- a paid Apple Developer account (the iOS test build uses a free team, docs/ios-test-build.md);
- a Google Play developer account on a non-personal Google account, ideally under Leon's ABN.

## Follow-ups

- The GitHub Release body can use the shared changelog later. This is optional, requires
  Leon's approval, and would touch the release workflow.

- GitHub warns that `actions/checkout@v4`, `actions/setup-node@v4` and
  `cloudflare/wrangler-action@v3` run on a Node version GitHub is retiring. Bumping them to
  their next major versions is a `.github` change, so it waits for Leon's OK. Check the
  other pinned actions at the same time (`setup-java`, `setup-android`, `upload-artifact`
  and the GitHub Pages actions), which may get the same warning.
