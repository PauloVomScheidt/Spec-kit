# Tasks: Task Management (TaskFlow MVP)

**Feature**: [spec.md](./spec.md) | **Plan**: [plan.md](./plan.md) | **Branch**: `001-task-management`

**Tests**: Included (TDD) — required by Constitution Principle II (Test-First, NON-NEGOTIABLE).

**Organization**: Tasks are grouped by user story so each story is an independently
shippable, testable increment.

## Phase 1: Setup

- [X] T001 Initialize npm project with Vite + React + TypeScript template at repo root (`package.json`, `index.html`, `src/main.tsx`, `tsconfig.json`, `vite.config.ts`)
- [X] T002 Add and configure Vitest + @testing-library/react + jsdom in `vite.config.ts` and add `test`/`test:watch` scripts to `package.json`
- [X] T003 [P] Configure ESLint + Prettier (`.eslintrc.cjs`, `.prettierrc`) and add `lint`/`format` scripts to `package.json`
- [X] T004 [P] Create source folder skeleton: `src/domain/`, `src/storage/`, `src/components/`, `src/hooks/`, and `tests/{unit,integration,component}/`

## Phase 2: Foundational (blocking prerequisites)

- [X] T005 [P] Write unit tests for the Task entity and validation rules (VR-1..VR-5) in `tests/unit/task.test.ts` (must fail first)
- [X] T006 Implement the `Task` interface, `createTask()` factory, and `validateTitle()` in `src/domain/task.ts` to satisfy T005 (FR-001, FR-007)
- [X] T007 [P] Define the `TaskRepository` interface and `RepositoryError` class in `src/storage/taskRepository.ts` per [contracts/task-repository.md](./contracts/task-repository.md)

## Phase 3: User Story 1 — Capture and complete (Priority: P1) 🎯 MVP

**Goal**: A user can create a task, see it in the list, mark it complete, and have it persist.

**Independent Test**: Create a task, confirm it appears incomplete with remaining count = 1,
toggle it complete (count = 0), reload, and confirm it persists.

- [X] T008 [P] [US1] Write unit tests for `addTask`, `toggleTask`, `remainingCount`, and creation-time ordering in `tests/unit/taskList.test.ts` (FR-001, FR-002, FR-003, FR-009, FR-012)
- [X] T009 [P] [US1] Write integration tests for the localStorage repository round-trip and error cases RC-1..RC-6 in `tests/integration/localStorageRepo.test.ts` (FR-006, FR-011, SC-003)
- [X] T010 [US1] Implement `addTask`, `toggleTask`, `removeTask`, and `remainingCount` pure functions in `src/domain/taskList.ts` to satisfy T008
- [X] T011 [US1] Implement `LocalStorageTaskRepository` (key `taskflow.tasks.v1`, persist-then-acknowledge, error logging) in `src/storage/localStorageRepo.ts` to satisfy T009 (FR-011, Principle IV)
- [X] T012 [US1] Implement `useTasks` hook in `src/hooks/useTasks.ts` wiring the repository load/save with domain operations and error surfacing
- [X] T013 [P] [US1] Implement `TaskInput` component (title entry, empty/whitespace + length validation message) in `src/components/TaskInput.tsx` (FR-001, FR-007)
- [X] T014 [P] [US1] Implement `TaskItem` component (title display + complete toggle) in `src/components/TaskItem.tsx` (FR-002, FR-003)
- [X] T015 [US1] Implement `TaskList` + `App` shell rendering the list, remaining count, and empty-state in `src/components/TaskList.tsx` and `src/components/App.tsx` (FR-002, FR-009, FR-010)
- [X] T016 [US1] Write component test for the create → complete → persist loop in `tests/component/app.test.tsx` (Story 1 acceptance scenarios)

**Checkpoint**: At this point the MVP is fully usable and shippable.

## Phase 4: User Story 2 — Organize and edit (Priority: P2)

**Goal**: A user can edit a task's title and delete tasks, with changes persisted.

**Independent Test**: Edit a task title and confirm it persists after reload; cancel an edit
and confirm the original is kept; delete a task and confirm counts update.

