import { beforeEach, describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { App } from "../../src/components/App";
import { LocalStorageTaskRepository } from "../../src/storage/localStorageRepo";

beforeEach(() => {
  window.localStorage.clear();
});

async function addTask(user: ReturnType<typeof userEvent.setup>, title: string) {
  await user.type(screen.getByLabelText("Task title"), title);
  await user.click(screen.getByRole("button", { name: "Add" }));
}

describe("App — User Story 1 (capture & complete)", () => {
  it("shows the empty state initially (FR-010)", () => {
    render(<App />);
    expect(screen.getByText(/no tasks yet/i)).toBeInTheDocument();
  });

  it("creates a task and shows it incomplete with remaining count 1", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, "Buy milk");
    expect(screen.getByText("Buy milk")).toBeInTheDocument();
    expect(screen.getByText(/1 task remaining/i)).toBeInTheDocument();
  });

  it("rejects an empty title (FR-001/FR-007)", async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole("button", { name: "Add" }));
    expect(screen.getByRole("alert")).toHaveTextContent(/required/i);
  });

  it("toggles a task complete (count goes to 0)", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, "Buy milk");
    await user.click(screen.getByRole("checkbox"));
    expect(screen.getByText(/0 tasks remaining/i)).toBeInTheDocument();
  });

  it("persists tasks across a remount (FR-006/SC-003)", async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App repository={new LocalStorageTaskRepository()} />);
    await addTask(user, "Persisted task");
    unmount();
    render(<App repository={new LocalStorageTaskRepository()} />);
    expect(screen.getByText("Persisted task")).toBeInTheDocument();
  });
});

describe("App — User Story 2 (organize & edit)", () => {
  it("edits a task title and persists it", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, "Original");
    await user.click(screen.getByRole("button", { name: /edit/i }));
    const editBox = screen.getByLabelText("Edit task title");
    await user.clear(editBox);
    await user.type(editBox, "Renamed");
    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(screen.getByText("Renamed")).toBeInTheDocument();
  });

  it("cancel keeps the original title", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, "KeepMe");
    await user.click(screen.getByRole("button", { name: /edit/i }));
    const editBox = screen.getByLabelText("Edit task title");
    await user.clear(editBox);
    await user.type(editBox, "Discarded");
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.getByText("KeepMe")).toBeInTheDocument();
    expect(screen.queryByText("Discarded")).not.toBeInTheDocument();
  });

  it("deletes a task and updates the count", async () => {
    const user = userEvent.setup();
    render(<App />);
    await addTask(user, "Trash me");
    await user.click(screen.getByRole("button", { name: /delete/i }));
    expect(screen.queryByText("Trash me")).not.toBeInTheDocument();
    expect(screen.getByText(/0 tasks remaining/i)).toBeInTheDocument();
  });
});

describe("App — User Story 3 (filter & review)", () => {
  async function seedMixed(user: ReturnType<typeof userEvent.setup>) {
    await addTask(user, "Active one");
    await addTask(user, "Done one");
    // Complete "Done one": find its row and click its checkbox.
    const doneRow = screen.getByText("Done one").closest("li")!;
    await user.click(within(doneRow).getByRole("checkbox"));
  }

  it("Active shows only incomplete tasks (FR-008)", async () => {
    const user = userEvent.setup();
    render(<App />);
    await seedMixed(user);
    await user.click(screen.getByRole("button", { name: "Active" }));
    expect(screen.getByText("Active one")).toBeInTheDocument();
    expect(screen.queryByText("Done one")).not.toBeInTheDocument();
  });

  it("Completed shows only completed tasks (FR-008)", async () => {
    const user = userEvent.setup();
    render(<App />);
    await seedMixed(user);
    await user.click(screen.getByRole("button", { name: "Completed" }));
    expect(screen.getByText("Done one")).toBeInTheDocument();
    expect(screen.queryByText("Active one")).not.toBeInTheDocument();
  });

  it("All shows every task (FR-008)", async () => {
    const user = userEvent.setup();
    render(<App />);
    await seedMixed(user);
    await user.click(screen.getByRole("button", { name: "Active" }));
    await user.click(screen.getByRole("button", { name: "All" }));
    expect(screen.getByText("Active one")).toBeInTheDocument();
    expect(screen.getByText("Done one")).toBeInTheDocument();
  });
});
