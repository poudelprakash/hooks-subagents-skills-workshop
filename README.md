# Hooks · Subagents · Skills — Workshop Starter

A tiny throwaway repo for the **Hooks · Subagents · Skills** workshop.
One planted bug. Three labs. Sixty-five minutes.

> Workshop: <https://sharmaprakash.com.np/course/hooks-subagents-skills/>

## What's planted

`src/App.tsx`, `src/legacy/OrdersList.tsx`, and `src/legacy/Toolbar.tsx` all
import through `src/components/index.ts` — a barrel re-export. The workshop
builds:

1. A **hook** that refuses any new barrel-import edit (Lab 1).
2. A **subagent** that audits the codebase for remaining barrels (Lab 2).
3. A **skill** (`/de-barrel`) that drives the migration (Lab 3).

## Setup

```bash
pnpm install
pnpm dev          # http://localhost:5173/
pnpm typecheck    # sanity check
```

You need [Claude Code](https://docs.claude.com/en/docs/claude-code/) installed.

## The empty layers

```text
.claude/
├── agents/       (Lab 2 fills this)
├── commands/     (Lab 3 fills this)
├── hooks/        (Lab 1 fills this)
└── settings.json (Labs 1 and 3 extend it)
```

## Stuck? The `solution` branch

```bash
git switch solution -- .claude/
git switch -        # restore your working state
```

Don't peek before the lab. The friction is the learning.

## The workshop

Open the [course landing](https://sharmaprakash.com.np/course/hooks-subagents-skills/)
and follow chapters 5–9 (Setup, Lab 1, Lab 2, Lab 3, Capstone). The first
four chapters are the concept trilogy — recommended pre-reading.
