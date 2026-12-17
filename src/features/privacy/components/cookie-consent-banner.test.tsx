import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { usePathname } from "next/navigation";
import { useLocale } from "@/i18n/locale-provider";
import { useConnectivity } from "@/hooks/use-connectivity";
import { cookieBannerContent } from "@/content/cookie-preferences/banner";
import {
  ANALYTICS_PREFERENCE_KEY,
  ANALYTICS_SESSION_KEYS,
  isAnalyticsEnabled,
  setAnalyticsEnabled,
} from "@/privacy/analytics-policy";
import { CookieConsentBanner } from "./cookie-consent-banner";

vi.mock("next/navigation", () => ({
  usePathname: vi.fn(),
}));

vi.mock("@/i18n/locale-provider", () => ({
  useLocale: vi.fn(),
}));

vi.mock("@/hooks/use-connectivity", () => ({
  useConnectivity: vi.fn(),
}));

const copy = cookieBannerContent.en;

function banner() {
  return screen.queryByRole("region", { name: copy.title });
}

describe("Cookie consent banner", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    vi.mocked(usePathname).mockReturnValue("/");
    vi.mocked(useLocale).mockReturnValue("en");
    vi.mocked(useConnectivity).mockReturnValue(true);
  });

  afterEach(() => {
    cleanup();
    vi.restoreAllMocks();
  });

  it("does not display an unresolved preference during server rendering", () => {
    expect(renderToString(<CookieConsentBanner />)).toBe("");
  });

  it("requests a choice without enabling analytics", () => {
    render(<CookieConsentBanner />);

    expect(banner()).toBeInTheDocument();
    expect(isAnalyticsEnabled()).toBe(false);
    expect(screen.getByRole("link", { name: copy.manage })).toHaveAttribute("href", "/cookies");
  });

  it.each(["enabled", "disabled"])("respects a stored %s preference", (value) => {
    localStorage.setItem(ANALYTICS_PREFERENCE_KEY, value);
    render(<CookieConsentBanner />);

    expect(banner()).not.toBeInTheDocument();
  });

  it("requests a valid preference when stored data is unrecognized", () => {
    localStorage.setItem(ANALYTICS_PREFERENCE_KEY, "unknown");
    render(<CookieConsentBanner />);

    expect(banner()).toBeInTheDocument();
    expect(isAnalyticsEnabled()).toBe(false);
  });

  it("persists acceptance and dismisses the banner", () => {
    render(<CookieConsentBanner />);
    fireEvent.click(screen.getByRole("button", { name: copy.accept }));

    expect(isAnalyticsEnabled()).toBe(true);
    expect(banner()).not.toBeInTheDocument();
  });

  it("persists rejection and clears analytics session data", () => {
    for (const key of ANALYTICS_SESSION_KEYS) {
      sessionStorage.setItem(key, "fixture");
    }

    render(<CookieConsentBanner />);
    fireEvent.click(screen.getByRole("button", { name: copy.decline }));

    expect(localStorage.getItem(ANALYTICS_PREFERENCE_KEY)).toBe("disabled");
    expect(isAnalyticsEnabled()).toBe(false);
    expect(banner()).not.toBeInTheDocument();

    for (const key of ANALYTICS_SESSION_KEYS) {
      expect(sessionStorage.getItem(key)).toBeNull();
    }
  });

  it("responds to changes from the preferences page", () => {
    render(<CookieConsentBanner />);

    act(() => {
      setAnalyticsEnabled(false);
    });

    expect(banner()).not.toBeInTheDocument();
  });

  it("responds to preference changes in another tab", () => {
    render(<CookieConsentBanner />);

    act(() => {
      localStorage.setItem(ANALYTICS_PREFERENCE_KEY, "disabled");
      window.dispatchEvent(new StorageEvent("storage", {
        key: ANALYTICS_PREFERENCE_KEY,
      }));
    });

    expect(banner()).not.toBeInTheDocument();
  });

  it("fails closed when preference storage is unavailable", () => {
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("Storage unavailable");
    });

    render(<CookieConsentBanner />);
    fireEvent.click(screen.getByRole("button", { name: copy.accept }));

    expect(screen.getByRole("status")).toHaveTextContent(copy.failed);
    expect(isAnalyticsEnabled()).toBe(false);

    fireEvent.click(screen.getByRole("button", { name: copy.decline }));

    expect(banner()).not.toBeInTheDocument();
    expect(isAnalyticsEnabled()).toBe(false);
  });

  it.each(["/cookies", "/en/cookies"])("does not interrupt preferences at %s", (path) => {
    vi.mocked(usePathname).mockReturnValue(path);
    render(<CookieConsentBanner />);

    expect(banner()).not.toBeInTheDocument();
  });

  it("does not compete with the offline notification", () => {
    vi.mocked(useConnectivity).mockReturnValue(false);
    const { rerender } = render(<CookieConsentBanner />);

    expect(banner()).not.toBeInTheDocument();

    vi.mocked(useConnectivity).mockReturnValue(true);
    rerender(<CookieConsentBanner />);

    expect(banner()).toBeInTheDocument();
  });

  it.each(["de", "hu"] as const)("localizes the banner and destination for %s", (locale) => {
    vi.mocked(useLocale).mockReturnValue(locale);
    render(<CookieConsentBanner />);

    const translated = cookieBannerContent[locale];

    expect(screen.getByRole("region", { name: translated.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: translated.manage }))
      .toHaveAttribute("href", `/${locale}/cookies`);
  });
});
