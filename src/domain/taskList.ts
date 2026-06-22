// Pure operations over a list of Tasks.
// See specs/001-task-management/data-model.md (Collection: Task List).

import { createTask, validateTitle, type Task } from "./task";

export type Filter = "all" | "active" | "completed";

/**
 * Add a new task built from rawTitle. Returns a new array with the task first
 * (most recently created first — FR-012). Throws on invalid title.
 */
export function addTask(tasks: Task[], rawTitle: string, now: number = Date.now()): Task[] {
  const task = createTask(rawTitle, now);
  return [task, ...tasks];
}

/** Toggle a task's completed state (FR-003), bumping updatedAt. */
export function toggleTask(tasks: Task[], id: string, now: number = Date.now()): Task[] {
  return tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed, updatedAt: now } : t,
  );
}

/**
 * Edit a task's title (FR-004). Re-validates (VR-1, VR-2), bumps updatedAt,
 * preserves completed. Throws on invalid title.
 */
export function editTaskTitle(
  tasks: Task[],
  id: string,
  rawTitle: string,
  now: number = Date.now(),
): Task[] {
  const validation = validateTitle(rawTitle);
  if (!validation.ok) {
    throw new Error(validation.error);
  }
  return tasks.map((t) =>
    t.id === id ? { ...t, title: validation.value, updatedAt: now } : t,
  );
}

/** Remove a task (FR-005). Removing a missing id is a no-op (edge case). */
export function removeTask(tasks: Task[], id: string): Task[] {
  return tasks.filter((t) => t.id !== id);
}

/** Number of incomplete tasks (FR-009). */
export function remainingCount(tasks: Task[]): number {
  return tasks.reduce((n, t) => (t.completed ? n : n + 1), 0);
}

/** Filter tasks by view (FR-008). */
export function filterTasks(tasks: Task[], filter: Filter): Task[] {
  switch (filter) {
    case "active":
      return tasks.filter((t) => !t.completed);
    case "completed":
      return tasks.filter((t) => t.completed);
    case "all":
    default:
      return tasks;
  }
}
