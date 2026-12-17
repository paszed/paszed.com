import type { Locale } from "@/i18n";
import { enCookiePreferences } from "./en";
import { deCookiePreferences } from "./de";
import { huCookiePreferences } from "./hu";

type Localized<T> = T extends string ? string : {
  [K in keyof T]: Localized<T[K]>;
};

export type CookiePreferencesContent = Localized<typeof enCookiePreferences>;

const content: Record<Locale, CookiePreferencesContent> = {
  en: enCookiePreferences,
  de: deCookiePreferences,
  hu: huCookiePreferences,
};

export function getCookiePreferences(locale: Locale): CookiePreferencesContent {
  return content[locale];
}
