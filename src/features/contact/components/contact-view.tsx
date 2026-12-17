import { Container } from "@/ui/layout/container";
import { PageHeader } from "@/ui/patterns/page-header";
import { ContactLink } from "./contact-link";
import { ContactFlow } from "./contact-flow";
import type { ContactContent } from "../types";

interface ContactViewProps {
  content: ContactContent;
}

export function ContactView({ content }: ContactViewProps) {
  return (
    <Container className="site-viewport py-6 lg:py-8">
      <PageHeader
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <ContactFlow content={content} />

      <div className="mt-6 flex shrink-0 flex-wrap items-center justify-between gap-5 border-t border-border pt-6">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-fg-muted">
            {content.emailLabel}
          </p>
          <ContactLink
            href={`mailto:${content.email}`}
            target="email-address"
            className="mt-2 inline-block text-sm text-fg transition-colors hover:text-accent"
          >
            {content.email}
          </ContactLink>
        </div>

        <ContactLink
          href={`mailto:${content.email}`}
          target="send-email"
          className="inline-flex min-h-11 items-center justify-center rounded-sm border border-border px-6 text-sm font-medium transition-colors hover:border-fg"
        >
          {content.sendEmailLabel}
        </ContactLink>
      </div>
    </Container>
  );
}
