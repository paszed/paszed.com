import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode;
}

export function Card({ children, className, ...props }: CardProps) {
  return (
    <article
      className={cn(
        "overflow-hidden rounded-sm border border-border bg-card",
        "transition-colors duration-200 motion-reduce:transition-none",
        "hover:border-fg-muted",
        className,
      )}
      {...props}
    >
      {children}
    </article>
  );
}
