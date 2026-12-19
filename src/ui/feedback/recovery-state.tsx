"use client";

import { Button, buttonStyles } from "@/ui/primitives/button";
import { localizePath } from "@/i18n";
import { useLocale, useFeedbackContent } from "@/i18n/locale-provider";
import { useConnectivity } from "@/hooks/use-connectivity";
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
  const missing = reason === "not_found";
  const offline = !online && !missing;

  return (
    <section
      className={`flex min-w-0 flex-col items-center justify-center bg-background px-5 py-12 text-center text-fg sm:px-8 sm:py-16 ${
        fullScreen ? "min-h-dvh" : "min-h-[var(--site-viewport-height)]"
      }`}
    >
      <div className="flex flex-col items-center gap-3">
        <span
          aria-hidden="true"
          className="relative inline-flex size-16 shrink-0 items-center justify-center"
        >
          <span className="block size-full bg-accent" style={{ mask: "url(/brand/mark.svg) center / contain no-repeat", WebkitMask: "url(/brand/mark.svg) center / contain no-repeat" }} />
        </span>
        <span className="font-mono text-xs font-bold uppercase tracking-widest">
          PASZED
        </span>
      </div>

      <p className="mt-8 font-mono text-xs uppercase tracking-[0.18em] text-fg-secondary">
        {missing ? "404" : offline ? copy.connectionLost : copy.unavailable}
      </p>

      <h1 className="mt-5 max-w-full font-editorial text-[clamp(2.5rem,7vw,4.5rem)] font-normal leading-tight tracking-tight [overflow-wrap:anywhere]">
        {missing ? copy.pageNotFound : offline ? copy.offline : copy.error}
      </h1>

      <p className="mt-5 max-w-md text-base leading-7 text-fg-secondary">
        {missing
          ? copy.missingDescription
          : offline
            ? copy.offlineDescription
            : copy.errorDescription}
      </p>

      {reference && (
        <p className="mt-4 max-w-full break-all font-mono text-xs text-fg-secondary">
          {copy.reference}: {reference}
        </p>
      )}

      <div className="mt-8 flex w-full max-w-sm flex-col justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row">
        {!missing && (
          <Button
            type="button"
            disabled={!online}
            className="min-h-11 justify-center px-5 text-sm font-semibold"
            onClick={onRetry ?? (() => window.location.reload())}
          >
            {copy.retry}
          </Button>
        )}

        <a
          href={localizePath("/", locale)}
          className={cn(buttonStyles("secondary"), "min-h-11 justify-center px-5 text-sm font-semibold")}
        >
          {copy.returnHome}
        </a>
      </div>
    </section>
  );
}
