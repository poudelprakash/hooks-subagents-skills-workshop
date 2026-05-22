---
name: de-barrel
description: Sweep barrel imports from this codebase, one symbol at a time.
---

# /de-barrel

Migrate the codebase off barrel imports of `@/components`, `@/lib`, and
`@/hooks`. Use the auditor for finding; use direct edits for fixing; trust
the hook to guard each edit.

## Procedure

1. **Audit.** Invoke `@barrel-import-auditor` against the whole repo. It
   returns a markdown table with one row per offending symbol.

2. **Plan.** If the table is empty, say "No barrel imports — already clean."
   and stop. Otherwise, list the affected file paths in a brief preamble so
   the user can ctrl-C if the surface is larger than they expected.

3. **Edit, row by row.** For each row in the auditor's table:
   - Open the file at the indicated line.
   - Replace the barrel import with the suggested rewrite.
   - Save. The `no-barrel-imports` hook will reject any edit that still
     contains a barrel pattern — **do not bypass it**. If the hook fires,
     re-read the edit and fix the actual problem (likely you missed a
     symbol). Never edit the hook to make this skill pass.

4. **Verify.** When the table is exhausted, run:

       pnpm typecheck

   If typecheck fails, the most common cause is a misspelled direct path.
   Read the error, fix, re-run. Do not declare success until typecheck is
   green.

5. **Report.** End with a one-line summary:

       Removed N barrel imports across M files. Typecheck: green.

## Constraints

- Do **not** edit `@barrel-import-auditor` to silence its findings.
- Do **not** add new barrel re-exports anywhere.
- Do **not** delete the existing `src/components/index.ts` in this pass —
  removal is a separate, manual step after every caller is migrated.
- One symbol per row. Let `prettier` collapse them on save if it wants to;
  the hook only cares about the *barrel pattern*, not the line count.
