import type { Locale } from "@/i18n/config";
import type { WorkContent } from "@/features/work/types";
import { enWork } from "./en";
import { deWork } from "./de";
import { huWork } from "./hu";

const content: Record<Locale, WorkContent> = {
  en: enWork,
  de: deWork,
  hu: huWork,
};

export function getWork(locale: Locale): WorkContent {
  return content[locale];
}
