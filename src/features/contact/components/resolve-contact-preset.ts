import { workOfferings } from "@/config/work";
import type { ContactTopic } from "@/config/contact";
import type { CorrespondenceTemplate } from "@/content/contact/correspondence";
import type { ContactEntryPreset } from "./contact-types";

export function resolveContactPreset(
  value: string | string[] | undefined,
  topic: ContactTopic | null,
  template: CorrespondenceTemplate,
): ContactEntryPreset | null {
  if (typeof value !== "string" || !topic) return null;

  const offering = workOfferings.find(
    (item) => item.id === value && item.topic === topic,
  );

  if (!offering) return null;

  return {
    id: offering.id,
    topic: offering.topic,
    ...template.offerings[offering.id],
  };
}
