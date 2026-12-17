import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  PROJECT_HANDOFF_KEY,
  PROJECT_BRIEF_MAX_LENGTH,
  isProjectHandoff,
  storeProjectHandoff,
  readProjectHandoff,
  clearProjectHandoff,
  type ProjectHandoff,
} from "./project-handoff";

const handoff: ProjectHandoff = {
  version: 1,
  subject: "Project inquiry",
  brief: "Project brief\n\nWebsite development.",
};

beforeEach(() => {
  sessionStorage.clear();
});

afterEach(() => {
  vi.restoreAllMocks();
  sessionStorage.clear();
});

describe("Project handoff validation", () => {
  it("accepts valid project briefs", () => {
    expect(isProjectHandoff(handoff)).toBe(true);
    expect(isProjectHandoff({
      ...handoff,
      brief: "é".repeat(PROJECT_BRIEF_MAX_LENGTH),
    })).toBe(true);
  });

  it.each([
    null,
    undefined,
    "",
    42,
    {},
    { ...handoff, version: 2 },
    { ...handoff, subject: null },
    { ...handoff, subject: "   " },
    { ...handoff, subject: "a".repeat(101) },
    { ...handoff, subject: "Subject\nBcc: other@example.com" },
    { ...handoff, brief: null },
    { ...handoff, brief: "   " },
    { ...handoff, brief: "a".repeat(PROJECT_BRIEF_MAX_LENGTH + 1) },
    { ...handoff, brief: "Invalid\u0000text" },
  ])("rejects malformed or unsafe handoffs", (candidate) => {
    expect(isProjectHandoff(candidate)).toBe(false);
  });
});

describe("Project handoff persistence", () => {
  it("stores, retrieves and clears a completed brief", () => {
    expect(readProjectHandoff()).toBeNull();

    expect(storeProjectHandoff(handoff)).toBe(true);
    expect(readProjectHandoff()).toEqual(handoff);

    clearProjectHandoff();

    expect(readProjectHandoff()).toBeNull();
  });

  it("does not overwrite a valid brief with an invalid handoff", () => {
    expect(storeProjectHandoff(handoff)).toBe(true);
    expect(storeProjectHandoff({
      ...handoff,
      subject: "",
    })).toBe(false);

    expect(readProjectHandoff()).toEqual(handoff);
  });

  it.each(["invalid JSON", "null", "{}"])(
    "rejects invalid stored data",
    value => {
      sessionStorage.setItem(PROJECT_HANDOFF_KEY, value);
      expect(readProjectHandoff()).toBeNull();
    },
  );

  it("handles unavailable storage writes", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    expect(storeProjectHandoff(handoff)).toBe(false);
  });

  it("handles unavailable storage reads", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    expect(readProjectHandoff()).toBeNull();
  });

  it("handles unavailable storage removal", () => {
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    expect(() => clearProjectHandoff()).not.toThrow();
  });
});
