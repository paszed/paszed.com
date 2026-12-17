"use client";

import { Button, buttonStyles } from "@/ui/primitives/button";
import { localizePath } from "@/i18n";
import { useLocale, useFeedbackContent } from "@/i18n/locale-provider";
import { useConnectivity } from "@/hooks/use-connectivity";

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
  const missing = reason === "not_found";
  const offline = !online && !missing;

  return (
    <section className={`flex flex-col items-center justify-center bg-background px-6 py-24 text-center text-fg ${fullScreen ? "min-h-dvh" : "min-h-[var(--site-viewport-height)]"}`}>
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-fg-secondary">
        {missing ? "404" : offline ? copy.connectionLost : copy.unavailable}
      </p>
      <h1 className="mt-6 font-editorial text-5xl font-normal tracking-tight sm:text-7xl">
        {missing ? copy.pageNotFound : offline ? copy.offline : copy.error}
      </h1>
      <p className="mt-6 max-w-md text-sm leading-7 text-fg-secondary">
        {missing ? copy.missingDescription : offline ? copy.offlineDescription : copy.errorDescription}
      </p>
      {reference && (
        <p className="mt-4 break-all font-mono text-xs text-fg-secondary">{copy.reference}: {reference}</p>
      )}
      <div className="mt-10 flex flex-wrap justify-center gap-3">
        {!missing && (
          <Button
            type="button"
            disabled={!online}
            onClick={onRetry ?? (() => window.location.reload())}
          >
            {copy.retry}
          </Button>
        )}
        <a href={localizePath("/", locale)} className={buttonStyles("secondary")}>
          {copy.returnHome}
        </a>
      </div>
    </section>
  );
}
