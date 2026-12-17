"use client";

import { useFeedbackContent } from "@/i18n/locale-provider";
import { useConnectivity } from "@/hooks/use-connectivity";

export function ConnectivityNotice() {
  const copy = useFeedbackContent();
  const online = useConnectivity();

  return (
    <div role="status" aria-live="polite">
      {!online && (
        <div className="fixed inset-x-0 bottom-0 z-[100] border-t border-border bg-background px-5 py-3 text-center text-sm text-fg">
          {copy.offline}. {copy.offlineDescription}
        </div>
      )}
    </div>
  );
}
