// @vitest-environment jsdom

import "@testing-library/jest-dom/vitest";
import { cleanup, render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { GlobalRecovery } from "./global-recovery";

vi.mock("@/providers/theme-provider", () => ({
  ThemeProvider: ({ children }: { children: React.ReactNode }) => children,
}));

afterEach(() => {
  cleanup();
  window.history.replaceState({}, "", "/");
  document.documentElement.lang = "en";
});

describe("GlobalRecovery client locale", () => {
  it.each([
    ["/", "en"],
    ["/en/missing", "en"],
    ["/de/missing", "de"],
    ["/hu/missing", "hu"],
    ["/unknown", "en"],
  ])("synchronizes %s to %s", (pathname, locale) => {
    window.history.replaceState({}, "", pathname);

    render(<GlobalRecovery reason="not_found" fullScreen />);

    expect(document.documentElement.lang).toBe(locale);
  });
});
