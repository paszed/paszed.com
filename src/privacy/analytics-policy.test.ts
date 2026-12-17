import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  ANALYTICS_PREFERENCE_KEY,
  ANALYTICS_SESSION_KEYS,
  clearAnalyticsSession,
  hasAnalyticsPreference,
  hasAnalyticsSessionData,
  isAnalyticsEnabled,
  setAnalyticsEnabled,
} from "./analytics-policy";

describe("analytics privacy policy", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it("defaults to disabled without an explicit preference", () => {
    expect(isAnalyticsEnabled()).toBe(false);
    expect(hasAnalyticsPreference()).toBe(false);
    expect(hasAnalyticsSessionData()).toBe(false);
  });

  it("persists permission and dispatches a privacy change", () => {
    const listener = vi.fn();
    window.addEventListener("paszed:privacy:change", listener);
    try {
      expect(setAnalyticsEnabled(true)).toBe(true);
      expect(isAnalyticsEnabled()).toBe(true);
      expect(hasAnalyticsPreference()).toBe(true);
      expect(localStorage.getItem(ANALYTICS_PREFERENCE_KEY)).toBe("enabled");
      expect(listener).toHaveBeenCalledTimes(1);
    } finally {
      window.removeEventListener("paszed:privacy:change", listener);
    }
  });

  it("rejects unknown preference values", () => {
    localStorage.setItem(ANALYTICS_PREFERENCE_KEY, "unknown");
    expect(isAnalyticsEnabled()).toBe(false);
  });

  it("persists opt-out and removes every analytics session key", () => {
    for (const key of ANALYTICS_SESSION_KEYS) sessionStorage.setItem(key, "value");
    sessionStorage.setItem("unrelated", "keep");
    expect(hasAnalyticsSessionData()).toBe(true);
    expect(setAnalyticsEnabled(false)).toBe(true);
    expect(isAnalyticsEnabled()).toBe(false);
    expect(hasAnalyticsPreference()).toBe(true);
    expect(hasAnalyticsSessionData()).toBe(false);
    expect(localStorage.getItem(ANALYTICS_PREFERENCE_KEY)).toBe("disabled");
    expect(sessionStorage.getItem("unrelated")).toBe("keep");
  });

  it("clears session data without changing consent", () => {
    setAnalyticsEnabled(true);
    sessionStorage.setItem(ANALYTICS_SESSION_KEYS[0], "session");
    expect(clearAnalyticsSession()).toBe(true);
    expect(hasAnalyticsSessionData()).toBe(false);
    expect(isAnalyticsEnabled()).toBe(true);
  });

  it("fails closed when storage reads fail", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    expect(isAnalyticsEnabled()).toBe(false);
    expect(hasAnalyticsPreference()).toBe(false);
    expect(hasAnalyticsSessionData()).toBe(false);
  });

  it("reports failed preference writes", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    expect(setAnalyticsEnabled(true)).toBe(false);
  });

  it("reports failed session clearance", () => {
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    expect(clearAnalyticsSession()).toBe(false);
  });

  it("preserves opt-out even when historical clearance fails", () => {
    setAnalyticsEnabled(true);
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    expect(setAnalyticsEnabled(false)).toBe(true);
    expect(isAnalyticsEnabled()).toBe(false);
  });

  it("fails safely outside the browser", () => {
    vi.stubGlobal("window", undefined);
    expect(isAnalyticsEnabled()).toBe(false);
    expect(hasAnalyticsPreference()).toBe(false);
    expect(hasAnalyticsSessionData()).toBe(false);
    expect(clearAnalyticsSession()).toBe(false);
    expect(setAnalyticsEnabled(true)).toBe(false);
  });
});
