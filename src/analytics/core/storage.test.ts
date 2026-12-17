// @vitest-environment jsdom

import { afterEach, describe, expect, it, vi } from "vitest";
import { readAnalyticsStorage, writeAnalyticsStorage } from "./storage";

describe("analytics storage", () => {
  afterEach(() => {
    vi.restoreAllMocks();
    sessionStorage.clear();
  });

  it("writes and reads stored values", () => {
    expect(writeAnalyticsStorage("test", "value")).toBe(true);
    expect(readAnalyticsStorage("test")).toBe("value");
  });

  it("returns null for missing values", () => {
    expect(readAnalyticsStorage("missing")).toBeNull();
  });

  it("isolates storage read failures", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Denied", "SecurityError");
    });
    expect(readAnalyticsStorage("test")).toBeNull();
  });

  it("isolates storage write failures", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Quota exceeded", "QuotaExceededError");
    });
    expect(writeAnalyticsStorage("test", "value")).toBe(false);
  });

  it("handles inaccessible session storage", () => {
    vi.spyOn(window, "sessionStorage", "get").mockImplementation(() => {
      throw new DOMException("Denied", "SecurityError");
    });
    expect(readAnalyticsStorage("test")).toBeNull();
    expect(writeAnalyticsStorage("test", "value")).toBe(false);
  });
});
