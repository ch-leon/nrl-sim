#!/usr/bin/env bash
# The Ubuntu packages Playwright's WebKit needs, kept as .deb files so the WebKit jobs don't
# depend on how fast the Ubuntu mirror is that day (it has taken a whole job's hour).
#   scripts/webkit-packages.sh fetch <dir>     download today's full set (webkit-packages.yml, on main)
#   scripts/webkit-packages.sh install <dir>   install that set with no network (ci.yml); a non-zero
#                                              exit means it does not fit this machine: use the mirror
set -euo pipefail
mode=${1:-} dir=${2:-}
[ -n "$dir" ] || { echo "usage: $0 fetch|install <dir>" >&2; exit 2; }

case "$mode" in
  fetch)
    sudo apt-get update
    # Playwright's own list of what this system lacks, dependencies included. It asks apt, so it needs the
    # update above, and it exits 1 whenever it lists something.
    plan=$(node node_modules/playwright-core-webkit/cli.js install-deps --dry-run webkit 2>&1) || true
    packages=$(sed -n '/^Missing system dependencies/,$ s/^  \([^ ]*\)$/\1/p' <<<"$plan")
    [ -n "$packages" ] || { echo "no package list in: $plan" >&2; exit 1; }
    mkdir -p "$dir/partial"
    # shellcheck disable=SC2086 # one argument per package
    sudo apt-get install -y --no-install-recommends --download-only -o Dir::Cache::archives="$(realpath "$dir")" $packages
    sudo rm -rf "$dir/partial" "$dir/lock"
    sudo chown -R "$(id -u):$(id -g)" "$dir"
    compgen -G "$dir/*.deb" > /dev/null || { echo "nothing was downloaded" >&2; exit 1; }
    ;;
  install)
    compgen -G "$dir/*.deb" > /dev/null || { echo "no saved packages in $dir"; exit 1; }
    # With no sources apt only knows these files. Otherwise it prefers the mirror's copy of the same
    # version and downloads it. It refuses, and changes nothing, if a package is missing or older
    # than the machine's own.
    sudo apt-get install -y --no-install-recommends \
      -o Dir::Etc::sourcelist=/dev/null -o Dir::Etc::sourceparts=/dev/null "$(realpath "$dir")"/*.deb
    ;;
  *) echo "unknown mode: $mode" >&2; exit 2 ;;
esac
