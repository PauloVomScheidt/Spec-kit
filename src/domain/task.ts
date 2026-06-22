// Task entity, factory, and validation rules.
// Pure, framework-agnostic — see specs/001-task-management/data-model.md.

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
  updatedAt: number;
}

export const MAX_TITLE_LENGTH = 256;

export type TitleValidation =
  | { ok: true; value: string }
  | { ok: false; error: string };

/**
 * Validate and normalize a task title (VR-1, VR-2, VR-3).
 * Returns the trimmed value on success, or an error message.
 */
export function validateTitle(raw: string): TitleValidation {
  const value = raw.trim();
  if (value.length === 0) {
    return { ok: false, error: "Title is required." };
  }
  if (value.length > MAX_TITLE_LENGTH) {
    return {
      ok: false,
      error: `Title must be ${MAX_TITLE_LENGTH} characters or fewer.`,
    };
  }
  return { ok: true, value };
}

function generateId(): string {
  // crypto.randomUUID is available in modern browsers and Node 19+.
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  // Fallback for environments without crypto.randomUUID.
  return `t-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

/**
 * Create a new Task from a raw title. Throws if the title is invalid (VR-1, VR-2).
 * The caller (UI) should validate first via validateTitle to show a friendly message.
 */
export function createTask(rawTitle: string, now: number = Date.now()): Task {
  const validation = validateTitle(rawTitle);
  if (!validation.ok) {
    throw new Error(validation.error);
  }
  return {
    id: generateId(),
    title: validation.value,
    completed: false,
    createdAt: now,
    updatedAt: now,
  };
}
