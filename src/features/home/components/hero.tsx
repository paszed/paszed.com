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
        <div className="grid content-start sm:min-h-[var(--site-viewport-height)] items-center gap-5 py-5 sm:content-center sm:gap-12 sm:py-16 lg:mx-auto lg:w-full lg:max-w-[1120px] min-[94rem]:max-w-[1280px] min-[118rem]:max-w-[1440px] min-[158rem]:max-w-[1600px] lg:grid-cols-2 lg:gap-16">
          <div className="motion-enter min-w-0">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-fg-muted">
              {content.eyebrow}
            </p>
            <h1 className="mt-4 font-editorial sm:mt-8 text-[clamp(3.25rem,12vw,4.5rem)] sm:text-[clamp(4rem,10vw,9rem)] font-normal leading-[0.88] tracking-[-0.055em]">
              <span className="block">{content.title}</span>
              <span className="block">{content.titleEmphasis}</span>
            </h1>
            <p className="mt-5 text-base font-semibold leading-7 text-fg sm:mt-6 sm:text-xl">
              {content.role}
            </p>
            <p className="mt-2 max-w-lg text-base leading-7 text-fg-secondary sm:mt-3 sm:text-lg sm:leading-8">
              {content.description}
            </p>
            <div className="mt-5 flex flex-col items-stretch gap-2 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
              <ButtonLink
                href={localizePath(content.primaryCta.href, locale)}
                className="min-h-12 whitespace-normal sm:w-auto"
                data-analytics-id="home.hero.primary-cta"
              >
                {content.primaryCta.label}
              </ButtonLink>
              <ButtonLink
                href={localizePath(content.secondaryCta.href, locale)}
                className="min-h-12 whitespace-normal sm:w-auto"
                data-analytics-id="home.hero.secondary-cta"
                variant="secondary"
              >
                {content.secondaryCta.label}
              </ButtonLink>
            </div>
          </div>
          <figure className="motion-enter motion-delay-portrait ui-media-frame relative mx-auto aspect-[4/5] w-full max-w-[320px] sm:max-w-[440px] min-[94rem]:max-w-[480px] min-[118rem]:max-w-[520px] min-[158rem]:max-w-[560px] overflow-hidden bg-surface">
            <ManagedImage
              src="/images/portrait.jpg"
              alt="Edvard Pasz"
              fill
              priority
              sizes="(min-width: 2528px) 560px, (min-width: 1888px) 520px, (min-width: 1504px) 480px, (min-width: 640px) 440px, 90vw"
              className="object-cover object-center"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
