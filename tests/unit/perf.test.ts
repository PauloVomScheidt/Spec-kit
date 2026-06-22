import { describe, it, expect } from "vitest";
import { addTask, filterTasks, remainingCount } from "../../src/domain/taskList";
import type { Task } from "../../src/domain/task";

describe("performance with 500 tasks (SC-004, edge case)", () => {
  it("handles 500 tasks well under 1s", () => {
    let tasks: Task[] = [];
    const t0 = performance.now();
    for (let i = 0; i < 500; i++) tasks = addTask(tasks, "Task " + i, i);
    const active = filterTasks(tasks, "active");
    const remaining = remainingCount(tasks);
    const elapsed = performance.now() - t0;
    expect(tasks).toHaveLength(500);
    expect(active).toHaveLength(500);
    expect(remaining).toBe(500);
    expect(elapsed).toBeLessThan(1000);
    console.log(`[perf] built+filtered 500 tasks in ${elapsed.toFixed(2)}ms`);
  });
});
