"use client";

import { useSyncExternalStore } from "react";
import { Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

import { track } from "@/analytics";
import { transitionTheme } from "./transition-theme";

const emptySubscribe = () => () => {};

type ThemeToggleProps = {
  size?: "compact" | "standard";
  lightLabel?: string;
  darkLabel?: string;
};

export function ThemeToggle({
  size = "standard",
  lightLabel = "Switch to light theme",
  darkLabel = "Switch to dark theme",
}: ThemeToggleProps) {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(emptySubscribe, () => true, () => false);

  const sizeClass = size === "compact" ? "size-9" : "size-11";

  if (!mounted) {
    return (
      <button
        data-analytics-id="preferences.theme.toggle"
        type="button"
        aria-label="Toggle theme"
        disabled
        className={`inline-flex ${sizeClass} items-center justify-center rounded-md border border-border text-fg-muted opacity-70`}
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
      aria-label={isDark ? lightLabel : darkLabel}
      className={`inline-flex ${sizeClass} items-center justify-center rounded-md border border-border text-fg-muted transition-colors hover:bg-surface hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none`}
    >
      {isDark ? (
        <Sun aria-hidden="true" className="size-5" strokeWidth={1.5} />
      ) : (
        <Moon aria-hidden="true" className="size-5" strokeWidth={1.5} />
      )}
    </button>
  );
}
