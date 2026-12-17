import { ManagedImage } from "@/ui/primitives/image";
import { ButtonLink } from "@/ui/primitives/button";

import type { HomeHero } from "../types/home";
import { localizePath, type Locale } from "@/i18n";
import { Container } from "@/ui";

interface HeroProps {
  content: HomeHero;
  locale: Locale;
}

export function Hero({ content, locale }: HeroProps) {
  return (
    <section className="border-b border-border">
      <Container>
        <div className="grid min-h-[var(--site-viewport-height)] content-start items-center gap-6 py-6 sm:content-center sm:gap-12 sm:py-16 lg:mx-auto lg:w-full lg:max-w-[1120px] lg:grid-cols-2 lg:gap-16">
          <div className="motion-enter min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {content.eyebrow}
            </p>
            <h1 className="mt-4 font-editorial sm:mt-8 text-[clamp(4rem,10vw,9rem)] font-normal leading-[0.88] tracking-[-0.055em]">
              <span className="block">{content.title}</span>
              <span className="block">{content.titleEmphasis}</span>
            </h1>
            <p className="mt-4 max-w-lg text-base leading-7 text-fg-secondary sm:mt-8 sm:text-lg sm:leading-8">
              {content.description}
            </p>
            <ButtonLink
              href={localizePath(content.primaryCta.href, locale)}
              data-analytics-id="home.hero.primary-cta"
              className="mt-5 sm:mt-8"
            >
              {content.primaryCta.label}
            </ButtonLink>
          </div>
          <figure className="motion-enter motion-delay-portrait ui-media-frame relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden bg-surface">
            <ManagedImage
              src="/images/portrait.jpg"
              alt="Edvard Pasz"
              fill
              priority
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover object-center"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
