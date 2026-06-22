// localStorage implementation of TaskRepository.
// Persist-then-acknowledge with logged failures (FR-011, Principle IV).

import type { Task } from "../domain/task";
import { RepositoryError, type TaskRepository } from "./taskRepository";

export const STORAGE_KEY = "taskflow.tasks.v1";

function isTask(value: unknown): value is Task {
  if (typeof value !== "object" || value === null) return false;
  const t = value as Record<string, unknown>;
  return (
    typeof t.id === "string" &&
    typeof t.title === "string" &&
    typeof t.completed === "boolean" &&
    typeof t.createdAt === "number" &&
    typeof t.updatedAt === "number"
  );
}

export class LocalStorageTaskRepository implements TaskRepository {
  constructor(
    private readonly storage: Storage = window.localStorage,
    private readonly key: string = STORAGE_KEY,
  ) {}

  load(): Task[] {
    const raw = this.storage.getItem(this.key);
    if (raw === null) return []; // RC-1

    try {
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed) || !parsed.every(isTask)) {
        throw new Error("Persisted tasks are not in the expected shape.");
      }
      return parsed; // RC-2
    } catch (cause) {
      // RC-3: log with context, then surface as RepositoryError.
      console.error("[TaskRepository] Failed to load tasks", cause);
      throw new RepositoryError("Could not read saved tasks.", cause);
    }
  }

  save(tasks: Task[]): void {
    try {
      this.storage.setItem(this.key, JSON.stringify(tasks)); // RC-4
    } catch (cause) {
      // RC-5: log and surface; previous data is untouched.
      console.error("[TaskRepository] Failed to save tasks", cause);
      throw new RepositoryError("Could not save tasks.", cause);
    }
  }
}
