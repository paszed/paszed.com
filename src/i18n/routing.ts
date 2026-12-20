import {
  defaultLocale,
  locales,
  type Locale,
} from "./config";

import { isSupportedLocale, prefixLocalePath } from "./path-utils";

export function isLocale(value: unknown): value is Locale {
  return isSupportedLocale(value, locales);
}

export function getLocale(value?: unknown): Locale {
  return isLocale(value) ? value : defaultLocale;
}

export function localizePath(href: string, locale: Locale): string {
  return prefixLocalePath(href, locale, defaultLocale);
}
