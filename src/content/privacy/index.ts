import type { Locale } from "@/i18n";

const privacyContent = {
  "en": {
    "title": "Privacy",
    "description": "Information about website data and your privacy preferences.",
    "analytics": {
      "title": "Website analytics",
      "description": "Optional browser analytics help me understand how this website is used. They are disabled by default and can be enabled or disabled at any time.",
      "details": "When enabled, analytics may record session identifiers, page visits, navigation, interactions, referrers, browser information and event timestamps. Events are stored using Supabase."
    },
    "preferences": {
      "title": "Local preferences",
      "description": "Language, appearance and analytics preferences may be stored in your browser to remember your selections."
    },
    "contact": {
      "title": "Privacy inquiries",
      "description": "For questions about your data or to exercise your data protection rights, contact me by email."
    }
  },
  "de": {
    "title": "Datenschutz",
    "description": "Informationen zur Datenverarbeitung und zu deinen Datenschutzeinstellungen.",
    "analytics": {
      "title": "Website-Analyse",
      "description": "Optionale Browser-Analysen helfen mir zu verstehen, wie diese Website genutzt wird. Sie sind standardmäßig deaktiviert und können jederzeit aktiviert oder deaktiviert werden.",
      "details": "Bei Aktivierung können Sitzungskennungen, Seitenaufrufe, Navigation, Interaktionen, Verweisquellen, Browserinformationen und Zeitstempel erfasst werden. Die Ereignisse werden über Supabase gespeichert."
    },
    "preferences": {
      "title": "Lokale Einstellungen",
      "description": "Sprach-, Darstellungs- und Datenschutzeinstellungen können in deinem Browser gespeichert werden."
    },
    "contact": {
      "title": "Datenschutzanfragen",
      "description": "Bei Fragen zu deinen Daten oder zur Ausübung deiner Datenschutzrechte kannst du mich per E-Mail kontaktieren."
    }
  },
  "hu": {
    "title": "Adatvédelem",
    "description": "Tájékoztatás az adatkezelésről és az adatvédelmi beállításokról.",
    "analytics": {
      "title": "Webhelyelemzés",
      "description": "Az opcionális böngészőalapú elemzés segít megérteni a webhely használatát. Alapértelmezés szerint ki van kapcsolva, és bármikor be- vagy kikapcsolható.",
      "details": "Bekapcsolás esetén munkamenet-azonosítók, oldalmegtekintések, navigációs és interakciós adatok, hivatkozási források, böngészőinformációk és időbélyegek rögzíthetők. Az események tárolása a Supabase segítségével történik."
    },
    "preferences": {
      "title": "Helyi beállítások",
      "description": "A nyelvi, megjelenítési és adatvédelmi beállítások a böngésződben tárolhatók."
    },
    "contact": {
      "title": "Adatvédelmi megkeresések",
      "description": "Az adataiddal kapcsolatos kérdésekkel vagy adatvédelmi jogaid gyakorlásával kapcsolatban e-mailben kereshetsz."
    }
  }
};

export function getPrivacy(locale: Locale) {
  return privacyContent[locale];
}
