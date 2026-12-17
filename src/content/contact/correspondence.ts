import type { Locale } from "@/i18n/config";
import type { WorkOfferingId } from "@/config/work";
import type { ContactTopic } from "@/config/contact";

export interface CorrespondenceTemplate {
  review: string;
  reviewHint: string;
  recipient: string;
  edit: string;
  copy: string;
  copied: string;
  copyFailed: string;
  deliveryHint: string;
  manualDeliveryHint: string;
  openDraft: string;
  subjects: Record<ContactTopic | "project", string>;
  guidance: Record<ContactTopic, string>;
  projectGuidance: string;
  offerings: Record<WorkOfferingId, { subject: string; guidance: string }>;
  greeting: string;
  closing: string;
  projectIntroduction: string;
  optionalMessage: string;
  requiredFields: string;
}

export const correspondenceTemplates: Record<Locale, CorrespondenceTemplate> = {
  en: {
    guidance: {
      general: "Introduce yourself and tell me what you would like to discuss.",
      support: "Describe your idea, goals and the support you are looking for.",
      sponsors: "Tell me about your organisation, campaign and proposed collaboration.",
      technical: "Describe the system, your question and relevant technical details.",
    },
    projectGuidance: "Is there anything else I should know about your project?",
    offerings: {
      web: {
        subject: "Website and web development",
        guidance: "Describe the website, audience and functionality you need.",
      },
      product: {
        subject: "Product development",
        guidance: "Describe the product, its current stage and what you want to achieve.",
      },
      infrastructure: {
        subject: "Infrastructure and integrations",
        guidance: "Describe your existing systems, integrations and technical objectives.",
      },
      sponsorships: {
        subject: "Sponsorship inquiry",
        guidance: "Describe the brand, campaign, audience, deliverables and intended timeline.",
      },
      partnerships: {
        subject: "Partnership inquiry",
        guidance: "Introduce your organisation and the collaboration you have in mind.",
      },
      advisory: {
        subject: "Advisory inquiry",
        guidance: "Describe the challenge, your current situation and the decisions you need help with.",
      },
    },
    review: "Preview email",
    reviewHint: "Review your inquiry before choosing how to send it.",
    recipient: "To",
    edit: "Back to editing",
    copy: "Copy message",
    copied: "Message copied.",
    copyFailed: "Select the message to copy it manually.",
    deliveryHint: "Nothing has been sent yet. Open your email application to send this inquiry.",
    manualDeliveryHint: "Copy the complete message, open your email draft and paste it into the message body. Nothing has been sent yet.",
    openDraft: "Open email draft",
    subjects: {
      general: "General inquiry",
      support: "Professional inquiry",
      sponsors: "Partnership inquiry",
      technical: "Technical inquiry",
      project: "Project inquiry",
    },
    greeting: "Hello Edvard,",
    closing: "Kind regards,",
    projectIntroduction: "I would like to discuss the following project.",
    optionalMessage: "Additional message (optional)",
    requiredFields: "Name, email and subject required",
  },
  de: {
    guidance: {
      general: "Stelle dich kurz vor und beschreibe dein Anliegen.",
      support: "Beschreibe deine Idee, deine Ziele und die gewünschte Unterstützung.",
      sponsors: "Erzähle mir von deiner Organisation, Kampagne und geplanten Zusammenarbeit.",
      technical: "Beschreibe das System, deine Frage und relevante technische Details.",
    },
    projectGuidance: "Gibt es noch etwas, das ich über dein Projekt wissen sollte?",
    offerings: {
      web: {
        subject: "Website und Webentwicklung",
        guidance: "Beschreibe die Website, Zielgruppe und gewünschten Funktionen.",
      },
      product: {
        subject: "Produktentwicklung",
        guidance: "Beschreibe das Produkt, seinen aktuellen Stand und deine Ziele.",
      },
      infrastructure: {
        subject: "Infrastruktur und Integrationen",
        guidance: "Beschreibe bestehende Systeme, Integrationen und technische Ziele.",
      },
      sponsorships: {
        subject: "Sponsoringanfrage",
        guidance: "Beschreibe die Marke, Kampagne, Zielgruppe, Leistungen und den Zeitrahmen.",
      },
      partnerships: {
        subject: "Partnerschaftsanfrage",
        guidance: "Stelle deine Organisation und die geplante Zusammenarbeit vor.",
      },
      advisory: {
        subject: "Beratungsanfrage",
        guidance: "Beschreibe die Herausforderung und die Entscheidungen, bei denen du Unterstützung benötigst.",
      },
    },
    review: "E-Mail-Vorschau",
    reviewHint: "Überprüfe deine Anfrage, bevor du sie versendest.",
    recipient: "An",
    edit: "Zurück zur Bearbeitung",
    copy: "Nachricht kopieren",
    copied: "Nachricht kopiert.",
    copyFailed: "Markiere die Nachricht, um sie manuell zu kopieren.",
    deliveryHint: "Es wurde noch nichts versendet. Öffne dein E-Mail-Programm, um diese Anfrage zu senden.",
    manualDeliveryHint: "Kopiere die vollständige Nachricht, öffne den E-Mail-Entwurf und füge sie ein. Es wurde noch nichts versendet.",
    openDraft: "E-Mail-Entwurf öffnen",
    subjects: {
      general: "Allgemeine Anfrage",
      support: "Berufliche Anfrage",
      sponsors: "Partnerschaftsanfrage",
      technical: "Technische Anfrage",
      project: "Projektanfrage",
    },
    greeting: "Hallo Edvard,",
    closing: "Mit freundlichen Grüßen",
    projectIntroduction: "Ich würde gerne das folgende Projekt besprechen.",
    optionalMessage: "Zusätzliche Nachricht (optional)",
    requiredFields: "Name, E-Mail und Betreff erforderlich",
  },
  hu: {
    guidance: {
      general: "Mutatkozz be röviden, és írd le, miről szeretnél beszélni.",
      support: "Írd le az ötletedet, a céljaidat és a szükséges támogatást.",
      sponsors: "Mutasd be a szervezetedet, a kampányt és a tervezett együttműködést.",
      technical: "Ismertesd a rendszert, a kérdésedet és a releváns technikai részleteket.",
    },
    projectGuidance: "Van még valami, amit tudnom kell a projektedről?",
    offerings: {
      web: {
        subject: "Weboldal és webfejlesztés",
        guidance: "Mutasd be a weboldalt, a célközönséget és a szükséges funkciókat.",
      },
      product: {
        subject: "Termékfejlesztés",
        guidance: "Mutasd be a terméket, a jelenlegi állapotát és a céljaidat.",
      },
      infrastructure: {
        subject: "Infrastruktúra és integrációk",
        guidance: "Írd le a meglévő rendszereket, integrációkat és technikai célokat.",
      },
      sponsorships: {
        subject: "Szponzorációs megkeresés",
        guidance: "Mutasd be a márkát, a kampányt, a célközönséget és az időkeretet.",
      },
      partnerships: {
        subject: "Partnerségi megkeresés",
        guidance: "Mutasd be a szervezetedet és a tervezett együttműködést.",
      },
      advisory: {
        subject: "Tanácsadási megkeresés",
        guidance: "Írd le a kihívást és azokat a döntéseket, amelyekhez segítséget szeretnél.",
      },
    },
    review: "E-mail előnézete",
    reviewHint: "Ellenőrizd a megkeresésedet a küldés előtt.",
    recipient: "Címzett",
    edit: "Vissza a szerkesztéshez",
    copy: "Üzenet másolása",
    copied: "Üzenet másolva.",
    copyFailed: "Jelöld ki az üzenetet a kézi másoláshoz.",
    deliveryHint: "Az üzenet még nincs elküldve. Nyisd meg az e-mail-alkalmazásodat a küldéshez.",
    manualDeliveryHint: "Másold a teljes üzenetet, nyisd meg az e-mail-piszkozatot, majd illeszd be. Az üzenet még nincs elküldve.",
    openDraft: "E-mail-piszkozat megnyitása",
    subjects: {
      general: "Általános megkeresés",
      support: "Szakmai megkeresés",
      sponsors: "Partnerségi megkeresés",
      technical: "Technikai megkeresés",
      project: "Projektmegkeresés",
    },
    greeting: "Kedves Edvard!",
    closing: "Üdvözlettel:",
    projectIntroduction: "Szeretném megbeszélni az alábbi projektet.",
    optionalMessage: "További üzenet (opcionális)",
    requiredFields: "A név, az e-mail-cím és a tárgy kötelező",
  },
};
