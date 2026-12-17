import { correspondenceTemplates } from "../correspondence";
import { enContactFlow } from "./flow";
import type { ContactContent } from "@/features/contact/types";

export const enContact: ContactContent = {
  correspondence: correspondenceTemplates.en,
  ...enContactFlow,
  eyebrow: "Correspondence",
  title: "Contact",
  description: "For professional inquiries, collaborations and conversations.",
  emailLabel: "Email",
  email: "edvard@paszed.com",
  availability: "A brief description of the problem and what you need is enough to get started.",
  sendEmailLabel: "Send an email",
};
