#!/usr/bin/env bash
#
# create-issues.sh — Create GitHub issues from tasks.md (speckit-taskstoissues equivalent).
#
# Mirrors the /speckit-taskstoissues workflow without an MCP server, using the `gh` CLI.
# Safe to re-run: it lists existing issues and skips any task ID (T###) that already
# has a matching issue title.
#
# Prerequisites:
#   - A GitHub remote named `origin` pointing to a GitHub URL
#   - `gh` CLI installed and authenticated (`gh auth login`)
#
# Usage:
#   bash specs/001-task-management/create-issues.sh            # create issues
#   DRY_RUN=1 bash specs/001-task-management/create-issues.sh  # print only, create nothing

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TASKS_FILE="$SCRIPT_DIR/tasks.md"
DRY_RUN="${DRY_RUN:-0}"

# --- Safety: require a GitHub remote (matches the command's hard CAUTION) ---
REMOTE_URL="$(git config --get remote.origin.url || true)"
if [[ -z "$REMOTE_URL" ]]; then
  echo "ERROR: No 'origin' remote found. Add a GitHub remote first." >&2
  exit 1
fi
case "$REMOTE_URL" in
  *github.com*) : ;;
  *) echo "ERROR: Remote is not a GitHub URL ($REMOTE_URL). Refusing to proceed." >&2; exit 1 ;;
esac

if ! command -v gh >/dev/null 2>&1; then
  echo "ERROR: gh CLI not found. Install it and run 'gh auth login'." >&2
  exit 1
fi

echo "Repository remote: $REMOTE_URL"

# --- Deduplication: collect task IDs that already have an issue ---
echo "Fetching existing issues for deduplication..."
EXISTING="$(gh issue list --state all --limit 1000 --json title --jq '.[].title' 2>/dev/null || true)"

already_has_issue() {
  local id="$1"
  # Match \bT###\b at a word boundary in any existing title
  printf '%s\n' "$EXISTING" | grep -Eq "(^|[^A-Za-z0-9])${id}([^0-9]|$)"
}

created=0
skipped=0

# --- Parse tasks.md: lines like "- [ ] T001 [P] [US1] Description with path" ---
while IFS= read -r line; do
  # Only checkbox task lines
  [[ "$line" =~ ^-\ \[\ \]\ +T[0-9]{3} ]] || continue

  # Extract the task ID (T###)
  id="$(printf '%s' "$line" | grep -oE 'T[0-9]{3}' | head -n1)"

  # Strip leading "- [ ]", the ID, and [P]/[US#] markers to get the description
  desc="$(printf '%s' "$line" \
    | sed -E 's/^-\ \[\ \]\ +//' \
    | sed -E "s/^${id}\ +//" \
    | sed -E 's/\[P\]\ *//g' \
    | sed -E 's/\[US[0-9]+\]\ *//g' \
    | sed -E 's/^[[:space:]]+//; s/[[:space:]]+$//')"

  title="${id}: ${desc}"

  if already_has_issue "$id"; then
    echo "$id already has an issue, skipping"
    skipped=$((skipped+1))
    continue
  fi

  if [[ "$DRY_RUN" == "1" ]]; then
    echo "[dry-run] would create: $title"
  else
    gh issue create --title "$title" --body "Auto-generated from specs/001-task-management/tasks.md ($id)."
    echo "created: $title"
  fi
  created=$((created+1))
done < "$TASKS_FILE"

echo "Done. Created (or would create): $created, Skipped: $skipped"
