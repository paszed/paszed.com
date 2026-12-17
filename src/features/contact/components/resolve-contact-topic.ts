import { contactRoutes, type ContactTopic } from "@/config/contact";

export function resolveContactTopic(value: string | string[] | undefined): ContactTopic | null {
  return contactRoutes.find((route) => route.value === value)?.value ?? null;
}
