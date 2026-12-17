import { MessageCircle, BriefcaseBusiness, Handshake, Terminal } from "lucide-react";
import type { ContactTopic } from "@/config/contact";

export const contactTopicIcons = {
  general: MessageCircle,
  support: BriefcaseBusiness,
  sponsors: Handshake,
  technical: Terminal,
} as const satisfies Record<ContactTopic, typeof MessageCircle>;
