import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Eyebrow } from "@/ui/typography/eyebrow";

interface PageHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function PageHeader({
  eyebrow, title, description, children, className,
}: PageHeaderProps) {
  return (
    <header className={cn("mb-6 shrink-0 border-b border-border pb-6", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className={cn("font-editorial text-5xl font-normal tracking-tight sm:text-6xl", eyebrow && "mt-3")}>
        {title}
      </h1>
      {description && (
        <p className="mt-3 max-w-2xl text-base leading-7 text-fg-secondary">
          {description}
        </p>
      )}
      {children && <div className="mt-6">{children}</div>}
    </header>
  );
}
