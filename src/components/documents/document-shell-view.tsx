import type { ComponentType, ReactNode } from "react";
import { ArrowLeft, ArrowRight, type LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { DocumentMobileNavigation } from "./document-mobile-navigation";

export type DocumentShellProps = {
  title: string;
  description: string;
  current: string;
  homeHref: string;
  icon: LucideIcon;
  pages: readonly { href: string; label: string }[];
  shell: {
    eyebrow: string;
    documents: string;
    navigationLabel: string;
    footer: string;
    backToWebsite: string;
  };
  cookiePreferences?: ReactNode;
  children: ReactNode;
};

type DocumentShellLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  "aria-current"?: "page";
};

type DocumentShellViewProps = DocumentShellProps & {
  brand: ReactNode;
  LinkComponent: ComponentType<DocumentShellLinkProps>;
  copyright: string;
  eyebrowHref?: string;
  surfaceClassName?: string;
  headingClassName?: string;
  activePageClassName?: string;
  inactivePageClassName?: string;
};

const eyebrowClassName = "hidden border-l border-border pl-5 leading-6 text-lg font-bold tracking-tight text-fg-muted sm:block";

export function DocumentShellView({
  title,
  description,
  current,
  homeHref,
  pages,
  shell,
  cookiePreferences,
  children,
  brand,
  LinkComponent,
  copyright,
  eyebrowHref,
  surfaceClassName = "bg-background",
  headingClassName = "font-editorial font-normal tracking-tight",
  activePageClassName = "border-accent bg-surface font-bold text-accent",
  inactivePageClassName = "border-transparent text-fg-secondary hover:bg-fg/5 hover:text-fg",
}: DocumentShellViewProps) {
  return (
    <div className={cn("flex min-h-dvh flex-col text-fg lg:h-dvh lg:overflow-hidden", surfaceClassName)}>
      <header className="shrink-0 border-b border-border">
        <div className="mx-auto flex w-full max-w-[1600px] items-center justify-between gap-3 min-h-16 px-4 py-3 sm:min-h-20 sm:gap-4 sm:px-9 sm:py-4">
          <div className="flex min-w-0 items-center gap-6">
            <div className="origin-left sm:scale-110">
              {brand}
            </div>
            {eyebrowHref ? (
              <LinkComponent
                href={eyebrowHref}
                className={cn(eyebrowClassName, "transition-colors hover:text-fg")}
              >
                {shell.eyebrow}
              </LinkComponent>
            ) : (
              <span className={eyebrowClassName}>{shell.eyebrow}</span>
            )}
          </div>

          <div className="flex items-center gap-4 sm:gap-6">
            <LinkComponent
              href={homeHref}
              className="group inline-flex shrink-0 min-h-11 items-center gap-1.5 py-2 text-sm font-medium sm:gap-2 sm:text-base text-fg-secondary transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <ArrowLeft
                className="size-4 text-accent opacity-0 transition-all group-hover:opacity-100 group-hover:-translate-x-0.5 group-focus-visible:opacity-100"
                aria-hidden="true"
              />
              {shell.backToWebsite}
            </LinkComponent>
          </div>
        </div>
      </header>

      <main
        id="main-content"
        className="mx-auto flex min-h-0 w-full max-w-[1600px] flex-1 flex-col lg:flex-row"
      >
        <DocumentMobileNavigation
          key={current}
          label={shell.documents}
          navigationLabel={shell.navigationLabel}
          currentLabel={pages.find((page) => page.href === current)?.label ?? title}
        >
          {pages.map((page) => (
            <LinkComponent
              key={page.href}
              href={page.href}
              aria-current={current === page.href ? "page" : undefined}
              className={cn(
                "flex min-h-11 min-w-0 items-center rounded-lg border-l-2 px-3 py-2 text-sm [overflow-wrap:anywhere] focus-visible:outline-2 focus-visible:outline-accent",
                current === page.href ? activePageClassName : inactivePageClassName,
              )}
            >
              {page.label}
            </LinkComponent>
          ))}
        </DocumentMobileNavigation>

        <aside className="hidden sm:block shrink-0 border-b border-border px-4 py-5 sm:px-9 sm:py-7 lg:w-80 lg:overflow-y-auto lg:border-b-0 lg:border-r lg:py-12">
          <p className="mb-4 text-xs font-bold uppercase sm:mb-6 sm:text-sm tracking-[0.18em] text-fg-muted">
            {shell.documents}
          </p>

          <nav
            aria-label={shell.navigationLabel}
            className="flex flex-wrap gap-2 lg:flex-col"
          >
            {pages.map((page) => {
              const active = current === page.href;

              return (
                <LinkComponent
                  key={page.href}
                  href={page.href}
                  aria-current={active ? "page" : undefined}
                  className={
                    "group flex items-center justify-between gap-3 min-h-11 rounded-lg border-l-2 px-3 py-2.5 text-sm sm:px-4 sm:py-3.5 sm:text-base transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent " +
                    (active
                      ? activePageClassName
                      : inactivePageClassName)
                  }
                >
                  <span>{page.label}</span>
                  <ArrowRight
                    className="size-4 shrink-0 text-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                    aria-hidden="true"
                  />
                </LinkComponent>
              );
            })}
          </nav>
        </aside>

        <div className="min-h-0 min-w-0 flex-1 lg:overflow-y-auto lg:overscroll-contain lg:[scrollbar-width:thin] lg:[scrollbar-gutter:stable]">
          <div className="mx-auto max-w-[1040px] px-4 py-6 sm:px-10 sm:py-10 lg:px-12 lg:py-14">
            <div className="border-b border-border pb-6 sm:pb-10">
              <div className="flex items-start justify-between gap-6">
                <div className="min-w-0">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-accent">
                    {shell.eyebrow} /{" "}
                    {pages.find((page) => page.href === current)?.label}
                  </p>

                  <h1 className={cn("mt-3 text-3xl [overflow-wrap:anywhere] sm:mt-4 sm:text-5xl lg:text-[3.5rem]", headingClassName)}>
                    {title}
                  </h1>
                </div>
              </div>

              <p className="mt-4 max-w-[75ch] text-base leading-7 sm:mt-6 sm:text-lg sm:leading-8 text-fg-secondary">
                {description}
              </p>
            </div>

            <article className="space-y-7 py-6 text-base leading-7 [overflow-wrap:anywhere] sm:space-y-10 sm:py-10 sm:leading-8 text-fg-secondary [&_h2]:mb-3 [&_h2]:text-lg sm:[&_h2]:mb-5 sm:[&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-fg [&_p+p]:mt-4 [&_p+ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_li::marker]:text-fg-muted [&_a:not(nav_a)]:text-accent [&_a:not(nav_a)]:underline [&_a:not(nav_a)]:underline-offset-4">
              {children}
            </article>
          </div>
        </div>
      </main>

      <footer className="shrink-0 border-t border-border px-4 py-3 sm:px-9 sm:py-4">
        <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm sm:text-[15px] leading-5 text-fg-muted">
          <span>© {new Date().getFullYear()} {copyright}</span>
          {cookiePreferences}
        </div>
      </footer>
    </div>
  );
}
