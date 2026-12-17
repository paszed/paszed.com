export const deContactFlow = {
  routes: {
    general: {
      label: "Allgemeine Korrespondenz",
      description: "Vorstellungen, Fragen und Gespräche.",
      goodFor: [
        "Vorstellungen",
        "Allgemeine Fragen",
        "Persönliche Korrespondenz",
      ],
    },
    support: {
      label: "Berufliche Anfragen",
      description: "Berufliche Möglichkeiten und Gespräche über Softwareentwicklung.",
      goodFor: [
        "Softwareentwicklung",
        "Projektanfragen",
        "Berufliche Möglichkeiten",
      ],
    },
    sponsors: {
      label: "Partnerschaften",
      description: "Geschäftliche Beziehungen und Möglichkeiten zur Zusammenarbeit.",
      goodFor: [
        "Sponsoring",
        "Geschäftliche Partnerschaften",
        "Zusammenarbeit",
      ],
    },
    technical: {
      label: "Technologie",
      description: "Gespräche über Software, Systeme und Engineering.",
      goodFor: [
        "Softwarearchitektur",
        "Engineering und Daten",
        "Infrastruktur",
      ],
    },
  },
  topic: {
    useThisFor: "Geeignet für",
  },
  message: {
    validation: {
      required: "Dieses Feld ist erforderlich.",
      tooLong: "Das Zeichenlimit wurde überschritten.",
      invalidEmail: "Gib eine gültige E-Mail-Adresse ein.",
      invalidText: "Dieses Feld enthält unzulässige Zeichen.",
      blankLines: "Verwende höchstens eine Leerzeile zwischen Absätzen.",
    },
    changeRoute: "Zurück zur Themenauswahl",
    yourRoute: "Korrespondenz",
    useThisFor: "Geeignet für",
    goesTo: "Empfänger",
    yourMessage: "Deine Nachricht",
    heading: "Nachricht verfassen",
    allFieldsRequired: "Alle Felder erforderlich",
    name: "Name",
    namePlaceholder: "Dein Name",
    email: "E-Mail",
    emailPlaceholder: "du@beispiel.at",
    subject: "Betreff",
    subjectPlaceholder: "Betreff deiner Nachricht",
    messageLabel: "Nachricht",
    messagePlaceholder: "Verfasse hier deine Nachricht.",
    opensEmailApp: "Öffnet dein Standard-E-Mail-Programm.",
    openEmail: "E-Mail öffnen",
  },
} as const;
