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
        <div className="grid min-h-[var(--site-viewport-height)] content-center items-center gap-10 py-10 sm:gap-12 sm:py-16 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
          <div className="motion-enter min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {content.eyebrow}
            </p>
            <h1 className="mt-8 font-editorial text-[clamp(4rem,10vw,9rem)] font-normal leading-[0.88] tracking-[-0.055em]">
              <span className="block">{content.title}</span>
              <span className="block">{content.titleEmphasis}</span>
            </h1>
            <p className="mt-8 max-w-lg text-base leading-8 text-fg-secondary sm:text-lg">
              {content.description}
            </p>
            <ButtonLink
              href={localizePath(content.primaryCta.href, locale)}
              data-analytics-id="home.hero.primary-cta"
              className="mt-8"
            >
              {content.primaryCta.label}
            </ButtonLink>
          </div>
          <figure className="motion-enter motion-delay-portrait ui-media-frame relative mx-auto aspect-[4/5] w-full max-w-[440px] overflow-hidden bg-surface lg:mr-0">
            <ManagedImage
              src="/images/portrait.jpg"
              alt="Edvard Pasz"
              fill
              priority
              sizes="(min-width: 1024px) 440px, 90vw"
              className="object-cover grayscale"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
