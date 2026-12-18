import type { WorkContent } from "@/features/work/types";

export const deWork: WorkContent = {
  eyebrow: "Berufliche Zusammenarbeit",
  title: "Zusammenarbeit",
  description: "Ich unterstütze Gründer, Einzelpersonen und Organisationen bei der Entwicklung digitaler Produkte, der Verbesserung von Softwaresystemen und Kooperationen in Technologie und digitalen Medien.",
  offerings: {
    web: {
      title: "Webentwicklung & digitale Erlebnisse",
      description: "Websites und Onlineshops, die Ihr Unternehmen klar präsentieren, Inhalte einfach verwaltbar machen und Besuchern den nächsten Schritt erleichtern.",
      capabilities: [
        "Website-Entwicklung",
        "E-Commerce",
        "Content-Management-Systeme",
        "SEO und Barrierefreiheit",
        "Internationalisierung",
        "Digitales Design",
      ],
    },
    product: {
      title: "Software- & Produktentwicklung",
      description: "Von einer konkreten Produktidee zu einem funktionsfähigen MVP oder einer Anwendung mit den benötigten Funktionen und Arbeitsabläufen.",
      capabilities: [
        "MVP-Entwicklung",
        "SaaS-Plattformen",
        "Individuelle Anwendungen",
        "Kundenportale",
        "Community-Plattformen",
        "Interne Geschäftsanwendungen",
      ],
    },
    infrastructure: {
      title: "Infrastruktur & Automatisierung",
      description: "Dienste verbinden, Daten strukturieren und wiederkehrende Aufgaben automatisieren, um digitale Systeme einfacher zu betreiben und zu warten.",
      capabilities: [
        "APIs und Integrationen",
        "Datenbankarchitektur",
        "Authentifizierung und Zugriffskontrolle",
        "Workflow-Automatisierung",
        "Analytics und Erfolgsmessung",
        "Deployment und Zuverlässigkeit",
      ],
    },
    sponsorships: {
      title: "Medien & Sponsoring",
      description: "Relevante Produkte und Marken meiner Zielgruppe durch gesponserte Inhalte und individuell vereinbarte Kooperationen vorstellen.",
      capabilities: [
        "Gesponserte Inhalte",
        "Produktvorstellungen",
        "Markenkampagnen",
        "Content-Kooperationen",
        "Digitale Reichweite",
        "Affiliate-Kooperationen",
      ],
    },
    partnerships: {
      title: "Strategische Partnerschaften",
      description: "Langfristige Kooperationen rund um gemeinsame Produkte, Zielgruppen oder Geschäftsmöglichkeiten mit klar definierten Verantwortlichkeiten.",
      capabilities: [
        "Langfristige Zusammenarbeit",
        "Gemeinsame Unternehmungen",
        "Empfehlungspartnerschaften",
        "Markenbotschafterprogramme",
        "Produktpartnerschaften",
        "Unternehmerische Kooperationen",
      ],
    },
    advisory: {
      title: "Beratung & Consulting",
      description: "Technische Entscheidungen klären, Projektanforderungen definieren und konkrete Verbesserungsmöglichkeiten im Rahmen einer individuell vereinbarten Beratung identifizieren.",
      capabilities: [
        "Technische Strategie",
        "Softwarearchitektur",
        "Produktplanung",
        "Technische Audits",
        "Digitale Transformation",
        "Projektdefinition",
      ],
    },
  },
  process: {
    "title": "Ablauf der Zusammenarbeit",
    "steps": [
      {
        "id": "define",
        "title": "Definieren",
        "description": "Ziele, Anforderungen und Rahmenbedingungen klären. Der Projektkonfigurator hilft bei der Vorbereitung."
      },
      {
        "id": "scope",
        "title": "Planen",
        "description": "Leistungsumfang, Prioritäten, Zeitrahmen und Konditionen vor Entwicklungsbeginn abstimmen."
      },
      {
        "id": "build",
        "title": "Entwickeln",
        "description": "Die vereinbarte Lösung schrittweise entwickeln und überprüfen."
      },
      {
        "id": "deliver",
        "title": "Übergeben",
        "description": "Die vereinbarten Ergebnisse bereitstellen und übergeben. Laufende Betreuung wird separat vereinbart."
      }
    ]
  },
  inquire: "Anfragen",
  builder: {
    title: "Von der Idee zum Projekt",
    description: "Definieren Sie Ihr Vorhaben, wählen Sie die benötigten Funktionen und erkunden Sie verschiedene Designrichtungen. Erstellen Sie eine strukturierte Projektübersicht für unser Gespräch.",
    action: "Projekt konfigurieren",
  },
  correspondence: {
    title: "Ins Gespräch kommen",
    description: "Jedes Projekt und jede Partnerschaft ist individuell. Kontaktieren Sie mich, um Ihre Ideen, Anforderungen oder Möglichkeiten zu besprechen.",
    action: "Kontakt aufnehmen",
  },
};
