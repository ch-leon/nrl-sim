# Deployment: dev and prod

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

The older deploys are unchanged for now: `pages.yml` still publishes `main` to
https://ch-leon.github.io/nrl-sim/ (base `/nrl-sim/`), and `android-apk.yml` still
publishes the Android test APK from `main`.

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
