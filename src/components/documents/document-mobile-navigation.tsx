"use client";

import { useRef, type ReactNode } from "react";
import { ChevronDown, Files } from "lucide-react";

type DocumentMobileNavigationProps = {
  label: string;
  navigationLabel: string;
  currentLabel: string;
  children: ReactNode;
};

export function DocumentMobileNavigation({
  label,
  navigationLabel,
  currentLabel,
  children,
}: DocumentMobileNavigationProps) {
  const disclosure = useRef<HTMLDetailsElement>(null);

  function close() {
    if (disclosure.current) {
      disclosure.current.open = false;
    }
  }

  return (
    <div className="shrink-0 border-b border-border px-4 py-3 sm:hidden">
      <details
        ref={disclosure}
        className="group/documents"
        onKeyDown={(event) => {
          if (event.key === "Escape" && disclosure.current?.open) {
            event.preventDefault();
            close();
            disclosure.current.querySelector("summary")?.focus();
          }
        }}
      >
        <summary
          data-testid="mobile-document-trigger"
          className="flex min-h-14 cursor-pointer list-none items-center gap-3 rounded-lg border border-border bg-surface px-3 py-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden"
        >
          <Files className="size-5 shrink-0 text-accent" aria-hidden="true" />
          <span className="min-w-0 flex-1">
            <span className="block text-xs text-fg-muted">{label}</span>
            <span className="block text-sm font-semibold text-fg [overflow-wrap:anywhere]">
              {currentLabel}
            </span>
          </span>
          <ChevronDown
            className="size-4 shrink-0 text-fg-muted transition-transform group-open/documents:rotate-180 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </summary>
        <nav
          aria-label={navigationLabel}
          className="mt-2 grid gap-1"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              close();
            }
          }}
        >
          {children}
        </nav>
      </details>
    </div>
  );
}
