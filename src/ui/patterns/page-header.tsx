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
    <header className={cn("mb-4 shrink-0 border-b border-border pb-4 sm:mb-6 sm:pb-6", className)}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h1 className={cn("font-editorial text-4xl font-normal tracking-tight sm:text-6xl", eyebrow && "mt-2 sm:mt-3")}>
        {title}
      </h1>
      {description && (
        <p className="mt-2 max-w-2xl text-base leading-6 text-fg-secondary sm:mt-3 sm:leading-7">
          {description}
        </p>
      )}
      {children && <div className="mt-4 sm:mt-6">{children}</div>}
    </header>
  );
}
