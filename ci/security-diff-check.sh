#!/usr/bin/env bash
# From The New Engineering Ladder, Appendix A.9.
# scripts/security-diff-check.sh
# A zero-dependency starter gate. For production, run gitleaks or trufflehog
# for secrets and semgrep for risky code patterns.
set -euo pipefail

BASE_REF="${1:-origin/main}"

# Run the diff on its own so a failure stops the gate. Piped into grep with
# "|| true", a missing base ref (a shallow clone) would look like an empty
# diff and pass.
if ! DIFF=$(git diff -U0 --diff-filter=ACMR "$BASE_REF"...HEAD); then
  echo "::error::git diff against ${BASE_REF} failed; fetch the base branch (fetch-depth: 0)"
  exit 2
fi

# Added lines only, without the "+++ b/path" file headers.
ADDED=$(printf '%s\n' "$DIFF" \
  | grep -E '^\+' | grep -Ev '^\+\+\+ (b/|/dev/null)' || true)

if [ -z "$ADDED" ]; then
  echo "No added lines to scan."
  exit 0
fi

PATTERNS=(
  'AKIA[0-9A-Z]{16}'
  '-----BEGIN ([A-Z]+ )?PRIVATE KEY-----'
  '(^|[^A-Za-z0-9])sk-[A-Za-z0-9_-]{20,}'
  'eval[[:space:]]*\('
  'child_process\.exec[[:space:]]*\('
)

VIOLATIONS=0

for pattern in "${PATTERNS[@]}"; do
  # -e keeps a pattern that starts with "-" from being read as an option.
  # grep exits 1 on no match and 2 on an error; only 2 should stop the gate.
  STATUS=0
  MATCHES=$(printf '%s\n' "$ADDED" | grep -E -e "$pattern") || STATUS=$?
  if [ "$STATUS" -gt 1 ]; then
    echo "::error::grep failed on pattern [${pattern}]"
    exit 2
  fi
  if [ -n "$MATCHES" ]; then
    echo "::error::Security check matched pattern [${pattern}]:"
    printf '%s\n' "$MATCHES" | sed -E "s/${pattern}.*/[REDACTED]/"
    VIOLATIONS=$((VIOLATIONS + 1))
  fi
done

if [ "$VIOLATIONS" -gt 0 ]; then
  echo "Blocked due to $VIOLATIONS security pattern violation(s)."
  exit 1
fi

echo "Security diff check passed."
