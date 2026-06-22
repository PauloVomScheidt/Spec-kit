# TaskFlow

A simple, fast to-do list app — built as a **Spec-Driven Development (SDD)** demo using
[GitHub Spec-Kit](https://github.com/github/spec-kit) with Claude Code as the AI agent.

Capture tasks, mark them complete, edit/delete them, filter by status, and never lose data
(tasks persist in the browser via `localStorage`).

## Tech stack

- TypeScript + React 18 + Vite
- Vitest + Testing Library (jsdom) for tests
- `localStorage` persistence behind a swappable repository interface

## Setup

```bash
npm install
```

> **Network note:** if you are behind a TLS-intercepting proxy and installs hang, run with
> Node's system trust store: `NODE_OPTIONS=--use-system-ca npm install`.

## Run

```bash
npm run dev      # start the dev server (http://localhost:5173)
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## Test & quality gate

```bash
npm test          # run all unit + integration + component tests
npm run test:watch
npm run lint      # ESLint
npm run format    # Prettier
```

## Spec-Driven Development artifacts

This project was generated through the Spec-Kit workflow. The full documentation lives in
[specs/001-task-management/](specs/001-task-management/):

| Stage | Command | Artifact |
|-------|---------|----------|
| Principles | `speckit-constitution` | [.specify/memory/constitution.md](.specify/memory/constitution.md) |
| Specification | `speckit-specify` | [spec.md](specs/001-task-management/spec.md) |
| Plan + design | `speckit-plan` | [plan.md](specs/001-task-management/plan.md), [research.md](specs/001-task-management/research.md), [data-model.md](specs/001-task-management/data-model.md), [contracts/](specs/001-task-management/contracts/), [quickstart.md](specs/001-task-management/quickstart.md) |
| Tasks | `speckit-tasks` | [tasks.md](specs/001-task-management/tasks.md) |
| Issues | `speckit-taskstoissues` | [github-issues.md](specs/001-task-management/github-issues.md) (dry-run) + [create-issues.sh](specs/001-task-management/create-issues.sh) |
| Implementation | `speckit-implement` | `src/` + `tests/` |

## Project structure

```text
src/
├── domain/        # pure business logic (task + taskList) — fully unit-tested
├── storage/       # TaskRepository contract + localStorage implementation
├── hooks/         # useTasks — wires repository + domain into React state
└── components/    # App, TaskInput, TaskItem, TaskList, FilterBar
tests/
├── unit/          # domain logic
├── integration/   # repository round-trip + error cases
└── component/      # end-to-end UI flows per user story
```
