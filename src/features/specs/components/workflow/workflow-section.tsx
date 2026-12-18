import { Terminal } from "lucide-react";
import { Container } from "@/ui/layout/container";
import { Eyebrow, SectionTitle } from "@/ui/typography";
import type { SpecsContent } from "../../types";

interface WorkflowSectionProps {
  workflow: SpecsContent["workflow"];
}

export function WorkflowSection({ workflow }: WorkflowSectionProps) {
  return (
    <section className="border-b border-border">
      <Container className="grid items-start gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16 lg:py-24">
        <div data-motion-reveal="item">
          <div className="flex items-center gap-3">
            <span className="flex size-11 shrink-0 items-center justify-center rounded-sm border border-accent/40 bg-accent/10 text-accent">
              <Terminal className="size-6" strokeWidth={1.5} aria-hidden="true" />
            </span>
            <Eyebrow>{workflow.eyebrow}</Eyebrow>
          </div>
          <SectionTitle className="mt-5">{workflow.title}</SectionTitle>
        </div>

        <ol className="motion-stagger divide-y divide-border rounded-sm border border-border bg-surface px-4 sm:px-6">
          {workflow.items.map((item, index) => (
            <li
              key={item}
              data-motion-reveal="item"
              className="flex min-w-0 items-center gap-4 py-4 sm:gap-5 sm:py-5"
            >
              <span
                aria-hidden="true"
                className="flex size-10 shrink-0 items-center justify-center rounded-sm border border-border bg-background font-mono text-sm tabular-nums text-accent"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="min-w-0 text-base leading-7 text-fg sm:text-lg">{item}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
