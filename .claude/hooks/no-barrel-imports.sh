#!/usr/bin/env bash
# .claude/hooks/no-barrel-imports.sh
# Reject any Edit/Write whose new content imports from the barrel.
set -euo pipefail

input=$(cat)

content=$(jq -r '.tool_input.new_string // .tool_input.content // empty' <<<"$input")
file_path=$(jq -r '.tool_input.file_path // empty' <<<"$input")

case "$file_path" in
  *.ts|*.tsx) ;;
  *) exit 0 ;;
esac

if grep -qE "from ['\"]@/(components|lib|hooks)(/index)?['\"]" <<<"$content"; then
  cat >&2 <<'MSG'
Barrel imports are banned. Import each symbol from its source file:

  ✗  import { Button, Card } from "@/components";
  ✓  import { Button } from "@/components/Button";
  ✓  import { Card } from "@/components/Card";

Reason: barrels break tree-shaking and obscure the dependency graph at PR-review time.
MSG
  exit 2
fi
