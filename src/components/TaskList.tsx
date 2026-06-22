// TaskList — renders the list of tasks or a friendly empty-state (FR-002, FR-010).

import type { Task } from "../domain/task";
import { TaskItem } from "./TaskItem";

interface TaskListProps {
  tasks: Task[];
  emptyMessage: string;
  onToggle: (id: string) => void;
  onEdit: (id: string, rawTitle: string) => boolean;
  onDelete: (id: string) => void;
}

export function TaskList({
  tasks,
  emptyMessage,
  onToggle,
  onEdit,
  onDelete,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="empty-state" role="status">
        {emptyMessage}
      </p>
    );
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
