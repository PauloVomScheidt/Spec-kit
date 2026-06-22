# Phase 1 Data Model: Task Management (TaskFlow MVP)

## Entity: Task

A single thing the user intends to do. Derived from the Key Entities section of the spec.

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string (UUID) | Yes | Unique identifier, generated at creation. Immutable. |
| `title` | string | Yes | The task text. Trimmed; 1–256 characters. |
| `completed` | boolean | Yes | Completion status. Defaults to `false` at creation. |
| `createdAt` | number (epoch ms) | Yes | Creation timestamp. Immutable. Used for ordering. |
| `updatedAt` | number (epoch ms) | Yes | Last modification timestamp. Updated on every change. |

### TypeScript shape

```ts
export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}
```

## Validation Rules

Derived from FR-001, FR-007, and Edge Cases.

- **VR-1 (title required)**: `title.trim().length >= 1`. Empty/whitespace-only titles are
  rejected (FR-001, FR-007, edge: whitespace-only).
- **VR-2 (title length)**: `title.trim().length <= 256`. Longer titles are rejected with a
  message (FR-007, edge: max length).
- **VR-3 (title stored trimmed)**: Leading/trailing whitespace is removed before storage.
- **VR-4 (id uniqueness)**: `id` is a generated UUID; collisions are not expected.
- **VR-5 (timestamps)**: `createdAt` set once at creation; `updatedAt >= createdAt` always.

Validation lives in `src/domain/task.ts` and is exercised by `tests/unit/task.test.ts`.

## State Transitions

A Task moves between two completion states; create and delete bound its lifecycle.

```text
        create (valid title)
   ─────────────────────────────▶  [ Active (completed=false) ]
                                          │  ▲
                              toggle ──────┤  │────── toggle
                                          ▼  │
                                  [ Completed (completed=true) ]

   edit title  : allowed in either state (re-validates title, bumps updatedAt)
   delete      : allowed in either state → task removed from the list
```

- **create**: requires a valid title (VR-1, VR-2); new task starts `Active`.
- **toggle**: flips `completed`; bumps `updatedAt`.
- **edit**: replaces `title` after re-validation; bumps `updatedAt`; preserves `completed`.
- **delete**: removes the task; deleting an already-removed id is a no-op (edge case).

## Collection: Task List

The application state is an ordered array of `Task`.

- **Ordering**: most recently created first (`createdAt` descending) for the active list
  (FR-012).
- **Derived values**:
  - `remainingCount` = number of tasks with `completed === false` (FR-009).
  - Filtered views: `All` (all tasks), `Active` (`completed === false`), `Completed`
    (`completed === true`) (FR-008).

Collection operations are pure functions in `src/domain/taskList.ts`, tested by
`tests/unit/taskList.test.ts`.

## Persistence Shape

The entire list is serialized as JSON under a single `localStorage` key.

- **Key**: `taskflow.tasks.v1`
- **Value**: `Task[]` serialized with `JSON.stringify`.
- **Versioned key** (`.v1`) allows future migrations without clobbering old data.

See [contracts/task-repository.md](./contracts/task-repository.md) for the access contract.
