"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cookieBannerContent } from "@/content/cookie-preferences/banner";
import { useLocale } from "@/i18n/locale-provider";
import { localizePath } from "@/i18n";
import { useConnectivity } from "@/hooks/use-connectivity";
import { useAnalyticsPreference } from "@/privacy/use-analytics-consent";
import {
  hasAnalyticsPreference,
  isAnalyticsEnabled,
  setAnalyticsEnabled,
} from "@/privacy/analytics-policy";
import { Button } from "@/ui/primitives/button";

export function CookieConsentBanner() {
  const locale = useLocale();
  const copy = cookieBannerContent[locale];
  const pathname = usePathname();
  const preference = useAnalyticsPreference();
  const online = useConnectivity();
  const titleId = useId();
  const [dismissed, setDismissed] = useState(false);
  const [failed, setFailed] = useState(false);

  const preferencesPath = localizePath("/cookies", locale);
  const onPreferences = pathname === preferencesPath || pathname === `/${locale}/cookies`;

  if (preference !== false || dismissed || onPreferences || !online) {
    return null;
  }

  function save(enabled: boolean) {
    if (setAnalyticsEnabled(enabled) && hasAnalyticsPreference()) {
      return;
    }

    if (!enabled && !isAnalyticsEnabled()) {
      setDismissed(true);
      return;
    }

    setFailed(true);
  }

  return (
    <section
      aria-labelledby={titleId}
      className="site-cookie-banner motion-popover fixed left-[max(0.75rem,var(--site-safe-left))] right-[max(0.75rem,var(--site-safe-right))] bottom-[calc(0.75rem_+_env(safe-area-inset-bottom))] z-[80] mx-auto max-w-5xl max-h-[calc(100dvh_-_2rem)] overflow-y-auto rounded-sm border border-border bg-surface p-3 shadow-xl sm:p-5"
    >
      <div className="flex flex-col gap-2 sm:gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="min-w-0 max-w-lg">
          <h2 id={titleId} className="text-base font-semibold text-fg">
            {copy.title}
          </h2>
          <p className="mt-1 text-sm leading-5 sm:leading-6 text-fg-secondary">
            {copy.description}
          </p>
          <Link
            href={preferencesPath}
            className="mt-1 inline-flex min-h-11 sm:mt-2 sm:min-h-8 items-center text-sm font-medium text-accent underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-accent"
          >
            {copy.manage}
          </Link>
        </div>

        <div className="grid shrink-0 grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <Button
            type="button"
            variant="secondary"
            className="min-h-11 min-w-0 px-2.5 text-sm leading-5 sm:flex-none sm:px-4"
            onClick={() => save(false)}
          >
            {copy.decline}
          </Button>
          <Button
            type="button"
            variant="secondary"
            className="min-h-11 min-w-0 px-2.5 text-sm leading-5 sm:flex-none sm:px-4"
            onClick={() => save(true)}
          >
            {copy.accept}
          </Button>
        </div>
      </div>

      {failed ? (
        <p role="status" className="mt-3 border-t border-border pt-3 text-sm text-fg-secondary">
          {copy.failed}
        </p>
      ) : null}
    </section>
  );
}
