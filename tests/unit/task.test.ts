import { describe, it, expect } from "vitest";
import { createTask, validateTitle, MAX_TITLE_LENGTH } from "../../src/domain/task";

describe("validateTitle", () => {
  it("VR-1: rejects an empty title", () => {
    expect(validateTitle("")).toEqual({ ok: false, error: expect.any(String) });
  });

  it("VR-1: rejects a whitespace-only title", () => {
    expect(validateTitle("   ")).toMatchObject({ ok: false });
  });

  it("VR-3: trims surrounding whitespace on success", () => {
    expect(validateTitle("  Buy milk  ")).toEqual({ ok: true, value: "Buy milk" });
  });

  it("VR-2: accepts a title at the max length", () => {
    const title = "a".repeat(MAX_TITLE_LENGTH);
    expect(validateTitle(title)).toEqual({ ok: true, value: title });
  });

  it("VR-2: rejects a title over the max length", () => {
    const title = "a".repeat(MAX_TITLE_LENGTH + 1);
    expect(validateTitle(title)).toMatchObject({ ok: false });
  });
});

describe("createTask", () => {
  it("creates an incomplete task with trimmed title and timestamps", () => {
    const now = 1000;
    const task = createTask("  Write tests  ", now);
    expect(task.title).toBe("Write tests");
    expect(task.completed).toBe(false);
    expect(task.createdAt).toBe(now);
    expect(task.updatedAt).toBe(now);
    expect(task.id).toBeTruthy();
  });

  it("VR-4: generates unique ids", () => {
    const a = createTask("a");
    const b = createTask("b");
    expect(a.id).not.toBe(b.id);
  });

  it("throws on an invalid title", () => {
    expect(() => createTask("   ")).toThrow();
  });

  it("VR-5: updatedAt >= createdAt", () => {
    const task = createTask("ok", 500);
    expect(task.updatedAt).toBeGreaterThanOrEqual(task.createdAt);
  });
});
