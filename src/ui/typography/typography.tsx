import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionTitleProps extends HTMLAttributes<HTMLHeadingElement> {
  children: ReactNode;
}

export function SectionTitle({
  children,
  className,
  ...props
}: SectionTitleProps) {
  return (
    <h2
      className={cn(
        "font-editorial text-[clamp(2rem,7.5vw,2.5rem)] font-normal leading-[1.08] tracking-[-0.035em] sm:text-5xl lg:text-6xl",
        className,
      )}
      {...props}
    >
      {children}
    </h2>
  );
}

interface SectionLeadProps extends HTMLAttributes<HTMLParagraphElement> {
  children: ReactNode;
}

export function SectionLead({
  children,
  className,
  ...props
}: SectionLeadProps) {
  return (
    <p
      className={cn(
        "max-w-2xl text-base leading-7 text-fg-secondary sm:text-lg sm:leading-8",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  );
}
