"use client";

import { SystemStateBrand } from "@/brand/system-state-brand";
import { Button, buttonStyles } from "@/ui/primitives/button";
import { localizePath } from "@/i18n";
import { useLocale, useFeedbackContent } from "@/i18n/locale-provider";
import { useConnectivity } from "@/hooks/use-connectivity";
import { RecoveryContent } from "./recovery-content";
import { resolveRecoveryState } from "./resolve-recovery-state";
import { cn } from "@/lib/utils";

interface RecoveryStateProps {
  reason: "unavailable" | "not_found";
  onRetry?: () => void;
  reference?: string;
  fullScreen?: boolean;
}

export function RecoveryState({
  reason,
  onRetry,
  reference,
  fullScreen = false,
}: RecoveryStateProps) {
  const locale = useLocale();
  const copy = useFeedbackContent();
  const online = useConnectivity();
  const { effectiveReason, showRetry, retryDisabled } = resolveRecoveryState(reason, online);
  const missing = effectiveReason === "not_found";
  const offline = effectiveReason === "offline";

  return (
    <section
      className={`flex min-w-0 flex-col items-center justify-center bg-background px-5 py-8 text-center text-fg sm:px-8 sm:py-12 ${
        fullScreen ? "min-h-dvh" : "min-h-[var(--site-viewport-height)]"
      }`}
    >
      <SystemStateBrand />

      <p className="mt-8 font-mono text-sm font-semibold uppercase tracking-wider text-accent">
        {missing ? "404" : offline ? copy.connectionLost : copy.unavailable}
      </p>

      <RecoveryContent
        headingClassName="mt-5 max-w-full font-editorial text-[clamp(2.25rem,5vw,3.75rem)] font-normal leading-tight tracking-tight [overflow-wrap:anywhere]"
        title={missing ? copy.pageNotFound : offline ? copy.offline : copy.error}
        description={missing
          ? copy.missingDescription
          : offline
            ? copy.offlineDescription
            : copy.errorDescription}
        reference={reference}
        referenceLabel={copy.reference}
      >
        {showRetry && (
          <Button
            type="button"
            disabled={retryDisabled}
            className="min-h-12 justify-center px-5 text-base font-semibold"
            onClick={onRetry ?? (() => window.location.reload())}
          >
            {copy.retry}
          </Button>
        )}

        <a
          href={localizePath("/", locale)}
          className={cn(buttonStyles("secondary"), "min-h-12 justify-center px-5 text-base font-semibold")}
        >
          {copy.returnHome}
        </a>
      </RecoveryContent>
    </section>
  );
}
