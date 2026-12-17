import { correspondenceTemplates } from "../correspondence";
import { huContactFlow } from "./flow";
import type { ContactContent } from "@/features/contact/types";

export const huContact: ContactContent = {
  correspondence: correspondenceTemplates.hu,
  ...huContactFlow,
  eyebrow: "Levelezés",
  title: "Kapcsolat",
  description: "Szakmai megkeresésekhez, együttműködésekhez és beszélgetésekhez.",
  emailLabel: "E-mail",
  email: "edvard@paszed.com",
  availability: "Kezdésnek elég a probléma és az igényeid rövid leírása.",
  sendEmailLabel: "E-mail küldése",
};
