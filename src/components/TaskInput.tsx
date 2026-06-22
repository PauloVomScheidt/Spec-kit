// TaskInput — title entry with inline validation (FR-001, FR-007).

import { useState, type FormEvent } from "react";
import { validateTitle } from "../domain/task";

interface TaskInputProps {
  onAdd: (rawTitle: string) => boolean;
}

export function TaskInput({ onAdd }: TaskInputProps) {
  const [value, setValue] = useState("");
  const [error, setError] = useState<string | null>(null);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validation = validateTitle(value);
    if (!validation.ok) {
      setError(validation.error);
      return;
    }
    const ok = onAdd(value);
    if (ok) {
      setValue("");
      setError(null);
    } else {
      setError("Could not save task. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} aria-label="Add task">
      <label htmlFor="new-task" className="visually-hidden">
        Task title
      </label>
      <input
        id="new-task"
        type="text"
        placeholder="What needs to be done?"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-invalid={error !== null}
        aria-describedby={error ? "new-task-error" : undefined}
      />
      <button type="submit">Add</button>
      {error && (
        <p id="new-task-error" role="alert" className="error">
          {error}
        </p>
      )}
    </form>
  );
}
