#!/usr/bin/env bash
set -euo pipefail

phase=${1:?pass pilot-control, pilot-observed or full}
root=${NRL_870_OUT:-$(cd "$(dirname "$0")" && pwd)}
before=${NRL_870_BEFORE:-/workspace/nrl-870-before}
after=${NRL_870_AFTER:-/workspace/nrl-870-after}
export PATH="$root/toolchain/node_modules/.bin:$PATH"
unset NRL_SOAK_FIELD

case "$phase" in
  pilot-control) export NRL_870_OBSERVE=0; jobs=1; seeds=1; personas=min-maxer; difficulties=normal ;;
  pilot-observed) export NRL_870_OBSERVE=1; jobs=1; seeds=1; personas=min-maxer; difficulties=normal ;;
  full) export NRL_870_OBSERVE=1; jobs=${NRL_870_JOBS:-4}; seeds=8; personas=all; difficulties=easy,normal,hard ;;
  *) printf 'Unknown phase %s\n' "$phase" >&2; exit 2 ;;
esac

out="$root/$phase"
mkdir -p "$out"
for pack in au uk; do
  for cohort in camp bonus; do
    extra=()
    if [[ $cohort == bonus ]]; then extra=(--bonus-events cup-showground); fi
    for arm in before after; do
      export NRL_870_ARM=$arm
      case "$arm" in
        before) worktree=$before; expected=941001e83410a351195ff433137ec7ce41595405 ;;
        after) worktree=$after; expected=8c94a40fd49e691ebf5b4d28aa44fa7bdfa93d00 ;;
      esac
      file="$out/$cohort-$pack-$arm"
      if [[ -s $file.json && -f $file.exit && $(cat "$file.exit") == 0 ]]; then continue; fi
      printf '%s %s %s %s\n' "$phase" "$cohort" "$pack" "$arm"
      status=0
      (
        cd "$worktree"
        test "$(git rev-parse HEAD)" = "$expected"
        npm run soak -- --personas "$personas" --card-week --observe-fatigue --pack "$pack" \
          --difficulties "$difficulties" --seasons 1 --seeds "$seeds" --jobs "$jobs" \
          "${extra[@]}" --json "$file.json" --report "$file.md"
      ) >"$file.log" 2>&1 || status=$?
      printf '%s\n' "$status" >"$file.exit"
      if [[ $status != 0 ]]; then tail -n 25 "$file.log" >&2; exit "$status"; fi
    done
  done
done
