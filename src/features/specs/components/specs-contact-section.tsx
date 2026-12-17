import { getAbout } from "@/content/about";
import { localizePath, type Locale } from "@/i18n";
import type { SpecsContent } from "../types";
import { Container } from "@/ui";
import { Eyebrow, SectionTitle } from "@/ui/typography";
import { ButtonLink } from "@/ui/primitives/button";

interface SpecsContactSectionProps {
  contact: SpecsContent["contact"];
  locale: Locale;
}

export function SpecsContactSection({ locale }: SpecsContactSectionProps) {
  const contact = getAbout(locale).contact;

  return (
    <section className="border-b border-border">
      <Container className="flex flex-col items-center py-16 text-center sm:py-20 lg:py-28">
        <Eyebrow>{contact.eyebrow}</Eyebrow>
        <SectionTitle className="mt-5">
          {contact.lead}{" "}<span className="text-fg-secondary">{contact.emphasis}</span>
        </SectionTitle>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-fg-secondary">{contact.description}</p>
        <ButtonLink
          data-analytics-id="specs.contact.cta"
          href={localizePath("/contact", locale)}
          className="mt-8"
        >
          {contact.cta}
        </ButtonLink>
      </Container>
    </section>
  );
}
