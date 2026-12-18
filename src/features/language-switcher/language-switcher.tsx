"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { DropdownCaret } from "@/ui/navigation/dropdown/dropdown-caret";

import { getLocaleFromPath } from "./lib/get-locale-from-path";
import { LanguageSwitcherMenu } from "./language-switcher-menu";

const localeFlags = {
  en: "🇬🇧",
  de: "🇩🇪",
  hu: "🇭🇺",
} as const;

const localeLabels = {
  en: "EN",
  de: "DE",
  hu: "HU",
} as const;

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

interface LanguageSwitcherProps {
  showLabel?: boolean;
  onNavigate?: () => void;
}

export function LanguageSwitcher({
  showLabel = false,
  onNavigate,
}: LanguageSwitcherProps) {
  const pathname = usePathname() ?? "/";
  const [isOpen, setIsOpen] = useState(false);
  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot,
  );
  const containerRef = useRef<HTMLDivElement>(null);
  const currentLocale = getLocaleFromPath(pathname);

  function closeMenu() {
    setIsOpen(false);
  }

  useEffect(() => {

    function handlePointerDown(event: PointerEvent) {
      const container = containerRef.current;
      if (container && !container.contains(event.target as Node)) {
        closeMenu();
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div
      ref={containerRef}
      data-hydrated={isHydrated ? "true" : undefined}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && isOpen) {
          event.preventDefault();
          event.stopPropagation();
          closeMenu();
          containerRef.current?.querySelector("button")?.focus();
        }
      }}
    >
      <button
        data-analytics-id="preferences.language.menu"
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className={`inline-flex min-h-11 min-w-11 items-center gap-1.5 text-fg-secondary transition-colors duration-200 hover:text-fg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background ${
          showLabel
            ? "rounded-md border border-border px-3 hover:bg-surface"
            : "px-2"
        }`}
      >
        <span className="text-[18px] leading-none">
          {localeFlags[currentLocale]}
        </span>
        <span className={showLabel ? "text-xs font-medium" : "sr-only"}>
          {localeLabels[currentLocale]}
        </span>
        <DropdownCaret isOpen={isOpen} />
      </button>

      {isOpen ? (
        <LanguageSwitcherMenu
          pathname={pathname}
          currentLocale={currentLocale}
          onClose={() => {
            closeMenu();
            onNavigate?.();
          }}
        />
      ) : null}
    </div>
  );
}
