"use client";

import { SystemStateBrand } from "@/brand/system-state-brand";
import { useFeedbackContent } from "@/i18n/locale-provider";

export function PageLoadingState() {
  const copy = useFeedbackContent();

  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="flex flex-col items-center gap-6 text-center"
    >
      <SystemStateBrand animated />
      <span className="text-sm font-medium text-fg-secondary">
        {copy.loading}
      </span>
    </div>
  );
}
