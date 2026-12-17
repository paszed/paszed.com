import type { Locale } from "@/i18n";

const privacy = {
  en: {
    title: "Privacy",
    description: "Information about personal data processing and your privacy rights.",
    sections: [
      {
        heading: "Data controller",
        text: ["Edvard Pasz, Vienna, Austria, is responsible for personal data processing on paszed.com. Privacy inquiries may be addressed to edvard@paszed.com."],
      },
      {
        heading: "Website operation",
        text: ["This website is hosted by Vercel. Technical request information, including IP addresses, browser information and request timestamps, may be processed to deliver, secure and maintain the website. This processing is based on legitimate interests under Article 6(1)(f) GDPR."],
      },
      {
        heading: "Website analytics",
        text: [
          "Optional first-party analytics help me understand how this website is used. Analytics is disabled by default and requires your consent under Article 6(1)(a) GDPR.",
          "When enabled, analytics may record session identifiers, page visits, navigation, interactions, referrer domains, browser information, viewport dimensions and event timestamps. Analytics records are stored using Supabase in Ireland.",
          "You can withdraw your consent at any time using Privacy preferences in the footer. Withdrawal does not affect the lawfulness of processing before withdrawal.",
        ],
      },
      {
        heading: "Data retention",
        text: ["Analytics records are subject to a 12-month retention period. Technical analytics rate-limit records are subject to a 24-hour retention period. Expired records are removed through scheduled daily cleanup. Other personal data is retained only as necessary for its purpose or applicable legal obligations."],
      },
      {
        heading: "Browser storage",
        text: ["Language, appearance and privacy preferences are stored locally to remember your selections. Optional analytics uses session storage when enabled. Browser cache storage may also support offline functionality. Project Builder drafts, including requirements, budget and notes, are stored locally in your browser until you reset the builder or clear your browser data. Project briefs transferred to the contact form are stored in session storage for the browser tab session, unless removed earlier. Resetting the builder also removes its stored handoff. Project Builder drafts, including requirements, budget and notes, are stored locally in your browser until you reset the builder or clear your browser data. Project briefs transferred to the contact form are stored in session storage for the browser tab session, unless removed earlier. Resetting the builder also removes its stored handoff. Further information is available in the Cookies and storage document."],
      },
      {
        heading: "Correspondence and external services",
        text: ["If you contact me, your contact details and message are processed to respond to your inquiry under Article 6(1)(b) or 6(1)(f) GDPR, as applicable. Incoming email is routed through Cloudflare. External links, including social platforms, are governed by the respective providers privacy policies."],
      },
      {
        heading: "Service providers and international processing",
        text: ["Website operation involves Vercel, Supabase and Cloudflare. Service providers may process personal data outside the European Economic Area. Where applicable, international transfers require safeguards under Chapter V GDPR, such as adequacy decisions or standard contractual clauses."],
      },
      {
        heading: "Your rights",
        text: ["Subject to applicable conditions, you have the right to access, rectify or erase your personal data, restrict processing, receive portable data, object to processing and withdraw consent. You may also lodge a complaint with a supervisory authority, including the Austrian Data Protection Authority (dsb.gv.at)."],
      },
    ],
  },
  de: {
    title: "Datenschutz",
    description: "Informationen zur Verarbeitung personenbezogener Daten und zu deinen Datenschutzrechten.",
    sections: [
      {
        heading: "Verantwortlicher",
        text: ["Edvard Pasz, Wien, Österreich, ist für die Verarbeitung personenbezogener Daten auf paszed.com verantwortlich. Datenschutzanfragen können an edvard@paszed.com gerichtet werden."],
      },
      {
        heading: "Websitebetrieb",
        text: ["Diese Website wird von Vercel gehostet. Technische Anfragedaten wie IP-Adressen, Browserinformationen und Zeitstempel können zur Bereitstellung, Sicherheit und Wartung der Website verarbeitet werden. Rechtsgrundlage ist das berechtigte Interesse gemäß Art. 6 Abs. 1 lit. f DSGVO."],
      },
      {
        heading: "Website-Analyse",
        text: [
          "Optionale eigene Website-Analysen helfen mir, die Nutzung der Website zu verstehen. Sie sind standardmäßig deaktiviert und erfordern deine Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO.",
          "Bei Aktivierung können Sitzungskennungen, Seitenaufrufe, Navigation, Interaktionen, verweisende Domains, Browserinformationen, Bildschirmbereichsgrößen und Zeitstempel erfasst werden. Die Analysedaten werden über Supabase in Irland gespeichert.",
          "Du kannst deine Einwilligung jederzeit über die Datenschutzeinstellungen im Footer widerrufen. Die Rechtmäßigkeit der Verarbeitung vor dem Widerruf bleibt unberührt.",
        ],
      },
      {
        heading: "Speicherdauer",
        text: ["Für Analysedaten gilt eine Speicherdauer von zwölf Monaten. Technische Datensätze zur Begrenzung von Analyseanfragen werden 24 Stunden gespeichert. Abgelaufene Datensätze werden täglich automatisiert gelöscht. Andere personenbezogene Daten werden nur so lange gespeichert, wie es für ihren Zweck oder gesetzliche Pflichten erforderlich ist."],
      },
      {
        heading: "Browserspeicher",
        text: ["Sprach-, Darstellungs- und Datenschutzeinstellungen werden lokal gespeichert. Optionale Analysen verwenden bei Aktivierung den Sitzungsspeicher. Der Browsercache kann die Offline-Funktion unterstützen. Entwürfe im Projektkonfigurator, einschließlich Anforderungen, Budget und Notizen, werden lokal in deinem Browser gespeichert, bis du den Konfigurator zurücksetzt oder deine Browserdaten löschst. An das Kontaktformular übergebene Projektbeschreibungen werden für die Dauer der Browsersitzung im Sitzungsspeicher gespeichert, sofern sie nicht zuvor entfernt werden. Beim Zurücksetzen wird auch die gespeicherte Projektübergabe entfernt. Entwürfe im Projektkonfigurator, einschließlich Anforderungen, Budget und Notizen, werden lokal in deinem Browser gespeichert, bis du den Konfigurator zurücksetzt oder deine Browserdaten löschst. An das Kontaktformular übergebene Projektbeschreibungen werden für die Dauer der Browsersitzung im Sitzungsspeicher gespeichert, sofern sie nicht zuvor entfernt werden. Beim Zurücksetzen wird auch die gespeicherte Projektübergabe entfernt. Weitere Informationen findest du unter Cookies und Speicher."],
      },
      {
        heading: "Korrespondenz und externe Dienste",
        text: ["Bei einer Kontaktaufnahme werden deine Kontaktdaten und Nachrichten zur Bearbeitung deiner Anfrage gemäß Art. 6 Abs. 1 lit. b oder f DSGVO verarbeitet. Eingehende E-Mails werden über Cloudflare weitergeleitet. Für externe Links gelten die Datenschutzbestimmungen der jeweiligen Anbieter."],
      },
      {
        heading: "Dienstleister und internationale Verarbeitung",
        text: ["Am Websitebetrieb sind Vercel, Supabase und Cloudflare beteiligt. Dienstleister können personenbezogene Daten außerhalb des Europäischen Wirtschaftsraums verarbeiten. Internationale Übermittlungen erfordern gegebenenfalls geeignete Grundlagen gemäß Kapitel V DSGVO, etwa Angemessenheitsbeschlüsse oder Standardvertragsklauseln."],
      },
      {
        heading: "Deine Rechte",
        text: ["Unter den gesetzlichen Voraussetzungen hast du das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit, Widerspruch und Widerruf deiner Einwilligung. Du kannst dich außerdem bei einer Aufsichtsbehörde beschweren, insbesondere bei der österreichischen Datenschutzbehörde (dsb.gv.at)."],
      },
    ],
  },
  hu: {
    title: "Adatvédelem",
    description: "Tájékoztatás a személyes adatok kezeléséről és az adatvédelmi jogaidról.",
    sections: [
      {
        heading: "Adatkezelő",
        text: ["A paszed.com adatkezelője Edvard Pasz, Bécs, Ausztria. Adatvédelmi kérdésekkel az edvard@paszed.com címen kereshetsz."],
      },
      {
        heading: "A webhely üzemeltetése",
        text: ["A webhely tárhelyszolgáltatója a Vercel. A webhely működtetése, biztonsága és karbantartása érdekében technikai adatok, például IP-címek, böngészőinformációk és időbélyegek kezelhetők. A jogalap a GDPR 6. cikk (1) bekezdés f) pontja szerinti jogos érdek."],
      },
      {
        heading: "Webhelyelemzés",
        text: [
          "Az opcionális saját webhelyelemzés segít megérteni a webhely használatát. Alapértelmezés szerint ki van kapcsolva, és a GDPR 6. cikk (1) bekezdés a) pontja szerinti hozzájárulást igényel.",
          "Bekapcsolás esetén munkamenet-azonosítók, oldalmegtekintések, navigációs és interakciós adatok, hivatkozó domainek, böngészőinformációk, nézetméretek és időbélyegek rögzíthetők. Az elemzési adatok tárolása a Supabase írországi régiójában történik.",
          "Hozzájárulásodat bármikor visszavonhatod a lábléc adatvédelmi beállításaiban. A visszavonás nem érinti a korábbi adatkezelés jogszerűségét.",
        ],
      },
      {
        heading: "Adatmegőrzés",
        text: ["Az elemzési adatok megőrzési ideje 12 hónap. Az elemzési kérések korlátozására szolgáló technikai adatok megőrzési ideje 24 óra. A lejárt adatokat napi automatikus folyamat törli. Egyéb személyes adatok csak a céljukhoz vagy a jogi kötelezettségek teljesítéséhez szükséges ideig kerülnek megőrzésre."],
      },
      {
        heading: "Böngészőtárhely",
        text: ["A nyelvi, megjelenítési és adatvédelmi beállítások helyben tárolódnak. Az opcionális elemzés bekapcsoláskor munkamenettárhelyet használ. A böngésző gyorsítótára támogathatja az offline működést. A projekttervező piszkozatai, beleértve a követelményeket, a költségkeretet és a megjegyzéseket, helyben tárolódnak a böngésződben, amíg vissza nem állítod a projekttervezőt vagy nem törlöd a böngészőadataidat. A kapcsolatfelvételi űrlapnak átadott projektleírások a böngészőlap munkamenettárhelyén maradnak, amíg a munkamenet véget nem ér, vagy korábban nem törlöd őket. A projekttervező visszaállítása az eltárolt projektátadást is törli. A projekttervező piszkozatai, beleértve a követelményeket, a költségkeretet és a megjegyzéseket, helyben tárolódnak a böngésződben, amíg vissza nem állítod a projekttervezőt vagy nem törlöd a böngészőadataidat. A kapcsolatfelvételi űrlapnak átadott projektleírások a böngészőlap munkamenettárhelyén maradnak, amíg a munkamenet véget nem ér, vagy korábban nem törlöd őket. A projekttervező visszaállítása az eltárolt projektátadást is törli. További információ a Sütik és tárolás dokumentumban található."],
      },
      {
        heading: "Kapcsolattartás és külső szolgáltatások",
        text: ["Kapcsolatfelvétel esetén az elérhetőségeidet és üzenetedet a megkeresés megválaszolásához kezelem a GDPR 6. cikk (1) bekezdés b) vagy f) pontja alapján. A beérkező e-mailek továbbítása a Cloudflare szolgáltatásán keresztül történik. A külső hivatkozásokra az adott szolgáltatók adatvédelmi szabályai vonatkoznak."],
      },
      {
        heading: "Szolgáltatók és nemzetközi adatkezelés",
        text: ["A webhely működésében a Vercel, a Supabase és a Cloudflare vesz részt. A szolgáltatók az Európai Gazdasági Térségen kívül is kezelhetnek személyes adatokat. A nemzetközi adattovábbításhoz adott esetben a GDPR V. fejezete szerinti megfelelő jogalapok, például megfelelőségi határozatok vagy általános szerződési feltételek szükségesek."],
      },
      {
        heading: "Adatvédelmi jogaid",
        text: ["A jogszabályi feltételek szerint jogod van a hozzáféréshez, helyesbítéshez, törléshez, az adatkezelés korlátozásához, az adathordozhatósághoz, a tiltakozáshoz és a hozzájárulás visszavonásához. Panaszt nyújthatsz be az illetékes felügyeleti hatósághoz, többek között az osztrák adatvédelmi hatósághoz (dsb.gv.at)."],
      },
    ],
  },
} as const;

export function getPrivacyDocument(locale: Locale) {
  return privacy[locale];
}
