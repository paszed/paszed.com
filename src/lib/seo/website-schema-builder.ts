import type { Schema } from "./types";

type WebsiteSchemaInput = {
  name: string;
  url: string;
  description: string;
  inLanguage: string | readonly string[];
  publisherId?: string;
};

export function buildWebsiteSchema({
  name,
  url,
  description,
  inLanguage,
  publisherId,
}: WebsiteSchemaInput): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${url}/#website`,
    name,
    url,
    description,
    inLanguage,
    ...(publisherId === undefined
      ? {}
      : { publisher: { "@id": publisherId } }),
  };
}
