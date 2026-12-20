import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { LoadingIndicator } from "./loading-indicator";
import { LoadingSkeleton } from "./loading-skeleton";

export type LoadingStateProps = {
  label?: string;
  hideLabel?: boolean;
  indicatorClassName?: string;
  variant?: "indicator" | "skeleton";
  className?: string;
};

type LoadingStateViewProps = Omit<LoadingStateProps, "label"> & {
  label: ReactNode;
  skeletonRows: readonly string[];
};

export function LoadingStateView({
  label,
  hideLabel = false,
  indicatorClassName,
  variant = "indicator",
  className,
  skeletonRows,
}: LoadingStateViewProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className={cn(
        "flex min-h-24 items-center justify-center border border-border bg-surface p-6 text-base text-fg-secondary",
        className,
      )}
    >
      {variant === "indicator" ? (
        <LoadingIndicator className={indicatorClassName} />
      ) : (
        <div className="w-full space-y-3" aria-hidden="true">
          {skeletonRows.map((row) => (
            <LoadingSkeleton key={row} className={row} />
          ))}
        </div>
      )}
      <span className={variant === "skeleton" || hideLabel ? "sr-only" : ""}>
        {label}
      </span>
    </div>
  );
}
