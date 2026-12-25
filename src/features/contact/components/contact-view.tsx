import type { ContactEntryPreset } from "./contact-types";
import type { ProjectBuilderContent } from "@/features/project-builder/content";
import type { ContactTopic } from "@/config/contact";
import { Container } from "@/ui/layout/container";
import { PageHeader } from "@/ui/patterns/page-header";
import { ContactLink } from "./contact-link";
import { ContactFlow } from "./contact-flow";
import type { ContactContent } from "../types";

interface ContactViewProps {
  content: ContactContent;
  initialTopic?: ContactTopic | null;
  initialPreset?: ContactEntryPreset | null;
  projectSource?: boolean;
  projectCopy?: ProjectBuilderContent["handoff"];
}

export function ContactView({
  content,
  initialTopic = null,
  projectSource = false,
  projectCopy,
  initialPreset = null,
}: ContactViewProps) {
  return (
    <Container className="flex min-w-0 flex-col py-6 sm:min-h-[var(--site-viewport-height)] lg:py-8">
      <PageHeader
        eyebrow={content.eyebrow}
        title={content.title}
        description={content.description}
      />
      <ContactFlow
        key={`${initialTopic}:${projectSource}:${initialPreset?.id ?? ""}`}
        content={content}
        initialTopic={initialTopic}
        initialPreset={initialPreset}
        projectSource={projectSource}
        projectCopy={projectCopy}
      />

      <div className="mt-6 flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-border pt-4 sm:gap-5 sm:pt-6">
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
