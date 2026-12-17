import { PageContactCta } from "@/ui/patterns/page-contact-cta";
import { WorkBuilderEntry } from "./work-builder-entry";
import { Globe, Layers, Server, Megaphone, Handshake, MessagesSquare } from "lucide-react";
import { workOfferings, type WorkOfferingId } from "@/config/work";
import type { WorkContent } from "../types";
import { localizePath, type Locale } from "@/i18n";
import { Container } from "@/ui/layout/container";
import { PageHeader } from "@/ui/patterns/page-header";
import { ButtonLink } from "@/ui/primitives/button/button-link";

const icons = {
  web: Globe,
  product: Layers,
  infrastructure: Server,
  sponsorships: Megaphone,
  partnerships: Handshake,
  advisory: MessagesSquare,
} satisfies Record<WorkOfferingId, typeof Globe>;

export function WorkView({ content, locale }: {
  content: WorkContent;
  locale: Locale;
}) {
  const contactPath = localizePath("/contact", locale);

  return (
    <Container className="site-viewport py-5 lg:py-6">
      <PageHeader
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <WorkBuilderEntry
        content={content.builder}
        href={localizePath("/work/project", locale)}
      />
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {workOfferings.map(({ id, topic }) => {
          const offering = content.offerings[id];
          const Icon = icons[id];

          return (
            <article
              key={id}
              data-analytics-discovery={`work.offering.${id}`}
              data-analytics-discovery-type="service_view"
              className="flex min-w-0 flex-col rounded-sm border border-border bg-surface p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-accent/10 text-accent">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h2 className="min-w-0 text-2xl font-semibold tracking-tight">{offering.title}</h2>
              </div>
              <p className="mb-4 mt-4 text-base leading-7 text-fg-secondary">
                {offering.description}
              </p>
              <ul className="mb-5 grid gap-1 border-t border-border pt-4 text-sm leading-6 text-fg-secondary">
                {offering.capabilities.map((capability) => (
                  <li key={capability} className="flex items-start gap-3">
                    <span aria-hidden="true" className="mt-3 h-px w-3 shrink-0 bg-accent" />
                    <span>{capability}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <ButtonLink
                  data-analytics-id={`work.offering.${id}.inquire`}
                  href={`${contactPath}?topic=${topic}&offering=${id}`}
                  variant="secondary"
                  aria-label={`${content.inquire}: ${offering.title}`}
                >
                  {content.inquire}
                </ButtonLink>
              </div>
            </article>
          );
        })}
      </div>
      <section
        aria-labelledby="work-process-title"
        className="mt-8 border-t border-border pt-8"
      >
        <h2
          id="work-process-title"
          className="font-editorial text-3xl font-normal tracking-tight sm:text-4xl"
        >
          {content.process.title}
        </h2>
        <ol className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {content.process.steps.map((step) => (
            <li key={step.title} className="border-t border-border pt-4">
              <h3 className="text-lg font-semibold text-fg">{step.title}</h3>
              <p className="mt-2 text-base leading-7 text-fg-secondary">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <PageContactCta
        content={{
          lead: content.correspondence.title,
          description: content.correspondence.description,
          cta: content.correspondence.action,
        }}
        href={contactPath}
        analyticsId="work.contact.cta"
        variant="compact"
        className="mt-6"
      />
    </Container>
  );
}
