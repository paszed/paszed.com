import { PageContactCta } from "@/ui/patterns/page-contact-cta";
import { WorkBuilderEntry } from "./work-builder-entry";
import { Globe, Layers, Server, Megaphone, Handshake, MessagesSquare, Target, ClipboardList, Code, PackageCheck } from "lucide-react";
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

const processIcons = {
  define: Target,
  scope: ClipboardList,
  build: Code,
  deliver: PackageCheck,
} satisfies Record<WorkContent["process"]["steps"][number]["id"], typeof Globe>;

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
      <div className="motion-stagger mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {workOfferings.map(({ id, topic }) => {
          const offering = content.offerings[id];
          const Icon = icons[id];

          return (
            <article
              key={id}
              data-motion-reveal="item"
              data-analytics-discovery={`work.offering.${id}`}
              data-analytics-discovery-type="service_view"
              className="motion-surface flex min-w-0 flex-col rounded-sm border border-border bg-surface p-4 sm:p-6">
              <div className="flex items-center gap-3">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-sm bg-accent/10 text-accent">
                  <Icon className="size-6" aria-hidden="true" />
                </span>
                <h2 className="min-w-0 text-xl font-semibold sm:text-2xl tracking-tight">{offering.title}</h2>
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
        <ol className="motion-stagger mt-5 grid sm:mt-8 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
          {content.process.steps.map((step, index) => {
            const Icon = processIcons[step.id];

            return (
              <li
                key={step.id}
                data-motion-reveal="item"
                className="relative grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-start gap-x-4 pb-7 last:pb-0 sm:block sm:pb-0"
              >
                {index < content.process.steps.length - 1 && (
                  <>
                    <span
                      aria-hidden="true"
                      className="motion-connector-vertical absolute bottom-0 left-6 top-12 w-px bg-accent/30 sm:hidden"
                    />
                    <span
                      aria-hidden="true"
                      className="motion-connector-horizontal absolute -right-6 left-12 top-6 hidden h-px bg-accent/30 xl:block"
                    />
                  </>
                )}

                <span className="relative flex size-12 shrink-0 items-center justify-center rounded-sm border border-accent/40 bg-surface text-accent">
                  <Icon className="size-6" strokeWidth={1.5} aria-hidden="true" />
                </span>

                <div className="min-w-0 sm:mt-5">
                  <h3 className="text-lg font-semibold text-fg">{step.title}</h3>
                  <p className="mt-2 text-base leading-7 text-fg-secondary">
                    {step.description}
                  </p>
                </div>
              </li>
            );
          })}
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
