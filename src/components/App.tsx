// App — shell that composes input, filter, list, and the remaining count.

import { useTasks } from "../hooks/useTasks";
import type { TaskRepository } from "../storage/taskRepository";
import { FilterBar } from "./FilterBar";
import { TaskInput } from "./TaskInput";
import { TaskList } from "./TaskList";

interface AppProps {
  // Injectable for tests; defaults to the localStorage repository in useTasks.
  repository?: TaskRepository;
}

const EMPTY_MESSAGES: Record<string, string> = {
  all: "No tasks yet. Add your first one above!",
  active: "Nothing left to do. Nice work!",
  completed: "No completed tasks yet.",
};

export function App({ repository }: AppProps) {
  const {
    filter,
    visibleTasks,
    remaining,
    error,
    setFilter,
    addTask,
    toggleTask,
    editTaskTitle,
    removeTask,
  } = useTasks(repository);

  return (
    <main className="app">
      <h1>TaskFlow</h1>

      <TaskInput onAdd={addTask} />

      {error && (
        <p role="alert" className="error">
          {error}
        </p>
      )}

      <FilterBar filter={filter} onChange={setFilter} />

      <TaskList
        tasks={visibleTasks}
        emptyMessage={EMPTY_MESSAGES[filter]}
        onToggle={toggleTask}
        onEdit={editTaskTitle}
        onDelete={removeTask}
      />

      <p className="remaining" aria-live="polite">
        {remaining} {remaining === 1 ? "task" : "tasks"} remaining
      </p>
    </main>
  );
}
