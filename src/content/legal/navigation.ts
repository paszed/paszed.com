import { localizePath, type Locale } from "@/i18n";

const labels = {
  en: { legal: "Legal", privacy: "Privacy", cookies: "Cookies and storage", imprint: "Legal notice" },
  de: { legal: "Rechtliches", privacy: "Datenschutz", cookies: "Cookies und Speicher", imprint: "Impressum" },
  hu: { legal: "Jogi információk", privacy: "Adatvédelem", cookies: "Sütik és tárolás", imprint: "Impresszum" },
} as const;

export function getLegalNavigation(locale: Locale) {
  const copy = labels[locale];

  return {
    shell: {
      eyebrow: copy.legal,
      documents: copy.legal,
      navigationLabel: copy.legal,
    },
    pages: [
      { href: localizePath("/privacy", locale), label: copy.privacy },
      { href: localizePath("/cookies", locale), label: copy.cookies },
      { href: localizePath("/imprint", locale), label: copy.imprint },
    ],
  };
}
