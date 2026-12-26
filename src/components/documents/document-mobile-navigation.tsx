"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

type DocumentMobileNavigationProps = {
  label: string;
  navigationLabel: string;
  currentLabel: string;
  currentIcon: ReactNode;
  children: ReactNode;
};

export function DocumentMobileNavigation({
  label,
  navigationLabel,
  currentLabel,
  currentIcon,
  children,
}: DocumentMobileNavigationProps) {
  const disclosure = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const [open, setOpen] = useState(false);

  function close(restoreFocus = false) {
    setOpen(false);
    if (restoreFocus) trigger.current?.focus();
  }

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      const element = disclosure.current;
      if (element && event.target instanceof Node && !element.contains(event.target)) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  return (
    <div className="shrink-0 border-b border-border px-4 py-3 sm:hidden">
      <div
        ref={disclosure}
        className="group/documents relative"
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            event.preventDefault();
            close(true);
          }
        }}
      >
        <button
          ref={trigger}
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          onClick={() => setOpen((value) => !value)}
          data-testid="mobile-document-trigger"
          className="flex w-full min-h-16 text-left cursor-pointer list-none items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2.5 transition-colors hover:border-accent/40 aria-expanded:border-accent/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent [&::-webkit-details-marker]:hidden"
        >
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-border bg-background text-accent">
            {currentIcon}
          </span>
          <span className="min-w-0 flex-1">
            <span className="block text-xs text-fg-muted">{label}</span>
            <span className="block text-base font-semibold leading-6 text-fg [overflow-wrap:anywhere]">
              {currentLabel}
            </span>
          </span>
          <ChevronDown
            className="size-5 shrink-0 text-fg-muted transition-transform group-has-[[aria-expanded=true]]/documents:rotate-180 motion-reduce:transition-none"
            aria-hidden="true"
          />
        </button>
        <nav
          id={menuId}
          hidden={!open}
          aria-label={navigationLabel}
          className="absolute inset-x-0 top-[calc(100%+0.5rem)] z-30 grid max-h-[60vh] gap-1 overflow-y-auto rounded-xl border border-border bg-surface p-2 shadow-xl"
          onClick={(event) => {
            if (event.target instanceof Element && event.target.closest("a")) {
              close(true);
            }
          }}
        >
          {children}
        </nav>
      </div>
    </div>
  );
}
