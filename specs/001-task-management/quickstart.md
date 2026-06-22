# Quickstart & Validation Guide: TaskFlow MVP

This guide proves the feature works end-to-end. It does not contain implementation code —
see [data-model.md](./data-model.md) and [contracts/task-repository.md](./contracts/task-repository.md)
for design details, and `tasks.md` for the build steps.

## Prerequisites

- Node.js 20+ and npm
- A modern web browser

## Setup

```bash
npm install
```

## Run the app (manual validation)

```bash
npm run dev
# open the printed local URL (default http://localhost:5173)
```

## Run the automated tests

```bash
npm test          # run unit + integration + component tests once
npm run test:watch  # watch mode during development
```

## Acceptance validation scenarios

Each scenario maps to a user story / acceptance scenario in [spec.md](./spec.md).

### Story 1 — Capture and complete (P1)

1. Open the app with an empty list → an empty-state message is shown (FR-010).
2. Type "Buy milk" and submit → it appears at the top, marked incomplete; remaining count = 1
   (FR-001, FR-002, FR-009, FR-012).
3. Submit an empty/whitespace title → no task is created; a "title required" message appears
   (FR-001, FR-007).
4. Toggle "Buy milk" complete → it shows as completed; remaining count = 0 (FR-003).
5. Reload the browser → "Buy milk" is still present with its completed state (FR-006, SC-003).

### Story 2 — Organize and edit (P2)

1. Edit a task's title and save → the new title persists after reload (FR-004).
2. Start editing, then cancel → the original title is unchanged.
3. Delete a task → it disappears and counts update (FR-005, FR-009).

### Story 3 — Filter and review (P3)

1. With a mix of tasks, select **Active** → only incomplete tasks show (FR-008).
2. Select **Completed** → only completed tasks show (FR-008).
3. Select **All** → every task shows (FR-008).
4. Apply a filter with no matches → the empty-state message appears (FR-010).

## Expected outcomes (success criteria)

- First task creatable within ~30s by a new user (SC-001).
- Each action reflects in the list within ~1s (SC-002).
- No acknowledged task is lost across reloads (SC-003).
- All automated tests pass (`npm test` exits 0).

## Data integrity check (Principle III / FR-011)

Open DevTools → Application → Local Storage and confirm the key `taskflow.tasks.v1`
contains the current task list as JSON after each action.
