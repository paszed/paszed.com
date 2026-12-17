import { correspondenceTemplates } from "../correspondence";
import { deContactFlow } from "./flow";
import type { ContactContent } from "@/features/contact/types";

export const deContact: ContactContent = {
  correspondence: correspondenceTemplates.de,
  ...deContactFlow,
  eyebrow: "Korrespondenz",
  title: "Kontakt",
  description: "Für berufliche Anfragen, Zusammenarbeit und persönliche Gespräche.",
  emailLabel: "E-Mail",
  email: "edvard@paszed.com",
  availability: "Eine kurze Beschreibung des Problems und deiner Anforderungen reicht für den Anfang.",
  sendEmailLabel: "E-Mail senden",
};
