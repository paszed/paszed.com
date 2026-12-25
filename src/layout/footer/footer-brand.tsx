import { BrandWordmark } from "@/brand";
import type { FooterContent } from "@/content/footer/types";
import { localizePath, type Locale } from "@/i18n";
import { FooterContact } from "./footer-contact";
import { FooterPreferences } from "./footer-preferences";

interface FooterBrandProps {
  content: FooterContent;
  locale: Locale;
}

export function FooterBrand({ content, locale }: FooterBrandProps) {
  return (
    <div className="flex min-w-0 flex-col items-start lg:max-w-sm">
      <BrandWordmark
        size="large"
        href={localizePath("/", locale)}
      />
      <div className="mt-4 w-full border-t border-border pt-3 sm:mt-6 sm:pt-5">
        <FooterContact locale={locale} />
      </div>
      <FooterPreferences label={content.preferencesLabel} />
    </div>
  );
}
