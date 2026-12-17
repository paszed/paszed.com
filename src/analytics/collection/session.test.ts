// @vitest-environment jsdom

import { beforeEach, describe, expect, it, vi } from "vitest";
import { startSession } from "./session";
import { getSessionId } from "../session";
import { track } from "../core/client";
import { readAnalyticsStorage, writeAnalyticsStorage } from "../core/storage";

vi.mock("../session", () => ({ getSessionId: vi.fn() }));
vi.mock("../core/client", () => ({ track: vi.fn() }));
vi.mock("../core/storage", () => ({
  readAnalyticsStorage: vi.fn(),
  writeAnalyticsStorage: vi.fn(),
}));

describe("startSession", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    vi.mocked(getSessionId).mockReturnValue("session-id");
    vi.mocked(readAnalyticsStorage).mockReturnValue(null);
    vi.mocked(writeAnalyticsStorage).mockReturnValue(true);
  });

  it("starts a new analytics session", () => {
    startSession("/en");
    expect(writeAnalyticsStorage).toHaveBeenCalledExactlyOnceWith(
      "paszed:analytics:started", "1",
    );
    expect(track).toHaveBeenCalledExactlyOnceWith({
      type: "session_start", path: "/en",
    });
  });

  it("resumes an existing session", () => {
    vi.mocked(readAnalyticsStorage).mockReturnValue("1");
    startSession("/en/about");
    expect(writeAnalyticsStorage).not.toHaveBeenCalled();
    expect(track).toHaveBeenCalledExactlyOnceWith({
      type: "session_resume", path: "/en/about",
    });
  });

  it("isolates session initialization failures", () => {
    vi.mocked(getSessionId).mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    expect(() => startSession("/en")).not.toThrow();
    expect(readAnalyticsStorage).not.toHaveBeenCalled();
    expect(track).not.toHaveBeenCalled();
  });

  it("does not track a session that could not be persisted", () => {
    vi.mocked(writeAnalyticsStorage).mockReturnValue(false);
    startSession("/en");
    expect(track).not.toHaveBeenCalled();
  });
});

it("does not start a session without a session identifier", () => {
  vi.mocked(getSessionId).mockReturnValueOnce(null);

  startSession("/en");

  expect(track).not.toHaveBeenCalled();
  expect(readAnalyticsStorage).not.toHaveBeenCalled();
  expect(writeAnalyticsStorage).not.toHaveBeenCalled();
});
