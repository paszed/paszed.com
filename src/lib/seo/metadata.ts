import { site } from "@/config/site";
import { locales, localizePath, type Locale } from "@/i18n";
import { buildPageMetadata } from "./page-metadata-builder";

const socialLocales = {
  en: "en_US",
  de: "de_AT",
  hu: "hu_HU",
} as const;

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  locale: Locale;
}

export function createPageMetadata({
  title,
  description,
  path,
  locale,
}: PageMetadataOptions) {
  const url = `${site.url}${localizePath(path, locale)}`;

  const languages = Object.fromEntries(
    locales.map((language) => [
      language,
      `${site.url}${localizePath(path, language)}`,
    ]),
  );

  const pageTitle = path === "/" ? site.title : title;

  return buildPageMetadata({
    title: pageTitle,
    description,
    canonical: url,
    siteName: site.name,
    locale: socialLocales[locale],
    absoluteTitle: path === "/",
    languages: {
      ...languages,
      "x-default": `${site.url}${localizePath(path, "en")}`,
    },
    alternateLocales: locales
      .filter((language) => language !== locale)
      .map((language) => socialLocales[language]),
    creator: "@paszed_",
    image: {
      url: "/brand/share-card.png",
      width: 1200,
      height: 630,
      alt: site.owner,
    },
  });
}
