#!/usr/bin/env bash
set -euo pipefail
curl -fLsS --retry 3 -o "$RUNNER_TEMP/llama.zip" https://github.com/ggml-org/llama.cpp/releases/download/b7223/llama-b7223-bin-ubuntu-x64.zip
unzip -q "$RUNNER_TEMP/llama.zip" -d "$RUNNER_TEMP/llama"
repo=Qwen/Qwen2.5-Coder-14B-Instruct-GGUF
curl -fsSL --retry 3 "https://huggingface.co/api/models/$repo?blobs=true" -o "$RUNNER_TEMP/model.json"
revision=$(jq -er .sha "$RUNNER_TEMP/model.json")
(
cd "$RUNNER_TEMP"
sha_file=model-sha256.txt
for part in 00001 00002; do
  f="qwen2.5-coder-14b-instruct-q4_k_m-$part-of-00002.gguf"
  digest=$(jq -er --arg f "$f" '.siblings[]|select(.rfilename==$f)|.lfs.sha256' model.json)
  echo "$digest  $f" >> "$sha_file"
  curl -fLsS --retry 3 -o "$f" "https://huggingface.co/$repo/resolve/$revision/$f?download=true"
done
sha256sum --check "$sha_file"
echo "Verified weights from $repo at $revision." >> "$GITHUB_STEP_SUMMARY"
)
set -euo pipefail
server=$(find "$RUNNER_TEMP/llama" -type f -name llama-server -print -quit)
export LD_LIBRARY_PATH="$(dirname "$server")"
"$server" -m "$RUNNER_TEMP/qwen2.5-coder-14b-instruct-q4_k_m-00001-of-00002.gguf" --port 8188 --host 127.0.0.1 -c 12288 -t "$(nproc)" -ngl 0 -np 1 > "$RUNNER_TEMP/reviewer.log" 2>&1 &
review_pid=$!
trap 'kill "$review_pid" 2>/dev/null || true' EXIT
for i in {1..90}; do
  if curl --fail --silent http://127.0.0.1:8188/health > /dev/null; then break; fi
  if ! kill -0 "$review_pid" 2>/dev/null; then tail -20 "$RUNNER_TEMP/reviewer.log"; exit 1; fi
  sleep 2
done
python3 "scripts/handling-checker/${REVIEW_SCRIPT:-high.py}"
