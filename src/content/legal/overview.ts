import type { Locale } from "@/i18n";

const content = {
  en: {
    title: "Legal",
    overview: "Overview",
    footerLabel: "Legal overview",
    description: "Legal information and policies governing this website.",
    directoryTitle: "Legal documents",
    directoryDescription:
      "Information about personal data, browser storage and the website operator.",
  },
  de: {
    title: "Rechtliches",
    overview: "Übersicht",
    footerLabel: "Rechtliche Übersicht",
    description: "Rechtliche Informationen und Richtlinien zu dieser Website.",
    directoryTitle: "Rechtliche Dokumente",
    directoryDescription:
      "Informationen zu personenbezogenen Daten, Browserspeichern und dem Websitebetreiber.",
  },
  hu: {
    title: "Jogi információk",
    overview: "Áttekintés",
    footerLabel: "Jogi áttekintés",
    description: "A webhelyre vonatkozó jogi információk és szabályzatok.",
    directoryTitle: "Jogi dokumentumok",
    directoryDescription:
      "Információk a személyes adatokról, a böngészőtárhelyről és a webhely üzemeltetőjéről.",
  },
} as const;

export function getLegalOverview(locale: Locale) {
  return content[locale];
}
