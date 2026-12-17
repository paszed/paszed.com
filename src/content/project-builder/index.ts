import type { Locale } from "@/i18n";
import type { ProjectBuilderContent } from "@/features/project-builder/content";
import { enProjectBuilder } from "./en";
import { deProjectBuilder } from "./de";
import { huProjectBuilder } from "./hu";

const content: Record<Locale, ProjectBuilderContent> = {
  en: enProjectBuilder,
  de: deProjectBuilder,
  hu: huProjectBuilder,
};

export function getProjectBuilder(locale: Locale): ProjectBuilderContent {
  return content[locale];
}
