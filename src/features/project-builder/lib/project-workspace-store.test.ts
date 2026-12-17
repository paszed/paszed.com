import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createProjectDraft } from "../domain/draft";
import {
  getWorkspaceSnapshot,
  getWorkspaceServerSnapshot,
  subscribeWorkspace,
  writeWorkspace,
} from "./project-workspace-store";
import type { ProjectWorkspaceState } from "./project-workspace-storage";

const state: ProjectWorkspaceState = {
  draft: {
    ...createProjectDraft(),
    notes: "Keep these project details.",
  },
  current: "type",
  editing: null,
};

beforeEach(() => {
  writeWorkspace(null);
});

afterEach(() => {
  vi.restoreAllMocks();
  writeWorkspace(null);
});

describe("Project workspace store", () => {
  it("starts without browser data during server rendering", () => {
    expect(getWorkspaceServerSnapshot()).toBeNull();
  });

  it("notifies subscribers and removes subscriptions correctly", () => {
    const listener = vi.fn();
    const unsubscribe = subscribeWorkspace(listener);

    writeWorkspace(state);

    expect(listener).toHaveBeenCalledOnce();
    expect(getWorkspaceSnapshot()).toBe(JSON.stringify(state));

    window.dispatchEvent(new Event("storage"));
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();

    writeWorkspace(null);
    window.dispatchEvent(new Event("storage"));

    expect(listener).toHaveBeenCalledTimes(2);
    expect(getWorkspaceSnapshot()).toBeNull();
  });

  it("keeps the in-memory draft when persistence fails", () => {
    const spy = vi.spyOn(Storage.prototype, "setItem")
      .mockImplementation(() => {
        throw new Error("Storage unavailable");
      });

    writeWorkspace(state);

    expect(getWorkspaceSnapshot()).toBe(JSON.stringify(state));

    spy.mockRestore();

    writeWorkspace(state);

    expect(getWorkspaceSnapshot()).toBe(JSON.stringify(state));
  });

  it("uses the last known state when reading storage fails", () => {
    writeWorkspace(state);

    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    expect(getWorkspaceSnapshot()).toBe(JSON.stringify(state));
  });

  it("resets the in-memory draft when storage removal fails", () => {
    writeWorkspace(state);

    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    writeWorkspace(null);

    expect(getWorkspaceSnapshot()).toBeNull();
  });
});
