"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Locale } from "@/i18n";
import { getFeedbackContent } from "@/content/feedback";

const LocaleContext = createContext<Locale>("en");

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return (
    <LocaleContext.Provider value={locale}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}

export function useFeedbackContent() {
  return getFeedbackContent(useLocale());
}