- [X] T017 [P] [US2] Add unit tests for `editTaskTitle` (re-validation, `updatedAt` bump, preserves `completed`) and `removeTask` edge cases in `tests/unit/taskList.test.ts` (FR-004, FR-005)
- [X] T018 [US2] Implement `editTaskTitle` in `src/domain/taskList.ts` to satisfy T017 (FR-004, FR-007)
- [X] T019 [US2] Add edit mode (edit/save/cancel) and delete control to `src/components/TaskItem.tsx` (FR-004, FR-005)
- [X] T020 [US2] Wire edit and delete actions through `useTasks` in `src/hooks/useTasks.ts` (persist via repository)
- [X] T021 [P] [US2] Add component tests for edit-persist, edit-cancel, and delete in `tests/component/app.test.tsx` (Story 2 acceptance scenarios)

**Checkpoint**: Tasks are fully editable and removable.

## Phase 5: User Story 3 — Filter and review (Priority: P3)

**Goal**: A user can filter the list by All / Active / Completed.

**Independent Test**: With a mix of tasks, switch filters and confirm each view shows only
matching tasks; an empty filtered view shows the empty-state message.

- [X] T022 [P] [US3] Add unit tests for `filterTasks(All|Active|Completed)` in `tests/unit/taskList.test.ts` (FR-008)
- [X] T023 [US3] Implement `filterTasks` and a `Filter` type in `src/domain/taskList.ts` to satisfy T022
- [X] T024 [P] [US3] Implement `FilterBar` component (All/Active/Completed) in `src/components/FilterBar.tsx` (FR-008)
- [X] T025 [US3] Integrate the active filter into `App`/`TaskList` and show the empty-state per filter in `src/components/App.tsx` (FR-008, FR-010)
- [X] T026 [P] [US3] Add component tests for each filter view in `tests/component/app.test.tsx` (Story 3 acceptance scenarios)

**Checkpoint**: All three user stories complete.

## Phase 6: Polish & Cross-Cutting Concerns

- [X] T027 [P] Add keyboard accessibility + ARIA labels to all interactive controls (Constitution: accessibility constraint)
- [X] T028 [P] Verify performance with 500 seeded tasks remains responsive; document result (SC-004, edge case)
- [X] T029 [P] Update `README.md` with setup/run/test instructions mirroring [quickstart.md](./quickstart.md)
- [X] T030 Run full quality gate: `npm run lint`, `npm run format -- --check`, and `npm test` all pass (Constitution: CI gates)

## Dependencies & Execution Order

- **Setup (Phase 1)** → blocks everything.
- **Foundational (Phase 2)** → blocks all user stories (T006 Task entity, T007 repository contract).
- **User Story 1 (Phase 3)** → depends on Phase 2; delivers the MVP.
- **User Story 2 (Phase 4)** → depends on Phase 2 (and reuses US1 components); independent of US3.
- **User Story 3 (Phase 5)** → depends on Phase 2; independent of US2.
- **Polish (Phase 6)** → after the targeted stories are complete.

Story completion order: **US1 → US2 → US3** (priority order). US2 and US3 are independent of
each other and could be built in either order after US1.

## Parallel Execution Examples

- **Setup**: T003 and T004 can run in parallel after T001/T002.
- **Foundational**: T005 (task tests) and T007 (repository contract) are parallel `[P]`.
- **US1**: T008 and T009 (test authoring) run in parallel; T013 and T014 (independent
  components) run in parallel.
- **US2**: T017 (tests) parallel with starting T019 UI scaffolding once T018 lands.
- **Polish**: T027, T028, and T029 are all parallel `[P]`.

## Implementation Strategy

1. **MVP first**: Complete Phases 1–3 (through T016) to ship a usable single-story product.
2. **Increment**: Add US2 (Phase 4), then US3 (Phase 5), each leaving the app shippable.
3. **Harden**: Finish with Phase 6 polish and the full quality gate (T030).

## Summary

- **Total tasks**: 30
- **Per story**: Setup 4, Foundational 3, US1 9, US2 5, US3 5, Polish 4
- **MVP scope**: Phases 1–3 (T001–T016) — User Story 1
- **Parallel opportunities**: T003/T004, T005/T007, T008/T009, T013/T014, T027/T028/T029
