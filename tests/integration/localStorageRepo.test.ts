import { beforeEach, describe, it, expect, vi } from "vitest";
import {
  LocalStorageTaskRepository,
  STORAGE_KEY,
} from "../../src/storage/localStorageRepo";
import { RepositoryError } from "../../src/storage/taskRepository";
import { createTask, type Task } from "../../src/domain/task";

describe("LocalStorageTaskRepository", () => {
  beforeEach(() => {
    window.localStorage.clear();
    vi.restoreAllMocks();
  });

  it("RC-1: load returns [] when nothing is stored", () => {
    const repo = new LocalStorageTaskRepository();
    expect(repo.load()).toEqual([]);
  });

  it("RC-2 / RC-6: save then load round-trips the data (no loss)", () => {
    const repo = new LocalStorageTaskRepository();
    const tasks: Task[] = [createTask("a", 1), createTask("b", 2)];
    repo.save(tasks);
    expect(repo.load()).toEqual(tasks);
  });

  it("RC-3: load throws RepositoryError on corrupt JSON", () => {
    window.localStorage.setItem(STORAGE_KEY, "{not valid json");
    const repo = new LocalStorageTaskRepository();
    expect(() => repo.load()).toThrow(RepositoryError);
  });

  it("RC-3: load throws RepositoryError on wrong shape", () => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify([{ nope: true }]));
    const repo = new LocalStorageTaskRepository();
    expect(() => repo.load()).toThrow(RepositoryError);
  });

  it("RC-4: save commits before returning", () => {
    const repo = new LocalStorageTaskRepository();
    const tasks = [createTask("persist-me", 1)];
    repo.save(tasks);
    expect(window.localStorage.getItem(STORAGE_KEY)).toContain("persist-me");
  });

  it("RC-5: save throws RepositoryError when the store fails", () => {
    const failing: Storage = {
      ...window.localStorage,
      getItem: () => null,
      setItem: () => {
        throw new Error("QuotaExceeded");
      },
    } as unknown as Storage;
    const repo = new LocalStorageTaskRepository(failing);
    expect(() => repo.save([createTask("x", 1)])).toThrow(RepositoryError);
  });
});
