import type { correspondenceTemplates } from "@/content/contact/correspondence";
import type { enContactFlow } from "@/content/contact/en/flow";

type Localized<T> = T extends string
  ? string
  : T extends readonly string[]
    ? readonly string[]
    : { [K in keyof T]: Localized<T[K]> };

export interface ContactContent extends Localized<typeof enContactFlow> {
  correspondence: (typeof correspondenceTemplates)[keyof typeof correspondenceTemplates];
  eyebrow: string;
  title: string;
  description: string;
  emailLabel: string;
  email: string;
  availability: string;
  sendEmailLabel: string;
}
