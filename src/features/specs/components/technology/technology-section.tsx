import { Container } from "@/ui/layout/container";
import { SectionHeader } from "@/ui/patterns";
import type { SpecSection } from "../../types";
import { TechnologyCard } from "./technology-card";

interface TechnologySectionProps {
  sections: readonly SpecSection[];
}

export function TechnologySection({ sections }: TechnologySectionProps) {
  return (
    <>
      {sections.map((section) => (
        <section key={section.id} className="border-b border-border">
          <Container className="py-12 sm:py-16 lg:py-24">
            <SectionHeader
              variant="specs"
              eyebrow={section.eyebrow}
              title={<>{section.title}{section.titleEmphasis ? <>{" "}<span className="text-fg-secondary">{section.titleEmphasis}</span></> : null}</>}
              description={section.description}
            />
            <div className="site-grid md:grid-cols-2 xl:grid-cols-3">
              {section.items.map((item) => (
                <TechnologyCard key={item.name} {...item} />
              ))}
            </div>
          </Container>
        </section>
      ))}
    </>
  );
}
