# GitHub Issues (dry-run) — Task Management (TaskFlow MVP)

> **Status: DRY-RUN.** No issues were created. This environment has no GitHub remote,
> no `gh` CLI, and no GitHub MCP server, so per the `speckit-taskstoissues` safety rule
> ("ONLY PROCEED IF THE REMOTE IS A GITHUB URL") nothing was published.
>
> To create these for real:
> 1. Create a GitHub repo and add it as `origin` (`git remote add origin <url>`).
> 2. Install and authenticate the GitHub CLI: `gh auth login`.
> 3. Run `bash specs/001-task-management/create-issues.sh` (idempotent — skips IDs that
>    already have an issue).

Each issue uses the canonical title form `T###: <description>` derived from `tasks.md`
(leading `- [ ]`, `[P]`, and `[US#]` markers stripped).

| # | Title | Labels |
|---|-------|--------|
| 1 | T001: Initialize npm project with Vite + React + TypeScript template at repo root | setup |
| 2 | T002: Add and configure Vitest + @testing-library/react + jsdom | setup |
| 3 | T003: Configure ESLint + Prettier and add lint/format scripts | setup |
| 4 | T004: Create source folder skeleton (domain/storage/components/hooks + tests) | setup |
| 5 | T005: Write unit tests for the Task entity and validation rules (VR-1..VR-5) | foundational, tests |
| 6 | T006: Implement Task interface, createTask() factory, validateTitle() | foundational |
| 7 | T007: Define TaskRepository interface and RepositoryError class | foundational |
| 8 | T008: Write unit tests for addTask/toggleTask/remainingCount/ordering | US1, tests |
| 9 | T009: Write integration tests for localStorage repo round-trip (RC-1..RC-6) | US1, tests |
| 10 | T010: Implement addTask/toggleTask/removeTask/remainingCount pure functions | US1 |
| 11 | T011: Implement LocalStorageTaskRepository (persist-then-acknowledge + logging) | US1 |
| 12 | T012: Implement useTasks hook wiring repository + domain ops | US1 |
| 13 | T013: Implement TaskInput component (validation messages) | US1 |
| 14 | T014: Implement TaskItem component (title + complete toggle) | US1 |
| 15 | T015: Implement TaskList + App shell (list, count, empty-state) | US1 |
| 16 | T016: Component test for create → complete → persist loop | US1, tests |
| 17 | T017: Unit tests for editTaskTitle + removeTask edge cases | US2, tests |
| 18 | T018: Implement editTaskTitle in taskList.ts | US2 |
| 19 | T019: Add edit mode + delete control to TaskItem | US2 |
| 20 | T020: Wire edit and delete actions through useTasks | US2 |
| 21 | T021: Component tests for edit-persist, edit-cancel, delete | US2, tests |
| 22 | T022: Unit tests for filterTasks(All/Active/Completed) | US3, tests |
| 23 | T023: Implement filterTasks and Filter type | US3 |
| 24 | T024: Implement FilterBar component | US3 |
| 25 | T025: Integrate active filter into App/TaskList + empty-state per filter | US3 |
| 26 | T026: Component tests for each filter view | US3, tests |
| 27 | T027: Add keyboard accessibility + ARIA labels to controls | polish |
| 28 | T028: Verify performance with 500 seeded tasks | polish |
| 29 | T029: Update README with setup/run/test instructions | polish |
| 30 | T030: Run full quality gate (lint + format + test) | polish |

**Total**: 30 issues to be created (0 created in this dry-run).
