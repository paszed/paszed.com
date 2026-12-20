export function resolveRecoveryState<T extends string>(
  reason: T,
  online: boolean,
): {
  effectiveReason: T | "offline";
  showRetry: boolean;
  retryDisabled: boolean;
} {
  const missing = reason === "not_found";

  return {
    effectiveReason: !online && !missing ? "offline" : reason,
    showRetry: !missing,
    retryDisabled: !online,
  };
}
