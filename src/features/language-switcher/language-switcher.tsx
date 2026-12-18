"use client";

import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { track } from "@/analytics";
import type { Locale } from "@/i18n";
import { getLocaleFromPath } from "./lib/get-locale-from-path";
import { getLocalizedPath } from "./lib/get-localized-path";
import { LanguageSwitcherControl } from "./language-switcher-control";

const subscribeToHydration = () => () => {};
const getHydratedSnapshot = () => true;
const getServerHydrationSnapshot = () => false;

const trackingIds = {
  trigger: "preferences.language.menu",
  en: "preferences.language.en",
  de: "preferences.language.de",
  hu: "preferences.language.hu",
};

interface LanguageSwitcherProps {
  onNavigate?: () => void;
}

export function LanguageSwitcher({ onNavigate }: LanguageSwitcherProps) {
  const pathname = usePathname() ?? "/";
  const locale = getLocaleFromPath(pathname);

  const isHydrated = useSyncExternalStore(
    subscribeToHydration,
    getHydratedSnapshot,
    getServerHydrationSnapshot,
  );

  function selectLanguage(targetLocale: Locale) {
    document.cookie = `NEXT_LOCALE=${targetLocale}; Path=/; Max-Age=31536000; SameSite=Lax`;

    void track({
      type: "language_change",
      path: getLocalizedPath(pathname, targetLocale),
      previousPath: pathname,
      context: {
        metadata: {
          fromLocale: locale,
          toLocale: targetLocale,
        },
      },
    });
  }

  return (
    <LanguageSwitcherControl
      locale={locale}
      pathname={pathname}
      onNavigate={onNavigate}
      onSelect={selectLanguage}
      hydrationMarker={isHydrated ? "true" : undefined}
      trackingIds={trackingIds}
    />
  );
}
