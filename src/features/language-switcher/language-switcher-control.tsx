"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { locales, type Locale } from "@/i18n";
import { getLocalizedPath } from "./lib/get-localized-path";

const languageOptions = {
  en: { flag: "🇬🇧", label: "English", menuLabel: "Language" },
  de: { flag: "🇩🇪", label: "Deutsch", menuLabel: "Sprache" },
  hu: { flag: "🇭🇺", label: "Magyar", menuLabel: "Nyelv" },
} as const;

interface LanguageSwitcherControlProps {
  locale: Locale;
  pathname: string;
  onNavigate?: () => void;
  onSelect: (locale: Locale) => void;
  hydrationMarker?: "true";
  trackingIds: Record<Locale | "trigger", string | undefined>;
}

export function LanguageSwitcherControl({
  locale,
  pathname,
  onNavigate,
  onSelect,
  hydrationMarker,
  trackingIds,
}: LanguageSwitcherControlProps) {
  const [open, setOpen] = useState(false);
  const [suffix, setSuffix] = useState("");
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const current = languageOptions[locale];

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key !== "Escape" ||
        triggerRef.current?.getAttribute("aria-expanded") !== "true"
      ) return;

      event.preventDefault();
      event.stopPropagation();
      setOpen(false);
      triggerRef.current?.focus();
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div
      ref={rootRef}
      data-hydrated={hydrationMarker}
      className="relative shrink-0"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        data-analytics-id={trackingIds.trigger}
        aria-label={`${locale.toUpperCase()} — ${current.menuLabel}: ${current.label}`}
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => {
          triggerRef.current?.focus();
          setSuffix(window.location.search + window.location.hash);
          setOpen(value => !value);
        }}
        className="inline-flex h-11 min-w-11 items-center gap-1.5 rounded-sm border border-border px-2.5 text-fg-secondary transition-colors hover:bg-muted hover:text-fg focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none"
      >
        <span className="text-lg leading-none" aria-hidden="true">
          {current.flag}
        </span>
        <span className="text-xs font-medium" aria-hidden="true">
          {locale.toUpperCase()}
        </span>
        <ChevronDown
          className={`size-3 transition-transform motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <nav
          id={menuId}
          aria-label={current.menuLabel}
          className="absolute bottom-full left-0 z-50 mb-2 w-max min-w-36 rounded-sm border border-border bg-surface p-1.5 shadow-xl"
        >
          {locales.map((targetLocale) => (
            <a
              key={targetLocale}
              data-analytics-id={trackingIds[targetLocale]}
              href={getLocalizedPath(pathname, targetLocale) + suffix}
              hrefLang={targetLocale}
              lang={targetLocale}
              aria-current={locale === targetLocale ? "page" : undefined}
              onClick={(event) => {
                setOpen(false);

                if (locale === targetLocale) {
                  event.preventDefault();
                  triggerRef.current?.focus();
                  return;
                }

                onSelect(targetLocale);
                onNavigate?.();
              }}
              className={`flex min-h-11 items-center gap-3 rounded-sm px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-accent motion-reduce:transition-none ${
                locale === targetLocale
                  ? "bg-accent/10 text-accent"
                  : "text-fg-secondary hover:bg-muted hover:text-fg"
              }`}
            >
              <span className="text-lg leading-none" aria-hidden="true">
                {languageOptions[targetLocale].flag}
              </span>
              {languageOptions[targetLocale].label}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}
