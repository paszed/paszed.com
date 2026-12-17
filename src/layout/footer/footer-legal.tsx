import Link from "next/link";
import type { Locale } from "@/i18n";
import { getLegalNavigation } from "@/content/legal/navigation";

export function FooterLegal({ locale }: { locale: Locale }) {
  const navigation = getLegalNavigation(locale);

  return (
    <nav aria-label={navigation.shell.navigationLabel}>
      <h2 className="mb-5 font-mono text-xs font-medium uppercase tracking-[0.16em] text-fg">
        {navigation.shell.documents}
      </h2>
      <ul className="space-y-3">
        {navigation.pages.map((page) => (
          <li key={page.href}>
            <Link href={page.href} className="text-base leading-7 text-fg-secondary transition-colors hover:text-fg">
              {page.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
