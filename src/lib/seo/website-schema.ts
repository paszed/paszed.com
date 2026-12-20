import { site } from "@/config/site";
import { locales } from "@/i18n/config";
import { buildWebsiteSchema } from "./website-schema-builder";

export function createWebsiteSchema() {
  return buildWebsiteSchema({
    name: site.name,
    url: site.url,
    description: site.description,
    inLanguage: locales,
    publisherId: `${site.url}/#person`,
  });
}
