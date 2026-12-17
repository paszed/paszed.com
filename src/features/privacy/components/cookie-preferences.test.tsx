// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { getCookiePreferences } from "@/content/cookie-preferences";
import {
  ANALYTICS_SESSION_KEYS,
  isAnalyticsEnabled,
  setAnalyticsEnabled,
} from "@/privacy/analytics-policy";
import { CookiePreferences } from "./cookie-preferences";

const copy = getCookiePreferences("en");

function openPreferences() {
  render(<CookiePreferences locale="en" />);
  fireEvent.click(screen.getByRole("button", { name: copy.trigger }));
}

describe("cookie preferences", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("opens with analytics disabled and no unsaved changes", () => {
    openPreferences();
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false");
    expect((screen.getByRole("button", { name: copy.save }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("saves explicit permission", () => {
    openPreferences();
    fireEvent.click(screen.getByRole("switch"));
    expect(isAnalyticsEnabled()).toBe(false);
    fireEvent.click(screen.getByRole("button", { name: copy.save }));
    expect(isAnalyticsEnabled()).toBe(true);
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("status").textContent).toBe(copy.status.saved);
  });

  it("rejects optional analytics", () => {
    setAnalyticsEnabled(true);
    openPreferences();
    fireEvent.click(screen.getByRole("button", { name: copy.reject }));
    expect(isAnalyticsEnabled()).toBe(false);
    expect(screen.queryByRole("dialog")).toBeNull();
  });

  it("discards unsaved changes when closed", () => {
    openPreferences();
    fireEvent.click(screen.getByRole("switch"));
    fireEvent.click(screen.getByRole("button", { name: copy.closeLabel }));
    fireEvent.click(screen.getByRole("button", { name: copy.trigger }));
    expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false");
  });

  it("expands and collapses each preference section", () => {
    openPreferences();
    for (const section of [copy.essential, copy.analytics, copy.storage]) {
      const button = screen.getByRole("button", { name: new RegExp(section.title) });
      expect(button.getAttribute("aria-expanded")).toBe("false");
      fireEvent.click(button);
      expect(button.getAttribute("aria-expanded")).toBe("true");
      fireEvent.click(button);
      expect(button.getAttribute("aria-expanded")).toBe("false");
    }
  });

  it("clears analytics session data without changing consent", () => {
    setAnalyticsEnabled(true);
    sessionStorage.setItem(ANALYTICS_SESSION_KEYS[0], "session");
    openPreferences();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(copy.storage.title) }));
    fireEvent.click(screen.getByRole("button", { name: copy.storage.clear }));
    expect(sessionStorage.getItem(ANALYTICS_SESSION_KEYS[0])).toBeNull();
    expect(isAnalyticsEnabled()).toBe(true);
    expect(screen.getByRole("status").textContent).toBe(copy.status.cleared);
    expect((screen.getByRole("button", { name: copy.storage.clear }) as HTMLButtonElement).disabled).toBe(true);
  });

  it("reports storage clearance failure", () => {
    sessionStorage.setItem(ANALYTICS_SESSION_KEYS[0], "session");
    openPreferences();
    fireEvent.click(screen.getByRole("button", { name: new RegExp(copy.storage.title) }));
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    fireEvent.click(screen.getByRole("button", { name: copy.storage.clear }));
    expect(screen.getByRole("status").textContent).toBe(copy.status.error);
  });

  it("keeps the dialog open when saving fails", () => {
    openPreferences();
    fireEvent.click(screen.getByRole("switch"));
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });
    fireEvent.click(screen.getByRole("button", { name: copy.save }));
    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(screen.getByRole("status").textContent).toBe(copy.status.error);
    fireEvent.click(screen.getByRole("switch"));
    expect(screen.getByRole("status").textContent).toBe("");
  });

  it("supports opening preferences through the application event", () => {
    render(<CookiePreferences locale="en" />);
    act(() => {
      window.dispatchEvent(new Event("paszed:open-privacy-preferences"));
    });
    expect(screen.getByRole("dialog")).toBeTruthy();
  });
});
