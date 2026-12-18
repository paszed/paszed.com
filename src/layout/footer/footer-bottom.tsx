import { site } from "@/config/site";
import type { Locale } from "@/i18n";
import { CookiePreferences } from "@/features/privacy/components/cookie-preferences";

import { FooterClock } from "./footer-clock";

export function FooterBottom({ locale }: { locale: Locale }) {
  return (
    <div className="grid items-center gap-4 border-t border-border py-4 text-[15px] text-fg-muted sm:grid-cols-3">
      <span className="text-center sm:text-left">
        © {new Date().getFullYear()} {site.owner}
      </span>
      <div className="flex justify-center">
        <CookiePreferences locale={locale} />
      </div>
      <FooterClock locale={locale} />
    </div>
  );
}
