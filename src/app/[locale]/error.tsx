"use client";

import { RecoveryState } from "@/ui/feedback/recovery-state";

export default function PageError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return <RecoveryState reason="unavailable" onRetry={reset} reference={error.digest} />;
}
