import { Section } from "@/ui/layout/section";
import { Eyebrow, SectionTitle } from "@/ui/typography";
import type { HomeIntroduction } from "../types/home";
import { Container } from "@/ui";

interface IntroductionSectionProps {
  content: HomeIntroduction;
}

export function IntroductionSection({ content }: IntroductionSectionProps) {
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
        </div>
      </Container>
    </Section>
  );
}
