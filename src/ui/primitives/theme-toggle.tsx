"use client";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

import { track } from "@/analytics";
import { transitionTheme } from "./transition-theme";

const emptySubscribe = () => () => {};

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  if (!mounted) {
    return (
      <button
        data-analytics-id="preferences.theme.toggle"
        type="button"
        aria-label="Toggle theme"
        disabled
        className="inline-flex size-11 items-center justify-center rounded-md border border-border text-fg-muted opacity-70"
      >
        <Moon aria-hidden="true" className="size-5" strokeWidth={1.5} />
      </button>
    );
  }

  const isDark = resolvedTheme === "dark";
  const nextTheme = isDark ? "light" : "dark";

  return (
    <button
      data-analytics-id="preferences.theme.toggle"
      type="button"
      onClick={() => {
        void track({
          type: "theme_change",
          path: window.location.pathname,
          context: {
            metadata: {
              fromTheme: resolvedTheme,
              toTheme: nextTheme,
            },
          },
        });
        transitionTheme(() => setTheme(nextTheme));
      }}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex size-11 items-center justify-center rounded-md border border-border text-fg-muted transition-colors hover:bg-surface hover:text-fg"
    >
      {isDark ? (
        <Sun aria-hidden="true" className="size-5" strokeWidth={1.5} />
      ) : (
        <Moon aria-hidden="true" className="size-5" strokeWidth={1.5} />
      )}
    </button>
  );
}
