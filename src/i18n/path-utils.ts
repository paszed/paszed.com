export function isSupportedLocale<T extends string>(
  value: unknown,
  locales: readonly T[],
): value is T {
  return locales.some((locale) => locale === value);
}

export function splitPath(href: string) {
  const separator = href.search(/[?#]/);
  const end = separator === -1 ? href.length : separator;

  return {
    path: href.slice(0, end) || "/",
    suffix: href.slice(end),
  };
}

export function prefixLocalePath(
  href: string,
  locale: string,
  defaultLocale: string,
): string {
  const { path: rawPath, suffix } = splitPath(href);
  const path = rawPath.replace(/\/+$/, "") || "/";

  if (locale === defaultLocale) return path + suffix;

  return `/${locale}${path === "/" ? "" : path}${suffix}`;
}
