import type { Locale } from "@/i18n";
import { getPrivacyDocument } from "./privacy";

const documents = {
  "en": {
    "cookies": {
      "title": "Cookies and storage",
      "description": "How this website uses cookies and browser storage.",
      "sections": [
        {
          "heading": "Essential preferences",
          "text": ["The website stores your language, appearance and privacy preferences to remember your selections."],
          "bullets": [
            "NEXT_LOCALE: language preference, stored for one year.",
            "theme: appearance preference, stored locally until changed or cleared.",
            "paszed:privacy:analytics: analytics consent preference, stored locally until changed or cleared."
          ]
        },
        {
          "heading": "Project Builder",
          "text": ["Project drafts and contact handoffs are stored in your browser to preserve your progress. This functionality is independent of optional analytics."],
          "bullets": [
            "paszed:project:workspace:v1: project draft and configuration progress, stored in localStorage until reset or cleared.",
            "paszed:project:handoff: project brief prepared for correspondence, stored in sessionStorage for the browser tab session or until removed.",
            "Use Start over in the Project Builder to clear the stored draft and handoff."
          ]
        },
        {
          "heading": "Optional analytics",
          "text": ["Analytics is disabled by default. When enabled, sessionStorage is used to maintain analytics session identifiers and navigation state."]
        },
        {
          "heading": "Offline functionality",
          "text": ["The website may use browser cache storage to provide an offline fallback page."]
        },
        {
          "heading": "Managing your preferences",
          "text": ["You can change your analytics preferences using the privacy controls in the footer. Clearing browser data does not delete analytics records already stored on the server."]
        }
      ]
    },
    "imprint": {
      "title": "Legal notice",
      "description": "Information about the website operator.",
      "sections": [
        {
          "heading": "Website operator",
          "text": [
            "Edvard Pasz",
            "Vienna, Austria"
          ]
        },
        {
          "heading": "Purpose of the website",
          "text": ["Personal presentation, independent projects, technology, entrepreneurship and professional correspondence."]
        }
      ]
    }
  },
  "de": {
    "cookies": {
      "title": "Cookies und Speicher",
      "description": "Informationen zur Verwendung von Cookies und Browserspeichern.",
      "sections": [
        {
          "heading": "Notwendige Einstellungen",
          "text": ["Die Website speichert Sprach-, Darstellungs- und Datenschutzeinstellungen, um deine Auswahl beizubehalten."],
          "bullets": [
            "NEXT_LOCALE: Spracheinstellung, gespeichert für ein Jahr.",
            "theme: Darstellungseinstellung, lokal gespeichert bis zur Änderung oder Löschung.",
            "paszed:privacy:analytics: Analyseeinwilligung, lokal gespeichert bis zur Änderung oder Löschung."
          ]
        },
        {
          "heading": "Projektkonfigurator",
          "text": ["Projektentwürfe und Projektübergaben werden im Browser gespeichert, um deinen Fortschritt beizubehalten. Diese Funktion ist unabhängig von optionalen Analysen."],
          "bullets": [
            "paszed:project:workspace:v1: Projektentwurf und Konfigurationsfortschritt, im localStorage gespeichert bis zum Zurücksetzen oder Löschen.",
            "paszed:project:handoff: für die Korrespondenz vorbereitete Projektbeschreibung, im sessionStorage für die Dauer der Browsersitzung oder bis zur Entfernung gespeichert.",
            "Über die Funktion zum Neustart im Projektkonfigurator kannst du den gespeicherten Entwurf und die Projektübergabe löschen."
          ]
        },
        {
          "heading": "Optionale Analysen",
          "text": ["Analysen sind standardmäßig deaktiviert. Bei Aktivierung werden Sitzungskennungen und Navigationszustände im sessionStorage gespeichert."]
        },
        {
          "heading": "Offline-Funktionalität",
          "text": ["Die Website kann den Browserspeicher verwenden, um eine Offline-Ersatzseite bereitzustellen."]
        },
        {
          "heading": "Einstellungen verwalten",
          "text": ["Du kannst deine Analyseeinstellungen über die Datenschutzoptionen im Footer ändern. Das Löschen von Browserdaten entfernt keine bereits auf dem Server gespeicherten Analysedaten."]
        }
      ]
    },
    "imprint": {
      "title": "Impressum",
      "description": "Informationen zum Betreiber dieser Website.",
      "sections": [
        {
          "heading": "Websitebetreiber",
          "text": [
            "Edvard Pasz",
            "Wien, Österreich"
          ]
        },
        {
          "heading": "Zweck der Website",
          "text": ["Persönliche Präsentation, unabhängige Projekte, Technologie, Unternehmertum und berufliche Korrespondenz."]
        }
      ]
    }
  },
  "hu": {
    "cookies": {
      "title": "Sütik és tárolás",
      "description": "Tájékoztatás a sütik és a böngészőtárhely használatáról.",
      "sections": [
        {
          "heading": "Szükséges beállítások",
          "text": ["A webhely tárolja a nyelvi, megjelenítési és adatvédelmi beállításokat."],
          "bullets": [
            "NEXT_LOCALE: nyelvi beállítás, egy évig tárolva.",
            "theme: megjelenítési beállítás, módosításig vagy törlésig tárolva.",
            "paszed:privacy:analytics: elemzési hozzájárulás, módosításig vagy törlésig tárolva."
          ]
        },
        {
          "heading": "Projekttervező",
          "text": ["A projektpiszkozatok és projektátadások a böngészőben tárolódnak az előrehaladás megőrzése érdekében. Ez a funkció független az opcionális elemzéstől."],
          "bullets": [
            "paszed:project:workspace:v1: projektpiszkozat és konfigurációs előrehaladás, a localStorage tárhelyen tárolva visszaállításig vagy törlésig.",
            "paszed:project:handoff: kapcsolattartáshoz előkészített projektleírás, a sessionStorage tárhelyen tárolva a böngészőlap munkamenetének végéig vagy törlésig.",
            "A projekttervező újrakezdési funkciójával törölheted az eltárolt piszkozatot és projektátadást."
          ]
        },
        {
          "heading": "Opcionális elemzés",
          "text": ["Az elemzés alapértelmezés szerint ki van kapcsolva. Bekapcsoláskor a munkamenet-azonosítók és navigációs állapotok a sessionStorage tárhelyen tárolódnak."]
        },
        {
          "heading": "Offline működés",
          "text": ["A webhely böngészőoldali gyorsítótárat használhat az offline oldal biztosításához."]
        },
        {
          "heading": "Beállítások kezelése",
          "text": ["Az elemzési beállítások a lábléc adatvédelmi vezérlőivel módosíthatók. A böngészőadatok törlése nem törli a szerveren korábban tárolt elemzési adatokat."]
        }
      ]
    },
    "imprint": {
      "title": "Impresszum",
      "description": "Információk a webhely üzemeltetőjéről.",
      "sections": [
        {
          "heading": "Üzemeltető",
          "text": [
            "Edvard Pasz",
            "Bécs, Ausztria"
          ]
        },
        {
          "heading": "A webhely célja",
          "text": ["Személyes bemutatkozás, független projektek, technológia, vállalkozás és szakmai kapcsolattartás."]
        }
      ]
    }
  }
} as const;

export function getLegalDocument(locale: Locale, document: "privacy" | "cookies" | "imprint") {
  if (document === "privacy") return getPrivacyDocument(locale);
  return documents[locale][document];
}
