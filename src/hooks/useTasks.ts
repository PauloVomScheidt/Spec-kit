// useTasks — wires the repository (load/save) with the pure domain operations.

import { useCallback, useEffect, useMemo, useState } from "react";
import type { Task } from "../domain/task";
import {
  addTask as addTaskOp,
  editTaskTitle as editTitleOp,
  filterTasks,
  remainingCount as remainingCountOp,
  removeTask as removeTaskOp,
  toggleTask as toggleTaskOp,
  type Filter,
} from "../domain/taskList";
import { LocalStorageTaskRepository } from "../storage/localStorageRepo";
import type { TaskRepository } from "../storage/taskRepository";

const defaultRepo = (): TaskRepository => new LocalStorageTaskRepository();

export interface UseTasks {
  tasks: Task[];
  filter: Filter;
  visibleTasks: Task[];
  remaining: number;
  error: string | null;
  setFilter: (f: Filter) => void;
  addTask: (rawTitle: string) => boolean;
  toggleTask: (id: string) => void;
  editTaskTitle: (id: string, rawTitle: string) => boolean;
  removeTask: (id: string) => void;
}

export function useTasks(repo: TaskRepository = defaultRepo()): UseTasks {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [filter, setFilter] = useState<Filter>("all");
  const [error, setError] = useState<string | null>(null);

  // Initial load.
  useEffect(() => {
    try {
      setTasks(repo.load());
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load tasks.");
    }
    // repo is stable for the app's lifetime; load once on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Persist then commit to state (persist-then-acknowledge, FR-011).
  // Returns true on success, false if persistence failed (state untouched).
  const persist = useCallback(
    (next: Task[]): boolean => {
      try {
        repo.save(next);
        setTasks(next);
        setError(null);
        return true;
      } catch (e) {
        setError(e instanceof Error ? e.message : "Failed to save tasks.");
        return false;
      }
    },
    [repo],
  );

  const addTask = useCallback(
    (rawTitle: string): boolean => {
      try {
        return persist(addTaskOp(tasks, rawTitle));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Invalid task.");
        return false;
      }
    },
    [persist, tasks],
  );

  const toggleTask = useCallback(
    (id: string) => {
      persist(toggleTaskOp(tasks, id));
    },
    [persist, tasks],
  );

  const editTaskTitle = useCallback(
    (id: string, rawTitle: string): boolean => {
      try {
        return persist(editTitleOp(tasks, id, rawTitle));
      } catch (e) {
        setError(e instanceof Error ? e.message : "Invalid task.");
        return false;
      }
    },
    [persist, tasks],
  );

  const removeTask = useCallback(
    (id: string) => {
      persist(removeTaskOp(tasks, id));
    },
    [persist, tasks],
  );

  const visibleTasks = useMemo(() => filterTasks(tasks, filter), [tasks, filter]);
  const remaining = useMemo(() => remainingCountOp(tasks), [tasks]);

  return {
    tasks,
    filter,
    visibleTasks,
    remaining,
    error,
    setFilter,
    addTask,
    toggleTask,
    editTaskTitle,
    removeTask,
  };
}
