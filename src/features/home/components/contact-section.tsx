import { localizePath, type Locale } from "@/i18n";
import { Section } from "@/ui/layout/section";
import { Eyebrow, SectionTitle } from "@/ui/typography";
import { ButtonLink } from "@/ui/primitives/button";

import type { HomeContact } from "../types/home";
import { Container } from "@/ui";

interface ContactSectionProps {
  content: HomeContact;
  locale?: Locale;
}

export function ContactSection({ content, locale = "en" }: ContactSectionProps) {
  return (
    <Section border={false}>
      <Container>
        <div className="flex flex-col items-center text-center">
          <Eyebrow>{content.eyebrow}</Eyebrow>

          <SectionTitle className="mt-8 max-w-5xl font-editorial text-5xl font-normal leading-[1.05] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
            {content.title}{" "}
          <span className="text-fg-secondary">{content.titleEmphasis}</span>
          </SectionTitle>

          <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-fg-secondary">
            {content.description}
          </p>

          <ButtonLink
            data-analytics-id="home.contact.cta"
            href={localizePath(content.cta.href, locale)}
            className="mt-10"
          >
            {content.cta.label}
          </ButtonLink>
        </div>
      </Container>
    </Section>
  );
}
