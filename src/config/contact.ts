import { site } from "@/config/site";

export const contactRoutes = [
  { value: "general", email: site.email, owner: site.owner },
  { value: "support", email: site.email, owner: site.owner },
  { value: "sponsors", email: site.email, owner: site.owner },
  { value: "technical", email: site.email, owner: site.owner },
] as const;

type ContactRoute = (typeof contactRoutes)[number];
export type ContactTopic = ContactRoute["value"];
