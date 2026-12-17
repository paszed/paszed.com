import type { Schema } from "./types";
import { site } from "@/config/site";
import { footerSocials } from "@/config/footer";

export function createPersonSchema(): Schema {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${site.url}/#person`,
    name: site.owner,
    jobTitle: "Founder & Software Engineer",
    url: site.url,
    sameAs: footerSocials.map(({ href }) => href),
    image: `${site.url}/images/portrait.jpg`,
  };
}
