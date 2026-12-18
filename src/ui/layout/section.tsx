import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type SectionSize = "sm" | "md" | "lg";

interface SectionProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
  size?: SectionSize;
  border?: boolean;
}

const sizeClasses: Record<SectionSize, string> = {
  sm: "py-12 sm:py-16 lg:py-20",
  md: "py-16 sm:py-20 lg:py-28",
  lg: "py-20 sm:py-24 lg:py-32",
};

export function Section({
  children,
  className,
  size = "md",
  border = true,
  ...props
}: SectionProps) {
  return (
    <section
      data-motion-reveal="section"
      className={cn(
        border && "border-b border-border",
        sizeClasses[size],
        className,
      )}
      {...props}
    >
      {children}
    </section>
  );
}
