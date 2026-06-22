// TaskItem — display, toggle, edit (save/cancel), and delete a task
// (FR-002, FR-003, FR-004, FR-005).

import { useState } from "react";
import type { Task } from "../domain/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onEdit: (id: string, rawTitle: string) => boolean;
  onDelete: (id: string) => void;
}

export function TaskItem({ task, onToggle, onEdit, onDelete }: TaskItemProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(task.title);

  function startEdit() {
    setDraft(task.title);
    setEditing(true);
  }

  function save() {
    const ok = onEdit(task.id, draft);
    if (ok) setEditing(false);
  }

  function cancel() {
    setDraft(task.title); // restore original (acceptance: cancel preserves title)
    setEditing(false);
  }

  if (editing) {
    return (
      <li className="task-item">
        <input
          type="text"
          value={draft}
          aria-label="Edit task title"
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") save();
            if (e.key === "Escape") cancel();
          }}
          autoFocus
        />
        <button type="button" onClick={save}>
          Save
        </button>
        <button type="button" onClick={cancel}>
          Cancel
        </button>
      </li>
    );
  }

  return (
    <li className="task-item">
      <label>
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Mark "${task.title}" as ${task.completed ? "incomplete" : "complete"}`}
        />
        <span className={task.completed ? "task-title done" : "task-title"}>
          {task.title}
        </span>
      </label>
      <button type="button" onClick={startEdit} aria-label={`Edit "${task.title}"`}>
        Edit
      </button>
      <button type="button" onClick={() => onDelete(task.id)} aria-label={`Delete "${task.title}"`}>
        Delete
      </button>
    </li>
  );
}
