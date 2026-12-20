"use client";

import { useFeedbackContent } from "@/i18n/locale-provider";
import { cn } from "@/lib/utils";
import { LoadingStateView, type LoadingStateProps } from "./loading-state-view";

export function LoadingState({
  label,
  indicatorClassName,
  className,
  ...props
}: LoadingStateProps) {
  const content = useFeedbackContent();

  return (
    <LoadingStateView
      {...props}
      label={label ?? content.loading}
      indicatorClassName={indicatorClassName ?? "size-16 sm:size-20"}
      className={cn("flex-col gap-4 text-center rounded-sm", className)}
      skeletonRows={["h-5 w-1/3", "h-4 w-3/4", "h-4 w-1/2"]}
    />
  );
}
