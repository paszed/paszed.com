import type { ComponentType, ReactNode } from "react";
import { Building2, Check, Cookie, FileText, Gavel, Scale, ScanSearch, ShieldCheck, UsersRound, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { DocumentMobileNavigation } from "./document-mobile-navigation";

const documentIcons: Record<string, LucideIcon> = {
  "/legal": Scale,
  "/privacy": ShieldCheck,
  "/terms": FileText,
  "/cookies": Cookie,
  "/imprint": Building2,
  "/conduct": ShieldCheck,
  "/conduct/fair-play": ShieldCheck,
  "/conduct/community-guidelines": UsersRound,
  "/conduct/discipline": Gavel,
  "/conduct/var-and-appeals": ScanSearch,
};

type Props = {
  current: string;
  title: string;
  icon: LucideIcon;
  pages: readonly { href: string; label: string }[];
  label: string;
  navigationLabel: string;
  activePageClassName: string;
  inactivePageClassName: string;
  LinkComponent: ComponentType<{
    href: string;
    children: ReactNode;
    className?: string;
    "aria-current"?: "page";
  }>;
};

export function DocumentSwitcher({
  current, title, icon, pages, label, navigationLabel,
  activePageClassName, inactivePageClassName, LinkComponent,
}: Props) {
  const CurrentIcon = documentIcons[current] ?? icon;

  return (
    <DocumentMobileNavigation
      key={current}
      label={label}
      navigationLabel={navigationLabel}
      currentLabel={pages.find((page) => page.href === current)?.label ?? title}
      currentIcon={<CurrentIcon className="size-5" aria-hidden="true" />}
    >
      {pages.map((page) => {
        const active = current === page.href;
        const PageIcon = documentIcons[page.href] ?? icon;

        return (
          <LinkComponent
            key={page.href}
            href={page.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex min-h-12 min-w-0 items-center gap-3 rounded-lg border px-2.5 py-2 text-sm transition-colors focus-visible:outline-2 focus-visible:outline-accent",
              active ? activePageClassName : inactivePageClassName,
            )}
          >
            <span className="grid size-9 shrink-0 place-items-center rounded-md border border-border bg-background text-accent">
              <PageIcon className="size-4" aria-hidden="true" />
            </span>
            <span className="min-w-0 flex-1 font-medium [overflow-wrap:anywhere]">
              {page.label}
            </span>
            {active && <Check className="size-4 shrink-0 text-accent" aria-hidden="true" />}
          </LinkComponent>
        );
      })}
    </DocumentMobileNavigation>
  );
}
