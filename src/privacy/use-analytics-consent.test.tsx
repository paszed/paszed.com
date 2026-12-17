import { act, renderHook } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ANALYTICS_PREFERENCE_KEY, setAnalyticsEnabled } from "./analytics-policy";
import { useAnalyticsConsent } from "./use-analytics-consent";

describe("useAnalyticsConsent", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    sessionStorage.clear();
  });

  it("defaults to disabled without consent", () => {
    const { result } = renderHook(useAnalyticsConsent);
    expect(result.current).toBe(false);
  });

  it("reacts to granting and withdrawing consent", () => {
    const { result } = renderHook(useAnalyticsConsent);
    act(() => { setAnalyticsEnabled(true); });
    expect(result.current).toBe(true);
    act(() => { setAnalyticsEnabled(false); });
    expect(result.current).toBe(false);
  });

  it("synchronizes preferences changed in another tab", () => {
    const { result } = renderHook(useAnalyticsConsent);
    act(() => {
      localStorage.setItem(ANALYTICS_PREFERENCE_KEY, "enabled");
      window.dispatchEvent(new StorageEvent("storage", {
        key: ANALYTICS_PREFERENCE_KEY,
        newValue: "enabled",
      }));
    });
    expect(result.current).toBe(true);
    act(() => {
      localStorage.removeItem(ANALYTICS_PREFERENCE_KEY);
      window.dispatchEvent(new StorageEvent("storage", {
        key: ANALYTICS_PREFERENCE_KEY,
        newValue: null,
      }));
    });
    expect(result.current).toBe(false);
  });

  it("removes both subscriptions on unmount", () => {
    const add = vi.spyOn(window, "addEventListener");
    const remove = vi.spyOn(window, "removeEventListener");
    const { unmount } = renderHook(useAnalyticsConsent);
    const privacy = add.mock.calls.find(([name]) => name === "paszed:privacy:change");
    const storage = add.mock.calls.find(([name]) => name === "storage");
    expect(privacy).toBeDefined();
    expect(storage).toBeDefined();
    unmount();
    expect(remove).toHaveBeenCalledWith("paszed:privacy:change", privacy![1]);
    expect(remove).toHaveBeenCalledWith("storage", storage![1]);
  });

  it("never enables analytics during server rendering", () => {
    localStorage.setItem(ANALYTICS_PREFERENCE_KEY, "enabled");
    function Probe() {
      return <span>{String(useAnalyticsConsent())}</span>;
    }
    expect(renderToStaticMarkup(<Probe />)).toBe("<span>false</span>");
  });
});
