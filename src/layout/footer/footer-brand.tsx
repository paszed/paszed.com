import { BrandWordmark } from "@/brand";
import type { FooterContent } from "@/content/footer/types";
import { localizePath, type Locale } from "@/i18n";
import { FooterPreferences } from "./footer-preferences";

interface FooterBrandProps {
  content: FooterContent;
  locale: Locale;
}

export function FooterBrand({ content, locale }: FooterBrandProps) {
  return (
    <div className="flex min-w-0 flex-col items-start gap-3 lg:max-w-sm">
      <BrandWordmark
        size="large"
        href={localizePath("/", locale)}
      />
      <FooterPreferences label={content.preferencesLabel} />
    </div>
  );
}
