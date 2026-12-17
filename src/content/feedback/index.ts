import type { Locale } from "@/i18n";

const en = {
  loading: "Loading…",
  loadingModel: "Loading 3D model…",
  deferredModel: "3D preview loads when visible",
  previewUnavailable: "Preview unavailable",
  imageUnavailable: "Image unavailable",
  retry: "Try again",
  returnHome: "Return home",
  connectionLost: "Connection lost",
  unavailable: "Unavailable",
  pageNotFound: "Page not found",
  offline: "You are offline",
  error: "Something went wrong",
  missingDescription: "The requested page could not be found.",
  offlineDescription: "Check your internet connection and try again.",
  errorDescription: "This page could not be loaded. Please try again.",
  reference: "Reference",
};

type FeedbackContent = typeof en;

const de: FeedbackContent = {
  loading: "Wird geladen…",
  loadingModel: "3D-Modell wird geladen…",
  deferredModel: "3D-Vorschau wird im sichtbaren Bereich geladen",
  previewUnavailable: "Vorschau nicht verfügbar",
  imageUnavailable: "Bild nicht verfügbar",
  retry: "Erneut versuchen",
  returnHome: "Zur Startseite",
  connectionLost: "Verbindung unterbrochen",
  unavailable: "Nicht verfügbar",
  pageNotFound: "Seite nicht gefunden",
  offline: "Sie sind offline",
  error: "Ein Fehler ist aufgetreten",
  missingDescription: "Die angeforderte Seite wurde nicht gefunden.",
  offlineDescription: "Überprüfen Sie Ihre Internetverbindung und versuchen Sie es erneut.",
  errorDescription: "Diese Seite konnte nicht geladen werden. Bitte versuchen Sie es erneut.",
  reference: "Referenz",
};

const hu: FeedbackContent = {
  loading: "Betöltés…",
  loadingModel: "3D-modell betöltése…",
  deferredModel: "A 3D-előnézet megjelenéskor töltődik be",
  previewUnavailable: "Az előnézet nem érhető el",
  imageUnavailable: "A kép nem érhető el",
  retry: "Újrapróbálkozás",
  returnHome: "Vissza a főoldalra",
  connectionLost: "A kapcsolat megszakadt",
  unavailable: "Nem érhető el",
  pageNotFound: "Az oldal nem található",
  offline: "Nincs internetkapcsolat",
  error: "Hiba történt",
  missingDescription: "A keresett oldal nem található.",
  offlineDescription: "Ellenőrizze az internetkapcsolatot, majd próbálja újra.",
  errorDescription: "Az oldal nem tölthető be. Kérjük, próbálja újra.",
  reference: "Hivatkozás",
};

const content: Record<Locale, FeedbackContent> = { en, de, hu };

export function getFeedbackContent(locale: Locale) {
  return content[locale];
}
