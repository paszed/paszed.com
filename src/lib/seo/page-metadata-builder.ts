import type { Metadata } from "next";

type PageMetadataInput = {
  title: string;
  description: string;
  canonical: string;
  siteName: string;
  locale: string;
  image: {
    url: string;
    width: number;
    height: number;
    alt: string;
  };
  absoluteTitle?: boolean;
  languages?: Record<string, string>;
  alternateLocales?: readonly string[];
  creator?: string;
  openGraphUrl?: string | URL;
  baseMetadata?: Metadata;
};

export function buildPageMetadata({
  title,
  description,
  canonical,
  siteName,
  locale,
  image,
  absoluteTitle = false,
  languages,
  alternateLocales,
  creator,
  openGraphUrl,
  baseMetadata = {},
}: PageMetadataInput): Metadata {
  return {
    ...baseMetadata,
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: {
      canonical,
      ...(languages === undefined ? {} : { languages }),
    },
    openGraph: {
      ...baseMetadata.openGraph,
      type: "website",
      url: openGraphUrl ?? canonical,
      siteName,
      title,
      description,
      locale,
      ...(alternateLocales === undefined
        ? {}
        : { alternateLocale: [...alternateLocales] }),
      images: [image],
    },
    twitter: {
      ...baseMetadata.twitter,
      card: "summary_large_image",
      title,
      description,
      ...(creator === undefined ? {} : { creator }),
      images: [image.url],
    },
  };
}
