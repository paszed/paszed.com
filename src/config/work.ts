import type { ContactTopic } from "@/config/contact";

export const workOfferings = [
  { id: "web", topic: "support" },
  { id: "product", topic: "support" },
  { id: "infrastructure", topic: "technical" },
  { id: "sponsorships", topic: "sponsors" },
  { id: "partnerships", topic: "sponsors" },
  { id: "advisory", topic: "technical" },
] as const satisfies readonly { id: string; topic: ContactTopic }[];

export type WorkOfferingId = (typeof workOfferings)[number]["id"];
