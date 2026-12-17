import type { Metadata } from "next";

import { site } from "@/config/site";
import { locales, localizePath, type Locale } from "@/i18n";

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
}: PageMetadataOptions): Metadata {
  const url = `${site.url}${localizePath(path, locale)}`;
  const languages = Object.fromEntries(
    locales.map((language) => [
      language,
      `${site.url}${localizePath(path, language)}`,
    ]),
  );

  const pageTitle = path === "/" ? site.title : title;

  return {
    title: path === "/" ? { absolute: pageTitle } : pageTitle,
    description,
    alternates: {
      canonical: url,
      languages: {
        ...languages,
        "x-default": `${site.url}${localizePath(path, "en")}`,
      },
    },
    openGraph: {
      type: "website",
      url,
      siteName: site.name,
      title: pageTitle,
      description,
      locale: socialLocales[locale],
      alternateLocale: locales
        .filter((language) => language !== locale)
        .map((language) => socialLocales[language]),
      images: [{
        url: "/brand/share-card.png",
        width: 1200,
        height: 630,
        alt: site.owner,
      }],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description,
      creator: "@paszed_",
      images: ["/brand/share-card.png"],
    },
  };
}
