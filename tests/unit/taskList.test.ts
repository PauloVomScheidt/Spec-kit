import { describe, it, expect } from "vitest";
import {
  addTask,
  editTaskTitle,
  filterTasks,
  remainingCount,
  removeTask,
  toggleTask,
} from "../../src/domain/taskList";
import type { Task } from "../../src/domain/task";

function makeTask(over: Partial<Task> = {}): Task {
  return {
    id: over.id ?? "id-1",
    title: over.title ?? "Task",
    completed: over.completed ?? false,
    createdAt: over.createdAt ?? 1,
    updatedAt: over.updatedAt ?? 1,
  };
}

describe("addTask (US1)", () => {
  it("FR-001/FR-012: adds the new task at the front (most recent first)", () => {
    const existing = [makeTask({ id: "old", title: "Old" })];
    const next = addTask(existing, "New", 100);
    expect(next).toHaveLength(2);
    expect(next[0].title).toBe("New");
    expect(next[1].id).toBe("old");
  });

  it("does not mutate the input array", () => {
    const existing: Task[] = [];
    addTask(existing, "x");
    expect(existing).toHaveLength(0);
  });

  it("throws on invalid title", () => {
    expect(() => addTask([], "  ")).toThrow();
  });
});

describe("toggleTask (US1)", () => {
  it("FR-003: flips completed and bumps updatedAt", () => {
    const tasks = [makeTask({ id: "a", completed: false, updatedAt: 1 })];
    const next = toggleTask(tasks, "a", 50);
    expect(next[0].completed).toBe(true);
    expect(next[0].updatedAt).toBe(50);
  });

  it("leaves other tasks unchanged", () => {
    const tasks = [makeTask({ id: "a" }), makeTask({ id: "b", completed: true })];
    const next = toggleTask(tasks, "a", 50);
    expect(next[1]).toEqual(tasks[1]);
  });
});

describe("remainingCount (US1)", () => {
  it("FR-009: counts only incomplete tasks", () => {
    const tasks = [
      makeTask({ id: "a", completed: false }),
      makeTask({ id: "b", completed: true }),
      makeTask({ id: "c", completed: false }),
    ];
    expect(remainingCount(tasks)).toBe(2);
  });
});

describe("editTaskTitle (US2)", () => {
  it("FR-004: updates title, bumps updatedAt, preserves completed", () => {
    const tasks = [makeTask({ id: "a", completed: true, updatedAt: 1 })];
    const next = editTaskTitle(tasks, "a", "  Renamed  ", 80);
    expect(next[0].title).toBe("Renamed");
    expect(next[0].completed).toBe(true);
    expect(next[0].updatedAt).toBe(80);
  });

  it("throws on invalid new title", () => {
    const tasks = [makeTask({ id: "a" })];
    expect(() => editTaskTitle(tasks, "a", "")).toThrow();
  });
});

describe("removeTask (US2)", () => {
  it("FR-005: removes the matching task", () => {
    const tasks = [makeTask({ id: "a" }), makeTask({ id: "b" })];
    expect(removeTask(tasks, "a")).toHaveLength(1);
  });

  it("edge case: removing a missing id is a no-op", () => {
    const tasks = [makeTask({ id: "a" })];
    expect(removeTask(tasks, "zzz")).toHaveLength(1);
  });
});

describe("filterTasks (US3)", () => {
  const tasks = [
    makeTask({ id: "a", completed: false }),
    makeTask({ id: "b", completed: true }),
  ];

  it("FR-008: all returns everything", () => {
    expect(filterTasks(tasks, "all")).toHaveLength(2);
  });

  it("FR-008: active returns only incomplete", () => {
    expect(filterTasks(tasks, "active")).toEqual([tasks[0]]);
  });

  it("FR-008: completed returns only completed", () => {
    expect(filterTasks(tasks, "completed")).toEqual([tasks[1]]);
  });
});
