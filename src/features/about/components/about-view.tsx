import { Section } from "@/ui/layout/section";
import { Eyebrow, SectionTitle } from "@/ui/typography";
import { Container } from "@/ui/layout/container";
import { ManagedImage } from "@/ui/primitives/image";
import { PageContactCta } from "@/ui/patterns/page-contact-cta";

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
        <Container className="flex min-w-0 flex-col justify-center py-6 sm:min-h-[var(--site-viewport-height)] sm:py-16">
          <div className="grid items-center gap-6 sm:gap-10 lg:mx-auto lg:w-full lg:max-w-[1120px] min-[94rem]:max-w-[1280px] min-[118rem]:max-w-[1440px] min-[158rem]:max-w-[1600px] lg:grid-cols-2 lg:gap-16">
            <div className="ui-media-frame relative order-2 mx-auto lg:order-1 aspect-[4/5] w-full max-w-[320px] sm:max-w-[440px] min-[94rem]:max-w-[480px] min-[118rem]:max-w-[520px] min-[158rem]:max-w-[560px] overflow-hidden bg-surface">
              <ManagedImage
                src="/images/portrait.jpg"
                alt={content.profile.name}
                fill
                sizes="(min-width: 2528px) 560px, (min-width: 1888px) 520px, (min-width: 1504px) 480px, (min-width: 640px) 440px, 90vw"
                className="object-cover object-center"
                priority
              />
            </div>
            <div className="order-1 flex min-w-0 flex-col justify-center lg:order-2">
              <Eyebrow>{content.profile.role}</Eyebrow>
              <h1 className="mt-4 font-editorial text-[clamp(2.25rem,8.5vw,3.125rem)] sm:mt-5 font-normal leading-[1.05] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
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
        <Container className="grid gap-5 sm:gap-10 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-20">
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
        <Container>
          <PageContactCta
            content={content.contact}
            href={localizePath("/contact", locale)}
            analyticsId="about.contact.cta"
          />
        </Container>
      </Section>
    </div>
  );
}
