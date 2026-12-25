import { ArrowRight, FileText, Layers, SlidersHorizontal, Target } from "lucide-react";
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
  const steps = [
    { label: content.builderSteps[0], Icon: Target },
    { label: content.builderSteps[1], Icon: Layers },
    { label: content.builderSteps[2], Icon: FileText },
  ];

  return (
    <Section>
      <Container className="grid items-center gap-6 sm:gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
        <div className="min-w-0">
          <Eyebrow>{content.eyebrow}</Eyebrow>
          <SectionTitle className="mt-4 max-w-3xl sm:mt-6">
            {content.statement}{" "}
            <span className="text-fg-secondary">{content.statementEmphasis}</span>
          </SectionTitle>

          <p className="mt-4 max-w-2xl text-base leading-7 text-fg-secondary sm:mt-8 sm:text-xl sm:leading-9">
            {content.description}
          </p>
        </div>

        <section
          aria-labelledby="home-builder-title"
          className="motion-surface min-w-0 rounded-sm border border-border bg-surface p-4 sm:p-7"
        >
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-accent/10 text-accent">
              <SlidersHorizontal className="size-6" aria-hidden="true" />
            </span>
            <h3 id="home-builder-title" className="text-xl font-semibold tracking-tight text-fg sm:text-2xl">
              {content.builderTitle}
            </h3>
          </div>

          <p className="mt-4 text-base leading-7 text-fg-secondary">
            {content.builderDescription}
          </p>

          <ol className="motion-stagger mt-5 grid gap-3 border-t border-border pt-5">
            {steps.map(({ label, Icon }) => (
              <li key={label} data-motion-reveal="item" className="flex min-w-0 items-center gap-3">
                <span className="flex size-9 shrink-0 items-center justify-center rounded-sm border border-border bg-background text-accent">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-sm leading-6 text-fg">{label}</span>
              </li>
            ))}
          </ol>

          <ButtonLink
            href={localizePath(content.builderCta.href, locale)}
            data-analytics-id="home.builder.cta"
            className="mt-5 min-h-12 w-full justify-between sm:mt-6 gap-3 whitespace-normal text-left"
          >
            {content.builderCta.label}
            <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
          </ButtonLink>
        </section>
      </Container>
    </Section>
  );
}
