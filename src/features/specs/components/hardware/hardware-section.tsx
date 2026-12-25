import { Container } from "@/ui/layout/container";
import { SectionHeader } from "@/ui/patterns";
import type { SpecHardwareSection } from "../../types";
import { HardwareCard } from "./hardware-card";

interface HardwareSectionProps {
  hardware: SpecHardwareSection;
}

export function HardwareSection({ hardware }: HardwareSectionProps) {
  return (
    <section className="border-b border-border">
      <Container className="py-10 sm:py-20 lg:py-24">
        <SectionHeader variant="specs" eyebrow={hardware.eyebrow} title={<>{hardware.title}{hardware.titleEmphasis ? <>{" "}<span className="text-fg-secondary">{hardware.titleEmphasis}</span></> : null}</>} description={hardware.description} />
        <div className="site-grid md:grid-cols-2">
          {hardware.items.map((item) => (
            <HardwareCard key={item.name} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
}
