"use client";

import { WifiOff } from "lucide-react";
import { useConnectivity } from "@/hooks/use-connectivity";

export function ConnectivityNoticeView({ message }: { message: string }) {
  const online = useConnectivity();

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
          <WifiOff className="size-4 shrink-0 text-accent" aria-hidden="true" />
          <span>{message}</span>
        </>
      )}
    </div>
  );
}
