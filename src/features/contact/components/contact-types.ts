export type ContactStep = "topic" | "message";

export interface ContactDraft {
  topic: import("@/config/contact").ContactTopic | null;
  name: string;
  email: string;
  subject: string;
  message: string;
}
