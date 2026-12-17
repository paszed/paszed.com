import type { Locale } from "@/i18n/config";

interface CookieBannerContent {
  title: string;
  description: string;
  manage: string;
  decline: string;
  accept: string;
  failed: string;
}

export const cookieBannerContent: Record<Locale, CookieBannerContent> = {
  en: {
    title: "Privacy preferences",
    description: "Your browser remembers your settings. Optional analytics helps me understand site usage.",
    manage: "Manage preferences",
    decline: "Decline analytics",
    accept: "Allow analytics",
    failed: "Your preference could not be saved. You can continue without analytics.",
  },
  de: {
    title: "Datenschutzeinstellungen",
    description: "Dein Browser merkt sich deine Einstellungen. Optionale Analysen helfen mir, die Websitenutzung zu verstehen.",
    manage: "Einstellungen verwalten",
    decline: "Analysen ablehnen",
    accept: "Analysen erlauben",
    failed: "Deine Einstellung konnte nicht gespeichert werden. Du kannst ohne Analysen fortfahren.",
  },
  hu: {
    title: "Adatvédelmi beállítások",
    description: "A böngésződ megjegyzi a beállításaidat. Az opcionális analitika segít megérteni a weboldal használatát.",
    manage: "Beállítások kezelése",
    decline: "Analitika elutasítása",
    accept: "Analitika engedélyezése",
    failed: "A beállítást nem sikerült menteni. Analitika nélkül is folytathatod.",
  },
};
