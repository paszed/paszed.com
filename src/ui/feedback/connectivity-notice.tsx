"use client";

import { useFeedbackContent } from "@/i18n/locale-provider";
import { useConnectivity } from "@/hooks/use-connectivity";

export function ConnectivityNotice() {
  const online = useConnectivity();
  const copy = useFeedbackContent();

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      className={
        online
          ? "sr-only"
          : "pointer-events-none fixed inset-x-0 bottom-0 z-[100] flex min-h-11 items-center justify-center gap-2 border-t border-border bg-background px-5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom,0px))] text-center text-sm text-fg"
      }
    >
      {!online && (
        <>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="size-4 shrink-0 text-accent"
            aria-hidden="true"
          >
            <path d="m2 2 20 20" />
            <path d="M8.5 16.5a5 5 0 0 1 7 0" />
            <path d="M2 8.8a15 15 0 0 1 4-2.6" />
            <path d="M10.7 5.1A15 15 0 0 1 22 8.8" />
            <path d="M5 12.6a10 10 0 0 1 4-2.1" />
            <path d="M16 10.8a10 10 0 0 1 3 1.8" />
            <path d="M12 20h.01" />
          </svg>
          <span>{copy.offline}. {copy.offlineDescription}</span>
        </>
      )}
    </div>
  );
}
