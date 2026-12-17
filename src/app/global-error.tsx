"use client";

import { RecoveryState } from "@/ui/feedback/recovery-state";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <RecoveryState reason="unavailable" onRetry={reset} reference={error.digest} fullScreen />
      </body>
    </html>
  );
}
