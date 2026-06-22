# Contract: TaskRepository (UI ↔ persistence boundary)

This is the single contract the application exposes internally between the UI/domain layer
and persistence. It satisfies Principle III (Clear Contracts & Data Integrity): all task
data crosses this boundary, and every mutation is acknowledged only after it is persisted.

## Interface

```ts
import type { Task } from "../domain/task";

export interface TaskRepository {
  /** Load all persisted tasks. Returns [] if none exist. Throws on corrupt storage. */
  load(): Task[];

  /**
   * Persist the full task list atomically. Resolves/returns only after the write
   * is committed to the underlying store. Throws RepositoryError on failure.
   */
  save(tasks: Task[]): void;
}
```

The MVP uses a synchronous implementation over `localStorage`. The signatures are kept
simple (synchronous) for v1; a future remote implementation may return `Promise<...>` —
documented as a known evolution point.

## Behavioral Contract

| ID | Given | When | Then |
|----|-------|------|------|
| RC-1 | No data in storage | `load()` | Returns `[]` (empty array), never `null`/`undefined` |
| RC-2 | A valid persisted list | `load()` | Returns the tasks with all fields intact |
| RC-3 | Corrupt/unparseable storage | `load()` | Throws `RepositoryError`; the error is logged with context |
| RC-4 | Any list | `save(tasks)` | Data is committed before the call returns (FR-011) |
| RC-5 | Storage write fails (e.g. quota) | `save(tasks)` | Throws `RepositoryError`; caller surfaces a user-facing message; previous data is not partially overwritten |
| RC-6 | `save` then `load` round-trip | sequence | `load()` returns exactly what was saved (SC-003: no data loss) |

## Error Shape

```ts
export class RepositoryError extends Error {
  constructor(message: string, public readonly cause?: unknown) {
    super(message);
    this.name = "RepositoryError";
  }
}
```

- Errors MUST include enough context to diagnose (operation + cause) per Principle IV.
- On `load` corruption the caller MAY choose to reset to `[]`, but MUST log the original error.

## Observability Requirements

- Every `save` failure and `load` corruption MUST be logged via `console.error` with the
  operation name and the underlying cause.
- Successful operations need not log in v1 (kept quiet to avoid console noise).

## Test Coverage Mapping

- `tests/integration/localStorageRepo.test.ts` MUST cover RC-1 through RC-6.
- RC-5 is simulated by stubbing `localStorage.setItem` to throw.
