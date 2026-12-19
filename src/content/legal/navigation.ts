import { localizePath, type Locale } from "@/i18n";
import { getLegalOverview } from "./overview";

const labels = {
  en: {
    legal: "Legal",
    privacy: "Privacy",
    cookies: "Cookies and storage",
    imprint: "Legal notice",
  },
  de: {
    legal: "Rechtliches",
    privacy: "Datenschutz",
    cookies: "Cookies und Speicher",
    imprint: "Impressum",
  },
  hu: {
    legal: "Jogi információk",
    privacy: "Adatvédelem",
    cookies: "Sütik és tárolás",
    imprint: "Impresszum",
  },
} as const;

export function getLegalNavigation(locale: Locale) {
  const copy = labels[locale];

  return {
    shell: {
      backToWebsite: {
        en: "Back to website",
        de: "Zurück zur Website",
        hu: "Vissza a weboldalra",
      }[locale],
      footer: copy.legal,
      eyebrow: copy.legal,
      documents: {
        en: "Documents",
        de: "Dokumente",
        hu: "Dokumentumok",
      }[locale],
      navigationLabel: copy.legal,
    },
    pages: [
      {
        href: localizePath("/legal", locale),
        label: getLegalOverview(locale).overview,
      },
      { href: localizePath("/privacy", locale), label: copy.privacy },
      { href: localizePath("/cookies", locale), label: copy.cookies },
      { href: localizePath("/imprint", locale), label: copy.imprint },
    ],
  };
}
