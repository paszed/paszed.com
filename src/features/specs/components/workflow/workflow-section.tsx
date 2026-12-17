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
        <div>
          <Eyebrow>{workflow.eyebrow}</Eyebrow>
          <SectionTitle className="mt-4">{workflow.title}</SectionTitle>
        </div>
        <ol className="divide-y divide-border border-y border-border">
          {workflow.items.map((item, index) => (
            <li key={item} className="flex items-baseline gap-5 py-5">
              <span aria-hidden="true" className="shrink-0 font-mono text-sm tabular-nums text-accent">
                {String(index + 1).padStart(2, "0")}
              </span>
              <p className="text-lg leading-7 text-fg-secondary">{item}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
