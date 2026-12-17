#!/bin/bash
# Claude giao việc cho Codex.
# Dùng: scripts/codex-run.sh <tên-task> "<yêu cầu>" [read-only|workspace-write]
#       scripts/codex-run.sh <tên-task> --resume "<yêu cầu bổ sung>"   (tiếp tục phiên trước)
# Log JSON (giám sát): .codex-runs/<task>.jsonl | Kết quả cuối: .codex-runs/<task>.txt
set -euo pipefail
cd "$(dirname "$0")/.."
TASK=$1; shift
CODEX="$HOME/.local/bin/codex"
LOG=".codex-runs/$TASK.jsonl"; OUT=".codex-runs/$TASK.txt"
if [ "${1:-}" = "--resume" ]; then
  shift
  "$CODEX" exec resume --last --json -o "$OUT" -c 'approval_policy="never"' "$1" >> "$LOG" </dev/null
else
  "$CODEX" exec -s "${2:-workspace-write}" --json -o "$OUT" -c 'approval_policy="never"' "$1" > "$LOG" </dev/null
fi
echo "== Kết quả Codex ($TASK) =="; cat "$OUT"
echo "== File thay đổi =="; git status --short
