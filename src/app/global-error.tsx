"use client";

import { GlobalRecovery } from "@/ui/feedback/global-recovery";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body>
        <GlobalRecovery reason="unavailable" onRetry={reset} reference={error.digest} fullScreen />
      </body>
    </html>
  );
}
