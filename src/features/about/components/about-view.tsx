import { Section } from "@/ui/layout/section";
import { Eyebrow, SectionTitle } from "@/ui/typography";
import { Container } from "@/ui/layout/container";
import { ManagedImage } from "@/ui/primitives/image";
import { ButtonLink } from "@/ui/primitives/button";

import type { AboutContent } from "../types";
import { localizePath, type Locale } from "@/i18n";

interface AboutViewProps {
  content: AboutContent;
  locale: Locale;
}

export function AboutView({ content, locale }: AboutViewProps) {
  return (
    <div>
      <section className="border-b border-border">
        <Container className="site-viewport justify-center py-10 sm:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
            <div className="ui-media-frame relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden bg-surface">
              <ManagedImage
                src="/images/portrait.jpg"
                alt={content.profile.name}
                fill
                sizes="(min-width: 1024px) 440px, 90vw"
                className="object-cover object-center grayscale"
                priority
              />
            </div>
            <div className="flex flex-col justify-center">
              <Eyebrow>{content.profile.role}</Eyebrow>
              <h1 className="mt-5 font-editorial text-5xl font-normal leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                {content.profile.name.split(" ").slice(0, -1).join(" ")}{" "}
                <span className="text-fg-secondary">{content.profile.name.split(" ").at(-1)}</span>
              </h1>
              <div className="mt-8 max-w-2xl space-y-6 text-lg leading-8 text-fg-secondary">
                {content.profile.bio.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Section>
        <Container>
          <Eyebrow>{content.perspective.eyebrow}</Eyebrow>
          <SectionTitle className="mt-8 max-w-6xl">
            {content.perspective.lead}{" "}
            <span className="text-fg-secondary">{content.perspective.emphasis}</span>
          </SectionTitle>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-fg-secondary">
            {content.perspective.description}
          </p>
        </Container>
      </Section>

      <Section>
        <Container className="grid gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-20">
          <Eyebrow>{content.work.eyebrow}</Eyebrow>
          <div>
            <SectionTitle className="max-w-3xl">
              {content.work.lead}{" "}
              <span className="text-fg-secondary">{content.work.emphasis}</span>
            </SectionTitle>
            <div className="mt-10 max-w-2xl space-y-6 text-base leading-8 text-fg-secondary sm:text-lg">
              {content.work.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Container>
      </Section>

      <Section>
        <Container>
          <Eyebrow>{content.principle.eyebrow}</Eyebrow>
          <SectionTitle className="mt-8 max-w-6xl">
            {content.principle.lead}{" "}
            <span className="text-fg-secondary">{content.principle.emphasis}</span>
          </SectionTitle>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-fg-secondary">
            {content.principle.description}
          </p>
        </Container>
      </Section>

      <Section border={false}>
        <Container className="flex flex-col items-center text-center">
          <div>
            <Eyebrow>{content.contact.eyebrow}</Eyebrow>
            <SectionTitle className="mt-8 max-w-5xl font-editorial text-5xl font-normal leading-[1.05] tracking-[-0.035em] sm:text-6xl lg:text-6xl">
              {content.contact.lead}{" "}
              <span className="text-fg-secondary">{content.contact.emphasis}</span>
            </SectionTitle>
            <p className="mx-auto mt-8 max-w-2xl text-lg leading-8 text-fg-secondary">
              {content.contact.description}
            </p>
          </div>
          <ButtonLink
            data-analytics-id="about.contact.cta"
            href={localizePath("/contact", locale)}
            className="mt-10"
          >
            {content.contact.cta}
          </ButtonLink>
        </Container>
      </Section>
    </div>
  );
}
