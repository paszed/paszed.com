export type ContactStep = "topic" | "message";

export interface ContactDraft {
  topic: import("@/config/contact").ContactTopic | null;
  name: string;
  email: string;
  subject: string;
  message: string;
  projectBrief?: string;
}

export interface ContactEntryPreset {
  id: import("@/config/work").WorkOfferingId;
  topic: import("@/config/contact").ContactTopic;
  subject: string;
  guidance: string;
}
