import { site } from "@/config/site";
import type { Locale } from "@/i18n";
import { CookiePreferences } from "@/features/privacy/components/cookie-preferences";

export function FooterBottom({ locale }: { locale: Locale }) {
  const attribution = {
    en: "Made by",
    de: "Erstellt von",
    hu: "Készítette:",
  }[locale];

  return (
    <div className="grid items-center gap-3 border-t border-border pt-4 pb-[calc(1rem+var(--site-safe-bottom))] sm:gap-4 text-[15px] text-fg-muted sm:grid-cols-3">
      <span className="text-center sm:text-left">
        © {new Date().getFullYear()} {site.owner}
      </span>
      <div className="flex justify-center">
        <CookiePreferences locale={locale} />
      </div>
      <span className="text-center sm:text-right">
        {attribution}{" "}
        <a
          href="https://paszed.com"
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-accent transition-opacity hover:opacity-75 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          paszed
        </a>
      </span>
    </div>
  );
}
