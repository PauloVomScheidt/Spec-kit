// TaskRepository contract — see specs/001-task-management/contracts/task-repository.md.

import type { Task } from "../domain/task";

export interface TaskRepository {
  /** Load all persisted tasks. Returns [] if none. Throws RepositoryError on corruption. */
  load(): Task[];
  /** Persist the full task list; returns only after the write is committed. */
  save(tasks: Task[]): void;
}

export class RepositoryError extends Error {
  constructor(
    message: string,
    public readonly cause?: unknown,
  ) {
    super(message);
    this.name = "RepositoryError";
  }
}
