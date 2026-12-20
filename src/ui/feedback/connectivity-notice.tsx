"use client";

import { useFeedbackContent } from "@/i18n/locale-provider";
import { ConnectivityNoticeView } from "./connectivity-notice-view";

export function ConnectivityNotice() {
  const copy = useFeedbackContent();

  return (
    <ConnectivityNoticeView message={`${copy.offline}. ${copy.offlineDescription}`} />
  );
}
