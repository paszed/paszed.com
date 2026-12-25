import { Card } from "@/ui";
import { TechnologyIcon } from "./technology-icon";

interface TechnologyCardProps {
  name: string;
  description: string;
  icon: string;
  detail?: string;
}

export function TechnologyCard({
  name,
  description,
  icon,
  detail,
}: TechnologyCardProps) {
  return (
    <Card className="h-full">
      <div className="flex items-start gap-3 p-4 sm:gap-5 sm:p-6">
        <div className="flex size-11 shrink-0 sm:size-14 items-center justify-center rounded-sm border border-border bg-background text-fg">
          <TechnologyIcon name={icon} className="size-7" />
        </div>
        <div className="min-w-0 flex-1">
          {detail && (
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-fg-muted">{detail}</p>
          )}
          <h3 className="text-xl font-semibold tracking-tight text-fg">{name}</h3>
          <p className="mt-2 text-base leading-7 text-fg-secondary">{description}</p>
        </div>
      </div>
    </Card>
  );
}
