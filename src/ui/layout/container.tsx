import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export function Container({
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto w-full min-w-0 max-w-[var(--site-container-width)] pl-[max(var(--site-gutter),var(--site-safe-left))] pr-[max(var(--site-gutter),var(--site-safe-right))]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
