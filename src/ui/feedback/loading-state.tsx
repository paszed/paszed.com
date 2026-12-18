"use client";

import { useFeedbackContent } from "@/i18n/locale-provider";

import { cn } from "@/lib/utils";
import { LoadingIndicator } from "./loading-indicator";
import { LoadingSkeleton } from "./loading-skeleton";

type LoadingStateProps = {
  label?: string;
  hideLabel?: boolean;
  indicatorClassName?: string;
  variant?: "indicator" | "skeleton";
  className?: string;
};

export function LoadingState({
  label,
  hideLabel = false,
  indicatorClassName,
  variant = "indicator",
  className = "",
}: LoadingStateProps) {
  const content = useFeedbackContent();

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn("flex min-h-24 flex-col items-center justify-center gap-4 text-center rounded-sm border border-border bg-surface p-6 text-base text-fg-secondary", className)}
    >
      {variant === "indicator" ? (
        <LoadingIndicator className={indicatorClassName ?? "size-16 sm:size-20"} />
      ) : (
        <div className="w-full space-y-3" aria-hidden="true">
          <LoadingSkeleton className="h-5 w-1/3" />
          <LoadingSkeleton className="h-4 w-3/4" />
          <LoadingSkeleton className="h-4 w-1/2" />
        </div>
      )}
      <span className={variant === "skeleton" || hideLabel ? "sr-only" : ""}>
        {label ?? content.loading}
      </span>
    </div>
  );
}
