import { cn } from "@/lib/utils";
import { Eyebrow, SectionTitle } from "@/ui/typography";
import { ButtonLink } from "@/ui/primitives/button";

interface PageContactCtaProps {
  content: {
    eyebrow?: string;
    lead: string;
    emphasis?: string;
    description: string;
    cta: string;
  };
  href: string;
  analyticsId: string;
  variant?: "editorial" | "compact";
  className?: string;
}

export function PageContactCta({
  content,
  href,
  analyticsId,
  variant = "editorial",
  className,
}: PageContactCtaProps) {
  const compact = variant === "compact";

  return (
    <section
      className={cn(
        compact
          ? "flex flex-wrap items-center justify-between gap-5 border-t border-border py-6"
          : "flex flex-col items-center gap-8 text-center",
        className,
      )}
    >
      <div className={compact ? "max-w-2xl" : "max-w-5xl"}>
        {content.eyebrow ? <Eyebrow>{content.eyebrow}</Eyebrow> : null}
        <SectionTitle
          className={cn(
            compact
              ? "text-2xl font-semibold tracking-tight"
              : "font-editorial text-4xl font-normal leading-tight sm:text-5xl lg:text-6xl",
            content.eyebrow && "mt-5",
          )}
        >
          {content.lead}
          {content.emphasis ? (
            <>{" "}<span className="text-fg-secondary">{content.emphasis}</span></>
          ) : null}
        </SectionTitle>
        <p
          className={compact
            ? "mt-2 leading-7 text-fg-secondary"
            : "mx-auto mt-5 max-w-2xl text-lg leading-8 text-fg-secondary"}
        >
          {content.description}
        </p>
      </div>
      <ButtonLink href={href} data-analytics-id={analyticsId}>
        {content.cta}
      </ButtonLink>
    </section>
  );
}
