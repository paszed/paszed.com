export const deCookiePreferences = {
  trigger: "Datenschutzeinstellungen",
  title: "Datenschutzeinstellungen",
  description: "Verwalte optionale Analysen und Browserdaten auf paszed.com.",
  closeLabel: "Datenschutzeinstellungen schließen",
  status: {
    saved: "Datenschutzeinstellungen gespeichert.",
    cleared: "Analysedaten der Sitzung gelöscht.",
    error: "Einstellungen konnten nicht gespeichert werden.",
  },
  manage: {
    title: "Einstellungen verwalten",
    description: "Entscheide, welche optionale Datenverarbeitung du erlauben möchtest.",
  },
  essential: {
    title: "Unbedingt erforderlich",
    status: "Immer aktiv",
    description: "Erforderlich für grundlegende Website-Funktionen und persönliche Einstellungen.",
  },
  analytics: {
    title: "Website-Analyse",
    switchLabel: "Optionale Website-Analyse erlauben",
    description: "Optionale Analysen erfassen Seitenaufrufe, Navigation und Browserinformationen nur bei erteilter Zustimmung.",
  },
  storage: {
    title: "Browserdaten",
    action: "Verwalten",
    description: "Datenschutzeinstellungen werden im localStorage gespeichert. Analysedaten der Sitzung können im sessionStorage gespeichert werden.",
    sessionTitle: "Analysedaten der Sitzung",
    sessionPresent: "In dieser Browsersitzung gespeichert",
    sessionAbsent: "Keine Analysedaten vorhanden",
    clear: "Löschen",
  },
  notice: "Optionale Browser-Analysen sind standardmäßig deaktiviert.",
  privacyPolicy: "Datenschutzerklärung",
  reject: "Optionale ablehnen",
  save: "Auswahl speichern",
} as const;
