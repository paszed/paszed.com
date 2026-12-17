import { Section } from "@/ui/layout/section";
import { Eyebrow, SectionTitle } from "@/ui/typography";
import type { HomeIntroduction } from "../types/home";
import { Container } from "@/ui";
import { ButtonLink } from "@/ui/primitives/button";
import { localizePath, type Locale } from "@/i18n";

interface IntroductionSectionProps {
  content: HomeIntroduction;
  locale: Locale;
}

export function IntroductionSection({ content, locale }: IntroductionSectionProps) {
  return (
    <Section>
      <Container>
        <div>
          <Eyebrow>{content.eyebrow}</Eyebrow>

          <SectionTitle className="mt-8 max-w-4xl">
            {content.statement}{" "}
          <span className="text-fg-secondary">{content.statementEmphasis}</span>
          </SectionTitle>

          <p className="mt-10 max-w-2xl text-lg leading-8 text-fg-secondary sm:text-xl sm:leading-9">
            {content.description}
          </p>

          <div className="mt-8 flex flex-col items-start gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-2xl text-base leading-7 text-fg-secondary">
              {content.builderDescription}
            </p>
            <ButtonLink
              href={localizePath(content.builderCta.href, locale)}
              data-analytics-id="home.builder.cta"
              variant="secondary"
              className="shrink-0"
            >
              {content.builderCta.label}
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  );
}
