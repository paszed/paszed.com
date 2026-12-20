"use client";

import { useEffect, useSyncExternalStore, type ComponentProps } from "react";
import { getLocaleFromPath } from "@/features/language-switcher/lib/get-locale-from-path";
import { ThemeProvider } from "@/providers/theme-provider";
import { LocaleProvider } from "@/i18n/locale-provider";
import { RecoveryState } from "./recovery-state";

const subscribe = () => () => {};
const snapshot = () => getLocaleFromPath(window.location.pathname);
const serverSnapshot = () => "en" as const;

export function GlobalRecovery(props: ComponentProps<typeof RecoveryState>) {
  const locale = useSyncExternalStore(subscribe, snapshot, serverSnapshot);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleProvider locale={locale}>
      <ThemeProvider>
        <RecoveryState {...props} />
      </ThemeProvider>
    </LocaleProvider>
  );
}
