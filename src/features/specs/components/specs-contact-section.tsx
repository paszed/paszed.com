import { getAbout } from "@/content/about";
import { localizePath, type Locale } from "@/i18n";
import type { SpecsContent } from "../types";
import { Container } from "@/ui";
import { PageContactCta } from "@/ui/patterns/page-contact-cta";

interface SpecsContactSectionProps {
  contact: SpecsContent["contact"];
  locale: Locale;
}

export function SpecsContactSection({ locale }: SpecsContactSectionProps) {
  return (
    <section className="border-b border-border">
      <Container className="py-10 sm:py-20 lg:py-28">
        <PageContactCta
          content={getAbout(locale).contact}
          href={localizePath("/contact", locale)}
          analyticsId="specs.contact.cta"
        />
      </Container>
    </section>
  );
}
